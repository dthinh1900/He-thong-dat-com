-- System generated exchange expiry events have no human actor.
ALTER TABLE audit_logs ALTER COLUMN actor_id DROP NOT NULL;
