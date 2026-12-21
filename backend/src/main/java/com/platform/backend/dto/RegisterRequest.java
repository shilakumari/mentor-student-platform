package com.platform.backend.dto;

import com.platform.backend.entity.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
    @NotBlank
    String name,

    @NotBlank
    @Email
    String email,

    @NotBlank
    @Size(min = 8, message = "Password must contain at least 8 characters")
    String password,

    @NotNull
    User.Role role

){

}
