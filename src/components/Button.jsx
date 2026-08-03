import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // primary, secondary, outline, text
  className = '',
  disabled = false,
  loading = false,
  icon: Icon
}) => {
  const baseStyle =
    'flex items-center justify-center gap-2 font-poppins font-medium rounded-2xl py-3.5 px-6 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-sm select-none w-full min-h-[48px]';

  const variants = {
    primary:
      'bg-brand-primary hover:bg-brand-primary-hover text-white shadow-[0_8px_20px_rgba(124,92,252,0.3)] disabled:bg-brand-primary/40 disabled:shadow-none',
    secondary:
      'bg-[#1e2a4a] hover:bg-[#25355c] text-white border border-brand-border disabled:opacity-50',
    outline:
      'bg-transparent border border-brand-primary/40 hover:border-brand-primary text-brand-primary hover:bg-brand-primary/5 disabled:opacity-50',
    text: 'bg-transparent text-brand-text-secondary hover:text-white py-2 px-4 border-0 min-h-[auto]'
  };

  return (
    <motion.button
      whileTap={disabled || loading ? {} : { scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          {children}
        </>
      )}
    </motion.button>
  );
};

export default Button;
