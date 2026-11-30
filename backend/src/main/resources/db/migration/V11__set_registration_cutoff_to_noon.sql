-- Move registration and withdrawal cutoffs to noon for the requested daily workflow.
-- Existing migration history remains unchanged; administrators can still adjust these values later.
UPDATE registration_settings
SET cutoff = TIME '12:00', cancel_deadline = TIME '12:00'
WHERE id = 1;
