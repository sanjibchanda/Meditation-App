import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Heart, Play, Flower2, BookOpen, Wind, Music, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SESSIONS, CATEGORIES } from '../../services/mockData';
import Card from '../../components/Card';
import Input from '../../components/Input';
import { motion } from 'framer-motion';

const Explore = () => {
  const { playSession, favorites, toggleFavorite } = useApp();
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get('cat');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(catParam || 'all');
  const [filteredSessions, setFilteredSessions] = useState(SESSIONS);

  // Sync with search param changes
  useEffect(() => {
    if (catParam) {
      setActiveCategory(catParam);
    }
  }, [catParam]);

  // Handle filtering
  useEffect(() => {
    let result = SESSIONS;

    // Filter by Category
    if (activeCategory !== 'all') {
      result = result.filter((s) => s.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.subtitle.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      );
    }

    setFilteredSessions(result);
  }, [activeCategory, searchQuery]);

  const categories = [
    { id: 'all', name: 'All Sessions', icon: Sparkles },
    ...CATEGORIES.map((c) => {
      let icon = Flower2;
      if (c.id === 'sleep') icon = BookOpen;
      if (c.id === 'breathing') icon = Wind;
      if (c.id === 'soundscapes') icon = Music;
      return { id: c.id, name: c.name, icon };
    })
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container px-5 py-4 gap-5 text-left"
    >
      <div>
        <h1 className="text-xl font-bold font-poppins text-white tracking-tight">Explore</h1>
        <p className="text-[11px] text-brand-text-secondary mt-0.5 font-medium">
          Search and filter tailored mindfulness content.
        </p>
      </div>

      {/* Custom Search Bar */}
      <div className="relative w-full select-none">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Search sessions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#121c34]/50 border border-brand-border rounded-2xl py-3.5 pl-11 pr-4 text-sm text-brand-text placeholder-white/30 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/30 transition-all"
        />
      </div>

      {/* Categories Horizontal Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none select-none">
        {categories.map((c) => {
          const IconComponent = c.icon;
          const isActive = activeCategory === c.id;

          return (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`flex items-center gap-1.5 py-2 px-3.5 rounded-full border text-xs font-semibold tracking-wide transition-all shrink-0 cursor-pointer focus:outline-none ${
                isActive
                  ? 'border-brand-primary bg-brand-primary text-white shadow-[0_4px_12px_rgba(124,92,252,0.2)]'
                  : 'border-brand-border bg-[#121c34]/30 text-brand-text-secondary hover:text-white'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Sessions Cards List */}
      <div className="flex-1 flex flex-col gap-4 mt-1">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase">
            Found {filteredSessions.length} {filteredSessions.length === 1 ? 'session' : 'sessions'}
          </span>
        </div>

        {filteredSessions.length > 0 ? (
          <div className="flex flex-col gap-3.5">
            {filteredSessions.map((session) => {
              const isFav = favorites.includes(session.id);
              return (
                <Card
                  key={session.id}
                  variant="glass"
                  className="p-4 flex items-center justify-between border-brand-border relative overflow-hidden"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/15 text-brand-primary flex items-center justify-center shrink-0">
                      {session.category === 'meditation' && <Flower2 className="w-5.5 h-5.5 text-brand-accent" />}
                      {session.category === 'sleep' && <BookOpen className="w-5.5 h-5.5 text-indigo-400" />}
                      {session.category === 'breathing' && <Wind className="w-5.5 h-5.5 text-teal-400" />}
                      {session.category === 'soundscapes' && <Music className="w-5.5 h-5.5 text-violet-400" />}
                    </div>
                    
                    <div className="text-left min-w-0">
                      <h4 className="text-sm font-bold text-white truncate leading-tight">
                        {session.title}
                      </h4>
                      <p className="text-[10px] text-brand-text-secondary truncate mt-0.5 font-medium">
                        {session.subtitle}
                      </p>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-[9px] uppercase font-bold text-brand-accent bg-brand-accent/10 px-2 py-0.5 rounded-md">
                          {session.category}
                        </span>
                        <span className="text-[10px] text-brand-text-secondary font-semibold">
                          • {session.duration} min
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions (Heart & Play) */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => toggleFavorite(session.id)}
                      className={`p-2 rounded-xl transition-colors focus:outline-none ${
                        isFav
                          ? 'text-red-400 hover:text-red-500 bg-red-400/10'
                          : 'text-brand-text-secondary hover:text-white hover:bg-white/5'
                      }`}
                      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Heart className={`w-4.5 h-4.5 ${isFav ? 'fill-red-400' : ''}`} />
                    </button>
                    
                    <button
                      onClick={() => playSession(session)}
                      className="p-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl shadow-md transition-colors focus:outline-none"
                      aria-label="Play Session"
                    >
                      <Play className="w-4.5 h-4.5 fill-white" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 flex flex-col items-center gap-3">
            <span className="text-3xl select-none">🧐</span>
            <h4 className="text-sm font-bold text-white">No results found</h4>
            <p className="text-xs text-brand-text-secondary max-w-[200px] mx-auto leading-relaxed">
              Try adjusting your search filters or browse other sections.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Explore;
