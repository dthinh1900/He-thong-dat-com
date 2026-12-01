package com.mealbooking.backend.application.usecase;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import com.mealbooking.backend.application.model.AdminCommands.PriceInput;
import com.mealbooking.backend.application.port.in.MealRegistrations;
import com.mealbooking.backend.application.port.out.AdminMealData;
import com.mealbooking.backend.application.port.out.MealPriceStore;
import com.mealbooking.backend.application.port.out.UserStore;
import com.mealbooking.backend.domain.enums.TicketType;
import com.mealbooking.backend.domain.error.BusinessException;
import com.mealbooking.backend.domain.model.MealPrice;
import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.junit.jupiter.api.Test;

class AdminMealServiceTest {
    private final AdminMealData data = mock(AdminMealData.class);
    private final MealPriceStore prices = mock(MealPriceStore.class);

    @Test
    void rejectsTodayAndEarlierInVietnam() {
        var service = serviceAt("2026-12-01T16:59:59Z");
        for (String date : List.of("2026-11-30", "2026-12-01")) {
            assertThatThrownBy(() -> service.addPrice(priceFrom(date), 1L))
                .isInstanceOfSatisfying(BusinessException.class,
                    error -> assertThat(error.rejection()).isEqualTo(BusinessException.Rejection.INVALID_INPUT));
        }
        verifyNoInteractions(prices);
    }

    @Test
    void earliestDateMovesAtMidnightAndLaterDatesAreAccepted() {
        var service = serviceAt("2026-12-01T17:00:00Z");
        assertThatThrownBy(() -> service.addPrice(priceFrom("2026-12-02"), 1L))
            .isInstanceOf(BusinessException.class);
        when(prices.saveAndFlush(any(MealPrice.class))).thenAnswer(call -> {
            MealPrice price = call.getArgument(0);
            price.setId(17L);
            return price;
        });

        var firstAllowed = service.addPrice(priceFrom("2026-12-03"), 1L);
        var later = service.addPrice(priceFrom("2026-12-07"), 1L);

        assertThat(firstAllowed.effectiveFrom()).isEqualTo(LocalDate.of(2026, 12, 3));
        assertThat(later.effectiveFrom()).isEqualTo(LocalDate.of(2026, 12, 7));
        verify(data, times(2)).updateBillableTicketPrices(17L);
    }

    private AdminMealService serviceAt(String instant) {
        var clock = Clock.fixed(Instant.parse(instant), ZoneId.of("Asia/Ho_Chi_Minh"));
        return new AdminMealService(data, clock, mock(RegistrationPolicy.class), mock(MealRegistrations.class),
            prices, mock(UserStore.class));
    }

    private static PriceInput priceFrom(String date) {
        return new PriceInput(TicketType.NORMAL, new BigDecimal("50000"), LocalDate.parse(date));
    }
}
