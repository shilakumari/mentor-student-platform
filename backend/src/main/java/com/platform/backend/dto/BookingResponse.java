
package com.platform.backend.dto;

import com.platform.backend.entity.Booking;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

public record BookingResponse(
    Long id,
    Long studentId,
    String studentName,
    Long mentorId,
    String mentorName,
    LocalDate sessionDate,
    LocalTime sessionTime,
    String message,
    String status,
    LocalDateTime createdAt
) {
    public static BookingResponse from(
        Booking booking,
        String studentName,
        String mentorName
    ) {
        return new BookingResponse(
            booking.getId(),
            booking.getStudentId(),
            studentName,
            booking.getMentorId(),
            mentorName,
            booking.getSessionDate(),
            booking.getSessionTime(),
            booking.getMessage(),
            booking.getStatus(),
            booking.getCreatedAt()
        );
    }
}