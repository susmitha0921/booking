package com.example.appointmentbooking.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "slots")
public class Slot {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private LocalDate date;
    private LocalTime time;
    
    @Enumerated(EnumType.STRING)
    private SlotStatus availability = SlotStatus.AVAILABLE;

    public Slot() {}

    public Slot(LocalDate date, LocalTime time, SlotStatus availability) {
        this.date = date;
        this.time = time;
        this.availability = availability;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public LocalTime getTime() { return time; }
    public void setTime(LocalTime time) { this.time = time; }
    public SlotStatus getAvailability() { return availability; }
    public void setAvailability(SlotStatus availability) { this.availability = availability; }
}
