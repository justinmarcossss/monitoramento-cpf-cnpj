import React from 'react';
import { motion } from 'framer-motion';

export default function GlassButton({ 
  children, 
  primary = false, 
  className = '', 
  onClick,
  size = 'default'
}) {
  const sizeClasses = {
    default: 'px-8 py-4 text-base',
    large: 'px-12 py-5 text-lg',
    small: 'px-6 py-3 text-sm',
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ y: 0, scale: 0.98 }}
      className={`
        relative overflow-hidden rounded-xl font-semibold transition-all duration-300 btn-premium
        ${primary 
          ? 'bg-gradient-to-r from-[#007BFF] via-[#007BFF] to-[#0056B3] text-white shadow-lg shadow-[#007BFF]/30 hover:shadow-xl hover:shadow-[#007BFF]/40' 
          : 'bg-white/5 backdrop-blur-xl border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
        }
        ${sizeClasses[size]}
        ${className}
      `}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Light sweep effect */}
      {primary && (
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
          }}
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
            ease: 'easeInOut',
          }}
        />
      )}
      
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-xl opacity-0"
        style={{
          boxShadow: primary 
            ? '0 0 40px rgba(16,185,129,0.6)' 
            : '0 0 30px rgba(255,255,255,0.1)',
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}