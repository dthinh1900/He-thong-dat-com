package com.mealbooking.backend.application.port.out;

import com.mealbooking.backend.dto.response.AdminResponses.Report;
import com.mealbooking.backend.dto.response.AdminReportDetail;
import java.time.LocalDate;

public interface MealReportReader {
    Report summarize(LocalDate start, LocalDate endExclusive);

    AdminReportDetail detail(LocalDate from, LocalDate to);
}
