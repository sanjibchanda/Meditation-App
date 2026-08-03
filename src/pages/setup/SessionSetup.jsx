import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Timer, AlarmClock, Hourglass, History } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import ProgressBar from '../../components/ProgressBar';
import { motion } from 'framer-motion';

const SessionSetup = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useApp();

  // Handle multi-select duration buckets as shown in Step 7 of the mockup
  const [selectedLengths, setSelectedLengths] = useState(
    Array.isArray(user.sessionLength) ? user.sessionLength : ['5 - 10 minutes', '10 - 20 minutes']
  );
  const [error, setError] = useState('');

  const durations = [
    { id: '5 minutes or less', label: '5 minutes or less', description: 'Brief micro-sessions for quick breaks', icon: Timer },
    { id: '5 - 10 minutes', label: '5 - 10 minutes', description: 'Standard quick-breathers and refocus sessions', icon: AlarmClock },
    { id: '10 - 20 minutes', label: '10 - 20 minutes', description: 'Deep transitional wind-downs', icon: Hourglass },
    { id: '20+ minutes', label: '20+ minutes', description: 'Extended sleep journeys and soundscapes', icon: History }
  ];

  const handleToggle = (id) => {
    setSelectedLengths((prev) => {
      const updated = prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id];
      if (error && updated.length > 0) setError('');
      return updated;
    });
  };

  const handleContinue = () => {
    if (selectedLengths.length === 0) {
      setError('Please select at least one preferred time range');
      return;
    }
    updateProfile({ sessionLength: selectedLengths });
    navigate('/setup/preferences');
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
          onClick={() => navigate('/setup/goals')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={4} totalSteps={6} />
        </div>
        <div className="w-9" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            How much time do you have?
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            We'll highlight meditations and breathing sessions that fit your daily schedule blocks.
          </p>
        </div>

        {/* Durations Checkboxes */}
        <div className="flex flex-col gap-3.5">
          {durations.map((dur) => (
            <Checkbox
              key={dur.id}
              label={dur.label}
              description={dur.description}
              icon={dur.icon}
              checked={selectedLengths.includes(dur.id)}
              onChange={() => handleToggle(dur.id)}
            />
          ))}

          {error && (
            <span className="text-[11px] text-red-400 font-medium px-1">
              {error}
            </span>
          )}
        </div>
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

export default SessionSetup;
