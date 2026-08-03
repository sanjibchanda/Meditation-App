import React from 'react';
import { motion } from 'framer-motion';

const RadioCard = ({
  checked,
  onChange,
  label,
  description,
  icon: Icon,
  layout = 'horizontal' // horizontal, vertical
}) => {
  if (layout === 'vertical') {
    return (
      <div
        onClick={onChange}
        className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-center gap-2 aspect-square min-h-[92px] ${
          checked
            ? 'border-brand-primary bg-brand-primary/5 shadow-[0_0_15px_rgba(124,92,252,0.15)] text-white'
            : 'border-brand-border bg-[#121c34]/20 hover:border-white/10 text-brand-text-secondary hover:text-white'
        }`}
      >
        {Icon && (
          <div
            className={`p-2.5 rounded-xl transition-colors duration-200 ${
              checked ? 'bg-brand-primary text-white' : 'bg-white/5 text-brand-text-secondary'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" />
          </div>
        )}
        <span className="text-[12px] font-semibold tracking-wide leading-tight mt-1">
          {label}
        </span>
      </div>
    );
  }

  // Default Horizontal Layout
  return (
    <div
      onClick={onChange}
      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left ${
        checked
          ? 'border-brand-primary/50 bg-brand-primary/5'
          : 'border-brand-border bg-[#121c34]/20 hover:border-white/10'
      }`}
    >
      <div className="flex items-center gap-3.5">
        {Icon && (
          <div
            className={`p-2.5 rounded-xl transition-colors duration-200 ${
              checked ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/5 text-brand-text-secondary'
            }`}
          >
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

      {/* Radio Circle */}
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors duration-200 ${
          checked ? 'border-brand-primary bg-transparent' : 'border-white/20 bg-transparent'
        }`}
      >
        {checked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-2.5 h-2.5 bg-brand-primary rounded-full"
          />
        )}
      </div>
    </div>
  );
};

export default RadioCard;
