package com.platform.backend.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingRequest(
    Long mentorId,
    LocalDate sessionDate,
    LocalTime sessionTime,
    String message
) {}