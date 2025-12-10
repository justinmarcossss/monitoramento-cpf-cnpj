import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AntigravityEffect() {
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  // Spring animations for smooth movement
  const x = useSpring(0.5, { 
    stiffness: 50, 
    damping: 30,
    mass: 0.5
  });
  const y = useSpring(0.5, { 
    stiffness: 50, 
    damping: 30,
    mass: 0.5
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Use the parent section element (HeroSection) as reference
      const parentSection = containerRef.current?.closest('section');
      if (parentSection) {
        const rect = parentSection.getBoundingClientRect();
        const relativeX = (e.clientX - rect.left) / rect.width;
        const relativeY = (e.clientY - rect.top) / rect.height;
        
        x.set(relativeX);
        y.set(relativeY);
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Attach listeners to the parent section
    const parentSection = containerRef.current?.closest('section');
    if (parentSection) {
      parentSection.addEventListener('mousemove', handleMouseMove);
      parentSection.addEventListener('mouseenter', handleMouseEnter);
      parentSection.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (parentSection) {
        parentSection.removeEventListener('mousemove', handleMouseMove);
        parentSection.removeEventListener('mouseenter', handleMouseEnter);
        parentSection.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [x, y]);

  // Transform values for layers
  const layer1X = useTransform(x, [0, 1], [-20, 20]);
  const layer1Y = useTransform(y, [0, 1], [-20, 20]);
  
  // Glow position as percentage
  const glowXPercent = useTransform(x, [0, 1], [0, 100]);
  const glowYPercent = useTransform(y, [0, 1], [0, 100]);

  // Blob positions
  const blob1X = useTransform(x, [0, 1], [20, 80]);
  const blob1Y = useTransform(y, [0, 1], [20, 80]);
  const blob2X = useTransform(x, [0, 1], [80, 20]);
  const blob2Y = useTransform(y, [0, 1], [80, 20]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        zIndex: 0,
        willChange: 'transform',
      }}
    >
      {/* Layer 1 - Background Gradient (Deepest) */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(43, 108, 176, 0.08) 0%, rgba(244, 246, 248, 0.4) 50%, transparent 100%)',
          x: layer1X,
          y: layer1Y,
          willChange: 'transform',
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 30 }}
      />

      {/* Layer 2 - Animated Blobs/Fluids */}
      <motion.div
        className="absolute"
        style={{
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(43, 108, 176, 0.12) 0%, rgba(43, 108, 176, 0.04) 50%, transparent 70%)',
          filter: 'blur(60px)',
          left: useTransform(blob1X, (v) => `${v}%`),
          top: useTransform(blob1Y, (v) => `${v}%`),
          x: '-50%',
          y: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute"
        style={{
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(113, 128, 150, 0.1) 0%, rgba(113, 128, 150, 0.03) 50%, transparent 70%)',
          filter: 'blur(80px)',
          left: useTransform(blob2X, (v) => `${v}%`),
          top: useTransform(blob2Y, (v) => `${v}%`),
          x: '-50%',
          y: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Layer 3 - Interactive Light Spots (Following Mouse) */}
      <motion.div
        className="absolute"
        style={{
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(43, 108, 176, 0.2) 0%, rgba(43, 108, 176, 0.08) 40%, transparent 70%)',
          filter: 'blur(60px)',
          left: useTransform(glowXPercent, (v) => `${v}%`),
          top: useTransform(glowYPercent, (v) => `${v}%`),
          x: '-50%',
          y: '-50%',
          willChange: 'transform',
          opacity: isHovering ? 1 : 0.6,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 25,
          mass: 0.5,
        }}
      />

      {/* Secondary light spot (offset) */}
      <motion.div
        className="absolute"
        style={{
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(43, 108, 176, 0.15) 0%, rgba(43, 108, 176, 0.05) 50%, transparent 70%)',
          filter: 'blur(50px)',
          left: useTransform(glowXPercent, (v) => `${Math.max(0, Math.min(100, v - 5))}%`),
          top: useTransform(glowYPercent, (v) => `${Math.max(0, Math.min(100, v - 5))}%`),
          x: '-50%',
          y: '-50%',
          willChange: 'transform',
          opacity: isHovering ? 0.8 : 0.4,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 30,
          mass: 0.6,
        }}
      />

      {/* Floating Fluid Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${4 + Math.random() * 6}px`,
            height: `${4 + Math.random() * 6}px`,
            background: `rgba(43, 108, 176, ${0.2 + Math.random() * 0.3})`,
            filter: 'blur(2px)',
            willChange: 'transform',
          }}
          animate={{
            x: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            y: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Glassmorphism Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)',
          backdropFilter: 'blur(1px)',
          WebkitBackdropFilter: 'blur(1px)',
          opacity: isHovering ? 0.3 : 0.1,
          willChange: 'opacity',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Depth Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(244, 246, 248, 0.2) 70%, rgba(244, 246, 248, 0.4) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
