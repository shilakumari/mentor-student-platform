package com.platform.backend.service;

import com.platform.backend.dto.UserResponse;
import com.platform.backend.entity.User;
import com.platform.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new RuntimeException("User not found")
            );

        return UserResponse.from(user);
    }

    public List<UserResponse> getMentors() {
        return userRepository.findAllByRole(User.Role.MENTOR)
            .stream()
            .map(UserResponse::from)
            .toList();
    }

    public List<UserResponse> getStudents() {
        return userRepository.findAllByRole(User.Role.STUDENT)
            .stream()
            .map(UserResponse::from)
            .toList();
    }

    public UserResponse getMentorById(Long id) {
        User mentor = userRepository.findById(id)
            .filter(user -> user.getRole() == User.Role.MENTOR)
            .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                org.springframework.http.HttpStatus.NOT_FOUND, "Mentor not found"));

        return UserResponse.from(mentor);
    }
    
}

