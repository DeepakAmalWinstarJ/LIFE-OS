import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Award, CheckCircle, Calendar, Sparkles } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ProgressBar from '../components/common/ProgressBar';
import { useAppData } from '../context/AppDataContext';

export const HabitTracker = () => {
  const { habits, toggleHabit, selectedDate } = useAppData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Flame className="w-7 h-7 text-[#FACC15] fill-[#FACC15]" />
            <span>Habit Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Build consistency. Target date: <span className="text-[#7C5CFF] font-black font-mono">{selectedDate}</span>
          </p>
        </div>
      </div>

      {/* Grid of 9 Core Habits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map((habit) => {
          return (
            <GlassCard key={habit.id} hover={false} className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#FACC15] border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000]">
                    <Sparkles className="w-6 h-6 fill-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">{habit.title}</h3>
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 bg-[#11151C] border border-black rounded text-[#7C5CFF]">
                      {habit.category || 'HEALTH'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => toggleHabit(habit.id)}
                  className="px-4 py-2 brutal-btn bg-[#202532] text-[#FACC15] text-xs font-black hover:bg-[#252C3D]"
                >
                  Log Today
                </button>
              </div>

              {/* Streaks & Target */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-[#11151C] border-2 border-black rounded-xl text-center">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase">Current Streak</p>
                  <p className="text-xl font-black text-[#FACC15] flex items-center justify-center gap-1">
                    <Flame className="w-4 h-4 fill-[#FACC15]" /> {habit.currentStreak || 0}d
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase">Best Streak</p>
                  <p className="text-xl font-black text-[#7C5CFF] flex items-center justify-center gap-1">
                    <Award className="w-4 h-4" /> {habit.bestStreak || 0}d
                  </p>
                </div>
              </div>

              <ProgressBar
                value={habit.currentStreak || 1}
                max={7}
                color="bg-[#FACC15]"
                label="Weekly Target"
                showValue={true}
              />
            </GlassCard>
          );
        })}
      </div>
    </motion.div>
  );
};

export default HabitTracker;
