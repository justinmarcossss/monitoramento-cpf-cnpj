import React from 'react';
import { motion } from 'framer-motion';
import AntigravityEffect from '@/components/AntigravityEffect';

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-[380px] overflow-visible"
      style={{ background: 'transparent' }}
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <AntigravityEffect />
      </div>

      <div 
        className="relative z-10 w-full max-w-5xl mx-auto text-center px-6"
        style={{
          paddingTop: "8px",
          paddingBottom: "16px"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6"
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692cf32ab431d388588822ce/b8d57881f_WhatsApp_Image_2025-08-18_at_233936-removebg-preview.png"
              alt="Documento no Brasil"
              className="h-16 md:h-20 lg:h-24 mx-auto"
            />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4"
            style={{ 
              fontFamily: 'Montserrat, sans-serif',
              color: '#4A5568',
              lineHeight: '1.2'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Evite pendências e surpresas inesperadas
          </motion.h1>

          {/* Descrição */}
          <motion.p 
            className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              color: '#718096',
              lineHeight: '1.6'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Realize uma análise personalizada e entenda se você precisa de um monitoramento contínuo para prevenir pendências, protestos, ações e irregularidades com sua base de clientes.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
