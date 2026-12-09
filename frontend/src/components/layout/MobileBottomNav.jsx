import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Dumbbell, Droplet, Flame } from 'lucide-react';

const mobileNavItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Routine', path: '/routine', icon: CheckSquare },
  { name: 'Gym', path: '/gym', icon: Dumbbell },
  { name: 'Water', path: '/water', icon: Droplet },
  { name: 'Habits', path: '/habits', icon: Flame },
];

export const MobileBottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0D12] border-t-3 border-black p-2 flex items-center justify-around lg:hidden shadow-[0_-4px_0_#000]">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-[#7C5CFF] text-white border-2 border-black shadow-[2px_2px_0px_#000] scale-105'
                  : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-black">{item.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileBottomNav;
