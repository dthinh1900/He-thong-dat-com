package com.mealbooking.backend.application.port.out;

import com.mealbooking.backend.domain.enums.PurchaseStatus;
import com.mealbooking.backend.domain.model.TicketPurchase;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TicketPurchaseStore {
    List<TicketPurchase> findByRequesterIdOrderByCreatedAtDesc(Long requesterId);

    List<TicketPurchase> findAllByOrderByCreatedAtDesc();

    Optional<TicketPurchase> findForUpdate(Long id);

    List<TicketPurchase> findDueForUpdate(Long requesterId, LocalDate today, PurchaseStatus status);

    <S extends TicketPurchase> S save(S purchase);
}
