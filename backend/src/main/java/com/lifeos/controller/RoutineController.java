package com.lifeos.controller;

import com.lifeos.entity.RoutineTask;
import com.lifeos.service.RoutineService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/routines")
@RequiredArgsConstructor
public class RoutineController {

    private final RoutineService routineService;

    @GetMapping
    public ResponseEntity<List<RoutineTask>> getTasks(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) {
            date = LocalDate.now();
        }
        return ResponseEntity.ok(routineService.getTasksForDate(date));
    }

    @PostMapping
    public ResponseEntity<RoutineTask> createTask(@RequestBody RoutineTask task) {
        return ResponseEntity.ok(routineService.saveTask(task));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoutineTask> updateTask(@PathVariable Long id, @RequestBody RoutineTask task) {
        task.setId(id);
        return ResponseEntity.ok(routineService.saveTask(task));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<RoutineTask> toggleTask(@PathVariable Long id) {
        return ResponseEntity.ok(routineService.toggleTaskCompletion(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        routineService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
}
