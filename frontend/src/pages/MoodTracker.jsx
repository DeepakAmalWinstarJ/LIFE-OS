import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smile, Save, Sparkles } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

const MOODS = [
  { emoji: '😀', label: 'Awesome', rating: 5 },
  { emoji: '😄', label: 'Happy', rating: 5 },
  { emoji: '😊', label: 'Good', rating: 4 },
  { emoji: '😐', label: 'Neutral', rating: 3 },
  { emoji: '😞', label: 'Stressed', rating: 2 },
  { emoji: '😴', label: 'Tired', rating: 2 },
];

export const MoodTracker = () => {
  const { mood, saveMoodLog, selectedDate } = useAppData();

  const [selectedEmoji, setSelectedEmoji] = useState(mood?.moodEmoji || '😊');
  const [notes, setNotes] = useState(mood?.notes || '');
  const [triggers, setTriggers] = useState(mood?.triggers || '');

  const handleSave = (e) => {
    e.preventDefault();
    const found = MOODS.find((m) => m.emoji === selectedEmoji) || MOODS[2];
    saveMoodLog({
      moodEmoji: selectedEmoji,
      moodRating: found.rating,
      notes,
      triggers,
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
            <Smile className="w-7 h-7 text-[#FACC15]" />
            <span>Mood Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Track daily emotional well-being and productivity triggers.
          </p>
        </div>
      </div>

      <GlassCard hover={false} className="max-w-2xl mx-auto space-y-6">
        <h3 className="text-xl font-black text-white text-center">How are you feeling today?</h3>

        {/* Emoji Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3.5">
          {MOODS.map((m) => (
            <button
              key={m.emoji}
              type="button"
              onClick={() => setSelectedEmoji(m.emoji)}
              className={`flex flex-col items-center justify-center p-4 rounded-[18px] border-2 border-black transition-all ${
                selectedEmoji === m.emoji
                  ? 'bg-[#7C5CFF] text-white font-black shadow-[4px_4px_0px_#000] scale-[1.05]'
                  : 'bg-[#11151C] text-slate-300 hover:text-white hover:bg-[#202532]'
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="text-xs font-bold mt-2">{m.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-black text-slate-300 mb-1">Journal Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full brutal-input text-sm font-bold"
              placeholder="What went well today?"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-300 mb-1">Mood Triggers</label>
            <input
              type="text"
              value={triggers}
              onChange={(e) => setTriggers(e.target.value)}
              className="w-full brutal-input"
              placeholder="e.g. Good workout, high focus coding session"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 brutal-btn-primary text-white font-black text-sm"
          >
            Save Mood Log
          </button>
        </form>
      </GlassCard>
    </motion.div>
  );
};

export default MoodTracker;
