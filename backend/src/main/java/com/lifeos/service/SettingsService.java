package com.lifeos.service;

import com.lifeos.entity.SettingsEntity;
import com.lifeos.repository.SettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SettingsService {

    private final SettingsRepository settingsRepository;

    public SettingsEntity getSettings() {
        return settingsRepository.findAll().stream().findFirst()
                .orElseGet(() -> settingsRepository.save(SettingsEntity.builder()
                        .waterGoalMl(3000)
                        .studyGoalMinutes(180)
                        .gymGoalDays(5)
                        .sleepGoalMinutes(480)
                        .readingGoalPages(30)
                        .themeAccent("blue")
                        .darkMode(true)
                        .build()));
    }

    @Transactional
    public SettingsEntity updateSettings(SettingsEntity settings) {
        SettingsEntity current = getSettings();
        current.setWaterGoalMl(settings.getWaterGoalMl());
        current.setStudyGoalMinutes(settings.getStudyGoalMinutes());
        current.setGymGoalDays(settings.getGymGoalDays());
        current.setSleepGoalMinutes(settings.getSleepGoalMinutes());
        current.setReadingGoalPages(settings.getReadingGoalPages());
        current.setThemeAccent(settings.getThemeAccent());
        current.setDarkMode(settings.getDarkMode());
        return settingsRepository.save(current);
    }
}
