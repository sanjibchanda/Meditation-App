import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';
import { Wifi, Battery, Signal } from 'lucide-react';
import AudioPlayer from '../components/AudioPlayer';

const AppLayout = () => {
  const { isAuthenticated, currentSession } = useApp();
  const location = useLocation();
  const path = location.pathname;

  // Determine if bottom navigation should be shown
  const showNav = isAuthenticated && ['/home', '/explore', '/library', '/profile', '/settings'].some(
    (route) => path.startsWith(route)
  );

  const [time, setTime] = useState('00:00 AM');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#03040a] flex items-center justify-center p-0 sm:p-4">
      {/* Device Wrapper */}
      <div className="w-full max-w-[480px] h-screen sm:h-[880px] bg-brand-bg text-brand-text flex flex-col relative overflow-hidden sm:rounded-[40px] sm:border-[8px] sm:border-[#121c34] sm:shadow-[0_24px_60px_rgba(124,92,252,0.18)]">
        
        {/* Mock Status Bar */}
        <div className="w-full h-10 bg-brand-bg px-6 flex items-center justify-between text-xs select-none z-50 text-white/90 font-medium shrink-0">
          <span>{time}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 opacity-80" />
            <Wifi className="w-3.5 h-3.5 opacity-80" />
            <Battery className="w-4 h-4 ml-0.5 opacity-90" />
          </div>
        </div>

        {/* Dynamic App Content */}
        <main className={`flex-1 overflow-y-auto overflow-x-hidden flex flex-col ${showNav ? 'pb-24' : 'pb-6'}`}>
          <Outlet />
        </main>

        {/* Universal Audio Player Bar / Screen Overlay */}
        {currentSession && <AudioPlayer />}

        {/* Global Bottom Navigation */}
        {showNav && <BottomNav />}
      </div>
    </div>
  );
};

export default AppLayout;
