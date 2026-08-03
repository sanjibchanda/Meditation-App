import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { motion } from 'framer-motion';

// Zod Schema for validation
const loginSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: 'Email or phone is required' })
    .refine((val) => {
      // Allow email format or a 10 digit number
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[1-9]\d{1,14}$/;
      return emailRegex.test(val) || phoneRegex.test(val) || val.length >= 4;
    }, { message: 'Enter a valid email or phone number' }),
  password: zod
    .string()
    .min(6, { message: 'Password must be at least 6 characters' })
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = (data) => {
    setLoading(true);
    setErrorMsg('');
    
    // Simulate API request delay
    setTimeout(() => {
      login(data.email, data.password);
      setLoading(false);
      navigate('/home');
    }, 1200);
  };

  const handleSocialLogin = (platform) => {
    setLoading(true);
    setTimeout(() => {
      login(`${platform.toLowerCase()}user@gmail.com`, 'social123');
      setLoading(false);
      navigate('/home');
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="page-container justify-center px-6 py-8 min-h-full"
    >
      <div className="flex flex-col gap-6 text-center w-full max-w-sm mx-auto">
        
        {/* App Logo Indicator */}
        <div className="flex flex-col items-center gap-2 select-none">
          <div className="w-12 h-12 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary border border-brand-primary/20 shadow-[0_4px_20px_rgba(124,92,252,0.15)]">
            <Moon className="w-6 h-6 fill-brand-primary" />
          </div>
          <h1 className="text-2xl font-bold font-poppins text-white tracking-tight mt-2">
            Welcome Back
          </h1>
          <p className="text-xs text-brand-text-secondary font-medium">
            Good to see you again. Enter your details to continue.
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Email or phone number"
            placeholder="name@email.com or +123456"
            error={errors.email?.message}
            disabled={loading}
            {...register('email')}
          />

          <div className="flex flex-col">
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              disabled={loading}
              {...register('password')}
            />
            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => alert('Demo Feature: Click "Log In" or use Google/Apple credentials.')}
                className="text-[11px] font-bold text-brand-accent hover:text-brand-primary-hover transition-colors focus:outline-none"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="text-xs font-semibold text-red-400 text-left bg-red-500/10 border border-red-500/20 py-2.5 px-4 rounded-xl">
              {errorMsg}
            </div>
          )}

          <Button type="submit" variant="primary" loading={loading}>
            Log In
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-1 select-none">
          <div className="flex-1 h-[1px] bg-brand-border" />
          <span className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-widest">or</span>
          <div className="flex-1 h-[1px] bg-brand-border" />
        </div>

        {/* Social Mock Buttons */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => handleSocialLogin('Google')}
            variant="secondary"
            className="bg-[#121c34]/40 hover:bg-[#121c34]/70 border border-brand-border"
            disabled={loading}
          >
            {/* Simple Mock Google Icon */}
            <svg className="w-4 h-4 mr-1 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>
          
          <Button
            onClick={() => handleSocialLogin('Apple')}
            variant="secondary"
            className="bg-[#121c34]/40 hover:bg-[#121c34]/70 border border-brand-border"
            disabled={loading}
          >
            {/* Apple Icon */}
            <svg className="w-4 h-4 mr-1 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.17.67-2.88 1.48-.61.7-1.15 1.84-1.01 2.96 1.07.08 2.18-.57 2.9-1.38z" />
            </svg>
            Continue with Apple
          </Button>
        </div>

        {/* Signup redirection link */}
        <div className="text-xs text-brand-text-secondary font-medium mt-2">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/signup')}
            className="text-brand-accent hover:text-brand-primary-hover font-semibold transition-colors focus:outline-none"
          >
            Sign Up
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
