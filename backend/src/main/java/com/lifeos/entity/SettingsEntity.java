package com.lifeos.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "settings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SettingsEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Builder.Default
    private Integer waterGoalMl = 3000;

    @Builder.Default
    private Integer studyGoalMinutes = 180;

    @Builder.Default
    private Integer gymGoalDays = 5;

    @Builder.Default
    private Integer sleepGoalMinutes = 480;

    @Builder.Default
    private Integer readingGoalPages = 30;

    @Builder.Default
    private String themeAccent = "blue";

    @Builder.Default
    private Boolean darkMode = true;

    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    protected void onSave() {
        updatedAt = LocalDateTime.now();
    }
}
