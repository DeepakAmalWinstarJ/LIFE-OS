import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart as PieIcon, Activity, Flame, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import GlassCard from '../components/common/GlassCard';
import { useAppData } from '../context/AppDataContext';

const completionData = [
  { day: 'Mon', score: 85 },
  { day: 'Tue', score: 92 },
  { day: 'Wed', score: 78 },
  { day: 'Thu', score: 88 },
  { day: 'Fri', score: 95 },
  { day: 'Sat', score: 90 },
  { day: 'Sun', score: 87 },
];

const categoryDistribution = [
  { name: 'Routine', value: 35, color: '#7C5CFF' },
  { name: 'Study', value: 25, color: '#3B82F6' },
  { name: 'Work / Editing', value: 20, color: '#EC4899' },
  { name: 'Fitness / Gym', value: 15, color: '#22C55E' },
  { name: 'Health', value: 5, color: '#06B6D4' },
];

const studyWaterData = [
  { day: 'Mon', studyHours: 2.5, waterL: 2.75 },
  { day: 'Tue', studyHours: 3.2, waterL: 3.0 },
  { day: 'Wed', studyHours: 2.0, waterL: 2.25 },
  { day: 'Thu', studyHours: 3.5, waterL: 3.25 },
  { day: 'Fri', studyHours: 4.0, waterL: 3.5 },
  { day: 'Sat', studyHours: 3.0, waterL: 3.0 },
  { day: 'Sun', studyHours: 2.8, waterL: 2.8 },
];

export const Analytics = () => {
  const { dashboardData } = useAppData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <BarChart3 className="w-7 h-7 text-[#7C5CFF]" />
            <span>Productivity Analytics</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Comprehensive breakdown of habits, study hours, sleep, hydration, and task completion.
          </p>
        </div>
      </div>

      {/* Completion Score Trend Line Chart */}
      <GlassCard hover={false} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#7C5CFF]" />
            <span>Weekly Productivity Score Trend</span>
          </h3>
          <span className="text-xs font-mono text-[#22C55E] font-black">+12% vs last week</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={completionData}>
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
              <YAxis stroke="#94A3B8" fontSize={11} domain={[50, 100]} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#181C25', border: '2px solid #000000', borderRadius: '0.75rem', boxShadow: '4px 4px 0px #000', color: '#F3F4F6' }}
                itemStyle={{ color: '#7C5CFF', fontWeight: 'bold' }}
              />
              <Line type="monotone" dataKey="score" stroke="#7C5CFF" strokeWidth={3.5} dot={{ r: 6, fill: '#7C5CFF' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* 2 Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Breakdown Pie */}
        <GlassCard hover={false} className="space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-[#EC4899]" />
            <span>Task Category Breakdown</span>
          </h3>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#181C25', border: '2px solid #000000', borderRadius: '0.75rem', boxShadow: '4px 4px 0px #000', color: '#F3F4F6' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-black">
            {categoryDistribution.map((cat) => (
              <div key={cat.name} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full border border-black" style={{ backgroundColor: cat.color }} />
                <span className="text-slate-300">{cat.name} ({cat.value}%)</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Study & Water Bar Comparison */}
        <GlassCard hover={false} className="space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#22C55E]" />
            <span>Study Hours vs Hydration</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyWaterData}>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
                <YAxis stroke="#94A3B8" fontSize={11} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#181C25', border: '2px solid #000000', borderRadius: '0.75rem', boxShadow: '4px 4px 0px #000', color: '#F3F4F6' }}
                />
                <Bar dataKey="studyHours" fill="#7C5CFF" radius={[6, 6, 0, 0]} name="Study (Hrs)" />
                <Bar dataKey="waterL" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Water (L)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Dark Brutalist 30-Day Activity Heatmap Matrix */}
      <GlassCard hover={false} className="space-y-4">
        <h3 className="text-lg font-black text-white flex items-center gap-2">
          <Flame className="w-5 h-5 text-[#FACC15] fill-[#FACC15]" />
          <span>30-Day Activity Heatmap</span>
        </h3>

        <div className="grid grid-cols-10 sm:grid-cols-15 md:grid-cols-30 gap-2.5 overflow-x-auto py-2">
          {Array.from({ length: 30 }).map((_, i) => {
            const isHigh = i % 3 === 0;
            const isMed = i % 3 === 1;

            return (
              <div
                key={i}
                title={`Day ${i + 1}`}
                className={`w-6 h-6 rounded-md border border-black cursor-pointer transition-all hover:scale-110 ${
                  isHigh
                    ? 'bg-[#7C5CFF] shadow-[2px_2px_0px_#000]'
                    : isMed
                    ? 'bg-[#3B82F6]'
                    : 'bg-[#202532]'
                }`}
              />
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Analytics;
