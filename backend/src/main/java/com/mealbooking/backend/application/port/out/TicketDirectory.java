package com.mealbooking.backend.application.port.out;

import com.mealbooking.backend.dto.response.TicketResponses.DepartmentChoice;
import com.mealbooking.backend.dto.response.TicketResponses.ExchangeAuditRow;
import com.mealbooking.backend.dto.response.TicketResponses.RosterRow;
import java.time.LocalDate;
import java.util.List;

public interface TicketDirectory {
    List<DepartmentChoice> departments();

    List<RosterRow> rosterRows(LocalDate date, Long departmentId);

    List<ExchangeAuditRow> exchangeAudit();
}
