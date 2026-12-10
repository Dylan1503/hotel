-- Intégration directe MVola / Orange Money / Airtel Money (en plus de Papi,
-- désormais réservé à la carte) : on garde le numéro utilisé pour la
-- demande de paiement mobile money, utile pour le support/rapprochement.
ALTER TABLE payments ADD COLUMN IF NOT EXISTS payer_phone VARCHAR(30);
