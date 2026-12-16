# Image de base Python légère (Debian slim) : psycopg2-binary fonctionne sans compilation
FROM python:3.12-slim

WORKDIR /app

# On installe d'abord les dépendances pour profiter du cache Docker
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Puis on copie le code (app.py + initialize_popularity.py)
COPY . .

# Le backend écoute sur le port 80 (le frontend appelle http://backend)
EXPOSE 80

CMD ["python", "app.py"]
