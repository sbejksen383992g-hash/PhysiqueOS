import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Apple, 
  TrendingUp, 
  MessageSquare, 
  Settings, 
  User,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useSound } from '../../hooks/useSound';
import { cn } from '../common/DesignSystem';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Workout', path: '/workout', icon: Dumbbell },
  { name: 'Nutrition', path: '/nutrition', icon: Apple },
  { name: 'Progress', path: '/progress', icon: TrendingUp },
  { name: 'Nexus AI', path: '/ai', icon: MessageSquare },
];

const bottomItems = [
  { name: 'Profile', path: '/profile', icon: User },
  { name: 'Settings', path: '/settings', icon: Settings },
];

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar, logout } = useAppStore();
  const { playSound } = useSound();

  const handleToggle = () => {
    playSound('click');
    toggleSidebar();
  };

  const handleNavClick = () => {
    playSound('click');
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 280 : 80 }}
      className={cn(
        "fixed left-0 top-0 h-screen z-50 glass-nav border-r border-white/5 flex flex-col transition-all duration-300",
        !sidebarOpen && "items-center"
      )}
    >
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 relative">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-black text-xl">
          P
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="ml-3 font-bold text-xl tracking-tight"
            >
              Physique<span className="text-accent">OS</span>
            </motion.span>
          )}
        </AnimatePresence>
        
        <button 
          onClick={handleToggle}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white text-black rounded-full flex items-center justify-center shadow-lg border border-white/10 hover:scale-110 transition-transform"
        >
          {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-8">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleNavClick}
            className={({ isActive }) => cn(
              "flex items-center p-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
              isActive 
                ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon size={22} className="min-w-[22px]" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="ml-3 font-medium whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
            {!sidebarOpen && (
              <div className="absolute left-16 px-2 py-1 bg-white text-black text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-[100]">
                {item.name}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/5 space-y-2">
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleNavClick}
            className={({ isActive }) => cn(
              "flex items-center p-3 rounded-xl transition-all duration-200 group relative",
              isActive 
                ? "bg-white/10 text-white" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon size={22} className="min-w-[22px]" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="ml-3 font-medium whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
        
        <button
          onClick={() => { playSound('click'); logout(); }}
          className="flex items-center w-full p-3 rounded-xl transition-all duration-200 text-red-400/60 hover:text-red-400 hover:bg-red-500/10 group relative"
        >
          <LogOut size={22} className="min-w-[22px]" />
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 font-medium whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
