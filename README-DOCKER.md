# Configuration Docker - Gestion de Stock

## 🐳 Configuration Docker Complète

Cette application peut être déployée facilement avec Docker et Docker Compose.

## 📋 Prérequis

- Docker Desktop installé
- Docker Compose (inclus avec Docker Desktop)
- 8GB de RAM minimum recommandée

## 🚀 Démarrage rapide

```bash
# Cloner le repository
git clone https://github.com/konateelhadjiibrahim9-rgb/gestion_ctock.git
cd gestion_ctock

# Lancer tous les services
docker-compose up -d

# Arrêter les services
docker-compose down

# Voir les logs
docker-compose logs -f
```

## 🏗️ Architecture Docker

### Services

1. **MySQL** (Base de données)
   - Image: mysql:8.0
   - Port: 3306
   - Volume persistant pour les données
   - Healthcheck automatique

2. **Backend** (API Node.js)
   - Build depuis Dockerfile local
   - Port: 3000
   - Dépend de MySQL
   - Volume pour les uploads
   - Healthcheck automatique

3. **Frontend** (Nginx)
   - Image: nginx:alpine
   - Port: 80
   - Sert les fichiers statiques
   - Proxy vers l'API backend
   - Proxy vers les images uploadées

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine :

```env
DB_HOST=mysql
DB_USER=gestion_user
DB_PASSWORD=gestion_pass
DB_NAME=gestion_stock
PORT=3000
NODE_ENV=production
```

### Ports utilisés

- **80**: Frontend (nginx)
- **3000**: Backend API
- **3306**: MySQL

## 📁 Structure des volumes

- `mysql_data`: Données persistantes MySQL
- `backend/uploads`: Images uploadées

## 🛠️ Commandes utiles

```bash
# Rebuild et relancer les conteneurs
docker-compose up -d --build

# Voir l'état des conteneurs
docker-compose ps

# Entrer dans un conteneur
docker-compose exec backend bash
docker-compose exec mysql mysql -u gestion_user -p

# Voir les logs d'un service spécifique
docker-compose logs backend
docker-compose logs mysql
docker-compose logs frontend

# Nettoyer tout (arrêter et supprimer conteneurs, réseaux, volumes)
docker-compose down -v
```

## 🔍 Dépannage

### Le conteneur backend ne démarre pas

```bash
# Voir les logs
docker-compose logs backend

# Vérifier si MySQL est prêt
docker-compose ps mysql
```

### Problème de connexion à la base de données

```bash
# Vérifier que MySQL est opérationnel
docker-compose exec mysql mysqladmin ping -h localhost

# Réinitialiser la base de données
docker-compose exec mysql mysql -u gestion_user -pgestion_pass gestion_stock < reset_db.sql
```

### Le frontend ne peut pas communiquer avec l'API

```bash
# Vérifier que le backend est accessible
curl http://localhost:3000/api

# Vérifier la configuration nginx
docker-compose logs frontend
```

## 🚀 Déploiement en production

### Variables d'environnement de production

```env
DB_HOST=mysql
DB_USER=prod_user
DB_PASSWORD=${MYSQL_PASSWORD}
DB_NAME=gestion_stock
PORT=3000
NODE_ENV=production
```

### Sécurité en production

1. Changer les mots de passe par défaut
2. Utiliser des secrets Docker
3. Configurer SSL/TLS pour nginx
4. Limiter les ressources des conteneurs
5. Utiliser des réseaux privés

## 📊 Monitoring

### Métriques disponibles

- Healthchecks automatiques pour MySQL et Backend
- Logs structurés via docker-compose logs
- Monitoring des ressources via Docker Desktop

## 🔄 Mise à jour

```bash
# Arrêter les services
docker-compose down

# Mettre à jour le code
git pull

# Rebuild et relancer
docker-compose up -d --build
```

## 🧪 Tests

```bash
# Tester l'API
curl http://localhost:3000/api/produits

# Tester le frontend
curl http://localhost:80

# Vérifier l'état des services
docker-compose ps
```