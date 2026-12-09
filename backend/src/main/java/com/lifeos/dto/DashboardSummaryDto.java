package com.lifeos.dto;

import com.lifeos.entity.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardSummaryDto {

    private String greeting;
    private String currentDateFormatted;
    private LocalDate currentDate;

    // Routine Tasks Progress
    private long completedTasksCount;
    private long pendingTasksCount;
    private double todayProgressPercentage;
    
    // Streaks
    private int currentStreak;
    private int bestStreak;

    // Today Metrics
    private int waterIntakeMl;
    private int waterGoalMl;
    private double studyHoursToday;
    private double studyGoalHours;
    private double editingHoursToday;
    private String gymStatus; // Completed / Pending
    private String gymSplit;
    private double sleepHoursToday;
    private int sleepQualityToday;
    private String moodEmojiToday;
    private String moodNameToday;

    // Upcoming task & countdown
    private RoutineTask upcomingTask;
    private long minutesUntilNextTask;

    // Productivity Score
    private int productivityScore;

    // Tasks list for today
    private List<RoutineTask> todayTasks;

    // Daily quote
    private String dailyQuote;
    private String quoteAuthor;
}
