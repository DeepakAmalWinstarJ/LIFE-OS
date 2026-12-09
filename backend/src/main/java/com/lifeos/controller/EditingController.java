package com.lifeos.controller;

import com.lifeos.entity.EditingTracker;
import com.lifeos.service.EditingService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/editing")
@RequiredArgsConstructor
public class EditingController {

    private final EditingService editingService;

    @GetMapping
    public ResponseEntity<EditingTracker> getEditing(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(editingService.getEditingForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<EditingTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(editingService.getHistory(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<EditingTracker> saveEditing(@RequestBody EditingTracker editingTracker) {
        return ResponseEntity.ok(editingService.saveEditing(editingTracker));
    }
}
