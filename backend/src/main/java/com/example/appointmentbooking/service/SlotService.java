package com.example.appointmentbooking.service;

import com.example.appointmentbooking.model.Slot;
import com.example.appointmentbooking.model.SlotStatus;
import com.example.appointmentbooking.repository.SlotRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class SlotService {
    private final SlotRepository slotRepository;

    public SlotService(SlotRepository slotRepository) {
        this.slotRepository = slotRepository;
    }

    public List<Slot> getAllAvailableSlots() {
        return slotRepository.findByAvailability(SlotStatus.AVAILABLE);
    }

    public List<Slot> getSlotsByDate(LocalDate date) {
        return slotRepository.findByDate(date);
    }

    public Slot addSlot(Slot slot) {
        return slotRepository.save(slot);
    }

    public void removeSlot(Long id) {
        slotRepository.deleteById(id);
    }
}
