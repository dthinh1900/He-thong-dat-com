package com.mealbooking.backend.adapter.logging;

import java.time.OffsetDateTime;
import java.util.UUID;
import java.util.concurrent.RejectedExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.core.task.TaskExecutor;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class OperationalLogStore {
    private static final Logger log = LoggerFactory.getLogger(OperationalLogStore.class);
    private final JdbcTemplate jdbc;
    private final TaskExecutor executor;

    public OperationalLogStore(JdbcTemplate jdbc, @Qualifier("operationalLogExecutor") TaskExecutor executor) {
        this.jdbc = jdbc;
        this.executor = executor;
    }

    public void api(UUID requestId, OffsetDateTime startedAt, String method, String route, int status, long durationMs) {
        write("requestId", requestId, () -> jdbc.update("""
            INSERT INTO api_request_logs (request_id, started_at, method, route, status_code, duration_ms)
            VALUES (?, ?, ?, ?, ?, ?)
            """, requestId, startedAt, method, route, status, durationMs));
    }

    public void job(UUID runId, OffsetDateTime startedAt, String name, long durationMs,
                    Integer affectedCount, String errorType) {
        String status = errorType == null ? "SUCCESS" : "FAILED";
        write("jobRunId", runId, () -> jdbc.update("""
            INSERT INTO scheduled_job_logs (run_id, started_at, job_name, duration_ms, status, affected_count, error_type)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """, runId, startedAt, name, durationMs, status, affectedCount, errorType));
    }

    private void write(String idField, UUID id, Runnable insert) {
        try {
            executor.execute(() -> {
                try {
                    insert.run();
                } catch (DataAccessException failure) {
                    log.warn("Could not persist operational log {}={} errorType={}", idField, id,
                        failure.getClass().getName());
                }
            });
        } catch (RejectedExecutionException failure) {
            log.warn("Operational log queue unavailable {}={}", idField, id);
        }
    }
}
