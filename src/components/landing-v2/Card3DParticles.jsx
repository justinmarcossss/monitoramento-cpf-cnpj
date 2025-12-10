import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// Generate random particles with varied properties
const generateParticles = (count = 20) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    size: 4 + Math.random() * 4, // 4px to 8px
    x: Math.random() * 100,
    y: Math.random() * 100,
    floatDuration: 8 + Math.random() * 12, // 8s to 20s
    driftDuration: 10 + Math.random() * 15, // 10s to 25s
    floatDelay: Math.random() * -20, // negative delay for staggered start
    driftDelay: Math.random() * -20,
    floatDistance: 15 + Math.random() * 25, // 15px to 40px vertical
    driftDistance: 10 + Math.random() * 20, // 10px to 30px horizontal
    parallaxFactor: 0.02 + Math.random() * 0.04, // subtle parallax response
    opacity: 0.08 + Math.random() * 0.08, // 0.08 to 0.16
  }));
};

export default function Card3DParticles({ 
  children, 
  className = '', 
  particleCount = 20,
  glowColor = 'rgba(0,123,255,0.15)',
}) {
  const cardRef = useRef(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const particles = useMemo(() => generateParticles(particleCount), [particleCount]);

  // Handle mouse move for 3D effect and parallax
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // 3D rotation
    setRotateY((x - centerX) / 15);
    setRotateX((centerY - y) / 15);
    
    // Parallax offset (normalized -1 to 1)
    setMouseOffset({
      x: (x - centerX) / centerX,
      y: (y - centerY) / centerY,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setMouseOffset({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`card-3d card-3d-particles relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Card container with 3D transform */}
      <motion.div
        className="relative w-full h-full rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] overflow-hidden"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.15s ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Particles Layer - Behind content */}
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
                // Parallax transform based on mouse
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

        {/* Top highlight line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent z-10" />

        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-5"
          style={{
            background: `radial-gradient(circle at ${50 + mouseOffset.x * 30}% ${50 + mouseOffset.y * 30}%, ${glowColor}, transparent 60%)`,
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Content - Above particles */}
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}