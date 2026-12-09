import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Flame,
  Droplet,
  BookOpen,
  Video,
  Dumbbell,
  Moon,
  Smile,
  Calendar as CalendarIcon,
  Sparkles,
  ArrowRight,
  Quote,
  Activity,
} from 'lucide-react';
import Calendar from 'react-calendar';
import GlassCard from '../components/common/GlassCard';
import CircularProgress from '../components/common/CircularProgress';
import { useAppData } from '../context/AppDataContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { dashboardData, selectedDate, setSelectedDate, toggleRoutineTask } = useAppData();
  const navigate = useNavigate();

  const [countdownStr, setCountdownStr] = useState('');

  // Ticking countdown timer for upcoming task
  useEffect(() => {
    if (!dashboardData?.upcomingTask?.startTime) {
      setCountdownStr('15 mins');
      return;
    }
    const updateCountdown = () => {
      const now = new Date();
      const [h, m] = dashboardData.upcomingTask.startTime.split(':').map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);

      const diffMs = target - now;
      if (diffMs <= 0) {
        setCountdownStr('Starting now!');
      } else {
        const mins = Math.floor(diffMs / 60000);
        const secs = Math.floor((diffMs % 60000) / 1000);
        setCountdownStr(`${mins}m ${secs}s`);
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [dashboardData?.upcomingTask]);

  const tasks = dashboardData?.todayTasks || [];
  const completedCount = dashboardData?.completedTasksCount || 0;
  const pendingCount = dashboardData?.pendingTasksCount || 0;
  const progressPct = dashboardData?.todayProgressPercentage || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 sm:space-y-8"
    >
      {/* Top Banner Hero */}
      <div className="relative overflow-hidden brutal-card bg-[#181C25] p-4 sm:p-6 md:p-8">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 bg-[#7C5CFF] border-2 border-black rounded-full text-white text-[11px] sm:text-xs font-black shadow-[2px_2px_0px_#000]">
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>LifeOS Productivity Hub</span>
            </div>
            <h1 className="text-xl sm:text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {dashboardData?.greeting || 'Good Day'}, Deepak Amal Winstar J
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl font-bold">
              Track routines, build unbreakable habits, and conquer your daily goals seamlessly.
            </p>
          </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-4 sm:gap-5 p-4 brutal-pressed bg-[#11151C]">
            <CircularProgress percentage={progressPct} size={90} strokeWidth={9} color="#7C5CFF" />
            <div className="space-y-1">
              <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-400">Daily Score</p>
              <p className="text-2xl sm:text-3xl font-black text-white">{dashboardData?.productivityScore || 85} / 100</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#22C55E]">{completedCount} tasks done today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Streak */}
        <GlassCard onClick={() => navigate('/habits')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Streak</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FACC15] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000]">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{dashboardData?.currentStreak || 5} Days</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">Best: {dashboardData?.bestStreak || 14} days</p>
          </div>
        </GlassCard>

        {/* Water */}
        <GlassCard onClick={() => navigate('/water')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Water</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#06B6D4] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000]">
              <Droplet className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{(dashboardData?.waterIntakeMl || 0) / 1000}L</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">Goal: {(dashboardData?.waterGoalMl || 3000) / 1000}L</p>
          </div>
        </GlassCard>

        {/* Study */}
        <GlassCard onClick={() => navigate('/study')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Study</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#7C5CFF] border-2 border-black flex items-center justify-center text-white font-black shadow-[2px_2px_0px_#000]">
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{dashboardData?.studyHoursToday || 0} hrs</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">Goal: 3.0 hrs</p>
          </div>
        </GlassCard>

        {/* Editing */}
        <GlassCard onClick={() => navigate('/editing')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Editing</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#EC4899] border-2 border-black flex items-center justify-center text-white font-black shadow-[2px_2px_0px_#000]">
              <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{dashboardData?.editingHoursToday || 0} hrs</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">2 Sessions</p>
          </div>
        </GlassCard>

        {/* Gym */}
        <GlassCard onClick={() => navigate('/gym')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Gym</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#22C55E] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000]">
              <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{dashboardData?.gymStatus || 'Pending'}</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">{dashboardData?.gymSplit || 'Chest'}</p>
          </div>
        </GlassCard>

        {/* Sleep */}
        <GlassCard onClick={() => navigate('/sleep')} className="flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-400">Sleep</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#3B82F6] border-2 border-black flex items-center justify-center text-white font-black shadow-[2px_2px_0px_#000]">
              <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-black text-white">{dashboardData?.sleepHoursToday || 7.5} hrs</p>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">Quality: {dashboardData?.sleepQualityToday || 4}/5</p>
          </div>
        </GlassCard>
      </div>

      {/* Main Section: Routines + Sidebar Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left 2 Cols: Routine Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard hover={false} className="space-y-6 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#7C5CFF]" />
                  <span>Today's Routine</span>
                </h3>
                <p className="text-xs text-slate-400 font-bold mt-1">
                  {completedCount} completed, {pendingCount} pending
                </p>
              </div>
              <button
                onClick={() => navigate('/routine')}
                className="flex items-center gap-1 text-xs font-black text-[#7C5CFF] hover:underline uppercase tracking-wider"
              >
                <span className="hidden sm:inline">Manage Routine</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Tasks List */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-3.5 sm:p-4 rounded-[16px] border-3 border-black transition-all ${
                    task.completed
                      ? 'bg-[#11151C] opacity-60 shadow-none'
                      : 'bg-[#202532] shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleRoutineTask(task.id)}
                      className="w-5 h-5 rounded-md text-[#7C5CFF] focus:ring-[#7C5CFF] cursor-pointer bg-black border-2 border-black shrink-0"
                    />
                    <div className="min-w-0">
                      <h4
                        className={`text-xs sm:text-sm font-extrabold truncate ${
                          task.completed ? 'line-through text-slate-500' : 'text-white'
                        }`}
                      >
                        {task.title}
                      </h4>
                      <p className="text-[11px] font-bold text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>{task.startTime}</span>
                        {task.category && (
                          <span className="px-2 py-0.5 bg-[#11151C] border border-black rounded text-[9px] sm:text-[10px] text-[#7C5CFF] font-mono font-black">
                            {task.category}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] sm:text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider border border-black shrink-0 ${
                      task.priority === 'HIGH' || task.priority === 'HIGHEST'
                        ? 'bg-[#EF4444] text-white'
                        : task.priority === 'MEDIUM'
                        ? 'bg-[#FACC15] text-black'
                        : 'bg-[#3B82F6] text-white'
                    }`}
                  >
                    {task.priority || 'MEDIUM'}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right 1 Col: Widgets */}
        <div className="space-y-6">
          {/* Upcoming Task Countdown Widget */}
          <GlassCard hover={false} className="space-y-4 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-[#7C5CFF] flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> Upcoming Task
              </span>
              <span className="text-xs font-black text-black bg-[#FACC15] px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000]">
                {countdownStr}
              </span>
            </div>
            {dashboardData?.upcomingTask ? (
              <div className="space-y-2">
                <h4 className="text-base sm:text-lg font-black text-white">{dashboardData.upcomingTask.title}</h4>
                <p className="text-xs font-bold text-slate-400">{dashboardData.upcomingTask.description || 'Next scheduled task'}</p>
                <div className="flex items-center gap-3 pt-2 text-xs font-mono font-bold text-[#06B6D4]">
                  <span>Start: {dashboardData.upcomingTask.startTime}</span>
                  <span>Category: {dashboardData.upcomingTask.category}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs font-bold text-slate-400">All tasks completed for today! 🎉</p>
            )}
          </GlassCard>

          {/* Mini Calendar Widget */}
          <GlassCard hover={false} className="space-y-3 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-black text-white flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[#06B6D4]" />
                <span>Calendar</span>
              </h4>
              <button
                onClick={() => navigate('/calendar')}
                className="text-xs font-extrabold text-[#7C5CFF] hover:underline"
              >
                View Full
              </button>
            </div>
            <Calendar
              onChange={(d) => {
                const yr = d.getFullYear();
                const mo = String(d.getMonth() + 1).padStart(2, '0');
                const da = String(d.getDate()).padStart(2, '0');
                setSelectedDate(`${yr}-${mo}-${da}`);
              }}
              value={new Date(selectedDate)}
            />
          </GlassCard>

          {/* Today's Quote Widget */}
          <GlassCard hover={false} className="space-y-3 p-4 sm:p-6">
            <div className="flex items-center gap-2 text-[#FACC15]">
              <Quote className="w-5 h-5" />
              <span className="text-xs font-black uppercase tracking-wider">Today's Quote</span>
            </div>
            <p className="text-xs text-slate-300 italic font-serif leading-relaxed">
              "{dashboardData?.dailyQuote || 'Small daily improvements over time lead to stunning results.'}"
            </p>
            <p className="text-[11px] font-extrabold text-slate-400 text-right">
              — {dashboardData?.quoteAuthor || 'Robin Sharma'}
            </p>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
