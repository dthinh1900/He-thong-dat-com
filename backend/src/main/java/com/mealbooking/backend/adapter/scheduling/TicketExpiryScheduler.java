package com.mealbooking.backend.adapter.scheduling;

import com.mealbooking.backend.adapter.logging.OperationalLogStore;
import com.mealbooking.backend.application.port.in.TicketOperations;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import java.util.function.IntSupplier;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class TicketExpiryScheduler {
    private static final Logger log = LoggerFactory.getLogger(TicketExpiryScheduler.class);
    private final TicketOperations operations;
    private final OperationalLogStore logs;

    public TicketExpiryScheduler(TicketOperations operations, OperationalLogStore logs) {
        this.operations = operations;
        this.logs = logs;
    }

    @Scheduled(cron = "0 * * * * *", zone = "Asia/Ho_Chi_Minh")
    public void expireElapsedSales() {
        run("ticket-exchange-expiry", operations::expireElapsedSales);
    }

    @Scheduled(cron = "0 * * * * *", zone = "Asia/Ho_Chi_Minh")
    public void expireOverduePurchases() {
        run("ticket-purchase-expiry", operations::expireOverduePurchases);
    }

    private void run(String jobName, IntSupplier expire) {
        var runId = UUID.randomUUID();
        var startedAt = OffsetDateTime.now(ZoneOffset.UTC);
        long startNanos = System.nanoTime();
        try (var ignored = MDC.putCloseable("jobRunId", runId.toString())) {
            Integer affectedCount = null;
            String errorType = null;
            try {
                affectedCount = expire.getAsInt();
            } catch (RuntimeException failure) {
                errorType = failure.getClass().getName();
            }

            long durationMs = TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - startNanos);
            if (errorType == null) {
                log.info("Job name={} status=SUCCESS affectedCount={} durationMs={}", jobName, affectedCount, durationMs);
            } else {
                log.error("Job name={} status=FAILED errorType={} durationMs={}", jobName, errorType, durationMs);
            }
            logs.job(runId, startedAt, jobName, durationMs, affectedCount, errorType);
        }
    }
}
