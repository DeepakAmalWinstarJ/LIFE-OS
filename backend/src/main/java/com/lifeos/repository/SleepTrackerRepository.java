package com.lifeos.repository;

import com.lifeos.entity.SleepTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SleepTrackerRepository extends JpaRepository<SleepTracker, Long> {
    Optional<SleepTracker> findByLogDate(LocalDate logDate);
    List<SleepTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
