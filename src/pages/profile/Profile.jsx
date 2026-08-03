import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Award, Flame, Hourglass, Activity, Settings, ChevronRight, Moon, Shield, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ACHIEVEMENTS } from '../../services/mockData';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Profile = () => {
  const navigate = useNavigate();
  const { user, streak, history } = useApp();

  // Calculate total meditation time
  const totalMinutes = history.reduce((acc, curr) => acc + (curr.duration || 0), 0);

  // Dynamic achievement mapping based on stats
  const listAchievements = ACHIEVEMENTS.map((ach) => {
    let unlocked = ach.unlocked;
    if (ach.id === 'ach-1' && history.length >= 1) unlocked = true;
    if (ach.id === 'ach-2' && history.length >= 5) unlocked = true; // Night owl threshold
    if (ach.id === 'ach-3' && streak >= 3) unlocked = true;
    if (ach.id === 'ach-4' && totalMinutes >= 60) unlocked = true;

    return { ...ach, unlocked };
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container px-5 py-4 gap-6 text-left"
    >
      {/* Top Header Profile bar */}
      <div className="flex items-center justify-between select-none">
        <h1 className="text-xl font-bold font-poppins text-white tracking-tight">Your Profile</h1>
        <button
          onClick={() => navigate('/settings')}
          className="p-2.5 bg-[#121c34]/50 border border-brand-border rounded-xl text-brand-text-secondary hover:text-white transition-colors focus:outline-none"
          title="Settings"
        >
          <Settings className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Avatar Card */}
      <Card variant="glass" className="p-5 flex items-center gap-4 select-none">
        <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary text-2xl font-bold font-poppins shadow-md">
          {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        <div>
          <h2 className="text-lg font-bold text-white font-poppins m-0">
            {user.name || 'Alex Mercer'}
          </h2>
          <p className="text-xs text-brand-text-secondary font-medium mt-1">
            {user.occupation || 'Nurse'} • {user.schedule?.join(', ') || 'Night Shift'}
          </p>
        </div>
      </Card>

      {/* Stats Cluster Grid */}
      <div className="grid grid-cols-3 gap-2.5 select-none">
        
        {/* Streak card */}
        <div className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border rounded-2xl text-center gap-1.5">
          <Flame className="w-5 h-5 text-orange-400 fill-orange-400/20" />
          <span className="text-[10px] text-brand-text-secondary uppercase font-bold tracking-wider">
            Streak
          </span>
          <strong className="text-sm font-bold text-white leading-tight">
            {streak} Days
          </strong>
        </div>

        {/* Sessions count card */}
        <div className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border rounded-2xl text-center gap-1.5">
          <Activity className="w-5 h-5 text-teal-400" />
          <span className="text-[10px] text-brand-text-secondary uppercase font-bold tracking-wider">
            Sessions
          </span>
          <strong className="text-sm font-bold text-white leading-tight">
            {history.length} Done
          </strong>
        </div>

        {/* Time duration card */}
        <div className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border rounded-2xl text-center gap-1.5">
          <Hourglass className="w-5 h-5 text-brand-accent" />
          <span className="text-[10px] text-brand-text-secondary uppercase font-bold tracking-wider">
            Time
          </span>
          <strong className="text-sm font-bold text-white leading-tight">
            {totalMinutes} Min
          </strong>
        </div>
      </div>

      {/* Achievements Badges */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1 select-none">
          Milestones & Badges
        </span>
        <div className="grid grid-cols-2 gap-3">
          {listAchievements.map((ach) => (
            <Card
              key={ach.id}
              variant="solid"
              className={`p-4 border flex flex-col gap-2 relative overflow-hidden select-none ${
                ach.unlocked
                  ? 'border-brand-primary/20 bg-brand-primary/5'
                  : 'border-brand-border/40 bg-white/[0.01] opacity-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`p-2 rounded-lg ${
                    ach.unlocked ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/5 text-brand-text-secondary'
                  }`}
                >
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white">{ach.title}</h4>
              </div>
              <p className="text-[10px] text-brand-text-secondary leading-snug">
                {ach.description}
              </p>
              
              {/* Unlocked tag */}
              <span className={`absolute top-2.5 right-3.5 text-[8px] uppercase font-bold tracking-wider ${ach.unlocked ? 'text-brand-accent' : 'text-brand-text-secondary/40'}`}>
                {ach.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </Card>
          ))}
        </div>
      </div>

      {/* Preferences Overview quick link */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1 select-none">
          Your Setup Preferences
        </span>
        
        <Card variant="glass" className="p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center text-xs border-b border-brand-border/40 pb-2.5">
            <span className="text-brand-text-secondary">Selected Goals</span>
            <span className="font-semibold text-white text-right max-w-[200px] truncate">
              {user.goals?.join(', ') || 'Sleep Better'}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs border-b border-brand-border/40 pb-2.5">
            <span className="text-brand-text-secondary">Preferred Session Length</span>
            <span className="font-semibold text-white text-right">
              {Array.isArray(user.sessionLength) ? user.sessionLength.join(', ') : user.sessionLength || '10 minutes'}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs pb-1">
            <span className="text-brand-text-secondary">Active Shift Reminders</span>
            <span className="font-semibold text-white text-right">
              {Object.entries(user.reminders || {})
                .filter(([_, active]) => active)
                .map(([key]) => key.replace(/([A-Z])/g, ' $1'))
                .join(', ') || 'None'}
            </span>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export default Profile;
