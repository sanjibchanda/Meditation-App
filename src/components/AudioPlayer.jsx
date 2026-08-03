import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Pause, X, ChevronDown, SkipBack, SkipForward, Volume2, Sparkles, Hourglass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AudioPlayer = () => {
  const {
    currentSession,
    isPlaying,
    pauseSession,
    resumeSession,
    stopSession,
    completeSession
  } = useApp();

  const audioRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [breathText, setBreathText] = useState('Breathe In');
  const [breathState, setBreathState] = useState(0); // 0: Inhale, 1: Hold, 2: Exhale

  // Breathing guide cycle (Inhale 4s, Hold 7s, Exhale 8s)
  useEffect(() => {
    if (!isPlaying || !currentSession) return;
    
    let timer;
    const cycle = () => {
      // Inhale
      setBreathText('Inhale...');
      setBreathState(0);
      
      timer = setTimeout(() => {
        // Hold
        setBreathText('Hold...');
        setBreathState(1);
        
        timer = setTimeout(() => {
          // Exhale
          setBreathText('Exhale...');
          setBreathState(2);
          
          timer = setTimeout(cycle, 8000); // Exhale duration 8s
        }, 7000); // Hold duration 7s
      }, 4000); // Inhale duration 4s
    };

    cycle();

    return () => {
      clearTimeout(timer);
    };
  }, [isPlaying, currentSession]);

  // Handle Play/Pause
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {
        // Handle auto-play block issues silently
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSession]);

  // Adjust Playback Rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleAudioEnded = () => {
    completeSession(currentSession.id, currentSession.duration);
    stopSession();
    setIsExpanded(false);
  };

  const handleScrubChange = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const skipTime = (amount) => {
    if (audioRef.current) {
      let newTime = audioRef.current.currentTime + amount;
      if (newTime < 0) newTime = 0;
      if (newTime > duration) newTime = duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const togglePlaybackRate = () => {
    const rates = [1, 1.25, 1.5, 2];
    const nextIndex = (rates.indexOf(playbackRate) + 1) % rates.length;
    setPlaybackRate(rates[nextIndex]);
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {/* Actual HTML5 Audio element */}
      <audio
        ref={audioRef}
        src={currentSession.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleAudioEnded}
      />

      <AnimatePresence>
        {/* Minimized Bottom Floating Bar */}
        {!isExpanded && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            onClick={() => setIsExpanded(true)}
            className="absolute bottom-22 left-4 right-4 h-16 bg-[#10192e]/90 backdrop-blur-xl border border-brand-border rounded-2xl flex items-center justify-between px-4 z-40 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            {/* Top Linear Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10">
              <div
                className="h-full bg-brand-primary transition-all duration-100 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-semibold text-brand-text truncate w-40">
                  {currentSession.title}
                </h4>
                <p className="text-[10px] text-brand-text-secondary">
                  {currentSession.subtitle} • {formatTime(currentTime)} / {formatTime(duration || currentSession.duration * 60)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => (isPlaying ? pauseSession() : resumeSession())}
                className="p-2 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary rounded-full transition-colors focus:outline-none"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-brand-primary" />}
              </button>
              <button
                onClick={stopSession}
                className="p-2 hover:bg-white/5 text-brand-text-secondary hover:text-white rounded-full transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Fullscreen Overlay Sheet */}
        {isExpanded && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="absolute inset-0 bg-[#060816] z-50 flex flex-col justify-between px-6 py-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between select-none">
              <button
                onClick={() => setIsExpanded(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors focus:outline-none"
              >
                <ChevronDown className="w-6 h-6 text-brand-text-secondary" />
              </button>
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">
                  Now Playing
                </span>
                <p className="text-xs text-brand-text-secondary font-medium mt-0.5">
                  {currentSession.category.charAt(0).toUpperCase() + currentSession.category.slice(1)}
                </p>
              </div>
              <button
                onClick={() => {
                  stopSession();
                  setIsExpanded(false);
                }}
                className="p-2 hover:bg-red-500/10 rounded-full transition-colors focus:outline-none text-brand-text-secondary hover:text-red-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Visual Section */}
            <div className="flex-1 flex flex-col items-center justify-center py-6">
              
              {/* Premium Breathing Circle guide */}
              <div className="relative w-64 h-64 flex items-center justify-center select-none">
                {/* Outermost breathing glow circle */}
                <motion.div
                  animate={{
                    scale: !isPlaying ? 1 : breathState === 0 ? 1.45 : breathState === 1 ? 1.45 : 1,
                    opacity: !isPlaying ? 0.05 : breathState === 0 ? 0.22 : breathState === 1 ? 0.3 : 0.05
                  }}
                  transition={{
                    duration: breathState === 0 ? 4 : breathState === 1 ? 7 : 8,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-0 bg-brand-primary rounded-full filter blur-xl"
                />

                {/* Mid circular ripple */}
                <motion.div
                  animate={{
                    scale: !isPlaying ? 1 : breathState === 0 ? 1.25 : breathState === 1 ? 1.25 : 1
                  }}
                  transition={{
                    duration: breathState === 0 ? 4 : breathState === 1 ? 7 : 8,
                    ease: 'easeInOut'
                  }}
                  className="absolute w-48 h-48 bg-[#121C34]/60 border border-brand-primary/30 rounded-full shadow-[0_0_30px_rgba(124,92,252,0.15)] flex items-center justify-center"
                />

                {/* Inner center circle */}
                <div className="absolute w-36 h-36 bg-gradient-to-tr from-[#121c34] to-[#1e2e54] rounded-full border border-white/10 flex flex-col items-center justify-center text-center shadow-lg z-10 p-4">
                  <motion.div
                    key={breathText}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-brand-text font-poppins font-bold text-base"
                  >
                    {isPlaying ? breathText : 'Paused'}
                  </motion.div>
                  <p className="text-[10px] text-brand-text-secondary mt-1 font-medium">
                    {isPlaying && breathState === 0 && 'Inhale deeply'}
                    {isPlaying && breathState === 1 && 'Hold breath'}
                    {isPlaying && breathState === 2 && 'Exhale slowly'}
                    {!isPlaying && 'Press Play'}
                  </p>
                </div>
              </div>

              {/* Title & Info */}
              <div className="text-center mt-8 w-full px-4">
                <h2 className="text-2xl font-bold font-poppins text-white tracking-tight leading-snug">
                  {currentSession.title}
                </h2>
                <p className="text-brand-text-secondary text-sm mt-1.5 font-medium">
                  {currentSession.subtitle}
                </p>
              </div>
            </div>

            {/* Progress & Controls Section */}
            <div className="w-full flex flex-col gap-6">
              
              {/* Scrubbing slider */}
              <div className="w-full flex flex-col gap-2">
                <input
                  type="range"
                  min="0"
                  max={duration || currentSession.duration * 60}
                  value={currentTime}
                  onChange={handleScrubChange}
                  className="w-full h-1 bg-[#121c34] rounded-lg appearance-none cursor-pointer accent-brand-primary focus:outline-none"
                />
                <div className="flex justify-between items-center text-[10px] text-brand-text-secondary font-bold tracking-wider">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration || currentSession.duration * 60)}</span>
                </div>
              </div>

              {/* Action Buttons row */}
              <div className="flex justify-between items-center px-4">
                
                {/* Speed toggle button */}
                <button
                  onClick={togglePlaybackRate}
                  className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#121c34]/50 border border-brand-border text-brand-text-secondary hover:text-white text-xs font-bold transition-colors focus:outline-none"
                  title="Playback Rate"
                >
                  {playbackRate}x
                </button>

                {/* Controls cluster */}
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => skipTime(-10)}
                    className="p-3 hover:bg-white/5 rounded-full text-brand-text-secondary hover:text-white transition-colors focus:outline-none"
                    aria-label="Skip Back 10s"
                  >
                    <SkipBack className="w-6 h-6" />
                  </button>

                  <button
                    onClick={() => (isPlaying ? pauseSession() : resumeSession())}
                    className="w-18 h-18 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(124,92,252,0.4)] transition-all duration-200 transform active:scale-95 focus:outline-none"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7" />
                    ) : (
                      <Play className="w-7 h-7 fill-white ml-1" />
                    )}
                  </button>

                  <button
                    onClick={() => skipTime(10)}
                    className="p-3 hover:bg-white/5 rounded-full text-brand-text-secondary hover:text-white transition-colors focus:outline-none"
                    aria-label="Skip Forward 10s"
                  >
                    <SkipForward className="w-6 h-6" />
                  </button>
                </div>

                {/* Instant Done Button (simulates fast completion) */}
                <button
                  onClick={handleAudioEnded}
                  className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#121c34]/50 border border-brand-border text-brand-text-secondary hover:text-brand-accent transition-colors focus:outline-none"
                  title="Complete Session"
                >
                  <Hourglass className="w-5 h-5 animate-pulse text-brand-accent/70" />
                </button>
              </div>

              {/* Bottom tag */}
              <div className="text-[10px] text-center text-brand-text-secondary/50 font-bold uppercase tracking-wider mb-2 select-none">
                Binaural beats enabled • Headset recommended
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AudioPlayer;
