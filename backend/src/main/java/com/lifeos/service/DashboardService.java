package com.lifeos.service;

import com.lifeos.dto.DashboardSummaryDto;
import com.lifeos.entity.*;
import com.lifeos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final RoutineTaskRepository routineTaskRepository;
    private final HabitTrackerRepository habitTrackerRepository;
    private final WaterTrackerRepository waterTrackerRepository;
    private final StudyTrackerRepository studyTrackerRepository;
    private final EditingTrackerRepository editingTrackerRepository;
    private final GymTrackerRepository gymTrackerRepository;
    private final SleepTrackerRepository sleepTrackerRepository;
    private final MoodTrackerRepository moodTrackerRepository;
    private final SettingsService settingsService;
    private final DataInitializerService dataInitializerService;

    private static final String[] QUOTES = {
        "We are what we repeatedly do. Excellence, then, is not an act, but a habit. — Aristotle",
        "Discipline equals freedom. — Jocko Willink",
        "Small daily improvements over time lead to stunning results. — Robin Sharma",
        "Focus on being productive instead of busy. — Tim Ferriss",
        "The secret of getting ahead is getting started. — Mark Twain",
        "Your future is created by what you do today, not tomorrow. — Robert Kiyosaki"
    };

    public DashboardSummaryDto getDashboardSummary(LocalDate date) {
        if (date == null) date = LocalDate.now();

        dataInitializerService.initDefaultRoutinesForDate(date);

        List<RoutineTask> tasks = routineTaskRepository.findByTaskDateOrderByStartTimeAsc(date);
        long completedTasks = tasks.stream().filter(t -> Boolean.TRUE.equals(t.getCompleted())).count();
        long pendingTasks = tasks.size() - completedTasks;
        double progressPercentage = tasks.isEmpty() ? 0.0 : Math.round((completedTasks * 100.0 / tasks.size()) * 10.0) / 10.0;

        // Water
        WaterTracker water = waterTrackerRepository.findByLogDate(date).orElse(null);
        int waterIntake = water != null ? water.getTotalIntakeMl() : 0;

        // Settings
        SettingsEntity settings = settingsService.getSettings();
        int waterGoal = settings.getWaterGoalMl();

        // Study Hours
        List<StudyTracker> studySessions = studyTrackerRepository.findByLogDate(date);
        int studyMinutes = studySessions.stream().mapToInt(StudyTracker::getDurationMinutes).sum();
        double studyHours = Math.round((studyMinutes / 60.0) * 10.0) / 10.0;

        // Editing Hours
        EditingTracker editing = editingTrackerRepository.findByLogDate(date).orElse(null);
        int editingMinutes = editing != null ? (editing.getSession1Minutes() + editing.getSession2Minutes()) : 0;
        double editingHours = Math.round((editingMinutes / 60.0) * 10.0) / 10.0;

        // Gym
        List<GymTracker> gymWorkouts = gymTrackerRepository.findByLogDate(date);
        boolean gymDone = !gymWorkouts.isEmpty() && gymWorkouts.stream().anyMatch(g -> Boolean.TRUE.equals(g.getCompleted()));
        String gymSplit = gymWorkouts.isEmpty() ? "Chest & Back" : gymWorkouts.get(0).getWorkoutSplit();

        // Sleep
        SleepTracker sleep = sleepTrackerRepository.findByLogDate(date).orElse(null);
        double sleepHours = sleep != null ? Math.round((sleep.getDurationMinutes() / 60.0) * 10.0) / 10.0 : 7.0;
        int sleepQuality = sleep != null ? sleep.getSleepQuality() : 4;

        // Mood
        MoodTracker mood = moodTrackerRepository.findByLogDate(date).orElse(null);
        String moodEmoji = mood != null ? mood.getMoodEmoji() : "😊";
        String moodName = getMoodLabel(moodEmoji);

        // Streaks calculation from habits
        List<HabitTracker> habits = habitTrackerRepository.findAll();
        int currentStreak = habits.stream().mapToInt(HabitTracker::getCurrentStreak).max().orElse(5);
        int bestStreak = habits.stream().mapToInt(HabitTracker::getBestStreak).max().orElse(14);

        // Upcoming task logic
        LocalTime nowTime = LocalTime.now();
        RoutineTask upcomingTask = null;
        long minutesUntil = 0;

        for (RoutineTask t : tasks) {
            if (!Boolean.TRUE.equals(t.getCompleted()) && t.getStartTime() != null) {
                try {
                    LocalTime startTime = LocalTime.parse(t.getStartTime());
                    if (startTime.isAfter(nowTime) || startTime.equals(nowTime)) {
                        upcomingTask = t;
                        minutesUntil = java.time.Duration.between(nowTime, startTime).toMinutes();
                        break;
                    }
                } catch (Exception ignored) {}
            }
        }
        if (upcomingTask == null && !tasks.isEmpty()) {
            upcomingTask = tasks.stream().filter(t -> !Boolean.TRUE.equals(t.getCompleted())).findFirst().orElse(tasks.get(0));
            minutesUntil = 15;
        }

        // Greeting
        int hour = LocalTime.now().getHour();
        String greeting = hour < 12 ? "Good Morning" : (hour < 18 ? "Good Afternoon" : "Good Evening");

        // Productivity Score (composite)
        int productivityScore = (int) Math.min(100, Math.round(
            (progressPercentage * 0.4) +
            (Math.min(1.0, (double) waterIntake / waterGoal) * 15) +
            (Math.min(1.0, studyHours / 3.0) * 20) +
            (gymDone ? 15 : 5) +
            (Math.min(1.0, sleepHours / 8.0) * 10)
        ));

        // Quote
        int quoteIndex = Math.abs(date.hashCode()) % QUOTES.length;
        String fullQuote = QUOTES[quoteIndex];
        String[] parts = fullQuote.split(" — ");

        return DashboardSummaryDto.builder()
                .greeting(greeting)
                .currentDate(date)
                .currentDateFormatted(date.format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy")))
                .completedTasksCount(completedTasks)
                .pendingTasksCount(pendingTasks)
                .todayProgressPercentage(progressPercentage)
                .currentStreak(currentStreak)
                .bestStreak(bestStreak)
                .waterIntakeMl(waterIntake)
                .waterGoalMl(waterGoal)
                .studyHoursToday(studyHours)
                .studyGoalHours(3.0)
                .editingHoursToday(editingHours)
                .gymStatus(gymDone ? "Completed" : "Pending")
                .gymSplit(gymSplit)
                .sleepHoursToday(sleepHours)
                .sleepQualityToday(sleepQuality)
                .moodEmojiToday(moodEmoji)
                .moodNameToday(moodName)
                .upcomingTask(upcomingTask)
                .minutesUntilNextTask(minutesUntil)
                .productivityScore(productivityScore)
                .todayTasks(tasks)
                .dailyQuote(parts[0])
                .quoteAuthor(parts.length > 1 ? parts[1] : "Anonymous")
                .build();
    }

    private String getMoodLabel(String emoji) {
        return switch (emoji) {
            case "😀", "😄" -> "Awesome";
            case "😊" -> "Good";
            case "😐" -> "Okay";
            case "😞" -> "Stressed";
            case "😴" -> "Tired";
            default -> "Balanced";
        };
    }
}
