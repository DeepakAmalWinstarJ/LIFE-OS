package com.lifeos.controller;

import com.lifeos.entity.WaterTracker;
import com.lifeos.service.WaterService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/water")
@RequiredArgsConstructor
public class WaterController {

    private final WaterService waterService;

    @GetMapping
    public ResponseEntity<WaterTracker> getWater(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(waterService.getWaterForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<WaterTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(waterService.getWaterHistory(startDate, endDate));
    }

    @PostMapping("/add")
    public ResponseEntity<WaterTracker> addWater(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam int amountMl) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(waterService.addWaterIntake(date, amountMl));
    }

    @PostMapping("/reset")
    public ResponseEntity<WaterTracker> resetWater(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(waterService.resetWaterIntake(date));
    }
}
