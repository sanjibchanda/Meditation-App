import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Welcome = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/onboarding/benefits');
  };

  const handleSkip = () => {
    navigate('/setup/profile');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-between px-6 py-6 h-full text-center"
    >
      {/* Top Header Row (Skip link) */}
      <div className="flex justify-end select-none">
        <button
          onClick={handleSkip}
          className="text-xs font-bold uppercase tracking-widest text-brand-text-secondary hover:text-white transition-colors py-2 px-1 focus:outline-none"
        >
          Skip
        </button>
      </div>

      {/* SVG Illustration Space */}
      <div className="flex-1 flex items-center justify-center py-4 select-none">
        <svg
          className="w-full max-w-[260px] h-auto drop-shadow-[0_10px_20px_rgba(124,92,252,0.15)]"
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Night Sky Circle */}
          <circle cx="130" cy="130" r="110" fill="url(#skyGrad)" />
          
          {/* Glowing Aura */}
          <circle cx="130" cy="130" r="100" stroke="#7C5CFC" strokeOpacity="0.15" strokeWidth="4" />
          
          {/* Crescent Moon */}
          <path
            d="M175 90C175 117.614 152.614 140 125 140C116.5 140 108.5 137.9 101.5 134C111.5 143.5 125 149.5 140 149.5C167.614 149.5 190 127.114 190 99.5C190 84.5 184 71 174.5 61C174.8 63.8 175 66.8 175 70V90Z"
            fill="#FCD34D"
            filter="drop-shadow(0 0 8px rgba(252, 211, 77, 0.4))"
          />

          {/* Stars */}
          <circle cx="70" cy="80" r="1.5" fill="white" opacity="0.8" />
          <circle cx="95" cy="65" r="1" fill="white" opacity="0.6" />
          <circle cx="160" cy="60" r="2" fill="white" opacity="0.9" />
          <circle cx="85" cy="140" r="1.5" fill="white" opacity="0.5" />
          <circle cx="105" cy="100" r="1" fill="white" opacity="0.4" />
          <circle cx="190" cy="120" r="1.5" fill="white" opacity="0.7" />

          {/* Cityscape Skyline Silhouettes */}
          <path d="M40 200H60V220H40V200Z" fill="#0C1424" />
          <path d="M60 180H85V220H60V180Z" fill="#0E1729" />
          <path d="M85 195H110V220H85V195Z" fill="#0A111F" />
          <path d="M110 160H135V220H110V160Z" fill="#080D1A" />
          <path d="M135 185H165V220H135V185Z" fill="#0B1324" />
          <path d="M165 170H195V220H165V170Z" fill="#0E182D" />
          <path d="M195 190H220V220H195V190Z" fill="#09101E" />
          
          {/* Subtle Window Glows */}
          <rect x="115" y="170" width="4" height="6" fill="#FCD34D" opacity="0.7" />
          <rect x="125" y="170" width="4" height="6" fill="#FCD34D" opacity="0.5" />
          <rect x="115" y="185" width="4" height="6" fill="#FCD34D" opacity="0.6" />
          <rect x="175" y="180" width="5" height="5" fill="#FCD34D" opacity="0.4" />
          <rect x="70" y="190" width="4" height="6" fill="#FCD34D" opacity="0.5" />

          {/* Gradients */}
          <defs>
            <linearGradient id="skyGrad" x1="130" y1="20" x2="130" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B1226" />
              <stop offset="60%" stopColor="#1E1E38" />
              <stop offset="100%" stopColor="#3C2A6B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3.5 mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-poppins text-white tracking-tight leading-tight text-center px-2">
          Wellness for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            When the World is Asleep
          </span>
        </h1>
        <p className="text-brand-text-secondary text-sm sm:text-base leading-relaxed px-4 max-w-sm mx-auto">
          Guided meditations and sleep stories custom-designed for the unique health rhythms of night-shift workers.
        </p>
      </div>

      {/* Footer controls */}
      <div className="flex flex-col gap-6 w-full mt-2">
        {/* Pagination Dots */}
        <div className="flex justify-center gap-1.5 select-none">
          <div className="w-5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_#7C5CFC]" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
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

export default Welcome;
