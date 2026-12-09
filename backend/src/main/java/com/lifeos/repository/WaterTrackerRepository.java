package com.lifeos.repository;

import com.lifeos.entity.WaterTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface WaterTrackerRepository extends JpaRepository<WaterTracker, Long> {
    Optional<WaterTracker> findByLogDate(LocalDate logDate);
    List<WaterTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
