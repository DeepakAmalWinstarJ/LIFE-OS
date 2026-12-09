package com.lifeos.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "gym_tracker")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GymTracker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDate logDate;

    @Column(nullable = false)
    private String workoutSplit; // Chest, Back, Leg, Shoulder, Arms, Cardio

    @Builder.Default
    private Integer durationMinutes = 75;

    @Column(columnDefinition = "TEXT")
    private String exercisesJson;

    @Builder.Default
    private Boolean completed = true;

    private LocalDateTime completedAt;

    private String notes;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        if (logDate == null) {
            logDate = LocalDate.now();
        }
        if (completedAt == null && Boolean.TRUE.equals(completed)) {
            completedAt = LocalDateTime.now();
        }
    }
}
