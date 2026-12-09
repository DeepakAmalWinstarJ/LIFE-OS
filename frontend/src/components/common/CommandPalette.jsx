import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  CheckSquare,
  Dumbbell,
  Droplet,
  BookOpen,
  Video,
  Moon,
  Flame,
  BarChart3,
  Settings,
  Plus,
  Zap,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';

export const CommandPalette = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { addWaterIntake, saveGymWorkout, logStudySession, showToast, routines, toggleRoutineTask } = useAppData();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = [
    { id: 'nav-dashboard', title: 'Go to Dashboard', category: 'Navigation', icon: LayoutDashboard, run: () => navigate('/') },
    { id: 'nav-routine', title: 'Go to Daily Routine', category: 'Navigation', icon: CheckSquare, run: () => navigate('/routine') },
    { id: 'nav-gym', title: 'Go to Gym OS', category: 'Navigation', icon: Dumbbell, run: () => navigate('/gym') },
    { id: 'nav-water', title: 'Go to Water Tracker', category: 'Navigation', icon: Droplet, run: () => navigate('/water') },
    { id: 'nav-study', title: 'Go to Study Tracker', category: 'Navigation', icon: BookOpen, run: () => navigate('/study') },
    { id: 'nav-editing', title: 'Go to Editing Tracker', category: 'Navigation', icon: Video, run: () => navigate('/editing') },
    { id: 'nav-habits', title: 'Go to Habit Tracker', category: 'Navigation', icon: Flame, run: () => navigate('/habits') },
    { id: 'nav-analytics', title: 'Go to Analytics', category: 'Navigation', icon: BarChart3, run: () => navigate('/analytics') },
    { id: 'nav-settings', title: 'Go to Settings', category: 'Navigation', icon: Settings, run: () => navigate('/settings') },
    
    // Quick Actions
    { id: 'act-water-500', title: 'Add +500ml Water', category: 'Quick Action', icon: Plus, run: () => addWaterIntake(500) },
    { id: 'act-water-1000', title: 'Add +1000ml (1L) Water', category: 'Quick Action', icon: Plus, run: () => addWaterIntake(1000) },
    { id: 'act-study-30', title: 'Log 30 Mins Study', category: 'Quick Action', icon: Zap, run: () => logStudySession({ subject: 'Quick Session', durationMinutes: 30 }) },
    { id: 'act-gym-done', title: 'Log Today Gym Workout', category: 'Quick Action', icon: Zap, run: () => saveGymWorkout({ workoutSplit: 'Chest', durationMinutes: 60, completed: true }) },
  ];

  const filtered = actions.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase()) || a.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].run();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="w-full max-w-xl brutal-modal overflow-hidden shadow-2xl"
        >
          {/* Header Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <Search className="w-5 h-5 text-[#7C5CFF]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search... (e.g. water, gym, study)"
              className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-500"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400 font-bold">
                No matching commands found.
              </div>
            ) : (
              filtered.map((action, idx) => {
                const Icon = action.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={action.id}
                    onClick={() => {
                      action.run();
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                      isSelected
                        ? 'bg-[#7C5CFF] text-white shadow-md'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#7C5CFF]'}`} />
                      <span>{action.title}</span>
                    </div>
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${isSelected ? 'bg-black/30 text-white' : 'bg-white/5 text-slate-400'}`}>
                      {action.category}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="px-4 py-2 bg-[#11151C] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Navigation: ↑ ↓ to select</span>
            <span>Enter to run • Esc to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
