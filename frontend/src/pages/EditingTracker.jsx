import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Film, CheckCircle2, Save, Sparkles } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const EditingTracker = () => {
  const { editing, saveEditingData, selectedDate } = useAppData();

  const [session1, setSession1] = useState(editing?.session1Minutes || 90);
  const [session2, setSession2] = useState(editing?.session2Minutes || 45);
  const [projects, setProjects] = useState(editing?.completedProjects || 1);
  const [notes, setNotes] = useState(editing?.projectNotes || '');

  const handleSave = (e) => {
    e.preventDefault();
    saveEditingData({
      session1Minutes: Number(session1),
      session2Minutes: Number(session2),
      completedProjects: Number(projects),
      projectNotes: notes,
    });
  };

  const totalMinutes = Number(session1) + Number(session2);
  const totalHours = (totalMinutes / 60).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Video className="w-7 h-7 text-[#EC4899]" />
            <span>Editing Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Track video production, timeline editing, rendering & completed projects.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Session 1 & 2 Inputs */}
        <GlassCard hover={false} className="space-y-5">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Film className="w-5 h-5 text-[#EC4899]" />
            <span>Editing Sessions</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">
                Session 1 Duration (Minutes)
              </label>
              <input
                type="number"
                value={session1}
                onChange={(e) => setSession1(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">
                Session 2 Duration (Minutes)
              </label>
              <input
                type="number"
                value={session2}
                onChange={(e) => setSession2(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">
                Completed Projects Counter
              </label>
              <input
                type="number"
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                className="w-full brutal-input font-black"
              />
            </div>
          </div>
        </GlassCard>

        {/* Project Notes */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#EC4899]" />
              <span>Project Details & Render Log</span>
            </h3>

            <textarea
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full brutal-input text-sm font-bold"
              placeholder="e.g. Edited vlog intro cut, added color grading, sound design & 4K export"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <div>
              <p className="text-xs font-black text-slate-400">Total Hours Today</p>
              <p className="text-2xl font-black text-[#EC4899]">{totalHours} Hours ({totalMinutes} mins)</p>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 brutal-btn-primary text-white font-black text-sm"
            >
              <Save className="w-4 h-4" /> Save Editing Log
            </button>
          </div>
        </GlassCard>
      </form>
    </motion.div>
  );
};

export default EditingTracker;
