import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Benefits = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/onboarding/start');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-between px-6 py-6 h-full text-center"
    >
      {/* Top Space Filler for symmetry */}
      <div className="h-6" />

      {/* SVG Meditation Illustration with floating tags */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 relative select-none">
        
        {/* Floating Tags */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-2 left-6 bg-[#121c34]/85 border border-brand-primary/20 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-accent shadow-[0_4px_12px_rgba(124,92,252,0.1)] flex items-center gap-1.5"
        >
          <span>🌙</span> Better Sleep
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute top-10 right-4 bg-[#121c34]/85 border border-brand-primary/20 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-accent shadow-[0_4px_12px_rgba(124,92,252,0.1)] flex items-center gap-1.5"
        >
          <span>✨</span> Less Stress
        </motion.div>

        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          className="absolute bottom-16 left-2 bg-[#121c34]/85 border border-brand-primary/20 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-accent shadow-[0_4px_12px_rgba(124,92,252,0.1)] flex items-center gap-1.5"
        >
          <span>⚡</span> More Focus
        </motion.div>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-22 right-4 bg-[#121c34]/85 border border-brand-primary/20 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-accent shadow-[0_4px_12px_rgba(124,92,252,0.1)] flex items-center gap-1.5"
        >
          <span>🧠</span> Emotional Balance
        </motion.div>

        <svg
          className="w-full max-w-[250px] h-auto drop-shadow-[0_12px_24px_rgba(124,92,252,0.2)]"
          viewBox="0 0 250 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer glowing aura ring */}
          <circle cx="125" cy="125" r="105" fill="none" stroke="url(#auraGrad)" strokeWidth="1" strokeDasharray="4 4" />
          
          <circle cx="125" cy="125" r="85" fill="url(#spaceBg)" />

          {/* Meditating Character Silhouette */}
          {/* Head & Neck */}
          <circle cx="125" cy="80" r="16" fill="#F4EAE6" />
          {/* Hair Bun */}
          <circle cx="125" cy="60" r="8" fill="#2E232F" />
          
          {/* Body torso */}
          <path d="M100 135C100 115 110 102 125 102C140 102 150 115 150 135V180H100V135Z" fill="#7C5CFC" />

          {/* Lotus Folded Legs */}
          <path d="M75 180C75 165 95 155 125 155C155 155 175 165 175 180H75Z" fill="#5840B7" />

          {/* Hands and arms resting */}
          <path d="M90 135C90 150 100 165 110 165" stroke="#F4EAE6" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M160 135C160 150 150 165 140 165" stroke="#F4EAE6" strokeWidth="4.5" strokeLinecap="round" />

          {/* Glowing Aura Spheres */}
          <circle cx="125" cy="125" r="30" fill="url(#coreGlow)" opacity="0.4" />
          
          <defs>
            <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="spaceBg" x1="125" y1="40" x2="125" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E122A" />
              <stop offset="100%" stopColor="#1C1842" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C5CFC" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3.5 mb-6">
        <h1 className="text-3xl font-extrabold font-poppins text-white tracking-tight leading-tight px-3">
          Feel Better. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
            Perform Better.
          </span>
        </h1>
        <p className="text-brand-text-secondary text-sm sm:text-base leading-relaxed px-4 max-w-sm mx-auto">
          Short, effective, evidence-based sessions to help you wind down, rest deeply, and reset your mind after an intense shift.
        </p>
      </div>

      {/* Footer controls */}
      <div className="flex flex-col gap-6 w-full mt-2">
        {/* Pagination Dots */}
        <div className="flex justify-center gap-1.5 select-none">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_#7C5CFC]" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>

        {/* Button */}
        <Button onClick={handleNext} variant="primary" icon={ArrowRight}>
          Next
        </Button>
      </div>
    </motion.div>
  );
};

export default Benefits;
