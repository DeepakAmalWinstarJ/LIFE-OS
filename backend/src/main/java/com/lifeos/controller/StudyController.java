package com.lifeos.controller;

import com.lifeos.entity.StudyTracker;
import com.lifeos.service.StudyService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/study")
@RequiredArgsConstructor
public class StudyController {

    private final StudyService studyService;

    @GetMapping
    public ResponseEntity<List<StudyTracker>> getSessions(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        if (date == null) date = LocalDate.now();
        return ResponseEntity.ok(studyService.getStudySessionsForDate(date));
    }

    @GetMapping("/history")
    public ResponseEntity<List<StudyTracker>> getHistory(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        if (startDate == null) startDate = LocalDate.now().minusDays(30);
        if (endDate == null) endDate = LocalDate.now();
        return ResponseEntity.ok(studyService.getStudyHistory(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<StudyTracker> logSession(@RequestBody StudyTracker session) {
        return ResponseEntity.ok(studyService.logSession(session));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSession(@PathVariable Long id) {
        studyService.deleteSession(id);
        return ResponseEntity.noContent().build();
    }
}
