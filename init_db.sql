-- Script d'initialisation de la base de données gestion_stock pour Docker
-- Ce script crée toutes les tables et initialise les données

-- Création de la base de données si elle n'existe pas
CREATE DATABASE IF NOT EXISTS gestion_stock CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gestion_stock;

-- Table categories
CREATE TABLE IF NOT EXISTS categories (
    id_categorie INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table marques
CREATE TABLE IF NOT EXISTS marques (
    id_marque INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table produits
CREATE TABLE IF NOT EXISTS produits (
    id_produit INT AUTO_INCREMENT PRIMARY KEY,
    code_produit VARCHAR(50) UNIQUE NOT NULL,
    nom VARCHAR(255) NOT NULL,
    description LONGTEXT,
    id_categorie INT,
    id_marque INT,
    image_url VARCHAR(500),
    images_galerie JSON,
    prix_achat DECIMAL(10, 2) DEFAULT 0.00,
    prix_vente DECIMAL(10, 2) DEFAULT 0.00,
    seuil_alerte INT DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_categorie) REFERENCES categories(id_categorie) ON DELETE SET NULL,
    FOREIGN KEY (id_marque) REFERENCES marques(id_marque) ON DELETE SET NULL,
    INDEX idx_code_produit (code_produit),
    INDEX idx_nom (nom)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table exemplaires
CREATE TABLE IF NOT EXISTS exemplaires (
    id_exemplaire INT AUTO_INCREMENT PRIMARY KEY,
    num_serie VARCHAR(100) UNIQUE NOT NULL,
    id_produit INT NOT NULL,
    statut ENUM('En stock', 'Vendu', 'En réparation', 'Hors service') DEFAULT 'En stock',
    etat_physique VARCHAR(50) DEFAULT 'Neuf',
    date_entree TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_sortie TIMESTAMP NULL,
    prix_vente_reel DECIMAL(10, 2) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_produit) REFERENCES produits(id_produit) ON DELETE CASCADE,
    INDEX idx_num_serie (num_serie),
    INDEX idx_statut (statut),
    INDEX idx_id_produit (id_produit)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table mouvements_stock
CREATE TABLE IF NOT EXISTS mouvements_stock (
    id_mouvement INT AUTO_INCREMENT PRIMARY KEY,
    id_exemplaire INT NOT NULL,
    type_mouvement VARCHAR(50) NOT NULL,
    quantite INT DEFAULT 1,
    date_mouvement TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    commentaire TEXT,
    prix_unitaire DECIMAL(10, 2) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_exemplaire) REFERENCES exemplaires(id_exemplaire) ON DELETE CASCADE,
    INDEX idx_type_mouvement (type_mouvement),
    INDEX idx_date_mouvement (date_mouvement),
    INDEX idx_id_exemplaire (id_exemplaire)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Données initiales de catégories
INSERT INTO categories (nom, description) VALUES
('Portables', 'Ordinateurs portables'),
('Bureaux', 'Ordinateurs de bureau'),
('Tablettes', 'Tablettes tactiles'),
('Accessoires', 'Accessoires informatiques')
ON DUPLICATE KEY UPDATE nom=nom;

-- Données initiales de marques
INSERT INTO marques (nom, description) VALUES
('Dell', 'Ordinateurs Dell'),
('HP', 'Ordinateurs Hewlett-Packard'),
('Lenovo', 'Ordinateurs Lenovo'),
('Apple', 'Ordinateurs Apple'),
('Asus', 'Ordinateurs Asus')
ON DUPLICATE KEY UPDATE nom=nom;

-- Message de confirmation
SELECT 'Base de données gestion_stock initialisée avec succès !' as message;