package com.lifeos.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "study_tracker")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudyTracker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDate logDate;

    private String subject;

    @Builder.Default
    private Integer durationMinutes = 0;

    private String notes;

    private LocalDateTime sessionTime;

    @PrePersist
    protected void onCreate() {
        if (sessionTime == null) {
            sessionTime = LocalDateTime.now();
        }
        if (logDate == null) {
            logDate = LocalDate.now();
        }
    }
}
