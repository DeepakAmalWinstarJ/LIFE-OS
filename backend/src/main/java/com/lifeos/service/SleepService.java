package com.lifeos.service;

import com.lifeos.entity.SleepTracker;
import com.lifeos.repository.SleepTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SleepService {

    private final SleepTrackerRepository sleepTrackerRepository;

    public SleepTracker getSleepForDate(LocalDate date) {
        return sleepTrackerRepository.findByLogDate(date)
                .orElseGet(() -> sleepTrackerRepository.save(SleepTracker.builder()
                        .logDate(date)
                        .sleepTime("23:00")
                        .wakeTime("07:00")
                        .durationMinutes(480)
                        .sleepQuality(4)
                        .build()));
    }

    public List<SleepTracker> getHistory(LocalDate startDate, LocalDate endDate) {
        return sleepTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public SleepTracker saveSleep(SleepTracker sleepTracker) {
        if (sleepTracker.getLogDate() == null) sleepTracker.setLogDate(LocalDate.now());
        SleepTracker existing = sleepTrackerRepository.findByLogDate(sleepTracker.getLogDate()).orElse(null);
        if (existing != null) {
            existing.setSleepTime(sleepTracker.getSleepTime());
            existing.setWakeTime(sleepTracker.getWakeTime());
            existing.setDurationMinutes(sleepTracker.getDurationMinutes());
            existing.setSleepQuality(sleepTracker.getSleepQuality());
            existing.setNotes(sleepTracker.getNotes());
            return sleepTrackerRepository.save(existing);
        }
        return sleepTrackerRepository.save(sleepTracker);
    }
}
