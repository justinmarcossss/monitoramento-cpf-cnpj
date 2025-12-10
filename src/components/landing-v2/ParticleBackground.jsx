import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ParticleBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ 
        zIndex: 1,
        height: '100%',
        maxHeight: '350px',
        backgroundColor: '#FFFFFF',
        top: 0,
        left: 0,
        right: 0,
        bottom: 'auto'
      }}
    >
      {/* Camada 1 - Primary light (z-index mais baixo, movimento mais rápido) */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full parallax-layer-1"
        animate={{
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
        }}
        transition={{ 
          type: 'spring', 
          damping: 40, 
          stiffness: 250,
          mass: 0.5
        }}
        style={{
          background: 'radial-gradient(circle, rgba(0,123,255,0.12) 0%, rgba(0,123,255,0.06) 40%, transparent 70%)',
          transform: 'translate(-50%, -50%) translateZ(0)',
          filter: 'blur(50px)',
          zIndex: 0,
        }}
      />

      {/* Camada 2 - Secondary light (z-index médio, movimento médio) */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full parallax-layer-2"
        animate={{
          left: `${mousePosition.x * 95}%`,
          top: `${mousePosition.y * 95}%`,
        }}
        transition={{ 
          type: 'spring', 
          damping: 60, 
          stiffness: 150,
          mass: 0.8
        }}
        style={{
          background: 'radial-gradient(circle, rgba(0,27,46,0.15) 0%, rgba(0,27,46,0.08) 50%, transparent 70%)',
          transform: 'translate(-50%, -50%) translateZ(50px)',
          filter: 'blur(60px)',
          zIndex: 0,
        }}
      />

      {/* Camada 3 - Tertiary ambient light (z-index alto, movimento lento) */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full parallax-layer-3"
        animate={{
          left: `${mousePosition.x * 85 + 7.5}%`,
          top: `${mousePosition.y * 85 + 7.5}%`,
        }}
        transition={{ 
          type: 'spring', 
          damping: 100, 
          stiffness: 80,
          mass: 1.2
        }}
        style={{
          background: 'radial-gradient(circle, rgba(88,97,110,0.08) 0%, rgba(88,97,110,0.04) 40%, transparent 60%)',
          transform: 'translate(-50%, -50%) translateZ(100px)',
          filter: 'blur(80px)',
          zIndex: 0,
        }}
      />

      {/* Partículas flutuantes suaves */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `rgba(255, 255, 255, ${0.1 + Math.random() * 0.1})`,
            zIndex: 0,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -30 - Math.random() * 20, 0],
            x: [0, (Math.random() - 0.5) * 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Vignette effect suave para fundo branco */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(244, 246, 248, 0.3) 100%)',
          zIndex: 0,
        }}
      />
    </div>
  );
}