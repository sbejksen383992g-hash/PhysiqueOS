import React from 'react';
import { Bell, Search, Moon, Sun, Command } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAppStore } from '../../store/useAppStore';
import { useSound } from '../../hooks/useSound';
import { Badge, cn } from '../common/DesignSystem';

const TopNav = () => {
  const { theme, toggleTheme } = useTheme();
  const sidebarOpen = useAppStore(state => state.sidebarOpen);
  const { playSound } = useSound();

  const handleThemeToggle = () => {
    playSound('click');
    toggleTheme();
  };

  const handleClick = () => {
    playSound('click');
  };

  return (
    <header className={cn(
      "fixed top-0 right-0 h-20 z-40 glass-nav transition-all duration-300",
      sidebarOpen ? "left-[280px]" : "left-[80px]"
    )}>
      <div className="h-full px-8 flex items-center justify-between">
        {/* Search Bar */}
        <div className="relative group max-w-md w-full">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-white/40 group-focus-within:text-white transition-colors">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search commands (Cmd+K)" 
            className="w-full bg-white/5 border border-white/5 rounded-xl py-2 pl-10 pr-12 focus:outline-none focus:bg-white/10 focus:border-white/20 transition-all text-sm"
          />
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <span className="flex items-center gap-1 text-[10px] font-bold text-white/20 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
              <Command size={10} /> K
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Badge variant="accent" className="hidden md:block">Phase 1 Foundation</Badge>
          
          <button 
            onClick={handleClick}
            className="p-2.5 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-all relative"
          >
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-background shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
          </button>
          
          <button 
            onClick={handleThemeToggle}
            className="p-2.5 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-all"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div 
            onClick={handleClick}
            className="h-10 w-10 rounded-xl bg-gradient-to-tr from-accent to-blue-400 p-[1px] cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="h-full w-full rounded-[11px] bg-background-light flex items-center justify-center font-bold">
              JD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
