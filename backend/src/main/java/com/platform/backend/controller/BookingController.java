
package com.platform.backend.controller;

import com.platform.backend.dto.BookingRequest;
import com.platform.backend.dto.BookingResponse;
import com.platform.backend.entity.Booking;
import com.platform.backend.entity.User;
import com.platform.backend.repository.BookingRepository;
import com.platform.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "User not found"
            ));
    }

    private BookingResponse toResponse(Booking booking) {
        User student = userRepository.findById(booking.getStudentId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Student not found"
            ));

        User mentor = userRepository.findById(booking.getMentorId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Mentor not found"
            ));

        return BookingResponse.from(
            booking,
            student.getName(),
            mentor.getName()
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse createBooking(
            @RequestBody BookingRequest request,
            Authentication authentication) {

        User student = getCurrentUser(authentication);

        if (student.getRole() != User.Role.STUDENT) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN, "Only students can book sessions"
            );
        }

        User mentor = userRepository.findById(request.mentorId())
            .filter(user -> user.getRole() == User.Role.MENTOR)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Mentor not found"
            ));

        if (request.sessionDate() == null || request.sessionTime() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Date and time are required"
            );
        }

        if (request.sessionDate().isBefore(java.time.LocalDate.now())) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Please select a future date"
            );
        }

        Booking booking = new Booking(
            student.getId(),
            mentor.getId(),
            request.sessionDate(),
            request.sessionTime(),
            request.message()
        );

        return toResponse(bookingRepository.save(booking));
    }

    @GetMapping("/student")
    public List<BookingResponse> getStudentBookings(
            Authentication authentication) {

        User student = getCurrentUser(authentication);

        if (student.getRole() != User.Role.STUDENT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        return bookingRepository
            .findAllByStudentIdOrderByCreatedAtDesc(student.getId())
            .stream()
            .map(this::toResponse)
            .toList();
    }

    @GetMapping("/mentor")
    public List<BookingResponse> getMentorBookings(
            Authentication authentication) {

        User mentor = getCurrentUser(authentication);

        if (mentor.getRole() != User.Role.MENTOR) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        return bookingRepository
            .findAllByMentorIdOrderByCreatedAtDesc(mentor.getId())
            .stream()
            .map(this::toResponse)
            .toList();
    }

    @PatchMapping("/{id}/status")
    public BookingResponse updateBookingStatus(
            @PathVariable Long id,
            @RequestBody StatusRequest request,
            Authentication authentication) {

        User mentor = getCurrentUser(authentication);

        if (mentor.getRole() != User.Role.MENTOR) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Booking not found"
            ));

        if (!booking.getMentorId().equals(mentor.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        if (request.status() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Status is required"
            );
        }

        String status = request.status().toUpperCase();

        if (!status.equals("ACCEPTED") && !status.equals("REJECTED")) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Invalid booking status"
            );
        }

        booking.setStatus(status);

        return toResponse(bookingRepository.save(booking));
    }

    public record StatusRequest(String status) {}
}