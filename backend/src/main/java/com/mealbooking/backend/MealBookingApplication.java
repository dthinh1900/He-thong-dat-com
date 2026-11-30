package com.mealbooking.backend;

import com.mealbooking.backend.config.LocalDatabaseBootstrap;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class MealBookingApplication {
    public static void main(String[] args) {
        SpringApplication application = new SpringApplication(MealBookingApplication.class);
        application.addInitializers(new LocalDatabaseBootstrap());
        application.run(args);
    }
}
