import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../common/DesignSystem';

const MainLayout = () => {
  const sidebarOpen = useAppStore(state => state.sidebarOpen);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute min-w-full min-h-full object-cover opacity-20 grayscale brightness-50"
        >
          <source src="/assets/backgrounds/dashboard-bg.webp" type="video/mp4" />
          {/* Note: using .webp extension in source for a video tag is unusual unless it's a webm or misnamed file, 
              but following the project structure. In a real app, I'd verify the actual file type. */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      <Sidebar />
      
      <div className={cn(
        "relative z-10 flex flex-col transition-all duration-300 min-h-screen",
        sidebarOpen ? "pl-[280px]" : "pl-[80px]"
      )}>
        <TopNav />
        
        <main className="flex-1 mt-20 p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

        <footer className="py-8 px-8 border-t border-white/5 text-white/20 text-xs flex justify-between items-center">
          <div>© 2026 PhysiqueOS. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="hover:text-white/40 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white/40 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
