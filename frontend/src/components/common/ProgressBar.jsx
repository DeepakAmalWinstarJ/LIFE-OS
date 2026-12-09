import React from 'react';

export const ProgressBar = ({ value = 0, max = 100, color = 'bg-[#7C5CFF]', height = 'h-3.5', label, showValue = true }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5 text-xs font-bold text-slate-300">
          <span>{label}</span>
          {showValue && <span className="font-extrabold text-[#7C5CFF]">{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className={`w-full bg-[#11151C] border-2 border-black rounded-full overflow-hidden ${height} p-0.5 shadow-[2px_2px_0px_#000]`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
