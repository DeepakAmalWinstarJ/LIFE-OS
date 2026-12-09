import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckSquare,
  Flame,
  BookOpen,
  Video,
  Droplet,
  Dumbbell,
  Moon,
  Smile,
  BookMarked,
  Calendar as CalendarIcon,
  BarChart3,
  Settings as SettingsIcon,
  Zap,
} from 'lucide-react';

const sidebarItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Daily Routine', path: '/routine', icon: CheckSquare },
  { name: 'Habit Tracker', path: '/habits', icon: Flame },
  { name: 'Study Tracker', path: '/study', icon: BookOpen },
  { name: 'Editing Tracker', path: '/editing', icon: Video },
  { name: 'Water Tracker', path: '/water', icon: Droplet },
  { name: 'Gym Tracker', path: '/gym', icon: Dumbbell },
  { name: 'Sleep Tracker', path: '/sleep', icon: Moon },
  { name: 'Mood Tracker', path: '/mood', icon: Smile },
  { name: 'Reading Tracker', path: '/reading', icon: BookMarked },
  { name: 'Calendar', path: '/calendar', icon: CalendarIcon },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
];

export const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <aside
      className={`fixed lg:static top-0 left-0 z-40 h-screen w-68 bg-[#0B0D12] dark:bg-[#0B0D12] border-r border-white/10 flex flex-col justify-between p-4 transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div className="flex-1 overflow-y-auto space-y-5 pr-1">
        {/* Brand Header */}
        <div className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-white/10 bg-white/5">
          <div className="w-10 h-10 rounded-xl bg-[#7C5CFF] flex items-center justify-center text-white font-black shadow-md shrink-0">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base font-black tracking-tight uppercase truncate">LifeOS</h1>
            <p className="text-[11px] font-bold text-slate-400 truncate">Personal Dashboard</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#7C5CFF] text-white shadow-md font-extrabold'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-black/30 text-white' : 'bg-white/5 text-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate">{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer User Badge */}
      <div className="pt-3 border-t border-white/10">
        <div className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-white/5">
          <div className="w-9 h-9 rounded-xl bg-[#3B82F6] flex items-center justify-center text-white font-black text-xs shadow-md shrink-0">
            DA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-extrabold truncate">Deepak Amal Winstar J</p>
            <p className="text-[10px] font-bold text-slate-400 truncate">Personal Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
