import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  dashboardApi,
  routineApi,
  habitApi,
  waterApi,
  studyApi,
  editingApi,
  gymApi,
  sleepApi,
  readingApi,
  moodApi,
  settingsApi,
} from '../services/api';
import { getTodayISO } from '../utils/dateUtils';

const AppDataContext = createContext();

const DEFAULT_DEEPAK_ROUTINES = [
  { id: 1, title: '🌅 Wake Up', description: 'Wake up, make the bed, and start the day.', category: 'Morning', priority: 'HIGH', startTime: '06:00', endTime: '06:30', reminderTime: '06:00', repeatDays: 'Every Day', notes: 'Estimated: 30 Mins', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 2, title: '🪥 Morning Routine', description: 'Brush, freshen up, skincare, and get ready.', category: 'Personal', priority: 'HIGH', startTime: '06:30', endTime: '07:00', reminderTime: '06:30', repeatDays: 'Every Day', notes: 'Estimated: 30 Mins', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 3, title: '🍳 Breakfast', description: 'Eat a healthy breakfast.', category: 'Health', priority: 'HIGH', startTime: '07:00', endTime: '08:00', reminderTime: '07:45', repeatDays: 'Every Day', notes: 'Estimated: 1 Hour', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 4, title: '💧 Drink Water (1L)', description: 'Complete the first 1 litre of water.', category: 'Health', priority: 'MEDIUM', startTime: '10:00', endTime: '10:15', reminderTime: '10:00', repeatDays: 'Every Day', notes: '1000 ml water', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 5, title: '💧 Drink Water (1L)', description: 'Complete the second 1 litre of water.', category: 'Health', priority: 'MEDIUM', startTime: '12:30', endTime: '12:45', reminderTime: '12:30', repeatDays: 'Every Day', notes: '1000 ml water', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 6, title: '💧 Drink Water (1L)', description: 'Complete the final 1 litre of water.', category: 'Health', priority: 'MEDIUM', startTime: '14:20', endTime: '14:35', reminderTime: '14:20', repeatDays: 'Every Day', notes: '1000 ml water', points: 10, completed: false, taskDate: getTodayISO() },
  { id: 7, title: '🏠 Return Home', description: 'Return safely from college.', category: 'Routine', priority: 'MEDIUM', startTime: '15:15', endTime: '15:15', reminderTime: '15:10', repeatDays: 'Monday-Friday', notes: '3:15 PM', points: 5, completed: false, taskDate: getTodayISO() },
  { id: 8, title: '🎬 Editing Session 1', description: 'Edit videos and complete pending work.', category: 'Editing', priority: 'HIGH', startTime: '15:15', endTime: '16:45', reminderTime: '15:15', repeatDays: 'Every Day', notes: 'Estimated: 90 Mins', points: 20, completed: false, taskDate: getTodayISO() },
  { id: 9, title: '💪 Gym', description: "Complete today's workout.", category: 'Fitness', priority: 'HIGH', startTime: '16:45', endTime: '18:00', reminderTime: '16:40', repeatDays: 'Every Day', notes: 'Estimated: 75 Mins', points: 20, completed: false, taskDate: getTodayISO() },
  { id: 10, title: '🚿 Refresh', description: 'Shower and relax.', category: 'Personal', priority: 'MEDIUM', startTime: '18:00', endTime: '18:30', reminderTime: '18:00', repeatDays: 'Every Day', notes: 'Estimated: 30 Mins', points: 5, completed: false, taskDate: getTodayISO() },
  { id: 11, title: '🍽 Cook & Eat Dinner', description: 'Prepare dinner and eat.', category: 'Health', priority: 'HIGH', startTime: '18:30', endTime: '20:30', reminderTime: '18:30', repeatDays: 'Every Day', notes: 'Estimated: 2 Hours', points: 15, completed: false, taskDate: getTodayISO() },
  { id: 12, title: '🎥 Editing Session 2', description: 'Complete remaining editing work.', category: 'Editing', priority: 'HIGH', startTime: '20:30', endTime: '21:30', reminderTime: '20:30', repeatDays: 'Every Day', notes: 'Estimated: 1 Hour', points: 15, completed: false, taskDate: getTodayISO() },
  { id: 13, title: '📚 Study', description: 'Focused study without distractions.', category: 'Study', priority: 'HIGHEST', startTime: '21:30', endTime: '23:00', reminderTime: '21:30', repeatDays: 'Every Day', notes: 'Estimated: 90 Mins', points: 25, completed: false, taskDate: getTodayISO() },
  { id: 14, title: '❤️ Talk to Kani', description: 'Spend quality time talking.', category: 'Personal', priority: 'MEDIUM', startTime: '22:30', endTime: '23:00', reminderTime: '10:30', repeatDays: 'Every Day', notes: 'Estimated: 30 Mins', points: 5, completed: false, taskDate: getTodayISO() },
  { id: 15, title: '😴 Sleep', description: 'Sleep to maintain a healthy routine.', category: 'Health', priority: 'HIGH', startTime: '23:00', endTime: '06:00', reminderTime: '22:50', repeatDays: 'Every Day', notes: 'Estimated: 7 Hours', points: 20, completed: false, taskDate: getTodayISO() },
];

