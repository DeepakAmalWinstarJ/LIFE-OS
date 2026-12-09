import React from 'react';
import { motion } from 'framer-motion';

export const WaterBottle = ({ intakeMl = 0, goalMl = 3000 }) => {
  const percentage = Math.min(100, Math.max(0, Math.round((intakeMl / goalMl) * 100)));

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Bottle Container */}
      <div className="relative w-36 h-64 rounded-3xl neu-pressed border-2 border-slate-300/80 overflow-hidden flex flex-col justify-end">
        {/* Cap */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-14 h-4 neu-btn-primary rounded-t-md z-20" />
        
        {/* Fill Level */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="w-full bg-gradient-to-t from-blue-500 via-[#5BA8FF] to-cyan-300 relative overflow-hidden transition-all"
        >
          {/* Animated Wave Surface */}
          <div className="absolute -top-3 left-0 w-[200%] h-6 bg-white/40 animate-wave rounded-[40%]" />
        </motion.div>

        {/* Center Label Badge */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-slate-800 pointer-events-none drop-shadow-sm">
          <span className="text-2xl font-black">{percentage}%</span>
          <span className="text-xs font-bold text-slate-700">{intakeMl} / {goalMl} ml</span>
        </div>
      </div>
    </div>
  );
};

export default WaterBottle;
