package com.lifeos.controller;

import com.lifeos.entity.SleepTracker;
import com.lifeos.service.SleepService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/sleep")
@RequiredArgsConstructor
public class SleepController {

    private final SleepService sleepService;

    @GetMapping
    public ResponseEntity<SleepTracker> getSleep(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(sleepService.getSleepForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<SleepTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(sleepService.getHistory(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<SleepTracker> saveSleep(@RequestBody SleepTracker sleepTracker) {
        return ResponseEntity.ok(sleepService.saveSleep(sleepTracker));
    }
}
