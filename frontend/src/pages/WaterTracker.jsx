import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Droplet, Plus, RotateCcw, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import GlassCard from '../components/common/GlassCard';
import WaterBottle from '../components/common/WaterBottle';
import { useAppData } from '../context/AppDataContext';
import { waterApi } from '../services/api';

export const WaterTracker = () => {
  const { water, addWaterIntake, resetWaterIntake, selectedDate } = useAppData();
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    waterApi.getHistory('2026-08-01', '2026-08-31').then((res) => {
      if (res.data) {
        setHistoryData(
          res.data.map((d) => ({
            date: d.logDate,
            intake: d.totalIntakeMl / 1000,
          }))
        );
      }
    }).catch(() => {});
  }, [water]);

  const intakeMl = water?.totalIntakeMl || 0;
  const goalMl = water?.dailyGoalMl || 3000;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Droplet className="w-7 h-7 text-[#06B6D4] fill-[#06B6D4]" />
            <span>Water Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Target Goal: <span className="text-[#06B6D4] font-black">{goalMl / 1000} Litres / Day</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Animated Bottle View */}
        <GlassCard hover={false} className="flex flex-col items-center justify-center p-6 space-y-6">
          <WaterBottle intakeMl={intakeMl} goalMl={goalMl} />

          {/* Quick Buttons */}
          <div className="grid grid-cols-3 gap-3 w-full">
            <button
              onClick={() => addWaterIntake(250)}
              className="flex items-center justify-center gap-1 py-3 px-2 brutal-btn bg-[#11151C] text-[#06B6D4] font-black text-xs hover:bg-[#202532]"
            >
              <Plus className="w-4 h-4" /> +250ml
            </button>
            <button
              onClick={() => addWaterIntake(500)}
              className="flex items-center justify-center gap-1 py-3 px-2 brutal-btn-primary text-white font-black text-xs"
            >
              <Plus className="w-4 h-4" /> +500ml
            </button>
            <button
              onClick={() => addWaterIntake(1000)}
              className="flex items-center justify-center gap-1 py-3 px-2 brutal-btn bg-[#11151C] text-[#3B82F6] font-black text-xs hover:bg-[#202532]"
            >
              <Plus className="w-4 h-4" /> +1L
            </button>
          </div>

          <button
            onClick={() => resetWaterIntake()}
            className="flex items-center justify-center gap-2 py-2.5 px-4 brutal-btn bg-[#202532] text-slate-200 text-xs font-bold hover:bg-[#252C3D]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Intake
          </button>
        </GlassCard>

        {/* Graph & Stats */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-[#06B6D4]" />
              <span>Hydration History & Analytics</span>
            </h3>
            <span className="text-xs font-mono text-slate-300 font-extrabold">Litres per day</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historyData.length ? historyData : [{ date: selectedDate, intake: intakeMl / 1000 }]}>
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 4]} tick={{ fill: '#CBD5E1', fontWeight: 600 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#181C25', border: '2px solid #000000', borderRadius: '0.75rem', boxShadow: '4px 4px 0px #000', color: '#F3F4F6' }}
                  itemStyle={{ color: '#06B6D4', fontWeight: 'bold' }}
                />
                <Bar dataKey="intake" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default WaterTracker;
