package com.lifeos.service;

import com.lifeos.entity.RoutineTask;
import com.lifeos.repository.RoutineTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoutineService {

    private final RoutineTaskRepository routineTaskRepository;
    private final DataInitializerService dataInitializerService;

    public List<RoutineTask> getTasksForDate(LocalDate date) {
        dataInitializerService.initDefaultRoutinesForDate(date);
        return routineTaskRepository.findByTaskDateOrderByStartTimeAsc(date);
    }

    @Transactional
    public RoutineTask toggleTaskCompletion(Long id) {
        RoutineTask task = routineTaskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        task.setCompleted(!task.getCompleted());
        return routineTaskRepository.save(task);
    }

    @Transactional
    public RoutineTask saveTask(RoutineTask task) {
        if (task.getTaskDate() == null) {
            task.setTaskDate(LocalDate.now());
        }
        return routineTaskRepository.save(task);
    }

    @Transactional
    public void deleteTask(Long id) {
        routineTaskRepository.deleteById(id);
    }
}
