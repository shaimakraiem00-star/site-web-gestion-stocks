-- Script SQL pour ajouter des produits à la base de données
-- Exécution: docker exec -i postgres psql -U onlinebookstore -d postgres < insert_products.sql

-- Insertion de nouveaux produits
INSERT INTO products (nom_produit, description, prix_unitaire, quantite_stock, seuil_alerte, unite) VALUES
('Cahier A4 100 pages', 'Cahier à spirale, lignes', 3.50, 150, 20, 'pièce'),
('Stylo Bille Bleu', 'Stylo bille encre bleue', 0.80, 500, 50, 'pièce'),
('Gomme Blanche', 'Gomme blanche standard', 0.50, 200, 30, 'pièce'),
('Règle 30cm', 'Règle graduée en plastique', 1.20, 80, 15, 'pièce'),
('Classeur A4', 'Classeur 4 anneaux', 4.50, 60, 10, 'pièce'),
('Feuilles A4 500', 'Ramette papier blanc 80g', 5.00, 25, 5, 'ramette'),
('Ciseaux', 'Ciseaux bout rond', 2.80, 40, 10, 'pièce'),
('Colle Stick', 'Bâton de colle 20g', 1.50, 120, 20, 'pièce'),
('Surligneur Jaune', 'Surligneur fluo jaune', 1.20, 90, 15, 'pièce'),
('Trousse', 'Trousse en tissu', 6.00, 35, 8, 'pièce'),
('Calculatrice', 'Calculatrice scientifique', 15.00, 12, 5, 'pièce'),
('Agenda 2026', 'Agenda scolaire', 8.50, 45, 10, 'pièce'),
('Marqueur Noir', 'Marqueur permanent noir', 2.00, 75, 12, 'pièce'),
('Agrafeuse', 'Agrafeuse métal 20 feuilles', 7.50, 18, 5, 'pièce'),
('Boîte Agrafes', 'Boîte 1000 agrafes', 1.80, 100, 15, 'boîte');

-- Vérification des données insérées
SELECT COUNT(*) as "Nombre total de produits" FROM products;
SELECT * FROM products ORDER BY id DESC LIMIT 5;
