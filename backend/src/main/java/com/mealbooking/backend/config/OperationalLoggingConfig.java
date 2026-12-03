package com.mealbooking.backend.config;

import com.mealbooking.backend.adapter.logging.ApiRequestLoggingFilter;
import com.mealbooking.backend.adapter.logging.OperationalLogStore;
import jakarta.servlet.DispatcherType;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

@Configuration(proxyBeanMethods = false)
class OperationalLoggingConfig {
    @Bean
    FilterRegistrationBean<ApiRequestLoggingFilter> apiRequestLoggingFilter(OperationalLogStore store) {
        var registration = new FilterRegistrationBean<>(new ApiRequestLoggingFilter(store));
        registration.addUrlPatterns("/api/*");
        registration.setDispatcherTypes(DispatcherType.REQUEST);
        registration.setOrder(Ordered.HIGHEST_PRECEDENCE + 10);
        return registration;
    }

    @Bean(defaultCandidate = false)
    ThreadPoolTaskExecutor operationalLogExecutor() {
        var executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(1);
        executor.setMaxPoolSize(1);
        executor.setQueueCapacity(1024);
        executor.setThreadNamePrefix("operational-log-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(5);
        return executor;
    }
}
