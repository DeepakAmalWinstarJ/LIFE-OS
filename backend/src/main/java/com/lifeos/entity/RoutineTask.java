package com.lifeos.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "routine_tasks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoutineTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;
    private String category; // Routine, Work, Health, Personal, Study, Morning, Fitness, Editing
    
    @Builder.Default
    private String priority = "MEDIUM"; // HIGH, MEDIUM, LOW, HIGHEST

    private String startTime;
    private String endTime;
    private String reminderTime;
    
    @Builder.Default
    private String repeatDays = "Every Day";
    
    private String notes;
    
    @Builder.Default
    private Integer points = 10;
    
    @Builder.Default
    private Boolean completed = false;

    private LocalDateTime completedAt;

    @Column(nullable = false)
    private LocalDate taskDate;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        if (taskDate == null) {
            taskDate = LocalDate.now();
        }
    }
}
