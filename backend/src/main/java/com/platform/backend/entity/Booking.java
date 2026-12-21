package com.platform.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(name = "bookings")
@Getter
@Setter
@NoArgsConstructor
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long studentId;

    @Column(nullable = false)
    private Long mentorId;

    @Column(nullable = false)
    private LocalDate sessionDate;

    @Column(nullable = false)
    private LocalTime sessionTime;

    @Column(length = 1000)
    private String message;

    @Column(nullable = false)
    private String status = "PENDING";

    private LocalDateTime createdAt;

    public Booking(Long studentId, Long mentorId,
                   LocalDate sessionDate, LocalTime sessionTime,
                   String message) {
        this.studentId = studentId;
        this.mentorId = mentorId;
        this.sessionDate = sessionDate;
        this.sessionTime = sessionTime;
        this.message = message;
        this.status = "PENDING";
    }

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
