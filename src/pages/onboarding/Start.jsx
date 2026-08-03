import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Start = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/setup/profile');
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-between px-6 py-6 h-full text-center"
    >
      {/* Top Space Filler */}
      <div className="h-6" />

      {/* SVG Bedroom Relaxation Illustration */}
      <div className="flex-1 flex items-center justify-center py-4 select-none">
        <svg
          className="w-full max-w-[250px] h-auto drop-shadow-[0_12px_24px_rgba(124,92,252,0.18)]"
          viewBox="0 0 250 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Circular Frame */}
          <circle cx="125" cy="125" r="95" fill="url(#spaceBedGrad)" />

          {/* Window Frame in Background */}
          <rect x="75" y="70" width="50" height="70" rx="4" fill="#0C1224" border="1px solid rgba(255,255,255,0.05)" />
          <line x1="100" y1="70" x2="100" y2="140" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <line x1="75" y1="105" x2="125" y2="105" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          
          {/* Stars outside window */}
          <circle cx="85" cy="85" r="0.8" fill="white" opacity="0.6" />
          <circle cx="115" cy="80" r="0.8" fill="white" opacity="0.7" />
          <circle cx="95" cy="125" r="0.8" fill="white" opacity="0.5" />

          {/* Moon outside window */}
          <circle cx="108" cy="95" r="6" fill="#FDE047" opacity="0.85" filter="blur(0.5px)" />

          {/* Warm bedside table lamp */}
          <rect x="160" y="125" width="22" height="6" fill="#475569" rx="1" />
          {/* Lamp Base stem */}
          <line x1="171" y1="125" x2="171" y2="100" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Lamp Shade */}
          <path d="M162 100L166 85H176L180 100H162Z" fill="#FCA5A5" />
          {/* Bedside Lamp Glow */}
          <circle cx="171" cy="92" r="22" fill="#FCD34D" opacity="0.25" filter="blur(8px)" />

          {/* Cozy Person in Bed silhouette */}
          <rect x="50" y="160" width="150" height="60" rx="12" fill="#121C34" />
          <rect x="50" y="150" width="150" height="15" rx="6" fill="#1E293B" />
          {/* Pillow */}
          <rect x="60" y="138" width="40" height="16" rx="6" fill="#E2E8F0" />
          {/* Head sleeping */}
          <circle cx="80" cy="132" r="11" fill="#F4EAE6" />
          {/* Cozy blanket lines */}
          <path d="M110 165C125 160 145 160 160 165" stroke="rgba(255,255,255,0.06)" strokeWidth="2" strokeLinecap="round" />

          <defs>
            <linearGradient id="spaceBedGrad" x1="125" y1="30" x2="125" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B0D1B" />
              <stop offset="60%" stopColor="#121731" />
              <stop offset="100%" stopColor="#251F49" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3.5 mb-6">
        <h1 className="text-3xl font-extrabold font-poppins text-white tracking-tight leading-tight px-3">
          Your Calm, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            Any Shift, Any Time
          </span>
        </h1>
        <p className="text-brand-text-secondary text-sm sm:text-base leading-relaxed px-4 max-w-sm mx-auto">
          Whenever you need a pause during the night, or a sound sleep during the day, we are here to support you.
        </p>
      </div>

      {/* Footer controls */}
      <div className="flex flex-col gap-5 w-full mt-2">
        {/* Pagination Dots */}
        <div className="flex justify-center gap-1.5 select-none">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_#7C5CFC]" />
        </div>

        {/* Action Button */}
        <div className="flex flex-col gap-3.5">
          <Button onClick={handleStart} variant="primary" icon={Sparkles}>
            Let's Begin
          </Button>
          
          <div className="text-xs text-brand-text-secondary font-medium">
            Already have an account?{' '}
            <button
              onClick={handleSignIn}
              className="text-brand-accent hover:text-brand-primary-hover font-semibold transition-colors focus:outline-none"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Start;
