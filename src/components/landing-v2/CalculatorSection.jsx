import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Slider } from "@/components/ui/slider";
import { Calculator, DollarSign, Clock, Users, AlertTriangle } from 'lucide-react';
import GlassCard from './GlassCard';

export default function CalculatorSection() {
  const [inputs, setInputs] = useState({
    cpfs: 50,
    cnpjs: 20,
    hoursPerMonth: 40,
    hourlyRate: 80,
  });
  
  const [displayedLoss, setDisplayedLoss] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const calculateLoss = () => {
    const docCount = inputs.cpfs + inputs.cnpjs;
    const timeFactor = 0.15;
    const monthlyLoss = (docCount * timeFactor * inputs.hourlyRate) + (inputs.hoursPerMonth * inputs.hourlyRate * 0.4);
    return Math.round(monthlyLoss);
  };

  const actualLoss = calculateLoss();

  useEffect(() => {
    setIsAnimating(true);
    const duration = 1200;
    const steps = 40;
    const increment = actualLoss / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= actualLoss) {
        setDisplayedLoss(actualLoss);
        clearInterval(timer);
        setTimeout(() => setIsAnimating(false), 500);
      } else {
        setDisplayedLoss(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [actualLoss]);

  const inputItems = [
    { key: 'cpfs', label: 'Quantidade de CPFs', icon: Users, max: 500, step: 5 },
    { key: 'cnpjs', label: 'Quantidade de CNPJs', icon: Users, max: 200, step: 5 },
    { key: 'hoursPerMonth', label: 'Horas mensais (manual)', icon: Clock, max: 160, step: 1, suffix: 'h' },
    { key: 'hourlyRate', label: 'Custo por hora', icon: DollarSign, max: 300, min: 20, step: 5, prefix: 'R$' },
  ];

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
            Calculadora de Prejuízo
          </h2>
          <p className="text-xl text-[#C7D0E0]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Descubra quanto sua operação perde sem automação
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-[#007BFF]/20 flex items-center justify-center"
                  animate={{
                    boxShadow: ['0 0 20px rgba(0,123,255,0.2)', '0 0 40px rgba(0,123,255,0.3)', '0 0 20px rgba(0,123,255,0.2)'],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Calculator className="w-6 h-6 text-[#00A8FF]" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Parâmetros
                  </h3>
                  <p className="text-sm text-white/40">Ajuste conforme sua realidade</p>
                </div>
              </div>

              <div className="space-y-8">
                {inputItems.map((item) => {
                  const Icon = item.icon;
                  const value = inputs[item.key];
                  return (
                    <div key={item.key}>
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-2 text-white/80">
                          <Icon className="w-4 h-4 text-[#00A8FF]" />
                          {item.label}
                        </label>
                        <span className="text-lg font-bold text-[#00A8FF]">
                          {item.prefix}{value}{item.suffix}
                        </span>
                      </div>
                      <div className="relative">
                        <Slider
                          value={[value]}
                          onValueChange={(v) => setInputs(prev => ({ ...prev, [item.key]: v[0] }))}
                          min={item.min || 0}
                          max={item.max}
                          step={item.step}
                        />
                        <motion.div
                          className="absolute top-0 left-0 h-full rounded-full pointer-events-none"
                          style={{ 
                            width: `${((value - (item.min || 0)) / (item.max - (item.min || 0))) * 100}%`,
                            boxShadow: '0 0 10px rgba(0,168,255,0.5)',
                          }}
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-white/20 mt-2">
                        <span>{item.prefix}{item.min || 0}{item.suffix}</span>
                        <span>{item.prefix}{item.max}{item.suffix}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>

          {/* Result Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-[#001B2E] via-[#002847] to-[#0A0F1C] border border-white/10">
              {/* Animated glow */}
              <motion.div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(0,123,255,0.3), transparent 70%)',
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative p-8 flex flex-col justify-center h-full">
                <div className="flex items-center gap-3 mb-8">
                  <AlertTriangle className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-medium">Prejuízo Estimado</span>
                </div>

                <div className="mb-8">
                  <p className="text-white/50 text-sm mb-2">Você perde aproximadamente</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-white/60">R$</span>
                    <motion.span 
                      className="text-6xl md:text-7xl font-bold text-white"
                      animate={isAnimating ? {
                        textShadow: ['0 0 30px rgba(255,255,255,0.3)', '0 0 60px rgba(255,255,255,0.5)', '0 0 30px rgba(255,255,255,0.3)'],
                      } : {}}
                      transition={{ duration: 0.5, repeat: isAnimating ? Infinity : 0 }}
                    >
                      {displayedLoss.toLocaleString('pt-BR')}
                    </motion.span>
                  </div>
                  <p className="text-white/50 text-lg mt-2">por mês sem automação</p>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/10">
                  <div className="flex justify-between">
                    <span className="text-white/40">Prejuízo anual</span>
                    <span className="font-bold text-amber-400">
                      R$ {(displayedLoss * 12).toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Documentos monitorados</span>
                    <span className="font-bold text-white">{inputs.cpfs + inputs.cnpjs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Horas desperdiçadas/ano</span>
                    <span className="font-bold text-white">{inputs.hoursPerMonth * 12}h</span>
                  </div>
                </div>
              </div>
            </div>

            <GlassCard className="mt-4 p-4 bg-amber-500/5 border-amber-500/20">
              <p className="text-sm text-amber-400/80">
                <strong>Nota:</strong> Custos com riscos jurídicos e fraudes não detectadas podem aumentar significativamente este valor.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}