import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Stethoscope, HeartPulse, Users, MoreHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import RadioCard from '../../components/RadioCard';
import ProgressBar from '../../components/ProgressBar';
import Input from '../../components/Input';
import { motion } from 'framer-motion';

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useApp();

  const [name, setName] = useState(user.name || '');
  const [occupation, setOccupation] = useState(user.occupation || '');
  const [error, setError] = useState('');

  const roles = [
    { id: 'Nurse', label: 'Nurse', icon: Stethoscope },
    { id: 'Doctor', label: 'Doctor', icon: HeartPulse },
    { id: 'Support Staff', label: 'Support Staff', icon: Users },
    { id: 'Other', label: 'Other', icon: MoreHorizontal }
  ];

  const handleContinue = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!occupation) {
      setError('Please select your primary role');
      return;
    }

    updateProfile({ name, occupation });
    navigate('/setup/schedule');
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
          onClick={() => navigate('/onboarding/start')}
          className="p-2 hover:bg-[#121c34]/55 rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none border border-transparent hover:border-brand-border"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-3/5">
          <ProgressBar currentStep={1} totalSteps={6} />
        </div>
        <div className="w-9" /> {/* Spacer */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
            Tell us about yourself
          </h2>
          <p className="text-xs text-brand-text-secondary mt-1 font-medium leading-relaxed">
            This helps us personalize your mindfulness recommendations.
          </p>
        </div>

        {/* Name input */}
        <div className="flex flex-col gap-1">
          <Input
            label="What should we call you?"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error && e.target.value.trim()) setError('');
            }}
            error={error && !name.trim() ? error : ''}
          />
        </div>

        {/* Roles select grid */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
            What's your primary role?
          </span>
          <div className="grid grid-cols-2 gap-3.5">
            {roles.map((role) => (
              <RadioCard
                key={role.id}
                label={role.label}
                icon={role.icon}
                layout="vertical"
                checked={occupation === role.id}
                onChange={() => {
                  setOccupation(role.id);
                  if (error && error.includes('role')) setError('');
                }}
              />
            ))}
          </div>
          {error && !occupation && (
            <span className="text-[11px] text-red-400 font-medium px-1 mt-1">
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

export default ProfileSetup;
