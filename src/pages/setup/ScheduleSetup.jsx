import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Moon, Clock, RefreshCw, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import ProgressBar from '../../components/ProgressBar';
import { motion } from 'framer-motion';

const ScheduleSetup = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useApp();

  const [selectedShifts, setSelectedShifts] = useState(user.schedule || ['Night Shift']);
  const [error, setError] = useState('');

  const shifts = [
    { id: 'Night Shift', label: 'Night Shift', description: '10:00 PM - 6:00 AM', icon: Moon },
    { id: 'Evening Shift', label: 'Evening Shift', description: '2:00 PM - 10:00 PM', icon: Clock },
    { id: 'Rotating Shifts', label: 'Rotating Shifts', description: 'Varying weekly patterns', icon: RefreshCw },
    { id: 'Day Shift', label: 'Day Shift', description: '6:00 AM - 2:00 PM', icon: Sun }
  ];

  const handleToggle = (id) => {
    setSelectedShifts((prev) => {
      const updated = prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id];
      if (error && updated.length > 0) setError('');
      return updated;
    });
  };

  const handleContinue = () => {
    if (selectedShifts.length === 0) {
      setError('Please select at least one shift type');
      return;
    }
    updateProfile({ schedule: selectedShifts });
    navigate('/setup/goals');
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
          onClick={() => navigate('/setup/profile')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={2} totalSteps={6} />
        </div>
        <div className="w-9" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            What's your work schedule?
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            Select all that apply. We adapt reminder prompts to match your working hours.
          </p>
        </div>

        {/* Schedule List */}
        <div className="flex flex-col gap-3.5">
          {shifts.map((shift) => (
            <Checkbox
              key={shift.id}
              label={shift.label}
              description={shift.description}
              icon={shift.icon}
              checked={selectedShifts.includes(shift.id)}
              onChange={() => handleToggle(shift.id)}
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

export default ScheduleSetup;
