import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2, Bell, Shield, Volume2, UserCheck, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Toggle from '../../components/Toggle';
import { motion } from 'framer-motion';

const Settings = () => {
  const navigate = useNavigate();
  const { logout, user, updateProfile } = useApp();

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all profile data? This will clear your streak and completed session history.')) {
      logout();
      navigate('/');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
      className="page-container px-5 py-4 gap-6 text-left"
    >
      {/* Top Header Navigation */}
      <div className="flex items-center gap-3 select-none">
        <button
          onClick={() => navigate('/profile')}
          className="p-2 bg-[#121c34]/50 border border-brand-border rounded-xl text-brand-text-secondary hover:text-white hover:border-white/10 transition-colors focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold font-poppins text-white tracking-tight">Settings</h1>
          <p className="text-[10px] text-brand-text-secondary font-medium">
            Manage your account options and sleep configurations.
          </p>
        </div>
      </div>

      {/* Account Info */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1 select-none">
          Account
        </span>
        <Card variant="glass" className="p-4 flex flex-col gap-2 leading-relaxed">
          <div className="text-sm font-semibold text-white">Signed in as</div>
          <div className="text-xs text-brand-text-secondary">
            {user.name || 'Alex Mercer'} • {user.email || 'alex.mercer@nightshift.com'}
          </div>
        </Card>
      </div>

      {/* App Preferences */}
      <div className="flex flex-col gap-3 select-none">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          Preferences (Simulated)
        </span>
        
        <div className="flex flex-col gap-3">
          <Toggle
            label="Binaural Beats"
            description="Play low-frequency audio layers to improve focus"
            icon={Volume2}
            checked={true}
            onChange={() => alert('Binaural beats setting is active by default. Headphones recommended.')}
          />

          <Toggle
            label="Haptic Feedback"
            description="Soft vibrations on button clicks and timer updates"
            icon={UserCheck}
            checked={true}
            onChange={() => alert('Haptic feedback is enabled.')}
          />

          <Toggle
            label="Smart Wake Alignment"
            description="Optimize sleep cycle tips relative to sunrise"
            icon={RefreshCw}
            checked={false}
            onChange={() => alert('Smart Wake alignment active. We will update sleep cycle notifications.')}
          />
        </div>
      </div>

      {/* Danger Zone */}
      <div className="flex flex-col gap-3 select-none">
        <span className="text-xs font-semibold text-red-400 tracking-wide uppercase px-1">
          Danger Zone
        </span>
        
        <Card variant="solid" className="p-4 border-red-500/20 bg-red-500/[0.02] flex flex-col gap-4">
          <div>
            <h4 className="text-sm font-bold text-white">Reset Application Data</h4>
            <p className="text-[11px] text-brand-text-secondary mt-1 leading-relaxed">
              This will permanently delete your user profile, custom preferences, favorites list, meditation completion records, and current streak data.
            </p>
          </div>
          
          <Button
            onClick={handleResetData}
            variant="outline"
            className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500 min-h-0 py-2.5"
            icon={Trash2}
          >
            Clear All Data
          </Button>
        </Card>
      </div>

      {/* Version Tag */}
      <div className="text-center text-[10px] text-brand-text-secondary/40 font-bold uppercase tracking-wider select-none mt-4">
        Nightshift Calm v1.0.0 • Made with Care
      </div>
    </motion.div>
  );
};

export default Settings;