const DEFAULT_DEEPAK_HABITS = [
  { id: 1, habitKey: 'wake_up_on_time', title: 'Wake Up On Time', category: 'Morning', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 12 },
  { id: 2, habitKey: 'drink_3l_water', title: 'Drink 3L Water', category: 'Health', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 21 },
  { id: 3, habitKey: 'gym', title: 'Gym', category: 'Fitness', targetDaysPerWeek: 6, currentStreak: 0, bestStreak: 10 },
  { id: 4, habitKey: 'study', title: 'Study', category: 'Study', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 8 },
  { id: 5, habitKey: 'editing', title: 'Editing', category: 'Editing', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 14 },
  { id: 6, habitKey: 'hair_care', title: 'Hair Care', category: 'Personal', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 5 },
  { id: 7, habitKey: 'healthy_food', title: 'Healthy Food', category: 'Health', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 9 },
  { id: 8, habitKey: 'reading', title: 'Reading', category: 'Study', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 15 },
  { id: 9, habitKey: 'sleep_before_11pm', title: 'Sleep Before 11 PM', category: 'Health', targetDaysPerWeek: 7, currentStreak: 0, bestStreak: 11 },
];

// Helper to load from localStorage
const loadStorage = (key, defaultVal) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultVal;
  } catch {
    return defaultVal;
  }
};

// Helper to save to localStorage
const saveStorage = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
};

