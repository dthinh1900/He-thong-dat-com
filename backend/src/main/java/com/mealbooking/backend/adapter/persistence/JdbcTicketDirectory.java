package com.mealbooking.backend.adapter.persistence;

import com.mealbooking.backend.application.port.out.TicketDirectory;
import com.mealbooking.backend.dto.response.TicketResponses.*;
import com.mealbooking.backend.domain.enums.AuditAction;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class JdbcTicketDirectory implements TicketDirectory {
    private final JdbcTemplate jdbc;

    public JdbcTicketDirectory(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public List<RosterRow> rosterRows(LocalDate from, LocalDate to, Long departmentId, boolean includeBilledInactive) {
        long department = departmentId == null ? -1L : departmentId;
        return jdbc.query("""
            with orders as (
                select owner_id, count(*) quantity, sum(price) amount,
                    count(*) filter (where ticket_type = 'NORMAL') normal_count,
                    count(*) filter (where ticket_type = 'SPECIAL') special_count
                from meal_tickets
                where meal_date between ? and ? and status in ('AVAILABLE', 'LISTED_FOR_EXCHANGE', 'USED')
                group by owner_id
            )
            select u.id, u.full_name, d.id department_id, d.name department_name,
                coalesce(orders.quantity, 0) quantity, coalesce(orders.amount, 0) amount,
                coalesce(orders.normal_count, 0) normal_count, coalesce(orders.special_count, 0) special_count
            from users u join departments d on d.id = u.department_id left join orders on orders.owner_id = u.id
            where (? = -1 or d.id = ?) and (u.active or (? and orders.owner_id is not null))
            order by d.name, d.id, u.full_name, u.id
            """, (rs, index) -> new RosterRow(rs.getLong("id"), rs.getString("full_name"),
                rs.getLong("department_id"), rs.getString("department_name"), rs.getLong("normal_count"),
                rs.getLong("special_count"), rs.getLong("quantity"), rs.getBigDecimal("amount")),
            from, to, department, department, includeBilledInactive);
    }

    public List<ExchangeAuditRow> exchangeAudit() {
        return jdbc.query("""
            select a.id, a.action, a.actor_id, coalesce(u.full_name, 'Hệ thống') full_name,
                a.description, a.created_at, a.ticket_id, a.transaction_id
            from audit_logs a left join users u on u.id = a.actor_id
            where a.action in ('CREATE_EXCHANGE', 'COMPLETE_EXCHANGE', 'CANCEL_EXCHANGE')
            order by a.created_at desc, a.id desc
            """, (rs, index) -> new ExchangeAuditRow(rs.getLong("id"), AuditAction.valueOf(rs.getString("action")),
                rs.getObject("actor_id", Long.class), rs.getString("full_name"), rs.getString("description"),
                rs.getObject("created_at", LocalDateTime.class), rs.getObject("ticket_id", Long.class),
                rs.getObject("transaction_id", Long.class)));
    }
}
