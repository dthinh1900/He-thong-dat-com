package com.mealbooking.backend.adapter.scheduling;

import com.mealbooking.backend.application.port.in.TicketOperations;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class TicketExchangeExpiryScheduler {
    private static final Logger log = LoggerFactory.getLogger(TicketExchangeExpiryScheduler.class);
    private final TicketOperations operations;

    public TicketExchangeExpiryScheduler(TicketOperations operations) {
        this.operations = operations;
    }

    @Scheduled(cron = "0 * * * * *", zone = "Asia/Ho_Chi_Minh")
    public void expireElapsedSales() {
        int count = operations.expireElapsedSales();
        if (count > 0) log.info("Expired {} remaining ticket sale(s)", count);
    }
}
