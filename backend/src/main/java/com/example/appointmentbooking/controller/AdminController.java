package com.example.appointmentbooking.controller;

import com.example.appointmentbooking.model.Appointment;
import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.service.AppointmentService;
import com.example.appointmentbooking.service.SlotService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AppointmentService appointmentService;
    private final SlotService slotService;

    public AdminController(AppointmentService appointmentService, SlotService slotService) {
        this.appointmentService = appointmentService;
        this.slotService = slotService;
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @PostMapping("/slots")
    public ResponseEntity<Slot> createSlot(@RequestBody Slot slot) {
        return ResponseEntity.ok(slotService.addSlot(slot));
    }

    @DeleteMapping("/slots/{slotId}")
    public ResponseEntity<?> deleteSlot(@PathVariable Long slotId) {
        slotService.removeSlot(slotId);
        return ResponseEntity.ok().build();
    }
}
