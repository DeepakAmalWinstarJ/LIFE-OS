import React from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';
import Calendar from 'react-calendar';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

export const CalendarView = () => {
  const { selectedDate, setSelectedDate, routines } = useAppData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <CalendarIcon className="w-7 h-7 text-[#06B6D4]" />
            <span>Productivity Calendar</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Review completed, partial, and missed productivity days.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Full Interactive Calendar */}
        <GlassCard hover={false} className="lg:col-span-2 p-6 space-y-4">
          <div className="flex items-center gap-4 mb-2 text-xs font-black">
            <div className="flex items-center gap-1.5 text-[#22C55E]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Completed Day
            </div>
            <div className="flex items-center gap-1.5 text-[#FACC15]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15]" /> Partial Day
            </div>
            <div className="flex items-center gap-1.5 text-[#7C5CFF]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7C5CFF]" /> Active Day
            </div>
          </div>

          <Calendar
            onChange={(d) => {
              const yr = d.getFullYear();
              const mo = String(d.getMonth() + 1).padStart(2, '0');
              const da = String(d.getDate()).padStart(2, '0');
              setSelectedDate(`${yr}-${mo}-${da}`);
            }}
            value={new Date(selectedDate)}
            tileClassName={({ date }) => {
              const day = date.getDate();
              if (day % 3 === 0) return 'border-b-2 border-[#22C55E]';
              if (day % 3 === 1) return 'border-b-2 border-[#FACC15]';
              return 'border-b-2 border-[#7C5CFF]';
            }}
          />
        </GlassCard>

        {/* Selected Date Summary */}
        <GlassCard hover={false} className="space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#06B6D4]" />
            <span>Tasks for {selectedDate}</span>
          </h3>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {routines.map((t) => (
              <div
                key={t.id}
                className="p-3.5 brutal-card bg-[#11151C] flex items-center justify-between"
              >
                <div>
                  <h4 className={`text-xs font-extrabold ${t.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                    {t.title}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-300 mt-0.5">{t.startTime} - {t.category}</p>
                </div>
                {t.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#FACC15] shrink-0" />
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default CalendarView;
