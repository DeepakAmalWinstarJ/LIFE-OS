package com.lifeos.controller;

import com.lifeos.entity.SettingsEntity;
import com.lifeos.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    @GetMapping
    public ResponseEntity<SettingsEntity> getSettings() {
        return ResponseEntity.ok(settingsService.getSettings());
    }

    @PutMapping
    public ResponseEntity<SettingsEntity> updateSettings(@RequestBody SettingsEntity settings) {
        return ResponseEntity.ok(settingsService.updateSettings(settings));
    }
}
