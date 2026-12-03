package com.mealbooking.backend.controller;

import com.mealbooking.backend.dto.response.TicketResponses.*;
import com.mealbooking.backend.application.port.in.TicketQueries;
import com.mealbooking.backend.security.UserPrincipal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/departments")
public class DepartmentLookupController {
    private final TicketQueries lookup;

    public DepartmentLookupController(TicketQueries lookup) {
        this.lookup = lookup;
    }

    @GetMapping
    public List<DepartmentChoice> departments(@AuthenticationPrincipal UserPrincipal actor) {
        return lookup.departments(actor.user().getId());
    }

    @GetMapping("/roster")
    public DepartmentRoster roster(@RequestParam LocalDate date, @RequestParam(required = false) Long departmentId,
                                   @AuthenticationPrincipal UserPrincipal actor) {
        return lookup.ownRoster(actor.user().getId(), date, departmentId);
    }
}
