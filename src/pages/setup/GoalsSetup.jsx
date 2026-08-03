import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Moon, Flame, Zap, ShieldAlert, CheckSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import ProgressBar from '../../components/ProgressBar';
import { motion } from 'framer-motion';

const GoalsSetup = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useApp();

  const [selectedGoals, setSelectedGoals] = useState(user.goals || ['Sleep Better']);
  const [error, setError] = useState('');

  const goals = [
    { id: 'Sleep Better', label: 'Sleep Better', description: 'Fall asleep faster and improve REM cycle', icon: Moon },
    { id: 'Reduce Stress', label: 'Reduce Stress', description: 'Decompress from high-intensity shifts', icon: Flame },
    { id: 'Increase Focus', label: 'Increase Focus', description: 'Sustain cognitive focus during peak hours', icon: Zap },
    { id: 'Manage Anxiety', label: 'Manage Anxiety', description: 'Calm the mind when stress levels rise', icon: ShieldAlert },
    { id: 'Build Healthy Habits', label: 'Build Healthy Habits', description: 'Consistently schedule space for yourself', icon: CheckSquare }
  ];

  const handleToggle = (id) => {
    setSelectedGoals((prev) => {
      const updated = prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id];
      if (error && updated.length > 0) setError('');
      return updated;
    });
  };

  const handleContinue = () => {
    if (selectedGoals.length === 0) {
      setError('Please select at least one goal');
      return;
    }
    updateProfile({ goals: selectedGoals });
    navigate('/setup/session');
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
          onClick={() => navigate('/setup/schedule')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={3} totalSteps={6} />
        </div>
        <div className="w-9" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            What are your main goals?
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            You can choose more than one. We personalize recommended content categories.
          </p>
        </div>

        {/* Goals Checklist */}
        <div className="flex flex-col gap-3">
          {goals.map((goal) => (
            <Checkbox
              key={goal.id}
              label={goal.label}
              description={goal.description}
              icon={goal.icon}
              checked={selectedGoals.includes(goal.id)}
              onChange={() => handleToggle(goal.id)}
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

export default GoalsSetup;
