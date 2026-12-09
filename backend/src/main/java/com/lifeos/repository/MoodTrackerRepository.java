package com.lifeos.repository;

import com.lifeos.entity.MoodTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MoodTrackerRepository extends JpaRepository<MoodTracker, Long> {
    Optional<MoodTracker> findByLogDate(LocalDate logDate);
    List<MoodTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
