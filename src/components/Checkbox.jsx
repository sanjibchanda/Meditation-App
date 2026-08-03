import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkbox = ({ checked, onChange, label, description, icon: Icon }) => {
  return (
    <div
      onClick={onChange}
      className={`w-full flex items-center justify-between p-4.5 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left ${
        checked
          ? 'border-brand-primary/50 bg-brand-primary/5'
          : 'border-brand-border bg-[#121c34]/20 hover:border-white/10'
      }`}
    >
      <div className="flex items-center gap-3.5">
        {Icon && (
          <div className={`p-2.5 rounded-xl transition-colors duration-200 ${checked ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/5 text-brand-text-secondary'}`}>
            <Icon className="w-5 h-5 shrink-0" />
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-brand-text leading-tight">{label}</h4>
          {description && (
            <p className="text-[11px] text-brand-text-secondary mt-1">{description}</p>
          )}
        </div>
      </div>
      
      {/* Checkbox circle */}
      <div
        className={`w-5.5 h-5.5 rounded-full flex items-center justify-center border transition-all duration-200 ${
          checked
            ? 'bg-brand-primary border-brand-primary shadow-[0_0_10px_rgba(124,92,252,0.3)]'
            : 'border-white/20 bg-transparent'
        }`}
      >
        {checked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          >
            <Check className="w-3.5 h-3.5 text-white stroke-[3.5]" />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Checkbox;
