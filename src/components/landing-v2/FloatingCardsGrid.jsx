import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle, 
  Building2, 
  User, 
  FileText, 
  AlertCircle,
  FileCheck,
  Search,
  RefreshCw,
  CheckSquare,
  Shield,
  Bell
} from 'lucide-react';

const cardTypes = [
  { id: 1, text: 'Protesto encontrado', icon: AlertTriangle, gradient: 'from-amber-500/20 to-orange-500/20', iconColor: 'text-amber-400' },
  { id: 2, text: 'Restrição removida', icon: CheckCircle, gradient: 'from-green-500/20 to-emerald-500/20', iconColor: 'text-green-400' },
  { id: 3, text: 'CNPJ ativo', icon: Building2, gradient: 'from-blue-500/20 to-cyan-500/20', iconColor: 'text-blue-400' },
  { id: 4, text: 'CPF regular', icon: User, gradient: 'from-green-500/20 to-teal-500/20', iconColor: 'text-green-400' },
  { id: 5, text: 'Nova certidão', icon: FileText, gradient: 'from-purple-500/20 to-violet-500/20', iconColor: 'text-purple-400' },
  { id: 6, text: 'Divergência detectada', icon: AlertCircle, gradient: 'from-red-500/20 to-rose-500/20', iconColor: 'text-red-400' },
  { id: 7, text: 'Averbação identificada', icon: FileCheck, gradient: 'from-indigo-500/20 to-blue-500/20', iconColor: 'text-indigo-400' },
  { id: 8, text: 'Consulta concluída', icon: Search, gradient: 'from-teal-500/20 to-cyan-500/20', iconColor: 'text-teal-400' },
  { id: 9, text: 'Dados atualizados', icon: RefreshCw, gradient: 'from-cyan-500/20 to-sky-500/20', iconColor: 'text-cyan-400' },
  { id: 10, text: 'Pendência resolvida', icon: CheckSquare, gradient: 'from-emerald-500/20 to-green-500/20', iconColor: 'text-emerald-400' },
  { id: 11, text: 'Alerta monitorado', icon: Bell, gradient: 'from-orange-500/20 to-amber-500/20', iconColor: 'text-orange-400' },
  { id: 12, text: 'Documento validado', icon: Shield, gradient: 'from-sky-500/20 to-blue-500/20', iconColor: 'text-sky-400' },
];

const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function FloatingCardsGrid() {
  const [cards, setCards] = useState(cardTypes);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(shuffleArray(cardTypes));
      setKey(prev => prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Alertas em Tempo Real
          </h2>
          <p className="text-xl text-[#C7D0E0]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Monitoramento contínuo com detecção instantânea
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {cards.map((card, index) => {
              const Icon = card.icon;
              const floatDelay = index * 0.1;
              const floatDuration = 3 + (index % 3);
              
              return (
                <motion.div
                  key={`${card.id}-${key}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8, rotateX: -10 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    rotateX: 0,
                    y: [0, -4, 0],
                    rotateZ: [-1, 1, -1],
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    layout: { duration: 0.4, type: 'spring', stiffness: 200, damping: 25 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                    y: { duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: floatDelay },
                    rotateZ: { duration: floatDuration + 1, repeat: Infinity, ease: 'easeInOut', delay: floatDelay },
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  }}
                  className={`
                    relative p-6 rounded-2xl cursor-pointer
                    bg-gradient-to-br ${card.gradient}
                    backdrop-blur-xl border border-white/10
                    shadow-[0_8px_32px_rgba(0,0,0,0.3)]
                    min-h-[140px] flex flex-col items-center justify-center gap-4
                  `}
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${card.iconColor.replace('text-', 'rgb(var(--')}, transparent 70%)`,
                      boxShadow: `0 0 40px ${card.iconColor.includes('amber') ? 'rgba(245,158,11,0.3)' : 'rgba(0,168,255,0.3)'}`,
                    }}
                    whileHover={{ opacity: 0.5 }}
                  />

                  {/* Icon with glow */}
                  <motion.div
                    animate={{
                      filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: floatDelay,
                    }}
                  >
                    <Icon className={`w-8 h-8 ${card.iconColor}`} />
                  </motion.div>

                  <span className="text-sm font-medium text-white/90 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {card.text}
                  </span>

                  {/* Top highlight */}
                  <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}