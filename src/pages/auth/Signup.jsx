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
const signupSchema = zod
  .object({
    name: zod.string().min(1, { message: 'Name is required' }),
    email: zod.string().min(1, { message: 'Email is required' }).email({ message: 'Enter a valid email address' }),
    password: zod.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: zod.string().min(1, { message: 'Please confirm your password' })
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useApp();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' }
  });

  const onSubmit = (data) => {
    setLoading(true);
    setErrorMsg('');

    // Simulate API request delay
    setTimeout(() => {
      signup(data.name, data.email);
      setLoading(false);
      navigate('/home');
    }, 1200);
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
            Create Account
          </h1>
          <p className="text-xs text-brand-text-secondary font-medium">
            Join us to build a tailored meditation schedule for your shifts.
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Your Name"
            placeholder="Alex Mercer"
            error={errors.name?.message}
            disabled={loading}
            {...register('name')}
          />

          <Input
            label="Email Address"
            placeholder="name@email.com"
            error={errors.email?.message}
            disabled={loading}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            disabled={loading}
            {...register('password')}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            disabled={loading}
            {...register('confirmPassword')}
          />

          {errorMsg && (
            <div className="text-xs font-semibold text-red-400 text-left bg-red-500/10 border border-red-500/20 py-2.5 px-4 rounded-xl">
              {errorMsg}
            </div>
          )}

          <Button type="submit" variant="primary" loading={loading}>
            Create Account
          </Button>
        </form>

        {/* Login redirection link */}
        <div className="text-xs text-brand-text-secondary font-medium mt-2">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-brand-accent hover:text-brand-primary-hover font-semibold transition-colors focus:outline-none"
          >
            Login
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Signup;
