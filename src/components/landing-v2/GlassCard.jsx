import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// Generate random particles
const generateParticles = (count = 20) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    size: 4 + Math.random() * 4,
    x: Math.random() * 100,
    y: Math.random() * 100,
    floatDuration: 8 + Math.random() * 12,
    driftDuration: 10 + Math.random() * 15,
    floatDelay: Math.random() * -20,
    driftDelay: Math.random() * -20,
    floatDistance: 15 + Math.random() * 25,
    driftDistance: 10 + Math.random() * 20,
    parallaxFactor: 0.02 + Math.random() * 0.04,
    opacity: 0.08 + Math.random() * 0.08,
  }));
};

export default function GlassCard({ 
  children, 
  className = '', 
  hover3D = false,
  glowColor = 'rgba(0,123,255,0.2)',
  floating = false,
  withParticles = false,
  particleCount = 20,
}) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const particles = useMemo(() => 
    withParticles ? generateParticles(particleCount) : [], 
    [withParticles, particleCount]
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    if (hover3D) {
      setRotateY((x - centerX) / 20);
      setRotateX((centerY - y) / 20);
    }

    if (withParticles) {
      setMouseOffset({
        x: (x - centerX) / centerX,
        y: (y - centerY) / centerY,
      });
    }
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setMouseOffset({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      className={`
        relative rounded-xl
        bg-white/[0.03] backdrop-blur-xl
        border border-white/[0.08]
        overflow-hidden card-3d
        ${withParticles ? 'card-3d-particles' : ''}
        ${className}
      `}
      style={{
        boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)`,
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.15s ease-out, box-shadow 0.3s ease-out',
        position: 'relative',
        zIndex: 10,
        isolation: 'isolate',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={floating ? {
        y: [0, -8, 0],
      } : {}}
      transition={floating ? {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      } : {}}
    >
      {/* Particles Layer */}
      {withParticles && (
        <div 
          className="particles-layer absolute inset-0 overflow-hidden pointer-events-none"
          style={{ 
            zIndex: 0,
            mixBlendMode: 'lighten',
          }}
        >
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="particle absolute rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: `rgba(255, 255, 255, ${particle.opacity})`,
                boxShadow: `0 0 ${particle.size * 2}px rgba(255, 255, 255, ${particle.opacity * 0.5})`,
                transform: `translate(${mouseOffset.x * particle.parallaxFactor * 100}px, ${mouseOffset.y * particle.parallaxFactor * 100}px)`,
                transition: 'transform 0.3s ease-out',
              }}
              animate={{
                y: [0, -particle.floatDistance, 0],
                x: [0, particle.driftDistance / 2, 0, -particle.driftDistance / 2, 0],
              }}
              transition={{
                y: {
                  duration: particle.floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: particle.floatDelay,
                },
                x: {
                  duration: particle.driftDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: particle.driftDelay,
                },
              }}
            />
          ))}
        </div>
      )}

      {/* Top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          background: withParticles && isHovered
            ? `radial-gradient(circle at ${50 + mouseOffset.x * 30}% ${50 + mouseOffset.y * 30}%, ${glowColor}, transparent 60%)`
            : `radial-gradient(circle at 50% 50%, ${glowColor}, transparent 70%)`,
        }}
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        transition={{ duration: 0.4 }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}