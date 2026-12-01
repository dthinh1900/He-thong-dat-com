package com.mealbooking.backend.dto.response;

public record LoginResponse(String token, String tokenType, UserResponse user) { }
