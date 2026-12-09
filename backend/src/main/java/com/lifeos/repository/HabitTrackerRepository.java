package com.lifeos.repository;

import com.lifeos.entity.HabitTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface HabitTrackerRepository extends JpaRepository<HabitTracker, Long> {
    Optional<HabitTracker> findByHabitKey(String habitKey);
}
