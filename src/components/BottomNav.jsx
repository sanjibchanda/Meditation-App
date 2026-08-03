import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Compass, Moon, User } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const tabs = [
    { id: 'home', label: 'Home', icon: Home, route: '/home' },
    { id: 'explore', label: 'Explore', icon: Compass, route: '/explore' },
    { id: 'sleep', label: 'Sleep', icon: Moon, route: '/library' },
    { id: 'profile', label: 'Profile', icon: User, route: '/profile' }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-brand-bg/85 backdrop-blur-xl border-t border-brand-border px-6 flex items-center justify-around z-45 pb-2">
      {tabs.map((tab) => {
        const isActive = path.startsWith(tab.route);
        const IconComponent = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => navigate(tab.route)}
            className="flex flex-col items-center justify-center gap-1.5 relative w-16 h-12 text-center transition-colors focus:outline-none"
            aria-label={tab.label}
          >
            {/* Active Glow Backdrop */}
            {isActive && (
              <motion.div
                layoutId="activeGlow"
                className="absolute -top-3 w-10 h-1 bg-brand-primary rounded-full shadow-[0_0_12px_#7C5CFC]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}

            <motion.div
              whileTap={{ scale: 0.9 }}
              className={`p-1 rounded-xl transition-colors ${
                isActive
                  ? 'text-brand-primary shadow-[0_0_20px_rgba(124,92,252,0.15)]'
                  : 'text-brand-text-secondary hover:text-white'
              }`}
            >
              <IconComponent className="w-5.5 h-5.5" />
            </motion.div>

            <span
              className={`text-[10px] font-medium tracking-wide transition-colors ${
                isActive ? 'text-brand-text font-semibold' : 'text-brand-text-secondary'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
