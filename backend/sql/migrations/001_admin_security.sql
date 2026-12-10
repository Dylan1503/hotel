-- Adds brute-force lockout tracking to the admin table.
ALTER TABLE admin ADD COLUMN IF NOT EXISTS failed_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE admin ADD COLUMN IF NOT EXISTS locked_until TIMESTAMP NULL;
ALTER TABLE admin ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMP NULL;
