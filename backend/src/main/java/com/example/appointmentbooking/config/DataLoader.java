package com.example.appointmentbooking.config;

import com.example.appointmentbooking.model.Role;
import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.model.SlotStatus;
import com.example.appointmentbooking.model.User;
import com.example.appointmentbooking.repository.SlotRepository;
import com.example.appointmentbooking.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;

@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SlotRepository slotRepository;
    private final PasswordEncoder passwordEncoder;

    public DataLoader(UserRepository userRepository, SlotRepository slotRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.slotRepository = slotRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Create an admin user if none exists
        if (!userRepository.existsByEmail("admin@example.com")) {
            User admin = new User(
                    "Admin",
                    "admin@example.com",
                    passwordEncoder.encode("admin"),
                    Role.ADMIN
            );
            userRepository.save(admin);
            System.out.println("Default Admin account created: admin@example.com / admin");
        }

        // Add some dummy slots if empty
        if (slotRepository.findAll().isEmpty()) {
            slotRepository.save(new Slot(LocalDate.now().plusDays(1), LocalTime.of(10, 0), SlotStatus.AVAILABLE));
            slotRepository.save(new Slot(LocalDate.now().plusDays(1), LocalTime.of(11, 0), SlotStatus.AVAILABLE));
            slotRepository.save(new Slot(LocalDate.now().plusDays(2), LocalTime.of(14, 0), SlotStatus.AVAILABLE));
            slotRepository.save(new Slot(LocalDate.now().plusDays(2), LocalTime.of(15, 0), SlotStatus.AVAILABLE));
            System.out.println("Dummy available slots created.");
        }
    }
}
