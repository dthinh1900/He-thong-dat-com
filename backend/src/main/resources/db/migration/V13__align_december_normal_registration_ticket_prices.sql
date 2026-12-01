-- Correct registration tickets for the 30 November 2026 normal rate.
UPDATE meal_tickets AS ticket
SET price = rate.price, meal_price_id = rate.id
FROM meal_registrations AS registration,
     meal_prices AS rate
WHERE ticket.registration_id = registration.id
    AND ticket.owner_id = registration.user_id
    AND ticket.status = 'AVAILABLE'
    AND ticket.ticket_type = 'NORMAL'
    AND ticket.price = 25000
    AND ticket.meal_date >= DATE '2026-12-01'
    AND rate.ticket_type = ticket.ticket_type
    AND rate.price = 30000
    AND rate.effective_from = DATE '2026-11-30'
    AND (rate.effective_to IS NULL OR rate.effective_to >= ticket.meal_date)
    AND NOT EXISTS (
        SELECT 1 FROM ticket_exchange_transactions AS transfer WHERE transfer.ticket_id = ticket.id
    );
