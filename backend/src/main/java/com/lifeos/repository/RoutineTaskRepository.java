package com.lifeos.repository;

import com.lifeos.entity.RoutineTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface RoutineTaskRepository extends JpaRepository<RoutineTask, Long> {
    List<RoutineTask> findByTaskDateOrderByStartTimeAsc(LocalDate taskDate);
    long countByTaskDateAndCompleted(LocalDate taskDate, boolean completed);
    long countByTaskDate(LocalDate taskDate);
}
