package com.example.appointmentbooking.repository;

import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.model.SlotStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

public interface SlotRepository extends JpaRepository<Slot, Long> {
    List<Slot> findByDate(LocalDate date);
    List<Slot> findByAvailability(SlotStatus availability);
    Optional<Slot> findByDateAndTime(LocalDate date, LocalTime time);
}
