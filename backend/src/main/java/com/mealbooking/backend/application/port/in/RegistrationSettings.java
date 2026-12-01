package com.mealbooking.backend.application.port.in;

import com.mealbooking.backend.dto.response.AdminResponses.Settings;

public interface RegistrationSettings {
    Settings settings();

    void update(Settings settings);
}
