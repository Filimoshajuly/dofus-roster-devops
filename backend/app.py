import psycopg2
import redis
from flask import Flask, jsonify
import os
import socket
import time

app = Flask(__name__)

# Connexion à PostgreSQL pour récupérer les données des personnages
DATABASE_URL = os.getenv('DATABASE_URL', 'postgres://postgres@db:5432/postgres')

# Bonus "reconnexion" : on n'ouvre plus une connexion unique au démarrage
# (elle restait morte si Postgres redémarrait). La connexion est ouverte
# à la demande et recréée si elle est fermée.
conn = None


def get_cursor():
    """Retourne un curseur sur une connexion valide, en (re)connectant si besoin."""
    global conn
    if conn is None or conn.closed:
        # Quelques tentatives si Postgres n'est pas encore prêt
        for tentative in range(1, 11):
            try:
                conn = psycopg2.connect(DATABASE_URL)
                conn.autocommit = True
                print(f"Connexion à Postgres OK (tentative {tentative})", flush=True)
                break
            except psycopg2.OperationalError as e:
                print(f"Postgres indisponible (tentative {tentative}/10) : {e}", flush=True)
                time.sleep(2)
        else:
            raise RuntimeError("Impossible de se connecter à Postgres")
    return conn.cursor()


def fetch_characters():
    """Lit les personnages ; en cas de connexion perdue, on reconnecte et on réessaie une fois."""
    global conn
    query = "SELECT name, class, level, achievements, alignment FROM characters ORDER BY achievements DESC"
    try:
        cursor = get_cursor()
        cursor.execute(query)
        return cursor.fetchall()
    except (psycopg2.OperationalError, psycopg2.InterfaceError) as e:
        print(f"Connexion Postgres perdue, reconnexion : {e}", flush=True)
        try:
            conn.close()
        except Exception:
            pass
        conn = None
        cursor = get_cursor()
        cursor.execute(query)
        return cursor.fetchall()

# Connexion à Redis pour récupérer le score de popularité
REDIS_URL = os.getenv('REDIS_URL', 'redis://redis:6379/0')
r = redis.StrictRedis.from_url(REDIS_URL)

@app.route('/characters', methods=['GET'])
def get_characters():
    rows = fetch_characters()
    
    # Récupérer les achievements et la popularité de Redis
    characters = {}
    for row in rows:
        name = row[0]
        class_name = row[1]
        level = row[2]
        achievements = row[3]
        alignment = row[4]

        # Récupérer le score de popularité depuis Redis (en %)
        popularity = r.get(name)  # On récupère la popularité depuis Redis

        if popularity is None:
            popularity = 0  # Valeur par défaut si aucun score n'est trouvé pour ce personnage
        else:
            popularity = int(popularity)  # Convertir en entier si Redis retourne un score

        characters[name] = {
            "class": class_name, 
            "level": level, 
            "achievements": achievements,
            "alignment": alignment,
            "popularity": popularity
        }
    
    # Trier les personnages par achievements décroissants
    sorted_characters = {k: v for k, v in sorted(characters.items(), key=lambda item: item[1]['achievements'], reverse=True)}
    
    response = jsonify(sorted_characters)
    # Nom du conteneur (ou du pod) qui a traité la requête
    response.headers['X-Served-By'] = socket.gethostname()
    return response

# Serveur de développement Flask : utilisé seulement si on lance "python app.py".
# Dans l'image Docker, c'est gunicorn qui sert l'application (voir Dockerfile).
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=80)
