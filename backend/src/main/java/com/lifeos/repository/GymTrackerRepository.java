package com.lifeos.repository;

import com.lifeos.entity.GymTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface GymTrackerRepository extends JpaRepository<GymTracker, Long> {
    List<GymTracker> findByLogDate(LocalDate logDate);
    List<GymTracker> findByLogDateBetweenOrderByLogDateAsc(LocalDate startDate, LocalDate endDate);
}
