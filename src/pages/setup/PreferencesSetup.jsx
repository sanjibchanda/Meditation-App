import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Flower2, BookOpen, Wind, Music, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { motion } from 'framer-motion';

const PreferencesSetup = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useApp();

  const [selectedPrefs, setSelectedPrefs] = useState(user.preferences || ['Meditations']);
  const [error, setError] = useState('');

  const options = [
    { id: 'Meditations', label: 'Meditations', icon: Flower2 },
    { id: 'Sleep Stories', label: 'Sleep Stories', icon: BookOpen },
    { id: 'Breathing Exercises', label: 'Breathing Exercises', icon: Wind },
    { id: 'Soundscapes', label: 'Soundscapes', icon: Music }
  ];

  const handleToggle = (id) => {
    setSelectedPrefs((prev) => {
      const updated = prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id];
      if (error && updated.length > 0) setError('');
      return updated;
    });
  };

  const handleContinue = () => {
    if (selectedPrefs.length === 0) {
      setError('Please select at least one experience style');
      return;
    }
    updateProfile({ preferences: selectedPrefs });
    navigate('/setup/reminders');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-between px-6 py-6 h-full text-left"
    >
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate('/setup/session')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={5} totalSteps={6} />
        </div>
        <div className="w-9" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            Choose your experience
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            Pick what helps you relax most. We prioritize these content formats.
          </p>
        </div>

        {/* 2x2 Grid of preference cards */}
        <div className="grid grid-cols-2 gap-4">
          {options.map((opt) => {
            const isSelected = selectedPrefs.includes(opt.id);
            const IconComponent = opt.icon;

            return (
              <div
                key={opt.id}
                onClick={() => handleToggle(opt.id)}
                className={`relative flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300 cursor-pointer select-none text-center gap-3.5 aspect-square ${
                  isSelected
                    ? 'border-brand-primary bg-brand-primary/10 shadow-[0_8px_30px_rgba(124,92,252,0.18)] text-white'
                    : 'border-brand-border bg-[#121c34]/30 hover:border-white/10 text-brand-text-secondary hover:text-white'
                }`}
              >
                {/* Selected Check Indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-3 h-3 text-white stroke-[3.5]" />
                  </motion.div>
                )}

                <div
                  className={`p-3.5 rounded-2xl transition-colors duration-300 ${
                    isSelected ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/5 text-brand-text-secondary'
                  }`}
                >
                  <IconComponent className="w-6.5 h-6.5" />
                </div>

                <span className="text-sm font-semibold tracking-wide leading-tight">
                  {opt.label}
                </span>
              </div>
            );
          })}
        </div>

        {error && (
          <span className="text-[11px] text-red-400 font-medium px-1">
            {error}
          </span>
        )}
      </div>

      {/* Footer Continue button */}
      <div className="mt-6">
        <Button onClick={handleContinue} variant="primary" icon={ArrowRight}>
          Continue
        </Button>
      </div>
    </motion.div>
  );
};

export default PreferencesSetup;
