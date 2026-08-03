import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Compass, Moon, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SESSIONS } from '../../services/mockData';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { motion } from 'framer-motion';

const Success = () => {
  const navigate = useNavigate();
  const { completeOnboarding, playSession } = useApp();

  // Find the recommended session (5-Minute Unwind)
  const recommendedSession = SESSIONS.find(s => s.id === 's-1') || SESSIONS[0];

  const handleStartMeditating = () => {
    completeOnboarding({});
    playSession(recommendedSession);
    navigate('/home');
  };

  const handleExploreLibrary = () => {
    completeOnboarding({});
    navigate('/home');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-between px-6 py-8 h-full text-center relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-primary/10 rounded-full filter blur-3xl -z-10" />

      {/* SVG Success Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center py-6 select-none">
        <svg
          className="w-full max-w-[240px] h-auto drop-shadow-[0_12px_24px_rgba(124,92,252,0.2)] mb-4"
          viewBox="0 0 250 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Night Sky Circle */}
          <circle cx="125" cy="125" r="95" fill="url(#successSkyGrad)" />
          
          {/* Crescent Moon */}
          <path
            d="M165 90C165 112.091 147.091 130 125 130C118.2 130 111.8 128.3 106.2 125.2C114.2 132.8 125 137.6 137 137.6C159.091 137.6 177 119.691 177 97.6C177 85.6 172.2 74.8 164.6 66.8C164.9 69 165 71.4 165 73.8V90Z"
            fill="#FFE082"
            filter="drop-shadow(0 0 8px rgba(255, 224, 130, 0.4))"
          />

          {/* Falling Stars */}
          <line x1="80" y1="70" x2="60" y2="90" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
          <line x1="180" y1="130" x2="160" y2="150" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

          {/* Starry dots */}
          <circle cx="70" cy="110" r="1.5" fill="white" opacity="0.8" />
          <circle cx="170" cy="70" r="1.5" fill="white" opacity="0.9" />
          <circle cx="100" cy="60" r="1" fill="white" opacity="0.5" />
          <circle cx="180" cy="110" r="1" fill="white" opacity="0.6" />
          <circle cx="90" cy="150" r="1.5" fill="white" opacity="0.7" />

          {/* Silhouette of person looking at moon/sky */}
          <path
            d="M80 220C80 190 100 175 125 175C150 175 170 190 170 220H80Z"
            fill="#090E1A"
          />
          <circle cx="125" cy="155" r="12" fill="#0C1224" />
          {/* Ponytail hair */}
          <circle cx="137" cy="155" r="5" fill="#090E1A" />
          <path d="M136 157C138 163 138 170 134 174" stroke="#090E1A" strokeWidth="2.5" strokeLinecap="round" />

          <defs>
            <linearGradient id="successSkyGrad" x1="125" y1="30" x2="125" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#070913" />
              <stop offset="50%" stopColor="#0F162F" />
              <stop offset="100%" stopColor="#2E1C5A" />
            </linearGradient>
          </defs>
        </svg>

        <h1 className="text-3xl font-extrabold font-poppins text-white tracking-tight leading-tight mb-2">
          You're all set! <span className="inline-block animate-bounce">🌙</span>
        </h1>
        <p className="text-brand-text-secondary text-sm font-medium leading-relaxed max-w-xs px-2">
          Welcome to your personalized calm space. We've structured the app to align with your night-shift routines.
        </p>
      </div>

      {/* Suggested Session Card & Actions */}
      <div className="w-full flex flex-col gap-6 mt-2">
        <Card variant="glass" className="relative overflow-hidden text-left p-4.5">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/10 rounded-full filter blur-xl -z-10" />
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">
                Suggested First Session
              </span>
              <h3 className="text-base font-bold text-white mt-1">
                {recommendedSession.title}
              </h3>
              <p className="text-xs text-brand-text-secondary mt-1 line-clamp-2 leading-relaxed">
                {recommendedSession.description}
              </p>
              <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-brand-text-secondary font-semibold">
                <Moon className="w-3.5 h-3.5 text-brand-accent" />
                <span>{recommendedSession.duration} min meditation</span>
              </div>
            </div>
            
            {/* Play trigger circle */}
            <button
              onClick={handleStartMeditating}
              className="w-12 h-12 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full flex items-center justify-center shadow-lg transition-colors focus:outline-none shrink-0"
              aria-label="Play Recommended Session"
            >
              <Play className="w-5 h-5 fill-white ml-0.5" />
            </button>
          </div>
        </Card>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-full">
          <Button onClick={handleStartMeditating} variant="primary" icon={Play}>
            Start Meditating
          </Button>
          <Button onClick={handleExploreLibrary} variant="text" icon={Compass}>
            Explore Dashboard
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Success;
