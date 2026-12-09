package com.lifeos.service;

import com.lifeos.entity.MoodTracker;
import com.lifeos.repository.MoodTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MoodService {

    private final MoodTrackerRepository moodTrackerRepository;

    public MoodTracker getMoodForDate(LocalDate date) {
        return moodTrackerRepository.findByLogDate(date)
                .orElseGet(() -> moodTrackerRepository.save(MoodTracker.builder()
                        .logDate(date)
                        .moodEmoji("😊")
                        .moodRating(4)
                        .notes("Feeling productive")
                        .build()));
    }

    public List<MoodTracker> getHistory(LocalDate startDate, LocalDate endDate) {
        return moodTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public MoodTracker saveMood(MoodTracker moodTracker) {
        if (moodTracker.getLogDate() == null) moodTracker.setLogDate(LocalDate.now());
        MoodTracker existing = moodTrackerRepository.findByLogDate(moodTracker.getLogDate()).orElse(null);
        if (existing != null) {
            existing.setMoodEmoji(moodTracker.getMoodEmoji());
            existing.setMoodRating(moodTracker.getMoodRating());
            existing.setNotes(moodTracker.getNotes());
            existing.setTriggers(moodTracker.getTriggers());
            return moodTrackerRepository.save(existing);
        }
        return moodTrackerRepository.save(moodTracker);
    }
}
