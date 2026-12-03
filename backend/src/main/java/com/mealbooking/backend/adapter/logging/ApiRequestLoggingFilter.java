package com.mealbooking.backend.adapter.logging;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.slf4j.event.Level;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.servlet.HandlerMapping;

public class ApiRequestLoggingFilter extends OncePerRequestFilter {
    public static final String REQUEST_ID_HEADER = "X-Request-Id";
    private static final Logger log = LoggerFactory.getLogger(ApiRequestLoggingFilter.class);
    private static final Set<String> METHODS = Set.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE");
    private final OperationalLogStore store;

    public ApiRequestLoggingFilter(OperationalLogStore store) {
        this.store = store;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        var requestId = UUID.randomUUID();
        var startedAt = OffsetDateTime.now(ZoneOffset.UTC);
        long startNanos = System.nanoTime();
        response.setHeader(REQUEST_ID_HEADER, requestId.toString());

        boolean failed = false;
        try (var ignored = MDC.putCloseable("requestId", requestId.toString())) {
            try {
                chain.doFilter(request, response);
            } catch (ServletException | IOException | RuntimeException failure) {
                failed = true;
                log.error("API request terminated errorType={}", failure.getClass().getName());
                throw failure;
            } finally {
                int status = failed && !response.isCommitted() ? 500 : response.getStatus();
                long durationMs = TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - startNanos);
                String method = METHODS.contains(request.getMethod()) ? request.getMethod() : "OTHER";
                String route = routePattern(request);
                Level level = status >= 500 ? Level.ERROR : status >= 400 ? Level.WARN : Level.INFO;
                log.atLevel(level).log("API method={} route={} status={} durationMs={}", method, route, status, durationMs);
                store.api(requestId, startedAt, method, route, status, durationMs);
            }
        }
    }

    private String routePattern(HttpServletRequest request) {
        Object pattern = request.getAttribute(HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE);
        if (pattern instanceof String route) {
            return route;
        }
        String admin = request.getContextPath() + "/api/admin";
        String uri = request.getRequestURI();
        return uri.equals(admin) || uri.startsWith(admin + "/") ? "/api/admin/**" : "/api/**";
    }
}
