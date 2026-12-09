import React from 'react';
import { motion } from 'framer-motion';

export const CircularProgress = ({ percentage = 0, size = 110, strokeWidth = 8, color = '#7C5CFF', label = '' }) => {
  // Give extra padding inside SVG so stroke is never clipped by container borders
  const padding = strokeWidth + 4;
  const radius = (size - padding) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const textSizeClass = size <= 100 ? 'text-lg' : size <= 130 ? 'text-xl' : 'text-2xl';

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="transform -rotate-90 block overflow-visible">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#202532"
          strokeWidth={strokeWidth}
          fill="#11151C"
        />
        {/* Animated Progress Arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>

      {/* Percentage Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className={`${textSizeClass} font-black text-white tracking-tight leading-none`}>
          {Math.round(percentage)}%
        </span>
        {label && (
          <span className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-wider">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};

export default CircularProgress;
