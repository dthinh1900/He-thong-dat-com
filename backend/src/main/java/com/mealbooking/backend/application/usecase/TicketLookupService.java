package com.mealbooking.backend.application.usecase;

import com.mealbooking.backend.application.port.out.TicketDirectory;
import com.mealbooking.backend.application.port.out.UserStore;
import com.mealbooking.backend.application.port.out.MealTicketStore;
import com.mealbooking.backend.application.port.in.TicketQueries;
import com.mealbooking.backend.dto.response.TicketResponses.*;
import com.mealbooking.backend.domain.enums.*;
import com.mealbooking.backend.domain.error.BusinessException;
import java.math.BigDecimal;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.List;

public class TicketLookupService implements TicketQueries {
    private final TicketDirectory directory;
    private final MealTicketStore tickets;
    private final UserStore users;
    private final RegistrationPolicy policy;

    public TicketLookupService(TicketDirectory directory, MealTicketStore tickets, UserStore users,
            RegistrationPolicy policy) {
        this.directory = directory;
        this.tickets = tickets;
        this.users = users;
        this.policy = policy;
    }

    @Override
    public List<DepartmentChoice> departments(Long actorId) {
        return List.of(actorDepartment(actorId));
    }

    @Override
    public DepartmentRoster ownRoster(Long actorId, LocalDate date, Long requestedDepartment) {
        var department = actorDepartment(actorId);
        if (requestedDepartment != null && !department.id().equals(requestedDepartment)) {
            throw BusinessException.forbidden("Chỉ được tra cứu phòng ban của bạn.");
        }
        var members = directory.rosterRows(date, date, department.id(), false).stream()
            .map(row -> new DepartmentMember(row.userId(), row.name(), row.quantity())).toList();
        return new DepartmentRoster(date, department.name(), members.stream().filter(row -> row.quantity() > 0).count(),
            members.stream().mapToLong(DepartmentMember::quantity).sum(), members);
    }

    @Override
    public Roster adminRoster(LocalDate from, LocalDate to, Long departmentId) {
        if (to.isBefore(from) || from.getYear() < 2000 || to.getYear() > 2200
                || ChronoUnit.DAYS.between(from, to) >= 31) {
            throw BusinessException.badRequest("Chọn khoảng ngày hợp lệ từ 1 đến 31 ngày.");
        }
        var rows = directory.rosterRows(from, to, departmentId, true);
        return new Roster(from, to, rows.stream().filter(row -> row.quantity() > 0).count(),
            rows.stream().mapToLong(RosterRow::quantity).sum(),
            rows.stream().map(RosterRow::totalAmount).reduce(BigDecimal.ZERO, BigDecimal::add), rows);
    }

    private DepartmentChoice actorDepartment(Long actorId) {
        var department = users.findById(actorId)
            .orElseThrow(() -> BusinessException.notFound("Không tìm thấy nhân viên.")).getDepartment();
        return new DepartmentChoice(department.getId(), department.getName());
    }

    @Override
    public EmployeeHistory employeeHistory(Long id, int month, int year) {
        if (month < 1 || month > 12 || year < 2000 || year > 2200) {
            throw BusinessException.badRequest("Tháng hoặc năm không hợp lệ.");
        }
        if (!users.existsById(id)) throw BusinessException.notFound("Không tìm thấy nhân viên.");
        var range = YearMonth.of(year, month);
        var rows = tickets.findByOwnerIdAndMealDateBetweenOrderByMealDate(id, range.atDay(1), range.atEndOfMonth());
        var billable = rows.stream().filter(t -> t.getStatus().isBillable()).toList();
        var total = billable.stream().map(t -> t.getPrice()).reduce(BigDecimal.ZERO, BigDecimal::add);
        var settings = policy.settings();
        var history = rows.stream().map(ticket -> {
            boolean removable = ticket.getStatus() == TicketStatus.AVAILABLE
                && policy.adminCancellationLock(ticket.getMealDate()) == null;
            return new EmployeeTicket(ticket.getId(), ticket.getMealDate(), ticket.getTicketType(), ticket.getPrice(),
                ticket.getStatus(), removable, removable && policy.canWithdraw(ticket, settings));
        }).toList();
        return new EmployeeHistory(id, month, year, billable.size(), total, history);
    }

    @Override
    public List<ExchangeAuditRow> exchangeAudit() { return directory.exchangeAudit(); }
}
