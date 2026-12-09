import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppDataProvider } from './context/AppDataContext';
import { DateTimeProvider } from './context/DateTimeContext';
import AppLayout from './components/layout/AppLayout';

import Dashboard from './pages/Dashboard';
import Routine from './pages/Routine';
import HabitTracker from './pages/HabitTracker';
import StudyTracker from './pages/StudyTracker';
import EditingTracker from './pages/EditingTracker';
import WaterTracker from './pages/WaterTracker';
import GymTracker from './pages/GymTracker';
import SleepTracker from './pages/SleepTracker';
import MoodTracker from './pages/MoodTracker';
import ReadingTracker from './pages/ReadingTracker';
import CalendarView from './pages/CalendarView';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

export function App() {
  return (
    <DateTimeProvider>
      <AppDataProvider>
        <Router>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/routine" element={<Routine />} />
              <Route path="/habits" element={<HabitTracker />} />
              <Route path="/study" element={<StudyTracker />} />
              <Route path="/editing" element={<EditingTracker />} />
              <Route path="/water" element={<WaterTracker />} />
              <Route path="/gym" element={<GymTracker />} />
              <Route path="/sleep" element={<SleepTracker />} />
              <Route path="/reading" element={<ReadingTracker />} />
              <Route path="/mood" element={<MoodTracker />} />
              <Route path="/calendar" element={<CalendarView />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </AppLayout>
        </Router>
      </AppDataProvider>
    </DateTimeProvider>
  );
}

export default App;
