import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const DEFAULT_USER = {
  name: '',
  occupation: '',
  schedule: [],
  goals: [],
  sessionLength: '10 minutes',
  preferences: [],
  reminders: {
    beforeShift: true,
    duringBreak: true,
    afterShift: false
  }
};

export const AppProvider = ({ children }) => {
  // Authentication & Onboarding state
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('ns_authenticated') === 'true';
  });

  const [onboardingCompleted, setOnboardingCompleted] = useState(() => {
    return localStorage.getItem('ns_onboarding_completed') === 'true';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ns_user_profile');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  // Meditation history and streak state
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('ns_meditation_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyPlayed, setRecentlyPlayed] = useState(() => {
    const saved = localStorage.getItem('ns_recently_played');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('ns_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('ns_streak');
    return saved ? parseInt(saved, 10) : 3; // Default 3-day streak for aesthetic starting point
  });

  const [currentMood, setCurrentMood] = useState(() => {
    return localStorage.getItem('ns_current_mood') || '';
  });

  // Audio Player State (Global overlay player)
  const [currentSession, setCurrentSession] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('ns_authenticated', isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('ns_onboarding_completed', onboardingCompleted);
  }, [onboardingCompleted]);

  useEffect(() => {
    localStorage.setItem('ns_user_profile', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ns_meditation_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('ns_recently_played', JSON.stringify(recentlyPlayed));
  }, [recentlyPlayed]);

  useEffect(() => {
    localStorage.setItem('ns_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ns_streak', streak);
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('ns_current_mood', currentMood);
  }, [currentMood]);

  // Actions
  const updateProfile = (fields) => {
    setUser((prev) => ({ ...prev, ...fields }));
  };

  const completeOnboarding = (profileData) => {
    const updated = { ...user, ...profileData };
    setUser(updated);
    setOnboardingCompleted(true);
    setIsAuthenticated(true);
  };

  const login = (email, password) => {
    setIsAuthenticated(true);
    setOnboardingCompleted(true); // Bypass onboarding if already logging in
    if (!user.name) {
      setUser((prev) => ({ ...prev, name: email.split('@')[0] }));
    }
  };

  const signup = (name, email) => {
    setUser((prev) => ({ ...prev, name, email }));
    setIsAuthenticated(true);
    setOnboardingCompleted(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setOnboardingCompleted(false);
    setCurrentSession(null);
    setIsPlaying(false);
    setUser(DEFAULT_USER);
    setHistory([]);
    setRecentlyPlayed([]);
    setFavorites([]);
    setStreak(3);
    setCurrentMood('');
    localStorage.clear();
  };

  const toggleFavorite = (sessionId) => {
    setFavorites((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  const playSession = (session) => {
    setCurrentSession(session);
    setIsPlaying(true);
    // Add to recently played list (avoid duplicates, cap at 5)
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((id) => id !== session.id);
      return [session.id, ...filtered].slice(0, 5);
    });
  };

  const pauseSession = () => {
    setIsPlaying(false);
  };

  const resumeSession = () => {
    setIsPlaying(true);
  };

  const stopSession = () => {
    setIsPlaying(false);
    setCurrentSession(null);
  };

  const completeSession = (sessionId, duration) => {
    const newHistoryItem = {
      id: Math.random().toString(36).substring(7),
      sessionId,
      duration,
      date: new Date().toISOString()
    };
    setHistory((prev) => [newHistoryItem, ...prev]);

    // Simple streak logic: check if last completed was yesterday or today
    // For demo purposes, we will simply increment the streak
    setStreak((prev) => prev + 1);
  };

  const setMood = (mood) => {
    setCurrentMood(mood);
  };

  const toggleReminder = (key) => {
    setUser((prev) => ({
      ...prev,
      reminders: {
        ...prev.reminders,
        [key]: !prev.reminders[key]
      }
    }));
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        onboardingCompleted,
        user,
        history,
        recentlyPlayed,
        favorites,
        streak,
        currentMood,
        currentSession,
        isPlaying,
        updateProfile,
        completeOnboarding,
        login,
        signup,
        logout,
        toggleFavorite,
        playSession,
        pauseSession,
        resumeSession,
        stopSession,
        completeSession,
        setMood,
        toggleReminder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
