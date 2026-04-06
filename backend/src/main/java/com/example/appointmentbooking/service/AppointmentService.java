package com.example.appointmentbooking.service;

import com.example.appointmentbooking.dto.response.MessageResponse;
import com.example.appointmentbooking.model.Appointment;
import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.model.SlotStatus;
import com.example.appointmentbooking.model.Status;
import com.example.appointmentbooking.model.User;
import com.example.appointmentbooking.repository.AppointmentRepository;
import com.example.appointmentbooking.repository.SlotRepository;
import com.example.appointmentbooking.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AppointmentService {
    private final AppointmentRepository appointmentRepository;
    private final SlotRepository slotRepository;
    private final UserRepository userRepository;

    public AppointmentService(AppointmentRepository appointmentRepository, SlotRepository slotRepository, UserRepository userRepository) {
        this.appointmentRepository = appointmentRepository;
        this.slotRepository = slotRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public MessageResponse bookAppointment(Long slotId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Slot slot = slotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        if (slot.getAvailability() == SlotStatus.BOOKED) {
            return new MessageResponse("Error: Slot already booked.");
        }

        slot.setAvailability(SlotStatus.BOOKED);
        slotRepository.save(slot);

        Appointment appointment = new Appointment(user, slot.getDate(), slot.getTime(), Status.BOOKED);
        appointmentRepository.save(appointment);

        return new MessageResponse("Appointment booked successfully.");
    }

    @Transactional
    public MessageResponse cancelAppointment(Long appointmentId, String userEmail) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        appointment.setStatus(Status.CANCELLED);
        appointmentRepository.save(appointment);

        slotRepository.findByDateAndTime(appointment.getDate(), appointment.getTime())
                .ifPresent(slot -> {
                    slot.setAvailability(SlotStatus.AVAILABLE);
                    slotRepository.save(slot);
                });

        return new MessageResponse("Appointment cancelled successfully.");
    }

    public List<Appointment> getUserAppointments(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return appointmentRepository.findByUserOrderByDateDescTimeDesc(user);
    }
    
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAllByOrderByDateDescTimeDesc();
    }
}
