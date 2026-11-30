# Dockerfile pour l'application de gestion de stock

# Image de base pour le backend
FROM node:18-alpine

# Répertoire de travail
WORKDIR /app

# Copier les fichiers package.json
COPY backend/package*.json ./

# Installer les dépendances
RUN npm install

# Copier les fichiers du backend
COPY backend/ ./

# Créer le dossier uploads s'il n'existe pas
RUN mkdir -p uploads

# Exposer le port
EXPOSE 3000

# Commande de démarrage
CMD ["npm", "start"]