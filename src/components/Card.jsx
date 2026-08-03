import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  onClick,
  variant = 'glass', // glass, solid, borderless
  interactive = false,
  className = '',
  selected = false
}) => {
  const baseStyle = 'rounded-3xl p-5 border transition-all duration-200';

  const variants = {
    glass: 'glassmorphism text-brand-text',
    solid: 'bg-brand-surface border-brand-border text-brand-text',
    borderless: 'bg-[#121C34]/40 border-transparent text-brand-text'
  };

  const borderStyle = selected
    ? 'border-brand-primary/80 shadow-[0_0_20px_rgba(124,92,252,0.15)] bg-brand-primary/5'
    : 'border-brand-border';

  if (interactive) {
    return (
      <motion.button
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        onClick={onClick}
        className={`${baseStyle} ${variants[variant]} ${borderStyle} text-left w-full focus:outline-none focus:ring-1 focus:ring-brand-primary/50 cursor-pointer ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <div className={`${baseStyle} ${variants[variant]} ${borderStyle} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
