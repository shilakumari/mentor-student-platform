package com.platform.backend.controller;

import com.platform.backend.dto.UserResponse;
import com.platform.backend.service.UserService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // Get currently logged-in user
    @GetMapping("/me")
    public UserResponse getCurrentUser(Authentication authentication) {
        return userService.getCurrentUser(authentication.getName());
    }

    // Get all registered mentors
    @GetMapping("/mentors")
    public List<UserResponse> getMentors() {
        return userService.getMentors();
    }

    // Get all registered students
    @GetMapping("/students")
    public List<UserResponse> getStudents() {
        return userService.getStudents();
    }

    @GetMapping("/mentors/{id}")
    public UserResponse getMentorById(@PathVariable Long id) {
        return userService.getMentorById(id);
    }
    
}

