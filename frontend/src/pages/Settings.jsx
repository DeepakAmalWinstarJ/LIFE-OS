import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Save, Palette, Target, RotateCcw } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const Settings = () => {
  const { settings, updateSettingsData } = useAppData();

  const [waterGoal, setWaterGoal] = useState(settings?.waterGoalMl || 3000);
  const [studyGoal, setStudyGoal] = useState(settings?.studyGoalMinutes || 180);
  const [gymGoal, setGymGoal] = useState(settings?.gymGoalDays || 5);
  const [sleepGoal, setSleepGoal] = useState(settings?.sleepGoalMinutes || 480);
  const [readingGoal, setReadingGoal] = useState(settings?.readingGoalPages || 30);
  const [accent, setAccent] = useState(settings?.themeAccent || 'purple');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettingsData({
      waterGoalMl: Number(waterGoal),
      studyGoalMinutes: Number(studyGoal),
      gymGoalDays: Number(gymGoal),
      sleepGoalMinutes: Number(sleepGoal),
      readingGoalPages: Number(readingGoal),
      themeAccent: accent,
      darkMode: true,
    });
  };

  const accents = ['purple', 'cyan', 'blue', 'emerald', 'amber'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <SettingsIcon className="w-7 h-7 text-[#7C5CFF]" />
            <span>Application Settings</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Customize daily targets, goals, and accent themes.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Targets & Goals */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-[#7C5CFF]" />
            <span>Daily Targets & Goals</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Water Goal (Milliliters)</label>
              <input
                type="number"
                value={waterGoal}
                onChange={(e) => setWaterGoal(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Study Goal (Minutes)</label>
              <input
                type="number"
                value={studyGoal}
                onChange={(e) => setStudyGoal(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Gym Days / Week</label>
              <input
                type="number"
                value={gymGoal}
                onChange={(e) => setGymGoal(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Sleep Goal (Minutes)</label>
              <input
                type="number"
                value={sleepGoal}
                onChange={(e) => setSleepGoal(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Reading Goal (Pages/Day)</label>
              <input
                type="number"
                value={readingGoal}
                onChange={(e) => setReadingGoal(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>
          </div>
        </GlassCard>

        {/* Theme & Accent Colors */}
        <GlassCard hover={false} className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#EC4899]" />
              <span>Appearance</span>
            </h3>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-2">Accent Color Theme</label>
              <div className="flex items-center gap-3">
                {accents.map((acc) => (
                  <button
                    key={acc}
                    type="button"
                    onClick={() => setAccent(acc)}
                    className={`w-9 h-9 rounded-full border-2 border-black transition-all ${
                      accent === acc ? 'scale-125 shadow-[2px_2px_0px_#000]' : 'opacity-70'
                    } ${
                      acc === 'purple'
                        ? 'bg-[#7C5CFF]'
                        : acc === 'cyan'
                        ? 'bg-[#06B6D4]'
                        : acc === 'blue'
                        ? 'bg-[#3B82F6]'
                        : acc === 'emerald'
                        ? 'bg-[#22C55E]'
                        : 'bg-[#FACC15]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 brutal-btn-primary text-white font-black text-sm flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </GlassCard>
      </form>
    </motion.div>
  );
};

export default Settings;
