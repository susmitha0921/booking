package com.example.appointmentbooking.controller;

import com.example.appointmentbooking.model.Appointment;
import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.service.AppointmentService;
import com.example.appointmentbooking.service.SlotService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;
    private final SlotService slotService;

    public AppointmentController(AppointmentService appointmentService, SlotService slotService) {
        this.appointmentService = appointmentService;
        this.slotService = slotService;
    }

    @GetMapping("/slots")
    public ResponseEntity<List<Slot>> getAvailableSlots() {
        return ResponseEntity.ok(slotService.getAllAvailableSlots());
    }

    @PostMapping("/book/{slotId}")
    public ResponseEntity<?> bookAppointment(@PathVariable Long slotId, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(appointmentService.bookAppointment(slotId, email));
    }

    @PostMapping("/cancel/{appointmentId}")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long appointmentId, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(appointmentService.cancelAppointment(appointmentId, email));
    }

    @GetMapping("/my-appointments")
    public ResponseEntity<List<Appointment>> getMyAppointments(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(appointmentService.getUserAppointments(email));
    }
}
