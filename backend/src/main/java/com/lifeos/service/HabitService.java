package com.lifeos.service;

import com.lifeos.entity.HabitLog;
import com.lifeos.entity.HabitTracker;
import com.lifeos.repository.HabitLogRepository;
import com.lifeos.repository.HabitTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class HabitService {

    private final HabitTrackerRepository habitTrackerRepository;
    private final HabitLogRepository habitLogRepository;

    public List<HabitTracker> getAllHabits() {
        return habitTrackerRepository.findAll();
    }

    public List<HabitLog> getLogsForDate(LocalDate date) {
        return habitLogRepository.findByLogDate(date);
    }

    public List<HabitLog> getLogsForDateRange(LocalDate startDate, LocalDate endDate) {
        return habitLogRepository.findByLogDateBetween(startDate, endDate);
    }

    @Transactional
    public HabitLog toggleHabitForDate(Long habitId, LocalDate date) {
        Optional<HabitLog> existing = habitLogRepository.findByHabitIdAndLogDate(habitId, date);
        HabitLog savedLog;
        if (existing.isPresent()) {
            HabitLog log = existing.get();
            log.setCompleted(!log.getCompleted());
            savedLog = habitLogRepository.save(log);
        } else {
            HabitLog log = HabitLog.builder()
                    .habitId(habitId)
                    .logDate(date)
                    .completed(true)
                    .build();
            savedLog = habitLogRepository.save(log);
        }

        recalculateStreak(habitId);
        return savedLog;
    }

    private void recalculateStreak(Long habitId) {
        HabitTracker habit = habitTrackerRepository.findById(habitId).orElse(null);
        if (habit == null) return;

        List<HabitLog> logs = habitLogRepository.findByHabitId(habitId);
        Set<LocalDate> completedDates = new HashSet<>();
        for (HabitLog l : logs) {
            if (Boolean.TRUE.equals(l.getCompleted())) {
                completedDates.add(l.getLogDate());
            }
        }

        int currentStreak = 0;
        LocalDate cursor = LocalDate.now();
        // Check today or yesterday as start
        if (!completedDates.contains(cursor)) {
            cursor = cursor.minusDays(1);
        }

        while (completedDates.contains(cursor)) {
            currentStreak++;
            cursor = cursor.minusDays(1);
        }

        habit.setCurrentStreak(currentStreak);
        if (currentStreak > habit.getBestStreak()) {
            habit.setBestStreak(currentStreak);
        }
        habitTrackerRepository.save(habit);
    }
}
