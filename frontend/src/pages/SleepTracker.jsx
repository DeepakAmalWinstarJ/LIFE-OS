import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Star, Save } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const SleepTracker = () => {
  const { sleep, saveSleepData, selectedDate } = useAppData();

  const [sleepTime, setSleepTime] = useState(sleep?.sleepTime || '23:00');
  const [wakeTime, setWakeTime] = useState(sleep?.wakeTime || '07:00');
  const [quality, setQuality] = useState(sleep?.sleepQuality || 4);
  const [notes, setNotes] = useState(sleep?.notes || '');

  // Calculate duration automatically
  const calculateDuration = () => {
    try {
      const [sH, sM] = sleepTime.split(':').map(Number);
      const [wH, wM] = wakeTime.split(':').map(Number);
      let diff = wH * 60 + wM - (sH * 60 + sM);
      if (diff <= 0) diff += 24 * 60; // crossed midnight
      return diff;
    } catch {
      return 480;
    }
  };

  const durationMinutes = calculateDuration();
  const durationHours = (durationMinutes / 60).toFixed(1);

  const handleSave = (e) => {
    e.preventDefault();
    saveSleepData({
      sleepTime,
      wakeTime,
      durationMinutes,
      sleepQuality: Number(quality),
      notes,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Moon className="w-7 h-7 text-[#3B82F6]" />
            <span>Sleep Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Optimize rest, circadian rhythm, and sleep quality.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard hover={false} className="space-y-5">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Moon className="w-5 h-5 text-[#3B82F6]" />
            <span>Sleep Schedule</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-300 mb-1 flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-[#3B82F6]" /> Bedtime (Sleep Time)
              </label>
              <input
                type="time"
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                className="w-full brutal-input font-mono font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-[#FACC15]" /> Wake Up Time
              </label>
              <input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full brutal-input font-mono font-black"
              />
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false} className="lg:col-span-2 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-black text-white">Sleep Quality & Notes</h3>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-2">Sleep Rating (1-5)</label>
              <div className="flex items-center gap-2.5">
                {[1, 2, 3, 4, 5].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuality(q)}
                    className={`flex-1 py-3 font-black text-sm border-2 border-black rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                      quality === q
                        ? 'bg-[#7C5CFF] text-white shadow-[3px_3px_0px_#000]'
                        : 'bg-[#11151C] text-slate-300 hover:text-white'
                    }`}
                  >
                    <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" /> {q}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full brutal-input"
                placeholder="e.g. Slept deeply, no late night caffeine"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <div>
              <p className="text-xs font-black text-slate-400">Calculated Sleep Duration</p>
              <p className="text-2xl font-black text-[#3B82F6]">{durationHours} Hours ({durationMinutes} mins)</p>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 brutal-btn-primary text-white font-black text-sm"
            >
              <Save className="w-4 h-4" /> Save Sleep Log
            </button>
          </div>
        </GlassCard>
      </form>
    </motion.div>
  );
};

export default SleepTracker;
