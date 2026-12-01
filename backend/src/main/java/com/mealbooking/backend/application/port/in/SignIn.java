package com.mealbooking.backend.application.port.in;

import com.mealbooking.backend.dto.response.LoginResponse;

public interface SignIn {
    LoginResponse login(String username, String password);
}
