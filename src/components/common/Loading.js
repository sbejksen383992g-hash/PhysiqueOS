import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../common/DesignSystem';

export const Spinner = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={cn("relative", sizes[size], className)}>
      <div className="absolute inset-0 rounded-full border-2 border-white/10"></div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="absolute inset-0 rounded-full border-2 border-accent border-t-transparent"
      ></motion.div>
    </div>
  );
};

export const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn("animate-pulse rounded-xl bg-white/5", className)}
      {...props}
    />
  );
};

export const FullPageLoading = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex flex-col items-center justify-center">
      <Spinner size="lg" />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-white/40 font-medium tracking-widest uppercase text-xs"
      >
        Loading PhysiqueOS
      </motion.p>
    </div>
  );
};
