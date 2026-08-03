import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Flame, Activity, Play, Sparkles, Compass, Moon, Wind, MessageSquare, ChevronRight, BookOpen, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SESSIONS, DAILY_QUOTES, SHIFT_TIPS } from '../../services/mockData';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();
  const { user, streak, playSession, currentMood, setMood, logout } = useApp();
  
  const [greeting, setGreeting] = useState('Good Evening');
  const [quote, setQuote] = useState(DAILY_QUOTES[0]);

  // Adjust greeting according to time
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 12) setGreeting('Good Morning');
    else if (hours >= 12 && hours < 17) setGreeting('Good Afternoon');
    else if (hours >= 17 && hours < 22) setGreeting('Good Evening');
    else setGreeting('Good Night');

    // Pick a random quote
    const randomQuote = DAILY_QUOTES[Math.floor(Math.random() * DAILY_QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  const heroSession = SESSIONS.find(s => s.id === 's-1') || SESSIONS[0];
  const secondarySession = SESSIONS.find(s => s.id === 's-2') || SESSIONS[1];

  const moods = [
    { id: 'calm', label: 'Calm', emoji: '😌' },
    { id: 'tired', label: 'Tired', emoji: '😴' },
    { id: 'stressed', label: 'Stressed', emoji: '🤯' },
    { id: 'alert', label: 'Alert', emoji: '🔋' },
    { id: 'anxious', label: 'Anxious', emoji: '🥺' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container px-5 py-4 gap-6 text-left"
    >
      {/* Header Greeting Row */}
      <div className="flex items-center justify-between select-none">
        <div>
          <h1 className="text-xl font-bold font-poppins text-white m-0 tracking-tight flex items-center gap-1.5">
            {greeting}, {user.name || 'Alex'} 👋
          </h1>
          <p className="text-[11px] text-brand-text-secondary mt-0.5 font-medium">
            What can we help you with today?
          </p>
        </div>
        
        {/* Actions (Bell Notification & Logout Icon) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => alert("Notification feature is simulated. You'll receive soft reminders during your shifts!")}
            className="p-2.5 bg-[#121c34]/50 border border-brand-border rounded-xl text-brand-text-secondary hover:text-white hover:border-white/10 transition-colors focus:outline-none"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
          </button>
          
          <button
            onClick={logout}
            className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20 transition-colors focus:outline-none"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-2 gap-3.5 select-none">
        
        {/* Streak Tracker Card */}
        <Card variant="glass" className="flex items-center gap-3 p-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.15)]">
            <Flame className="w-5 h-5 fill-orange-500" />
          </div>
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-text-secondary">
              Streak
            </h4>
            <p className="text-sm font-bold text-white mt-0.5">
              {streak} Days
            </p>
          </div>
        </Card>

        {/* Sleep Quality Stats Card */}
        <Card variant="glass" className="flex items-center gap-3 p-4">
          <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center text-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.15)]">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-text-secondary">
              Sleep Quality
            </h4>
            <p className="text-sm font-bold text-white mt-0.5">
              85% (Good)
            </p>
          </div>
        </Card>
      </div>

      {/* Today's Mood Selector */}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          How are you feeling right now?
        </span>
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-none select-none">
          {moods.map((m) => {
            const isSelected = currentMood === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMood(isSelected ? '' : m.id)}
                className={`flex items-center gap-1.5 py-2 px-3.5 rounded-full border text-xs font-semibold tracking-wide transition-all shrink-0 cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'border-brand-primary bg-brand-primary text-white shadow-[0_4px_12px_rgba(124,92,252,0.2)]'
                    : 'border-brand-border bg-[#121c34]/30 text-brand-text-secondary hover:text-white hover:border-white/10'
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quote Banner */}
      <Card variant="borderless" className="relative p-4 overflow-hidden border border-brand-border bg-gradient-to-tr from-[#121c34]/25 to-[#1a2d59]/20">
        <div className="flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
          <p className="text-xs text-brand-text italic leading-relaxed font-medium">
            "{quote?.text}"
          </p>
        </div>
      </Card>

      {/* Recommended Hero Section */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase">
            Recommended for you
          </span>
        </div>

        <Card variant="glass" className="relative overflow-hidden p-0 border border-brand-border bg-gradient-to-b from-[#121c34]/70 to-[#10192e]/80">
          {/* Decorative background visual representation */}
          <div className="absolute right-0 top-0 bottom-0 w-2/5 opacity-20 bg-gradient-to-l from-brand-primary/40 to-transparent pointer-events-none" />
          
          <div className="p-5 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-brand-primary/20 text-brand-accent text-[9px] uppercase font-bold tracking-widest py-0.5 px-2 rounded-full border border-brand-primary/10">
                  Quick Calm
                </span>
                <h3 className="text-lg font-bold text-white mt-2 font-poppins leading-tight">
                  {heroSession.title}
                </h3>
                <p className="text-xs text-brand-text-secondary mt-1 font-medium">
                  {heroSession.subtitle} • {heroSession.duration} min
                </p>
              </div>
              <button
                onClick={() => playSession(heroSession)}
                className="w-11 h-11 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full flex items-center justify-center shadow-[0_5px_15px_rgba(124,92,252,0.3)] transition-colors focus:outline-none"
                aria-label="Play Meditation"
              >
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </button>
            </div>
            
            <p className="text-xs text-brand-text-secondary leading-relaxed border-t border-brand-border/60 pt-3">
              Perfect choice to ease transition into your work shift.
            </p>
          </div>
        </Card>
      </div>

      {/* Start your night right Quick Categories panel */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          Start your night right
        </span>
        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={() => navigate('/explore?cat=meditation')}
            className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border hover:border-white/10 rounded-2xl gap-2 text-center text-brand-text-secondary hover:text-white transition-all focus:outline-none"
          >
            <Compass className="w-5 h-5 text-brand-accent" />
            <span className="text-[10px] font-semibold tracking-wider">Quick Calm</span>
          </button>
          
          <button
            onClick={() => navigate('/explore?cat=sleep')}
            className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border hover:border-white/10 rounded-2xl gap-2 text-center text-brand-text-secondary hover:text-white transition-all focus:outline-none"
          >
            <Moon className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] font-semibold tracking-wider">Sleep Stories</span>
          </button>
          
          <button
            onClick={() => navigate('/explore?cat=breathing')}
            className="flex flex-col items-center justify-center p-3.5 bg-[#121c34]/30 border border-brand-border hover:border-white/10 rounded-2xl gap-2 text-center text-brand-text-secondary hover:text-white transition-all focus:outline-none"
          >
            <Wind className="w-5 h-5 text-teal-400" />
            <span className="text-[10px] font-semibold tracking-wider">Breathing</span>
          </button>
        </div>
      </div>

      {/* For your shift section */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          For your shift transition
        </span>
        <Card variant="glass" className="p-4 flex items-center justify-between border border-brand-border">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#1e2a4a] text-brand-primary rounded-xl">
              <BookOpen className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">
                {secondarySession.title}
              </h4>
              <p className="text-[10px] text-brand-text-secondary mt-0.5">
                Meditation • {secondarySession.duration} min
              </p>
            </div>
          </div>
          
          <button
            onClick={() => playSession(secondarySession)}
            className="p-2.5 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary rounded-xl transition-colors focus:outline-none"
            aria-label="Play Transition"
          >
            <Play className="w-4.5 h-4.5 fill-brand-primary" />
          </button>
        </Card>
      </div>

      {/* Night Shift Tips section */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          Night Shift Sleep Optimization Tips
        </span>
        
        <div className="flex flex-col gap-3 select-none">
          {SHIFT_TIPS.map((tip) => (
            <Card key={tip.id} variant="solid" className="p-4 flex flex-col gap-2 hover:border-white/10 cursor-pointer">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase font-bold text-brand-accent tracking-widest bg-brand-accent/10 px-2 py-0.5 rounded-full">
                  {tip.category}
                </span>
                <span className="text-[10px] text-brand-text-secondary font-medium">
                  {tip.readTime} read
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mt-1">
                {tip.title}
              </h4>
              <p className="text-xs text-brand-text-secondary leading-relaxed mt-0.5">
                {tip.content}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
