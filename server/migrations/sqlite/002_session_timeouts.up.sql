ALTER TABLE sessions ADD COLUMN remember_me INTEGER NOT NULL DEFAULT 0 CHECK (remember_me IN (0, 1));
ALTER TABLE sessions ADD COLUMN last_active_at TEXT;
UPDATE sessions SET last_active_at = created_at WHERE last_active_at IS NULL;
