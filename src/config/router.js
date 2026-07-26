import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { 
  Dashboard, 
  Workout, 
  Nutrition, 
  Progress, 
  NexusAI, 
  Settings, 
  Profile, 
  Login, 
  Register, 
  NotFound 
} from '../pages/Placeholders';
import MainLayout from '../components/layout/MainLayout';
import { useAppStore } from '../store/useAppStore';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  
  // For Phase 1, we can bypass authentication or mock it
  // Let's mock it as true for easier navigation during development
  const mockAuth = true; 
  
  if (!mockAuth && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="workout" element={<Workout />} />
        <Route path="nutrition" element={<Nutrition />} />
        <Route path="progress" element={<Progress />} />
        <Route path="ai" element={<NexusAI />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
