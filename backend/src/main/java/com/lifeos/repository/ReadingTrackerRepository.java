package com.lifeos.repository;

import com.lifeos.entity.ReadingTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReadingTrackerRepository extends JpaRepository<ReadingTracker, Long> {
    List<ReadingTracker> findByLogDate(LocalDate logDate);
    List<ReadingTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
