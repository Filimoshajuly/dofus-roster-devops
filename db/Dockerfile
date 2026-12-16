# Image officielle Postgres, variante Alpine
FROM postgres:16-alpine

# Les scripts de /docker-entrypoint-initdb.d sont exécutés automatiquement
# au premier démarrage (quand le répertoire de données est vide)
COPY init.sql /docker-entrypoint-initdb.d/init.sql
