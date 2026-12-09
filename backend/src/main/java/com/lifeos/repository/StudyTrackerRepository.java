package com.lifeos.repository;

import com.lifeos.entity.StudyTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface StudyTrackerRepository extends JpaRepository<StudyTracker, Long> {
    List<StudyTracker> findByLogDate(LocalDate logDate);
    List<StudyTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
