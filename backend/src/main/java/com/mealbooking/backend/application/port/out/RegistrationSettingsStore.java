package com.mealbooking.backend.application.port.out;

import com.mealbooking.backend.dto.response.AdminResponses.Settings;

public interface RegistrationSettingsStore {
    Settings read();

    void save(Settings settings);
}
