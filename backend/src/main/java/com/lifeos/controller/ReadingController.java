package com.lifeos.controller;

import com.lifeos.entity.ReadingTracker;
import com.lifeos.service.ReadingService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/reading")
@RequiredArgsConstructor
public class ReadingController {

    private final ReadingService readingService;

    @GetMapping
    public ResponseEntity<List<ReadingTracker>> getReading(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(readingService.getReadingForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<ReadingTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(readingService.getHistory(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<ReadingTracker> saveReading(@RequestBody ReadingTracker readingTracker) {
        return ResponseEntity.ok(readingService.saveReading(readingTracker));
    }
}
