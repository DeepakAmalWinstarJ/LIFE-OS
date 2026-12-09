package com.lifeos.service;

import com.lifeos.entity.GymTracker;
import com.lifeos.repository.GymTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class GymService {

    private final GymTrackerRepository gymTrackerRepository;

    public List<GymTracker> getGymForDate(LocalDate date) {
        return gymTrackerRepository.findByLogDate(date);
    }

    public List<GymTracker> getHistory(LocalDate startDate, LocalDate endDate) {
        return gymTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public GymTracker saveGym(GymTracker gymTracker) {
        if (gymTracker.getLogDate() == null) gymTracker.setLogDate(LocalDate.now());
        return gymTrackerRepository.save(gymTracker);
    }

    @Transactional
    public void deleteGym(Long id) {
        gymTrackerRepository.deleteById(id);
    }
}
