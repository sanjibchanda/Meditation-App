import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Moon, Coffee, Sunrise } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import Toggle from '../../components/Toggle';
import ProgressBar from '../../components/ProgressBar';
import { motion } from 'framer-motion';

const RemindersSetup = () => {
  const navigate = useNavigate();
  const { user, toggleReminder } = useApp();

  const handleContinue = () => {
    // Navigates to Step 10: Success Screen
    navigate('/setup/success');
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
          onClick={() => navigate('/setup/preferences')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={6} totalSteps={6} />
        </div>
        <div className="w-9" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            Enable reminders?
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            We'll gently remind you to take care of yourself at critical shift times.
          </p>
        </div>

        {/* Reminders Toggle Cards */}
        <div className="flex flex-col gap-4">
          <Toggle
            label="Before Shift"
            description="9:00 PM - Set intentions and mentally prepare"
            icon={Moon}
            checked={user.reminders.beforeShift}
            onChange={() => toggleReminder('beforeShift')}
          />
          
          <Toggle
            label="During Break"
            description="2:00 AM - Decompress, breathe, and reset focus"
            icon={Coffee}
            checked={user.reminders.duringBreak}
            onChange={() => toggleReminder('duringBreak')}
          />

          <Toggle
            label="After Shift"
            description="7:00 AM - Transition to deep daytime sleep"
            icon={Sunrise}
            checked={user.reminders.afterShift}
            onChange={() => toggleReminder('afterShift')}
          />
        </div>

        <p className="text-[10px] text-brand-text-secondary/65 leading-relaxed text-center px-6 italic mt-2">
          You can customize these notification schedules and sounds anytime in Settings.
        </p>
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

export default RemindersSetup;
