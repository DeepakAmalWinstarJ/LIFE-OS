package com.lifeos.service;

import com.lifeos.entity.*;
import com.lifeos.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DataInitializerService implements CommandLineRunner {

    private final RoutineTaskRepository routineTaskRepository;
    private final HabitTrackerRepository habitTrackerRepository;
    private final HabitLogRepository habitLogRepository;
    private final SettingsRepository settingsRepository;
    private final WaterTrackerRepository waterTrackerRepository;
    private final StudyTrackerRepository studyTrackerRepository;
    private final EditingTrackerRepository editingTrackerRepository;
    private final GymTrackerRepository gymTrackerRepository;
    private final SleepTrackerRepository sleepTrackerRepository;
    private final ReadingTrackerRepository readingTrackerRepository;
    private final MoodTrackerRepository moodTrackerRepository;

    @Override
    @Transactional
    public void run(String... args) {
        initSettings();
        initHabits();
        initDefaultRoutinesForDate(LocalDate.now());
        initSampleDataForToday(LocalDate.now());
    }

    private void initSettings() {
        if (settingsRepository.count() == 0) {
            SettingsEntity settings = SettingsEntity.builder()
                    .waterGoalMl(3000)        // 3 Litres
                    .studyGoalMinutes(180)    // 3 Hours
                    .gymGoalDays(6)           // 1 Hour Daily
                    .sleepGoalMinutes(420)    // 7 Hours
                    .readingGoalPages(10)     // 10 Pages
                    .themeAccent("blue")
                    .darkMode(true)
                    .build();
            settingsRepository.save(settings);
        }
    }

    private void initHabits() {
        if (habitTrackerRepository.count() == 0) {
            List<HabitTracker> habits = List.of(
                HabitTracker.builder().habitKey("wake_up_on_time").title("Wake Up On Time").icon("sun").category("Morning").targetDaysPerWeek(7).currentStreak(0).bestStreak(12).build(),
                HabitTracker.builder().habitKey("drink_3l_water").title("Drink 3L Water").icon("droplet").category("Health").targetDaysPerWeek(7).currentStreak(0).bestStreak(21).build(),
                HabitTracker.builder().habitKey("gym").title("Gym").icon("dumbbell").category("Fitness").targetDaysPerWeek(6).currentStreak(0).bestStreak(10).build(),
                HabitTracker.builder().habitKey("study").title("Study").icon("book-open").category("Study").targetDaysPerWeek(7).currentStreak(0).bestStreak(8).build(),
                HabitTracker.builder().habitKey("editing").title("Editing").icon("video").category("Editing").targetDaysPerWeek(7).currentStreak(0).bestStreak(14).build(),
                HabitTracker.builder().habitKey("hair_care").title("Hair Care").icon("sparkles").category("Personal").targetDaysPerWeek(7).currentStreak(0).bestStreak(5).build(),
                HabitTracker.builder().habitKey("healthy_food").title("Healthy Food").icon("apple").category("Health").targetDaysPerWeek(7).currentStreak(0).bestStreak(9).build(),
                HabitTracker.builder().habitKey("reading").title("Reading").icon("book").category("Study").targetDaysPerWeek(7).currentStreak(0).bestStreak(15).build(),
                HabitTracker.builder().habitKey("sleep_before_11pm").title("Sleep Before 11 PM").icon("moon").category("Health").targetDaysPerWeek(7).currentStreak(0).bestStreak(11).build()
            );
            habitTrackerRepository.saveAll(habits);
        }
    }

    public void initDefaultRoutinesForDate(LocalDate date) {
        if (routineTaskRepository.countByTaskDate(date) == 0) {
            List<RoutineTask> defaultTasks = List.of(
                RoutineTask.builder().title("🌅 Wake Up").description("Wake up, make the bed, and start the day.").category("Morning").priority("HIGH").startTime("06:00").endTime("06:30").reminderTime("06:00").repeatDays("Every Day").notes("Estimated: 30 Mins").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🪥 Morning Routine").description("Brush, freshen up, skincare, and get ready.").category("Personal").priority("HIGH").startTime("06:30").endTime("07:00").reminderTime("06:30").repeatDays("Every Day").notes("Estimated: 30 Mins").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🍳 Breakfast").description("Eat a healthy breakfast.").category("Health").priority("HIGH").startTime("07:00").endTime("08:00").reminderTime("07:45").repeatDays("Every Day").notes("Estimated: 1 Hour").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("💧 Drink Water (1L)").description("Complete the first 1 litre of water.").category("Health").priority("MEDIUM").startTime("10:00").endTime("10:15").reminderTime("10:00").repeatDays("Every Day").notes("1000 ml water").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("💧 Drink Water (1L)").description("Complete the second 1 litre of water.").category("Health").priority("MEDIUM").startTime("12:30").endTime("12:45").reminderTime("12:30").repeatDays("Every Day").notes("1000 ml water").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("💧 Drink Water (1L)").description("Complete the final 1 litre of water.").category("Health").priority("MEDIUM").startTime("14:20").endTime("14:35").reminderTime("14:20").repeatDays("Every Day").notes("1000 ml water").points(10).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🏠 Return Home").description("Return safely from college.").category("Routine").priority("MEDIUM").startTime("15:15").endTime("15:15").reminderTime("15:10").repeatDays("Monday-Friday").notes("3:15 PM").points(5).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🎬 Editing Session 1").description("Edit videos and complete pending work.").category("Editing").priority("HIGH").startTime("15:15").endTime("16:45").reminderTime("15:15").repeatDays("Every Day").notes("Estimated: 90 Mins").points(20).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("💪 Gym").description("Complete today's workout.").category("Fitness").priority("HIGH").startTime("16:45").endTime("18:00").reminderTime("16:40").repeatDays("Every Day").notes("Estimated: 75 Mins").points(20).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🚿 Refresh").description("Shower and relax.").category("Personal").priority("MEDIUM").startTime("18:00").endTime("18:30").reminderTime("18:00").repeatDays("Every Day").notes("Estimated: 30 Mins").points(5).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🍽 Cook & Eat Dinner").description("Prepare dinner and eat.").category("Health").priority("HIGH").startTime("18:30").endTime("20:30").reminderTime("18:30").repeatDays("Every Day").notes("Estimated: 2 Hours").points(15).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("🎥 Editing Session 2").description("Complete remaining editing work.").category("Editing").priority("HIGH").startTime("20:30").endTime("21:30").reminderTime("20:30").repeatDays("Every Day").notes("Estimated: 1 Hour").points(15).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("📚 Study").description("Focused study without distractions.").category("Study").priority("HIGHEST").startTime("21:30").endTime("23:00").reminderTime("21:30").repeatDays("Every Day").notes("Estimated: 90 Mins").points(25).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("❤️ Talk to Kani").description("Spend quality time talking.").category("Personal").priority("MEDIUM").startTime("22:30").endTime("23:00").reminderTime("10:30").repeatDays("Every Day").notes("Estimated: 30 Mins").points(5).completed(false).taskDate(date).build(),
                RoutineTask.builder().title("😴 Sleep").description("Sleep to maintain a healthy routine.").category("Health").priority("HIGH").startTime("23:00").endTime("06:00").reminderTime("22:50").repeatDays("Every Day").notes("Estimated: 7 Hours").points(20).completed(false).taskDate(date).build()
            );
            routineTaskRepository.saveAll(defaultTasks);
        }
    }

    private void initSampleDataForToday(LocalDate today) {
        if (waterTrackerRepository.findByLogDate(today).isEmpty()) {
            waterTrackerRepository.save(WaterTracker.builder().logDate(today).totalIntakeMl(0).dailyGoalMl(3000).build());
        }
        if (editingTrackerRepository.findByLogDate(today).isEmpty()) {
            editingTrackerRepository.save(EditingTracker.builder().logDate(today).session1Minutes(0).session2Minutes(0).completedProjects(0).projectNotes("Deepak's Editing Log").build());
        }
        if (sleepTrackerRepository.findByLogDate(today).isEmpty()) {
            sleepTrackerRepository.save(SleepTracker.builder().logDate(today).sleepTime("23:00").wakeTime("06:00").durationMinutes(420).sleepQuality(4).notes("Target 7 Hours sleep").build());
        }
        if (moodTrackerRepository.findByLogDate(today).isEmpty()) {
            moodTrackerRepository.save(MoodTracker.builder().logDate(today).moodEmoji("😄").moodRating(5).notes("Fresh day started").triggers("Default Daily Routine loaded").build());
        }
        if (gymTrackerRepository.findByLogDate(today).isEmpty()) {
            gymTrackerRepository.save(GymTracker.builder().logDate(today).workoutSplit("Chest").durationMinutes(75).exercisesJson("[]").completed(false).notes("75 Mins Workout").build());
        }
        if (studyTrackerRepository.findByLogDate(today).isEmpty()) {
            studyTrackerRepository.save(StudyTracker.builder().logDate(today).subject("Focused Study").durationMinutes(0).notes("Target 90 Mins study").build());
        }
        if (readingTrackerRepository.findByLogDate(today).isEmpty()) {
            readingTrackerRepository.save(ReadingTracker.builder().logDate(today).bookTitle("Atomic Habits").author("James Clear").pagesRead(0).currentPage(145).totalPages(320).build());
        }
    }
}
