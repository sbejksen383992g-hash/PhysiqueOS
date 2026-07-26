import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { X } from 'lucide-react';

export const cn = (...inputs) => twMerge(clsx(inputs));

export const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  loading = false, 
  children, 
  ...props 
}, ref) => {
  const variants = {
    primary: 'bg-white text-black hover:bg-white/90 shadow-lg',
    secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10 backdrop-blur-sm',
    outline: 'bg-transparent text-white border border-white/20 hover:border-white/40 hover:bg-white/5',
    ghost: 'bg-transparent text-white hover:bg-white/10',
    accent: 'bg-accent text-white hover:opacity-90 shadow-[0_0_15px_rgba(59,130,246,0.5)]',
    glass: 'glass-effect text-white hover:bg-white/10',
    danger: 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20',
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl font-bold',
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative inline-flex items-center justify-center rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-50 disabled:pointer-events-none overflow-hidden',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      <span className={cn(loading && 'opacity-0')}>{children}</span>
    </motion.button>
  );
});

export const Card = ({ className, children, glass = true, hover = false }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={cn(
        glass ? 'glass-card' : 'bg-background-light border border-white/5 rounded-2xl',
        'p-6 overflow-hidden',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ children, variant = 'primary', className }) => {
  const variants = {
    primary: 'bg-white/10 text-white border-white/10',
    accent: 'bg-accent/10 text-accent border-accent/20',
    success: 'bg-green-500/10 text-green-400 border-green-500/20',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    error: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <span className={cn(
      'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-sm',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export const Input = React.forwardRef(({ className, label, error, ...props }, ref) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">{label}</label>}
      <input
        ref={ref}
        className={cn(
          "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all placeholder:text-white/20",
          error && "border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50",
          className
        )}
        {...props}
      />
      {error && <p className="text-[10px] text-red-400 ml-1">{error}</p>}
    </div>
  );
});

export const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className={cn("relative w-full glass-card p-8 shadow-2xl", maxWidth)}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{title}</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const Progress = ({ value, className, color = 'bg-accent' }) => {
  return (
    <div className={cn("h-2 w-full bg-white/10 rounded-full overflow-hidden", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={cn("h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]", color)}
      />
    </div>
  );
};

export const Avatar = ({ src, fallback, size = 'md', className }) => {
  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-base',
    xl: 'h-20 w-20 text-xl',
  };

  return (
    <div className={cn(
      "rounded-xl bg-gradient-to-tr from-accent to-blue-400 p-[1px] overflow-hidden flex-shrink-0",
      sizes[size],
      className
    )}>
      <div className="h-full w-full rounded-[inherit] bg-background-light flex items-center justify-center font-bold overflow-hidden">
        {src ? (
          <img src={src} alt="avatar" className="h-full w-full object-cover" />
        ) : (
          fallback
        )}
      </div>
    </div>
  );
};
Button.displayName = 'Button';
Input.displayName = 'Input';