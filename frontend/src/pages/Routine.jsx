import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  Plus,
  Trash2,
  Edit2,
  Clock,
  Tag,
  Star,
  Calendar,
  Filter,
  X,
  Sun,
  Sunrise,
  Sunset,
  Zap,
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const Routine = () => {
  const { routines, toggleRoutineTask, addRoutineTask, updateRoutineTask, deleteRoutineTask, selectedDate, showToast } = useAppData();

  const [filterCategory, setFilterCategory] = useState('ALL');
  const [timeFilter, setTimeFilter] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'ROUTINE',
    priority: 'MEDIUM',
    startTime: '09:00',
    endTime: '09:30',
    reminderTime: '08:55',
    repeatDays: 'DAILY',
    notes: '',
    points: 10,
  });

  const handleOpenModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData({
        title: task.title || '',
        description: task.description || '',
        category: task.category || 'ROUTINE',
        priority: task.priority || 'MEDIUM',
        startTime: task.startTime || '09:00',
        endTime: task.endTime || '09:30',
        reminderTime: task.reminderTime || '08:55',
        repeatDays: task.repeatDays || 'DAILY',
        notes: task.notes || '',
        points: task.points || 10,
      });
    } else {
      setEditingTask(null);
      setFormData({
        title: '',
        description: '',
        category: 'ROUTINE',
        priority: 'MEDIUM',
        startTime: '09:00',
        endTime: '09:30',
        reminderTime: '08:55',
        repeatDays: 'DAILY',
        notes: '',
        points: 10,
      });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingTask) {
      updateRoutineTask(editingTask.id, formData);
    } else {
      addRoutineTask(formData);
    }
    setShowModal(false);
  };

  // 1-Tap Complete Morning Routine (Tasks before 12:00)
  const handleCompleteMorningRoutine = () => {
    const morningTasks = routines.filter((t) => {
      if (!t.startTime) return false;
      const h = Number(t.startTime.split(':')[0]);
      return h >= 6 && h < 12 && !t.completed;
    });
    morningTasks.forEach((t) => toggleRoutineTask(t.id));
    showToast(`Marked ${morningTasks.length} morning tasks complete! 🌅`);
  };

  const categories = ['ALL', 'ROUTINE', 'WORK', 'HEALTH', 'FITNESS', 'STUDY', 'PERSONAL'];

  const filteredTasks = routines.filter((t) => {
    // Category Filter
    if (filterCategory !== 'ALL' && t.category !== filterCategory) return false;

    // Time Filter
    if (timeFilter !== 'ALL' && t.startTime) {
      const h = Number(t.startTime.split(':')[0]);
      if (timeFilter === 'MORNING' && (h < 6 || h >= 12)) return false;
      if (timeFilter === 'AFTERNOON' && (h < 12 || h >= 17)) return false;
      if (timeFilter === 'EVENING' && (h < 17 || h > 23)) return false;
    }
    return true;
  });

  const completedCount = routines.filter((t) => t.completed).length;
  const totalCount = routines.length;
  const progressPct = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <CheckSquare className="w-7 h-7 text-[#7C5CFF]" />
            <span>Daily Routine</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Date: <span className="text-[#7C5CFF] font-black font-mono">{selectedDate}</span> • {completedCount}/{totalCount} completed ({progressPct}%)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCompleteMorningRoutine}
            className="flex items-center gap-1.5 px-4 py-2.5 brutal-btn bg-[#22C55E] text-white text-xs font-extrabold hover:bg-emerald-600"
            title="Mark all morning routine tasks before 12:00 PM as complete"
          >
            <Zap className="w-3.5 h-3.5 fill-white" />
            <span className="hidden sm:inline">1-Tap Morning Done</span>
          </button>

          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 brutal-btn-primary text-xs sm:text-sm font-black"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Time Period & Category Filters */}
      <div className="space-y-3">
        {/* Time Filters (Morning, Afternoon, Evening) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-bold text-slate-400 shrink-0 mr-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Time:
          </span>
          {[
            { id: 'ALL', label: 'All Day', icon: Sun },
            { id: 'MORNING', label: 'Morning (6-12)', icon: Sunrise },
            { id: 'AFTERNOON', label: 'Afternoon (12-5)', icon: Sun },
            { id: 'EVENING', label: 'Evening (5-11)', icon: Sunset },
          ].map((tf) => {
            const Icon = tf.icon;
            return (
              <button
                key={tf.id}
                onClick={() => setTimeFilter(tf.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold transition-all border border-white/10 rounded-xl ${
                  timeFilter === tf.id
                    ? 'bg-[#7C5CFF] text-white shadow-md'
                    : 'bg-[#181C25] text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tf.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 text-xs font-bold transition-all border border-white/10 rounded-xl ${
                filterCategory === cat
                  ? 'bg-[#7C5CFF] text-white'
                  : 'bg-[#181C25] text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3.5">
        {filteredTasks.length === 0 ? (
          <GlassCard hover={false} className="p-8 text-center space-y-2">
            <p className="text-sm font-bold text-slate-400">No routine tasks found for this filter.</p>
          </GlassCard>
        ) : (
          filteredTasks.map((t) => (
            <GlassCard key={t.id} hover={false} className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleRoutineTask(t.id)}
                    className="w-5 h-5 mt-0.5 rounded-md text-[#7C5CFF] focus:ring-[#7C5CFF] cursor-pointer shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className={`text-sm sm:text-base font-extrabold ${
                          t.completed ? 'line-through opacity-50' : 'text-white'
                        }`}
                      >
                        {t.title}
                      </h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-[#11151C] border border-white/10 rounded text-[#7C5CFF]">
                        {t.category || 'ROUTINE'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 font-medium mt-1">
                      {t.description || 'Routine activity.'}
                    </p>

                    <div className="flex items-center gap-4 mt-3 text-xs font-bold text-slate-400 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#7C5CFF]" />
                        {t.startTime} - {t.endTime}
                      </span>
                      {t.notes && <span>• {t.notes}</span>}
                      {t.points > 0 && <span className="text-amber-400 font-mono">+{t.points} pts</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleOpenModal(t)}
                    className="p-2 brutal-btn text-slate-300 hover:text-white"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteRoutineTask(t.id)}
                    className="p-2 brutal-btn text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </div>

      {/* Add / Edit Task Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg brutal-modal p-6 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-black text-white">
                {editingTask ? 'Edit Task' : 'Add Custom Task'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full brutal-input text-sm font-bold"
                  placeholder="e.g. Morning Jog"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full brutal-input text-xs font-medium"
                  placeholder="e.g. 3km run in the park"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full brutal-input font-mono font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full brutal-input font-mono font-bold text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 brutal-btn text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 brutal-btn-primary text-xs font-black"
                >
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Routine;
