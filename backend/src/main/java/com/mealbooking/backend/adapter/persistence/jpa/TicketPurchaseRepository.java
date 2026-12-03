package com.mealbooking.backend.adapter.persistence.jpa;

import com.mealbooking.backend.application.port.out.TicketPurchaseStore;
import com.mealbooking.backend.domain.enums.PurchaseStatus;
import com.mealbooking.backend.domain.model.TicketPurchase;
import jakarta.persistence.LockModeType;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TicketPurchaseRepository extends JpaRepository<TicketPurchase, Long>, TicketPurchaseStore {
    List<TicketPurchase> findByRequesterIdOrderByCreatedAtDesc(Long requesterId);
    List<TicketPurchase> findAllByOrderByCreatedAtDesc();

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from TicketPurchase p where p.id = :id")
    Optional<TicketPurchase> findForUpdate(@Param("id") Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        select p from TicketPurchase p
        where p.status = :status and p.mealDate <= :today
          and p.requester.id = coalesce(:requesterId, p.requester.id)
        order by p.id
        """)
    List<TicketPurchase> findDueForUpdate(@Param("requesterId") Long requesterId, @Param("today") LocalDate today,
            @Param("status") PurchaseStatus status);
}
