import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = forwardRef(({
  label,
  type = 'text',
  placeholder,
  error,
  className = '',
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const currentType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`w-full flex flex-col gap-1.5 text-left ${className}`}>
      {label && (
        <span className="text-xs font-semibold text-brand-text-secondary tracking-wide uppercase px-1">
          {label}
        </span>
      )}
      <div className="relative w-full">
        <input
          ref={ref}
          type={currentType}
          placeholder={placeholder}
          className={`w-full bg-[#121c34]/50 border rounded-2xl py-3.5 px-4 text-sm text-brand-text placeholder-white/30 focus:outline-none transition-all duration-200 select-all ${
            error
              ? 'border-red-500/70 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
              : 'border-brand-border focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/30'
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-1 focus:outline-none transition-colors"
          >
            {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
          </button>
        )}
      </div>
      {error && (
        <span className="text-[11px] text-red-400 font-medium tracking-wide mt-0.5 px-1 animate-fade-in">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
