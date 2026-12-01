package com.mealbooking.backend.application.port.in;

import com.mealbooking.backend.dto.response.TicketResponses.DepartmentChoice;
import com.mealbooking.backend.dto.response.TicketResponses.EmployeeHistory;
import com.mealbooking.backend.dto.response.TicketResponses.ExchangeAuditRow;
import com.mealbooking.backend.dto.response.TicketResponses.Roster;
import java.time.LocalDate;
import java.util.List;

public interface TicketQueries {
    List<DepartmentChoice> departments();

    Roster roster(LocalDate date, Long departmentId);

    EmployeeHistory employeeHistory(Long id, int month, int year);

    List<ExchangeAuditRow> exchangeAudit();
}
