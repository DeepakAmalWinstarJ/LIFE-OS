package com.lifeos.controller;

import com.lifeos.entity.MoodTracker;
import com.lifeos.service.MoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/mood")
@RequiredArgsConstructor
public class MoodController {

    private final MoodService moodService;

    @GetMapping
    public ResponseEntity<MoodTracker> getMood(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(moodService.getMoodForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<MoodTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(moodService.getHistory(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<MoodTracker> saveMood(@RequestBody MoodTracker moodTracker) {
        return ResponseEntity.ok(moodService.saveMood(moodTracker));
    }
}
