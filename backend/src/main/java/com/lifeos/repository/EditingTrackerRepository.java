package com.lifeos.repository;

import com.lifeos.entity.EditingTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface EditingTrackerRepository extends JpaRepository<EditingTracker, Long> {
    Optional<EditingTracker> findByLogDate(LocalDate logDate);
    List<EditingTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
