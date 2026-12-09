package com.lifeos.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "daily_progress")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private LocalDate logDate;

    @Builder.Default
    private Double completionPercentage = 0.0;

    @Builder.Default
    private Integer productivityScore = 0;

    @Builder.Default
    private Integer tasksCompleted = 0;

    @Builder.Default
    private Integer tasksPending = 0;

    @Builder.Default
    private Integer streakCount = 0;

    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    protected void onSave() {
        updatedAt = LocalDateTime.now();
    }
}
