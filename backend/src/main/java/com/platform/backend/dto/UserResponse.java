package com.platform.backend.dto;

import com.platform.backend.entity.User;

import java.time.LocalDateTime;

public record UserResponse(
    Long id,
    String name,
    String email,
    String role,
    String profileImage,
    LocalDateTime createdAt
) {
    public static UserResponse from(User user) {
        return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole().name(),
            user.getProfileImage(),
            user.getCreatedAt()
        );
    }
}

