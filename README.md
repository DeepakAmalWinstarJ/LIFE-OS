# LifeOS — Personal Productivity & Habit Tracker

A full-stack personal productivity, daily routine, and habit tracking web application built with **Spring Boot 3 (Java 17)**, **MySQL**, and **React 19 + Vite + Tailwind CSS v4**.

LifeOS brings together daily time-blocked routines, streak-based habits, hydration, study sessions, video editing logs, gym splits, sleep, reading, mood journaling, calendar navigation, and productivity analytics in a unified dashboard.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Configure Database & Environment Variables](#2-configure-database--environment-variables)
  - [3. Run the Backend (Spring Boot)](#3-run-the-backend-spring-boot)
  - [4. Run the Frontend (React + Vite)](#4-run-the-frontend-react--vite)
- [Build & Lint Commands](#build--lint-commands)
- [Database Schema](#database-schema)
- [REST API Reference](#rest-api-reference)
- [Keyboard Shortcuts & Themes](#keyboard-shortcuts--themes)
- [License](#license)

---

## Features

### Core Trackers & Views
- **Dashboard (`/`)**:
  - Time-aware greeting, live clock, daily productivity score (`0–100`), circular task completion ring, and live countdown to the next upcoming task.
  - Six quick-stat cards (Habit Streak, Water Intake, Study Hours, Editing Hours, Gym Status, Sleep Hours), today's routine checklist, mini calendar, and rotating motivational quotes.
- **Daily Routine (`/routine`)**:
  - Create, edit, toggle, and delete daily tasks with start/end times, reminders, repeat schedules, categories, priorities (`HIGHEST`, `HIGH`, `MEDIUM`, `LOW`), and points.
  - Category and time-of-day filters (`Morning`, `Afternoon`, `Evening`) plus a 1-tap **Complete Morning Routine** action.
  - Automatically updates linked sub-trackers when completing water, gym, study, or editing routine items.
- **Habit Tracker (`/habits`)**:
  - Tracks 9 core habits (*Wake Up On Time*, *Drink 3L Water*, *Gym*, *Study*, *Editing*, *Hair Care*, *Healthy Food*, *Reading*, *Sleep Before 11 PM*) with current/best streak calculation and weekly progress bars.
- **Water Tracker (`/water`)**:
  - Animated water bottle fill visual, quick-add buttons (`+250ml`, `+500ml`, `+1L`), intake reset, and hydration history bar chart.
- **Study Tracker (`/study`)**:
  - Built-in stopwatch timer, subject/topic and notes logging, daily study session history, and progress toward a configurable daily study goal.
- **Editing Tracker (`/editing`)**:
  - Logs dual daily video-editing sessions (`session1Minutes`, `session2Minutes`), completed project counts, and render/project notes.
- **Gym Tracker (`/gym`)**:
  - 7-day structured workout split schedule (*Chest + Triceps*, *Back + Biceps*, *Legs + Core*, *Rest Day*, etc.) with target sets, reps, weights, and session logging.
- **Sleep Tracker (`/sleep`)**:
  - Bedtime and wake-up time inputs with automatic midnight-crossing duration calculation, 1–5 sleep quality rating, and notes.
- **Reading Tracker (`/reading`)**:
  - Book progress tracker with title, author, current/total pages, progress bar, and quick-log buttons (`+10`, `+25`, `+50` pages).
- **Mood Tracker (`/mood`)**:
  - 6 mood emoji presets (`😀`, `😄`, `😊`, `😐`, `😞`, `😴`) with mood rating, journal notes, and trigger tracking.
- **Calendar View (`/calendar`)**:
  - Interactive calendar (`react-calendar`) to switch dates and inspect routine tasks for any selected day.
- **Analytics (`/analytics`)**:
  - Productivity trend line chart, task category donut chart, study-vs-hydration bar comparison, and 30-day activity heatmap matrix powered by `recharts`.
- **Settings (`/settings`)**:
  - Configure daily targets (water ml, study minutes, gym days/week, sleep minutes, reading pages/day) and theme accent colors (`purple`, `cyan`, `blue`, `emerald`, `amber`).

### Global UX Highlights
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Quick navigation across views and instant actions (`+500ml` / `+1L` water, log 30-minute study session, log gym workout).
- **Dual Theme Support**: Switch between Dark Linear mode and Light Neumorphism mode from the header bar.
- **Offline-Resilient State**: Optimistic UI updates backed by `localStorage` persistence and automatic synchronization with the Spring Boot API on startup and date changes.
- **Responsive Design**: Desktop sidebar, sticky header bar with live clock, and mobile drawer + bottom navigation bar.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Java 17, Spring Boot 3.2.3, Spring Web, Spring Data JPA, Hibernate, Bean Validation, Lombok, Maven Wrapper |
| **Database** | MySQL 8+ (`mysql-connector-j`), H2 (`com.h2database:h2` included in `pom.xml`) |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, Axios |
| **UI & Charts** | Framer Motion, Recharts, Chart.js (`react-chartjs-2`), `react-calendar`, Lucide React, React Icons, `canvas-confetti` |
| **Linting** | Oxlint (`oxlint`) |

---

## Project Structure

```text
habit/
├── .gitignore
├── LICENSE
├── README.md
├── backend/
│   ├── .mvn/wrapper/
│   │   └── maven-wrapper.properties
│   ├── mvnw
│   ├── mvnw.cmd
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/lifeos/
│       │   ├── LifeOsApplication.java
│       │   ├── config/
│       │   │   └── CorsConfig.java
│       │   ├── controller/
│       │   │   ├── DashboardController.java
│       │   │   ├── EditingController.java
│       │   │   ├── GymController.java
│       │   │   ├── HabitController.java
│       │   │   ├── MoodController.java
│       │   │   ├── ReadingController.java
│       │   │   ├── RoutineController.java
│       │   │   ├── SettingsController.java
│       │   │   ├── SleepController.java
│       │   │   ├── StudyController.java
│       │   │   └── WaterController.java
│       │   ├── dto/
│       │   │   └── DashboardSummaryDto.java
│       │   ├── entity/
│       │   │   ├── DailyProgress.java
│       │   │   ├── EditingTracker.java
│       │   │   ├── GymTracker.java
│       │   │   ├── HabitLog.java
│       │   │   ├── HabitTracker.java
│       │   │   ├── MoodTracker.java
│       │   │   ├── ReadingTracker.java
│       │   │   ├── RoutineTask.java
│       │   │   ├── SettingsEntity.java
│       │   │   ├── SleepTracker.java
│       │   │   ├── StudyTracker.java
│       │   │   └── WaterTracker.java
│       │   ├── repository/
│       │   │   └── *Repository.java
│       │   └── service/
│       │       ├── DashboardService.java
│       │       ├── DataInitializerService.java
│       │       └── *Service.java
│       └── resources/
│           ├── application.properties
│           └── schema.sql
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .oxlintrc.json
    ├── public/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── common/      # CircularProgress, CommandPalette, GlassCard, ProgressBar, ToastNotification, WaterBottle
        │   └── layout/      # AppLayout, HeaderBar, MobileBottomNav, Sidebar
        ├── context/         # AppDataContext, DateTimeContext
        ├── pages/           # Dashboard, Routine, HabitTracker, StudyTracker, EditingTracker, WaterTracker, GymTracker, SleepTracker, MoodTracker, ReadingTracker, CalendarView, Analytics, Settings
        ├── services/        # api.js (Axios REST client)
        └── utils/           # dateUtils.js, dateTimeUtils.js
```

---

## Prerequisites

- **Java Development Kit (JDK) 17** or higher
- **MySQL 8.0+** running locally (or accessible over JDBC)
- **Node.js 18+** and **npm**

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/DeepakAmalWinstarJ/HABIT-TRACKER.git
cd HABIT-TRACKER
```

### 2. Configure Database & Environment Variables

`backend/src/main/resources/application.properties` reads database connection details from environment variables with sensible local defaults (no credentials are hardcoded):

| Variable | Default | Description |
| --- | --- | --- |
| `DB_URL` | `jdbc:mysql://localhost:3306/lifeos?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC` | JDBC connection URL |
| `DB_USERNAME` | `root` | MySQL username |
| `DB_PASSWORD` | *(empty)* | MySQL password |

Set `DB_PASSWORD` before starting the backend:

**PowerShell (Windows):**
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

**Bash (macOS/Linux):**
```bash
export DB_USERNAME=root
export DB_PASSWORD=your_mysql_password
```

Alternatively, create an ignored `backend/src/main/resources/application-local.properties` file and launch Spring Boot with `--spring.profiles.active=local`.

> **Note:** On startup, `createDatabaseIfNotExist=true` creates the `lifeos` database automatically, Hibernate (`spring.jpa.hibernate.ddl-auto=update`) manages schema updates, and `DataInitializerService` seeds default settings, 9 habits, 15 daily routine tasks, and initial tracker records for today if the tables are empty. You can also inspect or run the full DDL manually via [`backend/src/main/resources/schema.sql`](backend/src/main/resources/schema.sql).

### 3. Run the Backend (Spring Boot)

**Windows (PowerShell / CMD):**
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**
```bash
cd backend
chmod +x mvnw
./mvnw spring-boot:run
```

The REST API starts on **`http://localhost:8080`** (base path `/api/v1`).

### 4. Run the Frontend (React + Vite)

Open a new terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server starts on **`http://localhost:5173`** and communicates with `http://localhost:8080/api/v1` (configured in `frontend/src/services/api.js` and `frontend/vite.config.js`).

---

## Build & Lint Commands

**Backend compile:**
```bash
cd backend
./mvnw clean compile    # Windows: .\mvnw.cmd clean compile
```

**Frontend lint & production build:**
```bash
cd frontend
npm run lint            # Runs oxlint
npm run build           # Outputs production bundle to frontend/dist/
npm run preview         # Preview production build locally
```

---

## Database Schema

Defined in [`backend/src/main/resources/schema.sql`](backend/src/main/resources/schema.sql) and mapped via JPA entities in `com.lifeos.entity`:

| Table | Purpose |
| --- | --- |
| `routine_tasks` | Time-blocked daily tasks, categories, priorities, repeat days, points, and completion status |
| `habit_tracker` | Core habit definitions, weekly targets, current streak, and best streak |
| `habit_logs` | Daily completion logs linked to `habit_tracker` (`unique (habit_id, log_date)`) |
| `water_tracker` | Daily total water intake (`ml`) and daily goal (`ml`) |
| `study_tracker` | Individual study sessions with subject, duration (`minutes`), and notes |
| `editing_tracker` | Daily editing minutes (`session1_minutes`, `session2_minutes`), completed projects, and notes |
| `gym_tracker` | Workout split, duration (`minutes`), exercise JSON payload, completion flag, and notes |
| `sleep_tracker` | Daily bedtime, wake time, duration (`minutes`), sleep quality (`1–5`), and notes |
| `reading_tracker` | Book title, author, pages read, current page, and total pages |
| `mood_tracker` | Daily mood emoji, numeric rating (`1–5`), journal notes, and triggers |
| `daily_progress` | Daily completion percentage, productivity score, task counts, and streak summary |
| `settings` | Global user goals (`water_goal_ml`, `study_goal_minutes`, `gym_goal_days`, `sleep_goal_minutes`, `reading_goal_pages`) and UI preferences |

---

## REST API Reference

Base URL: `http://localhost:8080/api/v1` (dates use ISO `YYYY-MM-DD` format).

| Module | Method & Endpoint | Description |
| --- | --- | --- |
| **Dashboard** | `GET /dashboard?date=` | Aggregated daily summary, productivity score, upcoming task, quote, and routine tasks |
| **Routines** | `GET /routines?date=` | List tasks for a date (auto-initializes defaults if empty) |
| | `POST /routines` | Create a routine task |
| | `PUT /routines/{id}` | Update a routine task |
| | `PATCH /routines/{id}/toggle` | Toggle task completion status |
| | `DELETE /routines/{id}` | Delete a routine task |
| **Habits** | `GET /habits` | List all tracked habits |
| | `GET /habits/logs?startDate=&endDate=` or `?date=` | Fetch habit completion logs by date or range |
| | `POST /habits/{habitId}/toggle?date=` | Toggle habit completion for a date and recalculate streaks |
| **Water** | `GET /water?date=` | Get water intake & goal for a date |
| | `GET /water/history?startDate=&endDate=` | Get hydration history over a date range |
| | `POST /water/add?amountMl=&date=` | Add (or adjust) water intake in milliliters |
| | `POST /water/reset?date=` | Reset water intake for a date to `0` |
| **Study** | `GET /study?date=` | Get study sessions for a date |
| | `GET /study/history?startDate=&endDate=` | Get study history over a date range |
| | `POST /study` | Log a new study session |
| | `DELETE /study/{id}` | Delete a study session |
| **Editing** | `GET /editing?date=` | Get editing log for a date |
| | `GET /editing/history?startDate=&endDate=` | Get editing history over a date range |
| | `POST /editing` | Create or update editing log for a date |
| **Gym** | `GET /gym?date=` | Get gym workouts for a date |
| | `GET /gym/history?startDate=&endDate=` | Get workout history over a date range |
| | `POST /gym` | Log a gym workout |
| | `DELETE /gym/{id}` | Delete a gym workout |
| **Sleep** | `GET /sleep?date=` | Get sleep log for a date |
| | `GET /sleep/history?startDate=&endDate=` | Get sleep history over a date range |
| | `POST /sleep` | Save or update sleep log for a date |
| **Reading** | `GET /reading?date=` | Get reading logs for a date |
| | `GET /reading/history?startDate=&endDate=` | Get reading history over a date range |
| | `POST /reading` | Log reading progress |
| **Mood** | `GET /mood?date=` | Get mood log for a date |
| | `GET /mood/history?startDate=&endDate=` | Get mood history over a date range |
| | `POST /mood` | Save or update mood log for a date |
| **Settings** | `GET /settings` | Fetch current goals and theme settings |
| | `PUT /settings` | Update goals and theme settings |

---

## Keyboard Shortcuts & Themes

- **`Ctrl + K`** (Windows/Linux) or **`Cmd + K`** (macOS): Open the global Command Palette.
- **`↑` / `↓`**, **`Enter`**, **`Esc`**: Navigate, execute, or close Command Palette actions.
- **Theme Switcher**: Click the Sun/Moon icon in the top header bar to toggle between **Dark Linear** and **Light Neumorphism** modes.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
