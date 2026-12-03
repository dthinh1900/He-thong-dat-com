package com.mealbooking.backend.application.port.in;

import com.mealbooking.backend.dto.response.TicketResponses.DepartmentChoice;
import com.mealbooking.backend.dto.response.TicketResponses.DepartmentRoster;
import com.mealbooking.backend.dto.response.TicketResponses.EmployeeHistory;
import com.mealbooking.backend.dto.response.TicketResponses.ExchangeAuditRow;
import com.mealbooking.backend.dto.response.TicketResponses.Roster;
import java.time.LocalDate;
import java.util.List;

public interface TicketQueries {
    List<DepartmentChoice> departments(Long actorId);

    DepartmentRoster ownRoster(Long actorId, LocalDate date, Long requestedDepartment);

    Roster adminRoster(LocalDate from, LocalDate to, Long departmentId);

    EmployeeHistory employeeHistory(Long id, int month, int year);

    List<ExchangeAuditRow> exchangeAudit();
}
