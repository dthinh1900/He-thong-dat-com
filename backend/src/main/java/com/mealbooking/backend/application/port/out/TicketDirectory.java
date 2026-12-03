package com.mealbooking.backend.application.port.out;

import com.mealbooking.backend.dto.response.TicketResponses.ExchangeAuditRow;
import com.mealbooking.backend.dto.response.TicketResponses.RosterRow;
import java.time.LocalDate;
import java.util.List;

public interface TicketDirectory {
    List<RosterRow> rosterRows(LocalDate from, LocalDate to, Long departmentId, boolean includeBilledInactive);

    List<ExchangeAuditRow> exchangeAudit();
}
