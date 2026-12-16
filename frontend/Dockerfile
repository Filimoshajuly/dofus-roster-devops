# Image Node.js LTS basée sur Alpine (petite taille)
FROM node:20-alpine

WORKDIR /app

# Installation des dépendances à partir du lockfile (build reproductible)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copie du code de l'application
COPY index.js .

# Le frontend écoute sur le port 80
EXPOSE 80

CMD ["node", "index.js"]
