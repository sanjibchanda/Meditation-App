import React from 'react';
import { motion } from 'framer-motion';

const Toggle = ({ checked, onChange, label, description, icon: Icon }) => {
  return (
    <div
      onClick={onChange}
      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none ${
        checked
          ? 'border-brand-primary/40 bg-brand-primary/5'
          : 'border-brand-border bg-[#121c34]/30 hover:border-white/10'
      }`}
    >
      <div className="flex items-center gap-3.5 text-left">
        {Icon && (
          <div className={`p-2.5 rounded-xl ${checked ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/5 text-brand-text-secondary'}`}>
            <Icon className="w-5 h-5 shrink-0" />
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-brand-text leading-snug">{label}</h4>
          {description && (
            <p className="text-[11px] text-brand-text-secondary mt-0.5">{description}</p>
          )}
        </div>
      </div>
      
      {/* Switch Outer Container */}
      <div className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${checked ? 'bg-brand-primary' : 'bg-slate-700/60 border border-white/5'}`}>
        {/* Knob */}
        <motion.div
          animate={{ x: checked ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="w-5 h-5 bg-white rounded-full shadow-md"
        />
      </div>
    </div>
  );
};

export default Toggle;
