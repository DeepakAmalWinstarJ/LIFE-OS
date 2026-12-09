package com.lifeos.service;

import com.lifeos.entity.WaterTracker;
import com.lifeos.repository.WaterTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WaterService {

    private final WaterTrackerRepository waterTrackerRepository;

    public WaterTracker getWaterForDate(LocalDate date) {
        return waterTrackerRepository.findByLogDate(date)
                .orElseGet(() -> waterTrackerRepository.save(WaterTracker.builder()
                        .logDate(date)
                        .totalIntakeMl(0)
                        .dailyGoalMl(3000)
                        .build()));
    }

    public List<WaterTracker> getWaterHistory(LocalDate startDate, LocalDate endDate) {
        return waterTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public WaterTracker addWaterIntake(LocalDate date, int amountMl) {
        WaterTracker tracker = getWaterForDate(date);
        tracker.setTotalIntakeMl(Math.max(0, tracker.getTotalIntakeMl() + amountMl));
        return waterTrackerRepository.save(tracker);
    }

    @Transactional
    public WaterTracker resetWaterIntake(LocalDate date) {
        WaterTracker tracker = getWaterForDate(date);
        tracker.setTotalIntakeMl(0);
        return waterTrackerRepository.save(tracker);
    }
}
