import React from 'react';

const PlaceholderPage = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 animate-fadeIn">
      <div className="glass-card p-12 max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
          {title}
        </h1>
        <p className="text-primary-dim text-lg mb-8">
          This module is currently under development as part of Phase 2.
        </p>
        <div className="flex justify-center gap-4">
          <div className="h-1 w-24 bg-accent/20 rounded-full overflow-hidden">
            <div className="h-full bg-accent animate-pulse-slow w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Dashboard = () => <PlaceholderPage title="Dashboard" />;
export const Workout = () => <PlaceholderPage title="Workout" />;
export const Nutrition = () => <PlaceholderPage title="Nutrition" />;
export const Progress = () => <PlaceholderPage title="Progress" />;
export const NexusAI = () => <PlaceholderPage title="Nexus AI" />;
export const Settings = () => <PlaceholderPage title="Settings" />;
export const Profile = () => <PlaceholderPage title="Profile" />;
export const Login = () => <PlaceholderPage title="Login" />;
export const Register = () => <PlaceholderPage title="Register" />;
export const NotFound = () => <PlaceholderPage title="404 - Not Found" />;
