-- Tracks payment state separately from the booking status (statut),
-- and freezes the amount owed at booking time so later room price
-- changes never retroactively alter an existing reservation's total.
ALTER TABLE reservations ADD COLUMN IF NOT EXISTS payment_status VARCHAR(20) NOT NULL DEFAULT 'non_paye';
ALTER TABLE reservations ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT NOW();

-- Backfill montant for any legacy rows left NULL by the old insert path.
UPDATE reservations r
SET montant = c.prix * GREATEST((r.date_fin - r.date_debut), 1)
FROM chambres c
WHERE r.chambre_id = c.id AND r.montant IS NULL;
