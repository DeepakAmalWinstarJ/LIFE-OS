package com.lifeos.service;

import com.lifeos.entity.StudyTracker;
import com.lifeos.repository.StudyTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudyService {

    private final StudyTrackerRepository studyTrackerRepository;

    public List<StudyTracker> getStudySessionsForDate(LocalDate date) {
        return studyTrackerRepository.findByLogDate(date);
    }

    public List<StudyTracker> getStudyHistory(LocalDate startDate, LocalDate endDate) {
        return studyTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public StudyTracker logSession(StudyTracker session) {
        if (session.getLogDate() == null) session.setLogDate(LocalDate.now());
        return studyTrackerRepository.save(session);
    }

    @Transactional
    public void deleteSession(Long id) {
        studyTrackerRepository.deleteById(id);
    }
}
