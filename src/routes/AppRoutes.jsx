import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Import Layout
import AppLayout from '../layouts/AppLayout';

// Import Onboarding Pages
import Welcome from '../pages/onboarding/Welcome';
import Benefits from '../pages/onboarding/Benefits';
import Start from '../pages/onboarding/Start';

// Import Profile Setup Pages
import ProfileSetup from '../pages/setup/ProfileSetup';
import ScheduleSetup from '../pages/setup/ScheduleSetup';
import GoalsSetup from '../pages/setup/GoalsSetup';
import SessionSetup from '../pages/setup/SessionSetup';
import PreferencesSetup from '../pages/setup/PreferencesSetup';
import RemindersSetup from '../pages/setup/RemindersSetup';
import Success from '../pages/setup/Success';

// Import Auth Pages
import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';

// Import Dashboard Pages
import Home from '../pages/dashboard/Home';
import Explore from '../pages/dashboard/Explore';
import Library from '../pages/dashboard/Library';
import Profile from '../pages/profile/Profile';
import Settings from '../pages/profile/Settings';

// Shielding for Dashboard routes
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, onboardingCompleted } = useApp();
  
  if (!isAuthenticated || !onboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
};

// Shielding to prevent accessing onboarding once complete
const OnboardingRoute = ({ children }) => {
  const { isAuthenticated, onboardingCompleted } = useApp();
  
  if (isAuthenticated && onboardingCompleted) {
    return <Navigate to="/home" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Index Redirect */}
        <Route path="/" element={<Navigate to="/onboarding" replace />} />

        {/* Onboarding routes */}
        <Route path="/onboarding" element={<OnboardingRoute><Welcome /></OnboardingRoute>} />
        <Route path="/onboarding/benefits" element={<OnboardingRoute><Benefits /></OnboardingRoute>} />
        <Route path="/onboarding/start" element={<OnboardingRoute><Start /></OnboardingRoute>} />

        {/* Setup routes */}
        <Route path="/setup/profile" element={<ProfileSetup />} />
        <Route path="/setup/schedule" element={<ScheduleSetup />} />
        <Route path="/setup/goals" element={<GoalsSetup />} />
        <Route path="/setup/session" element={<SessionSetup />} />
        <Route path="/setup/preferences" element={<PreferencesSetup />} />
        <Route path="/setup/reminders" element={<RemindersSetup />} />
        <Route path="/setup/success" element={<Success />} />

        {/* Auth routes */}
        <Route path="/login" element={<OnboardingRoute><Login /></OnboardingRoute>} />
        <Route path="/signup" element={<OnboardingRoute><Signup /></OnboardingRoute>} />

        {/* Authenticated Dashboard routes */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Catch-all Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
