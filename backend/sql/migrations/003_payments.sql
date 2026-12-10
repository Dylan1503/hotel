-- Payment transactions, one row per attempt (a reservation can have several
-- if a first attempt fails and the client retries).
CREATE TABLE IF NOT EXISTS payments (
    id SERIAL PRIMARY KEY,
    reservation_id INTEGER NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
    transaction_id VARCHAR(64) UNIQUE NOT NULL,
    provider VARCHAR(30) NOT NULL DEFAULT 'cinetpay',
    channel VARCHAR(30),
    amount INTEGER NOT NULL,
    currency VARCHAR(8) NOT NULL DEFAULT 'MGA',
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    provider_reference VARCHAR(100),
    payment_url TEXT,
    raw_response JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payments_reservation ON payments(reservation_id);
CREATE INDEX IF NOT EXISTS idx_payments_transaction ON payments(transaction_id);
