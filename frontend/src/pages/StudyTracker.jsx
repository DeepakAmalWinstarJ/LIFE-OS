import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, Pause, Square, RotateCcw, Clock, Plus, Trash2 } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const StudyTracker = () => {
  const { studySessions, logStudySession, deleteStudySession, selectedDate } = useAppData();

  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [subject, setSubject] = useState('Full-Stack Development');
  const [notes, setNotes] = useState('');

  // Pomodoro / Timer Ticker
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);

  const handleStopSave = () => {
    setIsActive(false);
    if (seconds < 60) return;
    const durationMinutes = Math.round(seconds / 60);
    logStudySession({ subject, durationMinutes, notes });
    setSeconds(0);
    setNotes('');
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const formatTimer = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const todayMinutes = studySessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const todayHours = (todayMinutes / 60).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-[#7C5CFF]" />
            <span>Study Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Daily Goal: <span className="text-[#7C5CFF] font-black">3 Hours</span> • Today: <span className="text-[#22C55E] font-black">{todayHours} Hours</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Timer Card */}
        <GlassCard hover={false} className="flex flex-col items-center justify-center p-8 space-y-6 text-center">
          <div className="space-y-1 w-full">
            <span className="text-xs font-black uppercase tracking-wider text-[#7C5CFF]">Pomodoro Stopwatch</span>
            <div className="text-4xl md:text-5xl font-black text-white font-mono tracking-wider py-4 my-2 bg-[#11151C] border-3 border-black rounded-xl shadow-[4px_4px_0px_#000]">
              {formatTimer(seconds)}
            </div>
          </div>

          <div className="w-full space-y-3">
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full brutal-input text-center text-sm font-black"
              placeholder="Subject / Topic"
            />
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full brutal-input text-center text-xs font-bold"
              placeholder="Session Notes"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!isActive ? (
              <button
                onClick={handleStart}
                className="flex items-center gap-2 px-6 py-3 brutal-btn-primary text-white font-black text-sm"
              >
                <Play className="w-4 h-4 fill-white" /> Start
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center gap-2 px-6 py-3 brutal-btn bg-[#FACC15] text-black font-black text-sm"
              >
                <Pause className="w-4 h-4 fill-black" /> Pause
              </button>
            )}

            <button
              onClick={handleStopSave}
              className="flex items-center gap-2 px-5 py-3 brutal-btn-success text-black font-black text-sm"
            >
              <Square className="w-4 h-4 fill-black" /> Save
            </button>

            <button
              onClick={handleReset}
              className="p-3 brutal-btn bg-[#202532] text-slate-200 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>

        {/* Sessions History List */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#7C5CFF]" />
            <span>Today's Study Sessions</span>
          </h3>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {studySessions.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between p-4 brutal-card bg-[#11151C]"
              >
                <div>
                  <h4 className="text-sm font-black text-white">{s.subject || 'Study Session'}</h4>
                  <p className="text-xs text-slate-300 font-bold mt-0.5">{s.notes || 'No extra notes'}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-black text-[#7C5CFF] font-mono">{s.durationMinutes} mins</span>
                  <button
                    onClick={() => deleteStudySession(s.id)}
                    className="p-2.5 brutal-btn bg-[#EF4444] text-white hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default StudyTracker;
