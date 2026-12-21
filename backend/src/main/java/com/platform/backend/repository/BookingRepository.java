package com.platform.backend.repository;

import com.platform.backend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findAllByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<Booking> findAllByMentorIdOrderByCreatedAtDesc(Long mentorId);
}