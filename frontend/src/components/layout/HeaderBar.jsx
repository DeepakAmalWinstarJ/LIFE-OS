import React from 'react';
import { Menu, Calendar, Clock, Sparkles, Sun, Moon, Search } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useDateTime } from '../../context/DateTimeContext';

export const HeaderBar = ({ onToggleSidebar, onOpenCommandPalette }) => {
  const { dashboardData, themeMode, toggleThemeMode } = useAppData();
  const { dayOfWeek, dateFormatted, timeFormatted, greeting, isoDate } = useDateTime();
  const productivityScore = dashboardData?.productivityScore || 0;

  return (
    <header className="sticky top-0 z-30 bg-[#0B0D12] dark:bg-[#0B0D12] px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-4 border-b border-white/10 shadow-md">
      {/* Left side: Hamburger + Greeting */}
      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 sm:p-2.5 brutal-btn text-white hover:bg-[#202532] shrink-0"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h2 className="text-sm sm:text-lg md:text-xl font-bold tracking-tight flex items-center gap-1.5 truncate">
            <span className="hidden md:inline">{greeting}, Deepak Amal Winstar J</span>
            <span className="md:hidden">Deepak's LifeOS</span>
            <span className="text-sm sm:text-xl shrink-0">⚡</span>
          </h2>
          <p className="text-[11px] opacity-70 font-semibold hidden sm:flex items-center gap-2">
            <span className="text-[#7C5CFF] uppercase tracking-wider">{dayOfWeek}</span>
            <span>•</span>
            <span>{dateFormatted}</span>
          </p>
        </div>
      </div>

      {/* Right side: Search Launcher, Light/Dark Toggle, Clock, Date, Score */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Command Palette Button (Ctrl+K) */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 brutal-btn text-xs font-bold transition-all"
          title="Search or commands (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#7C5CFF]" />
          <span className="hidden md:inline">Search...</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono opacity-60 bg-black/20 rounded">
            Ctrl+K
          </kbd>
        </button>

        {/* Theme Toggle Button (Light Neumorphism vs Dark Linear) */}
        <button
          onClick={toggleThemeMode}
          className="p-2 sm:p-2.5 brutal-btn transition-all text-amber-400 hover:scale-105"
          title={themeMode === 'dark' ? 'Switch to Light Neumorphism Theme' : 'Switch to Dark Linear Theme'}
        >
          {themeMode === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400 fill-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600 fill-indigo-600" />
          )}
        </button>

        {/* Live Ticking Clock */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 brutal-pressed text-xs font-mono font-bold text-[#7C5CFF]">
          <Clock className="w-3.5 h-3.5 text-[#7C5CFF]" />
          <span>{timeFormatted}</span>
        </div>

        {/* Date Display */}
        <div className="hidden xs:flex items-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 brutal-pressed text-[11px] sm:text-xs font-bold">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>{isoDate}</span>
        </div>

        {/* Score Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 brutal-pressed text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span><span className="hidden sm:inline">Score: </span><span className="text-[#7C5CFF]">{productivityScore}</span></span>
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;
