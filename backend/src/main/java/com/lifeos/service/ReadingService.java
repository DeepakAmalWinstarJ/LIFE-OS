package com.lifeos.service;

import com.lifeos.entity.ReadingTracker;
import com.lifeos.repository.ReadingTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReadingService {

    private final ReadingTrackerRepository readingTrackerRepository;

    public List<ReadingTracker> getReadingForDate(LocalDate date) {
        return readingTrackerRepository.findByLogDate(date);
    }

    public List<ReadingTracker> getHistory(LocalDate startDate, LocalDate endDate) {
        return readingTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public ReadingTracker saveReading(ReadingTracker readingTracker) {
        if (readingTracker.getLogDate() == null) readingTracker.setLogDate(LocalDate.now());
        return readingTrackerRepository.save(readingTracker);
    }
}
