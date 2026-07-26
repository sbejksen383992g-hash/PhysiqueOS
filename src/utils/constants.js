export const APP_CONFIG = {
  NAME: 'PhysiqueOS',
  VERSION: '0.1.0',
  PHASE: 'Phase 1 - Foundation',
};

export const ROUTES = {
  DASHBOARD: '/dashboard',
  WORKOUT: '/workout',
  NUTRITION: '/nutrition',
  PROGRESS: '/progress',
  AI: '/ai',
  SETTINGS: '/settings',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
};

export const ANIMATION_VARIANTS = {
  FADE_IN: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
  },
  STAGGER_CHILDREN: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};
