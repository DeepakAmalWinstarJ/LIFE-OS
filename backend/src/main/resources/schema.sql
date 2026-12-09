-- LifeOS Database Schema for MySQL
CREATE DATABASE IF NOT EXISTS lifeos;
USE lifeos;

-- 1. Routine Tasks Table
CREATE TABLE IF NOT EXISTS routine_tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    priority VARCHAR(50) DEFAULT 'MEDIUM',
    start_time VARCHAR(20),
    end_time VARCHAR(20),
    reminder_time VARCHAR(20),
    repeat_days VARCHAR(255) DEFAULT 'DAILY',
    notes TEXT,
    points INT DEFAULT 10,
    completed BOOLEAN DEFAULT FALSE,
    task_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Habit Tracker Table
CREATE TABLE IF NOT EXISTS habit_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    habit_key VARCHAR(100) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    icon VARCHAR(100),
    category VARCHAR(100),
    current_streak INT DEFAULT 0,
    best_streak INT DEFAULT 0,
    target_days_per_week INT DEFAULT 7,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2b. Habit Logs Table
CREATE TABLE IF NOT EXISTS habit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    habit_id BIGINT NOT NULL,
    log_date DATE NOT NULL,
    completed BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (habit_id) REFERENCES habit_tracker(id) ON DELETE CASCADE,
    UNIQUE KEY unique_habit_date (habit_id, log_date)
);

-- 3. Water Tracker Table
CREATE TABLE IF NOT EXISTS water_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL UNIQUE,
    total_intake_ml INT DEFAULT 0,
    daily_goal_ml INT DEFAULT 3000,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Study Tracker Table
CREATE TABLE IF NOT EXISTS study_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL,
    subject VARCHAR(255) NOT NULL,
    duration_minutes INT DEFAULT 0,
    notes TEXT,
    session_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Editing Tracker Table
CREATE TABLE IF NOT EXISTS editing_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL UNIQUE,
    session1_minutes INT DEFAULT 0,
    session2_minutes INT DEFAULT 0,
    completed_projects INT DEFAULT 0,
    project_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. Gym Tracker Table
CREATE TABLE IF NOT EXISTS gym_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL,
    workout_split VARCHAR(100) NOT NULL, -- Chest, Back, Leg, Shoulder, Arms, Cardio
    duration_minutes INT DEFAULT 0,
    exercises_json TEXT,
    completed BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Sleep Tracker Table
CREATE TABLE IF NOT EXISTS sleep_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL UNIQUE,
    sleep_time VARCHAR(20),
    wake_time VARCHAR(20),
    duration_minutes INT DEFAULT 0,
    sleep_quality INT DEFAULT 3, -- 1 to 5 scale
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Reading Tracker Table
CREATE TABLE IF NOT EXISTS reading_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL,
    book_title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    pages_read INT DEFAULT 0,
    current_page INT DEFAULT 0,
    total_pages INT DEFAULT 300,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Mood Tracker Table
CREATE TABLE IF NOT EXISTS mood_tracker (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL UNIQUE,
    mood_emoji VARCHAR(20) NOT NULL, -- 😀, 😄, 😊, 😐, 😞, 😴
    mood_rating INT NOT NULL, -- 1 to 5
    notes TEXT,
    triggers VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Daily Progress Table
CREATE TABLE IF NOT EXISTS daily_progress (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_date DATE NOT NULL UNIQUE,
    completion_percentage DOUBLE DEFAULT 0.0,
    productivity_score INT DEFAULT 0,
    tasks_completed INT DEFAULT 0,
    tasks_pending INT DEFAULT 0,
    streak_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 11. Settings Table
CREATE TABLE IF NOT EXISTS settings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    water_goal_ml INT DEFAULT 3000,
    study_goal_minutes INT DEFAULT 180,
    gym_goal_days INT DEFAULT 5,
    sleep_goal_minutes INT DEFAULT 480,
    reading_goal_pages INT DEFAULT 30,
    theme_accent VARCHAR(50) DEFAULT 'blue',
    dark_mode BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
