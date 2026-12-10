-- Coordonnées de contact affichées sur le site public (footer, page
-- localisation), modifiables depuis l'admin au lieu d'être codées en dur.
ALTER TABLE hotel_config ADD COLUMN IF NOT EXISTS email VARCHAR(150);
ALTER TABLE hotel_config ADD COLUMN IF NOT EXISTS telephone VARCHAR(30);

-- Il ne doit exister qu'une seule ligne de configuration : on en crée une
-- par défaut si la table est vide, pour que le site ait toujours quelque
-- chose à afficher avant la première édition par l'admin.
INSERT INTO hotel_config (nom, adresse, latitude, longitude, email, telephone)
SELECT 'Clos des Rêves', '123 Rue de l''Hôtel, Isoraka, Antananarivo 101, Madagascar', -18.9136, 47.5361, 'contact@closdesreves.com', '+261 34 00 000 00'
WHERE NOT EXISTS (SELECT 1 FROM hotel_config);
