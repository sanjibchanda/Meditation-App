import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Heart, History, Play, Compass, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SESSIONS } from '../../services/mockData';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { motion } from 'framer-motion';

const Library = () => {
  const navigate = useNavigate();
  const { favorites, recentlyPlayed, playSession, toggleFavorite, history } = useApp();

  // Map session structures
  const favoriteSessions = SESSIONS.filter(s => favorites.includes(s.id));
  
  const recentSessions = recentlyPlayed
    .map(id => SESSIONS.find(s => s.id === id))
    .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container px-5 py-4 gap-6 text-left"
    >
      <div>
        <h1 className="text-xl font-bold font-poppins text-white tracking-tight">Your Library</h1>
        <p className="text-[11px] text-brand-text-secondary mt-0.5 font-medium">
          Access your favorites, recent listening history, and sleep tools.
        </p>
      </div>

      {/* Favorites Section */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase flex items-center gap-1.5 select-none">
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            Favorites ({favoriteSessions.length})
          </span>
        </div>

        {favoriteSessions.length > 0 ? (
          <div className="flex flex-col gap-3.5">
            {favoriteSessions.map((session) => (
              <Card
                key={session.id}
                variant="glass"
                className="p-3.5 flex items-center justify-between border-brand-border"
              >
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <div className="w-10 h-10 rounded-xl bg-red-400/10 text-red-400 flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 fill-red-400" />
                  </div>
                  <div className="text-left min-w-0">
                    <h4 className="text-sm font-bold text-white truncate leading-tight">
                      {session.title}
                    </h4>
                    <p className="text-[10px] text-brand-text-secondary truncate mt-0.5 font-medium">
                      {session.subtitle} • {session.duration} min
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleFavorite(session.id)}
                    className="p-2 text-red-400 hover:text-red-500 rounded-xl hover:bg-white/5 transition-colors focus:outline-none"
                    aria-label="Remove Favorite"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => playSession(session)}
                    className="p-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl shadow-md transition-colors focus:outline-none"
                    aria-label="Play Favorite"
                  >
                    <Play className="w-4 h-4 fill-white" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card variant="glass" className="p-6 text-center select-none flex flex-col items-center gap-3.5">
            <span className="text-2xl">🖤</span>
            <div>
              <h4 className="text-xs font-bold text-white">No favorites yet</h4>
              <p className="text-[10px] text-brand-text-secondary mt-1 max-w-[200px] leading-relaxed">
                Click the heart icon on any session to add it to this list.
              </p>
            </div>
            <Button
              onClick={() => navigate('/explore')}
              variant="outline"
              className="py-1.5 px-3 min-h-0 text-[10px] w-auto border-brand-primary/20"
              icon={ArrowRight}
            >
              Browse Sessions
            </Button>
          </Card>
        )}
      </div>

      {/* Recently Played Section */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase flex items-center gap-1.5 select-none">
            <History className="w-3.5 h-3.5 text-brand-accent" />
            Recently Played ({recentSessions.length})
          </span>
        </div>

        {recentSessions.length > 0 ? (
          <div className="flex flex-col gap-3.5">
            {recentSessions.map((session) => (
              <Card
                key={session.id}
                variant="glass"
                className="p-3.5 flex items-center justify-between border-brand-border"
              >
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <h4 className="text-sm font-bold text-white truncate leading-tight">
                      {session.title}
                    </h4>
                    <p className="text-[10px] text-brand-text-secondary truncate mt-0.5 font-medium">
                      {session.subtitle} • {session.duration} min
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => playSession(session)}
                  className="p-2 bg-[#121c34] hover:bg-[#1e2e54] text-brand-primary border border-brand-border rounded-xl transition-colors focus:outline-none shrink-0"
                  aria-label="Replay Session"
                >
                  <Play className="w-4.5 h-4.5 fill-brand-primary" />
                </button>
              </Card>
            ))}
          </div>
        ) : (
          <Card variant="glass" className="p-6 text-center select-none flex flex-col items-center gap-2">
            <span className="text-2xl opacity-60">⏳</span>
            <div>
              <h4 className="text-xs font-bold text-white">No history yet</h4>
              <p className="text-[10px] text-brand-text-secondary mt-1 leading-relaxed">
                Sessions you play will appear here for fast replay.
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* Stats Summary completion */}
      {history.length > 0 && (
        <Card variant="solid" className="p-4 border border-brand-border">
          <h4 className="text-xs font-bold text-white">Your Completion Summary</h4>
          <p className="text-[11px] text-brand-text-secondary mt-1">
            You've completed <strong className="text-white">{history.length}</strong> meditation sessions. Keep setting aside time for yourself!
          </p>
        </Card>
      )}
    </motion.div>
  );
};

export default Library;