export const AppDataProvider = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // States initialized from LocalStorage (or defaults)
  const [routines, setRoutines] = useState(() => loadStorage('lifeos_routines', DEFAULT_DEEPAK_ROUTINES));
  const [habits, setHabits] = useState(() => loadStorage('lifeos_habits', DEFAULT_DEEPAK_HABITS));
  const [water, setWater] = useState(() => loadStorage('lifeos_water', { totalIntakeMl: 0, dailyGoalMl: 3000 }));
  const [studySessions, setStudySessions] = useState(() => loadStorage('lifeos_study', []));
  const [editing, setEditing] = useState(() => loadStorage('lifeos_editing', { session1Minutes: 0, session2Minutes: 0, completedProjects: 0, projectNotes: "Deepak's Editing Log" }));
  const [gymWorkouts, setGymWorkouts] = useState(() => loadStorage('lifeos_gym', []));
  const [sleep, setSleep] = useState(() => loadStorage('lifeos_sleep', { sleepTime: '23:00', wakeTime: '06:00', durationMinutes: 420, sleepQuality: 4, notes: 'Target 7 Hours sleep' }));
  const [readingLogs, setReadingLogs] = useState(() => loadStorage('lifeos_reading', []));
  const [mood, setMood] = useState(() => loadStorage('lifeos_mood', { moodEmoji: '😄', moodRating: 5, notes: 'Fresh day started' }));
  const [settings, setSettings] = useState(() => loadStorage('lifeos_settings', {
    waterGoalMl: 3000,
    studyGoalMinutes: 180,
    gymGoalDays: 6,
    sleepGoalMinutes: 420,
    readingGoalPages: 10,
    themeAccent: 'blue',
    darkMode: false,
  }));

  const [dashboardData, setDashboardData] = useState(null);

  // Theme Mode (Dark Linear Mode vs Light Neumorphism)
  const [themeMode, setThemeMode] = useState(() => loadStorage('lifeos_theme_mode', 'dark'));

  useEffect(() => {
    document.body.className = themeMode === 'light' ? 'theme-light' : 'theme-dark';
    saveStorage('lifeos_theme_mode', themeMode);
  }, [themeMode]);

  const toggleThemeMode = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    showToast(next === 'light' ? 'Switched to Light Neumorphism Theme ☀️' : 'Switched to Dark Linear Theme 🌙');
  };

  // Auto-sync states to localStorage whenever modified
  useEffect(() => { saveStorage('lifeos_routines', routines); }, [routines]);
  useEffect(() => { saveStorage('lifeos_habits', habits); }, [habits]);
  useEffect(() => { saveStorage('lifeos_water', water); }, [water]);
  useEffect(() => { saveStorage('lifeos_study', studySessions); }, [studySessions]);
  useEffect(() => { saveStorage('lifeos_editing', editing); }, [editing]);
  useEffect(() => { saveStorage('lifeos_gym', gymWorkouts); }, [gymWorkouts]);
  useEffect(() => { saveStorage('lifeos_sleep', sleep); }, [sleep]);
  useEffect(() => { saveStorage('lifeos_reading', readingLogs); }, [readingLogs]);
  useEffect(() => { saveStorage('lifeos_mood', mood); }, [mood]);
  useEffect(() => { saveStorage('lifeos_settings', settings); }, [settings]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type, id: Date.now() });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Re-calculate dashboard metrics dynamically whenever local states change
  const computeDashboardMetrics = useCallback(() => {
    const completedTasksCount = routines.filter((t) => t.completed).length;
    const pendingTasksCount = routines.length - completedTasksCount;
    const todayProgressPercentage = routines.length
      ? Math.round((completedTasksCount / routines.length) * 100)
      : 0;

    const studyMinutes = studySessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
    const studyHours = Math.round((studyMinutes / 60) * 10) / 10;
    const editingMinutes = (editing.session1Minutes || 0) + (editing.session2Minutes || 0);
    const editingHours = Math.round((editingMinutes / 60) * 10) / 10;
    const gymDone = gymWorkouts.length > 0 && gymWorkouts.some(g => g.completed);
    const sleepHours = Math.round(((sleep.durationMinutes || 420) / 60) * 10) / 10;

    const upcomingTask = routines.find((t) => !t.completed) || routines[0];

    const productivityScore = Math.min(
      100,
      Math.round(
        todayProgressPercentage * 0.4 +
          Math.min(1.0, water.totalIntakeMl / (settings.waterGoalMl || 3000)) * 15 +
          Math.min(1.0, studyHours / 3.0) * 20 +
          (gymDone ? 15 : 5) +
          Math.min(1.0, sleepHours / 7.0) * 10
      )
    );

    setDashboardData({
      greeting: 'Good Afternoon',
      currentDateFormatted: new Date(selectedDate).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      currentDate: selectedDate,
      completedTasksCount,
      pendingTasksCount,
      todayProgressPercentage,
      currentStreak: 0,
      bestStreak: 14,
      waterIntakeMl: water.totalIntakeMl,
      waterGoalMl: settings.waterGoalMl || 3000,
      studyHoursToday: studyHours,
      studyGoalHours: (settings.studyGoalMinutes || 180) / 60,
      editingHoursToday: editingHours,
      gymStatus: gymDone ? 'Completed' : 'Pending',
      gymSplit: gymWorkouts[0]?.workoutSplit || 'Chest',
      sleepHoursToday: sleepHours,
      sleepQualityToday: sleep.sleepQuality || 4,
      moodEmojiToday: mood.moodEmoji || '😄',
      moodNameToday: 'Awesome',
      upcomingTask,
      minutesUntilNextTask: 15,
      productivityScore,
      todayTasks: routines,
      dailyQuote: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
      quoteAuthor: 'Aristotle',
    });
  }, [routines, studySessions, editing, gymWorkouts, sleep, water, mood, settings, selectedDate]);

  useEffect(() => {
    computeDashboardMetrics();
  }, [computeDashboardMetrics]);

  // Fetch from Spring Boot backend API on initial startup or date change
  const refreshAllData = useCallback(async () => {
    try {
      const [
        dashRes,
        routinesRes,
        habitsRes,
        waterRes,
        studyRes,
        editingRes,
        gymRes,
        sleepRes,
        readingRes,
        moodRes,
        settingsRes,
      ] = await Promise.allSettled([
        dashboardApi.getSummary(selectedDate),
        routineApi.getTasks(selectedDate),
        habitApi.getAll(),
        waterApi.getWater(selectedDate),
        studyApi.getSessions(selectedDate),
        editingApi.getEditing(selectedDate),
        gymApi.getGym(selectedDate),
        sleepApi.getSleep(selectedDate),
        readingApi.getReading(selectedDate),
        moodApi.getMood(selectedDate),
        settingsApi.getSettings(),
      ]);

      if (routinesRes.status === 'fulfilled' && Array.isArray(routinesRes.value.data) && routinesRes.value.data.length > 0) {
        setRoutines(routinesRes.value.data);
      }
      if (habitsRes.status === 'fulfilled' && Array.isArray(habitsRes.value.data) && habitsRes.value.data.length > 0) {
        setHabits(habitsRes.value.data);
      }
      if (waterRes.status === 'fulfilled' && waterRes.value.data?.dailyGoalMl !== undefined) {
        setWater(waterRes.value.data);
      }
      if (studyRes.status === 'fulfilled' && Array.isArray(studyRes.value.data)) {
        setStudySessions(studyRes.value.data);
      }
      if (editingRes.status === 'fulfilled' && editingRes.value.data?.session1Minutes !== undefined) {
        setEditing(editingRes.value.data);
      }
      if (gymRes.status === 'fulfilled' && Array.isArray(gymRes.value.data)) {
        setGymWorkouts(gymRes.value.data);
      }
      if (sleepRes.status === 'fulfilled' && sleepRes.value.data?.sleepTime) {
        setSleep(sleepRes.value.data);
      }
      if (readingRes.status === 'fulfilled' && Array.isArray(readingRes.value.data)) {
        setReadingLogs(readingRes.value.data);
      }
      if (moodRes.status === 'fulfilled' && moodRes.value.data?.moodEmoji) {
        setMood(moodRes.value.data);
      }
      if (settingsRes.status === 'fulfilled' && settingsRes.value.data?.waterGoalMl) {
        setSettings(settingsRes.value.data);
      }
      if (dashRes.status === 'fulfilled' && dashRes.value.data) {
        setDashboardData(dashRes.value.data);
      }
    } catch (ignored) {}
  }, [selectedDate]);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  // Syncing routine tasks with sub-trackers & MySQL API
  const toggleRoutineTask = (id) => {
    const task = routines.find((t) => t.id === id);
    if (!task) return;

    const nextState = !task.completed;
    showToast(nextState ? `Completed "${task.title}" 🎉` : `Unchecked "${task.title}"`);

    // Execute sub-tracker side-effects EXACTLY ONCE outside of setRoutines updater callback
    if (task.title.includes('Drink Water')) {
      if (nextState) {
        addWaterIntake(1000);
      } else {
        addWaterIntake(-1000);
      }
    } else if (nextState) {
      if (task.title.includes('Gym')) {
        saveGymWorkout({ workoutSplit: 'Chest', durationMinutes: 75, completed: true, notes: 'Completed Gym routine' });
      } else if (task.title.includes('Study')) {
        logStudySession({ subject: 'Focused Study', durationMinutes: 90, notes: 'Completed Study routine' });
      } else if (task.title.includes('Editing Session 1')) {
        saveEditingData({ session1Minutes: 90 });
      } else if (task.title.includes('Editing Session 2')) {
        saveEditingData({ session2Minutes: 60 });
      }
    }

    // Pure state update
    setRoutines((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextState } : t))
    );

    routineApi.toggleTask(id).catch(() => {});
  };

  const addRoutineTask = (taskData) => {
    const newTask = { ...taskData, id: Date.now(), completed: false, taskDate: selectedDate };
    setRoutines((prev) => [...prev, newTask]);
    showToast(`Added routine task "${newTask.title}"`);
    routineApi.createTask(newTask).catch(() => {});
  };

  const updateRoutineTask = (id, taskData) => {
    setRoutines((prev) => prev.map((t) => (t.id === id ? { ...t, ...taskData } : t)));
    showToast('Task updated successfully');
    routineApi.updateTask(id, taskData).catch(() => {});
  };

  const deleteRoutineTask = (id) => {
    setRoutines((prev) => prev.filter((t) => t.id !== id));
    showToast('Task deleted');
    routineApi.deleteTask(id).catch(() => {});
  };

  const toggleHabit = (habitId) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === habitId) {
          const newStreak = (h.currentStreak || 0) + 1;
          showToast(`Logged "${h.title}"! Streak: ${newStreak}d 🔥`);
          return { ...h, currentStreak: newStreak, bestStreak: Math.max(newStreak, h.bestStreak || 0) };
        }
        return h;
      })
    );
    habitApi.toggleHabit(habitId, selectedDate).catch(() => {});
  };

  const addWaterIntake = (amountMl) => {
    setWater((prev) => {
      const newIntake = Math.max(0, (prev.totalIntakeMl || 0) + amountMl);
      return { ...prev, totalIntakeMl: newIntake };
    });
    showToast(amountMl >= 0 ? `Added +${amountMl}ml Water 💧` : `Reduced ${Math.abs(amountMl)}ml Water 💧`);
    waterApi.addWater(amountMl, selectedDate).catch(() => {});
  };

  const resetWaterIntake = () => {
    setWater((prev) => ({ ...prev, totalIntakeMl: 0 }));
    showToast('Water intake reset');
    waterApi.resetWater(selectedDate).catch(() => {});
  };

  const logStudySession = (sessionData) => {
    const newSession = { ...sessionData, id: Date.now(), logDate: selectedDate };
    setStudySessions((prev) => [...prev, newSession]);
    showToast(`Logged ${sessionData.durationMinutes} mins study 📚`);
    studyApi.logSession(newSession).catch(() => {});
  };

  const deleteStudySession = (id) => {
    setStudySessions((prev) => prev.filter((s) => s.id !== id));
    showToast('Study session deleted');
    studyApi.deleteSession(id).catch(() => {});
  };

  const saveEditingData = (data) => {
    setEditing((prev) => ({ ...prev, ...data }));
    showToast('Editing session saved 🎬');
    editingApi.saveEditing({ ...data, logDate: selectedDate }).catch(() => {});
  };

  const saveGymWorkout = (workoutData) => {
    const newWorkout = { ...workoutData, id: Date.now(), logDate: selectedDate };
    setGymWorkouts((prev) => [...prev, newWorkout]);
    showToast(`Logged ${workoutData.workoutSplit} Workout 💪`);
    gymApi.saveGym(newWorkout).catch(() => {});
  };

  const deleteGymWorkout = (id) => {
    setGymWorkouts((prev) => prev.filter((w) => w.id !== id));
    showToast('Gym workout deleted');
    gymApi.deleteGym(id).catch(() => {});
  };

  const saveSleepData = (sleepData) => {
    setSleep((prev) => ({ ...prev, ...sleepData }));
    showToast('Sleep log updated 🌙');
    sleepApi.saveSleep({ ...sleepData, logDate: selectedDate }).catch(() => {});
  };

  const saveReadingLog = (readingData) => {
    const newLog = { ...readingData, id: Date.now(), logDate: selectedDate };
    setReadingLogs((prev) => [...prev, newLog]);
    showToast(`Logged ${readingData.pagesRead} pages read 📖`);
    readingApi.saveReading(newLog).catch(() => {});
  };

  const saveMoodLog = (moodData) => {
    setMood((prev) => ({ ...prev, ...moodData }));
    showToast(`Mood set to ${moodData.moodEmoji}`);
    moodApi.saveMood({ ...moodData, logDate: selectedDate }).catch(() => {});
  };

  const updateSettingsData = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('Settings saved!');
    settingsApi.updateSettings(newSettings).catch(() => {});
  };

  return (
    <AppDataContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        loading,
        toastMessage,
        showToast,
        dashboardData,
        routines,
        habits,
        water,
        studySessions,
        editing,
        gymWorkouts,
        sleep,
        readingLogs,
        mood,
        settings,
        themeMode,
        toggleThemeMode,
        refreshAllData,
        // actions
        toggleRoutineTask,
        addRoutineTask,
        updateRoutineTask,
        deleteRoutineTask,
        toggleHabit,
        addWaterIntake,
        resetWaterIntake,
        logStudySession,
        deleteStudySession,
        saveEditingData,
        saveGymWorkout,
        deleteGymWorkout,
        saveSleepData,
        saveReadingLog,
        saveMoodLog,
        updateSettingsData,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
