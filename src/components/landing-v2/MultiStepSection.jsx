import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Slider } from "@/components/ui/slider";
import { 
  FileText, 
  Building2, 
  Layers, 
  Scale, 
  Home, 
  Briefcase, 
  User,
  ChevronRight,
  ChevronLeft,
  BarChart3
} from 'lucide-react';
import GlassButton from './GlassButton';
import GlassCard from './GlassCard';

const monitoringTypes = [
  { id: 'cpf', label: 'CPFs', icon: User, desc: 'Pessoas físicas' },
  { id: 'cnpj', label: 'CNPJs', icon: Building2, desc: 'Pessoas jurídicas' },
  { id: 'both', label: 'Ambos', icon: Layers, desc: 'Completo' },
];

const profileTypes = [
  { id: 'law', label: 'Escritório de Advocacia', icon: Scale },
  { id: 'realestate', label: 'Imobiliária', icon: Home },
  { id: 'company', label: 'Empresa', icon: Briefcase },
  { id: 'individual', label: 'Pessoa Física', icon: User },
];

export default function MultiStepSection() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState({
    type: null,
    quantity: 50,
    profile: null,
  });
  const [showResult, setShowResult] = useState(false);
  const [riskScore, setRiskScore] = useState(0);
  const [animatingBars, setAnimatingBars] = useState(false);

  const calculateRisk = () => {
    let score = 50;
    if (answers.type === 'both') score += 15;
    else if (answers.type === 'cnpj') score += 10;
    else score += 5;
    
    if (answers.quantity > 200) score += 20;
    else if (answers.quantity > 100) score += 15;
    else if (answers.quantity > 50) score += 10;
    else score += 5;
    
    if (answers.profile === 'law') score += 10;
    else if (answers.profile === 'realestate') score += 8;
    else if (answers.profile === 'company') score += 6;
    else score += 3;

    return Math.min(score, 100);
  };

  const handleComplete = () => {
    const score = calculateRisk();
    setShowResult(true);
    setAnimatingBars(true);
    
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setRiskScore(current);
      if (current >= score) {
        clearInterval(interval);
        setRiskScore(score);
      }
    }, 15);
  };

  const goToStep = (newStep) => {
    setDirection(newStep > step ? 1 : -1);
    setStep(newStep);
  };

  const reset = () => {
    setStep(1);
    setAnswers({ type: null, quantity: 50, profile: null });
    setShowResult(false);
    setRiskScore(0);
    setAnimatingBars(false);
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { label: 'Alto', color: 'text-red-400', bg: 'bg-red-500' };
    if (score >= 60) return { label: 'Médio-Alto', color: 'text-orange-400', bg: 'bg-orange-500' };
    if (score >= 40) return { label: 'Médio', color: 'text-yellow-400', bg: 'bg-yellow-500' };
    return { label: 'Baixo', color: 'text-green-400', bg: 'bg-green-500' };
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(10px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(10px)',
    }),
  };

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
            Diagnóstico de Risco
          </h2>
          <p className="text-xl text-[#C7D0E0]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Avaliação personalizada em 3 etapas
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <GlassCard className="p-0 overflow-hidden">
            {/* Progress indicators with glow */}
            {!showResult && (
              <div className="flex gap-2 p-6 pb-0">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 relative">
                    <div className={`h-1 rounded-full transition-all duration-500 ${
                      s <= step ? 'bg-[#007BFF]' : 'bg-white/10'
                    }`} />
                    {s === step && (
                      <motion.div
                        className="absolute inset-0 h-1 rounded-full bg-[#007BFF]"
                        animate={{
                          boxShadow: ['0 0 10px #007BFF', '0 0 20px #007BFF', '0 0 10px #007BFF'],
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="p-8 min-h-[400px] flex flex-col">
              <AnimatePresence mode="wait" custom={direction}>
                {!showResult ? (
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1"
                  >
                    {step === 1 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#00A8FF] mb-4">
                          <FileText className="w-4 h-4" />
                          <span>Etapa 1 de 3</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          O que você precisa monitorar?
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                          {monitoringTypes.map((type) => {
                            const Icon = type.icon;
                            const isSelected = answers.type === type.id;
                            return (
                              <motion.button
                                key={type.id}
                                onClick={() => setAnswers({ ...answers, type: type.id })}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                  relative p-6 rounded-xl border-2 transition-all duration-300
                                  ${isSelected 
                                    ? 'border-[#007BFF] bg-[#007BFF]/10' 
                                    : 'border-white/10 bg-white/5 hover:border-white/20'
                                  }
                                `}
                              >
                                {isSelected && (
                                  <motion.div
                                    className="absolute inset-0 rounded-xl"
                                    style={{
                                      boxShadow: '0 0 30px rgba(0,123,255,0.3)',
                                    }}
                                    layoutId="selected-glow"
                                  />
                                )}
                                <Icon className={`w-10 h-10 mx-auto mb-3 ${
                                  isSelected ? 'text-[#00A8FF]' : 'text-white/60'
                                }`} />
                                <p className="font-semibold text-white">{type.label}</p>
                                <p className="text-xs text-white/40 mt-1">{type.desc}</p>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#00A8FF] mb-4">
                          <BarChart3 className="w-4 h-4" />
                          <span>Etapa 2 de 3</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          Quantidade aproximada?
                        </h3>
                        <div className="py-8">
                          <div className="text-center mb-10">
                            <motion.span 
                              className="text-6xl font-bold text-[#00A8FF]"
                              key={answers.quantity}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                            >
                              {answers.quantity}
                            </motion.span>
                            <span className="text-2xl text-white/40 ml-3">documentos</span>
                          </div>
                          <div className="px-4">
                            <Slider
                              value={[answers.quantity]}
                              onValueChange={(value) => setAnswers({ ...answers, quantity: value[0] })}
                              min={1}
                              max={500}
                              step={1}
                              className="w-full"
                            />
                            <div className="flex justify-between text-sm text-white/30 mt-4">
                              <span>1</span>
                              <span>250</span>
                              <span>500</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#00A8FF] mb-4">
                          <Briefcase className="w-4 h-4" />
                          <span>Etapa 3 de 3</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          Qual é o seu perfil?
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {profileTypes.map((profile) => {
                            const Icon = profile.icon;
                            const isSelected = answers.profile === profile.id;
                            return (
                              <motion.button
                                key={profile.id}
                                onClick={() => setAnswers({ ...answers, profile: profile.id })}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                  relative p-5 rounded-xl border-2 text-left transition-all duration-300
                                  ${isSelected 
                                    ? 'border-[#007BFF] bg-[#007BFF]/10' 
                                    : 'border-white/10 bg-white/5 hover:border-white/20'
                                  }
                                `}
                              >
                                <Icon className={`w-6 h-6 mb-2 ${
                                  isSelected ? 'text-[#00A8FF]' : 'text-white/60'
                                }`} />
                                <p className="font-medium text-white text-sm">{profile.label}</p>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 flex flex-col items-center justify-center text-center"
                  >
                    {/* Light sweep effect on result */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(0,168,255,0.1), transparent)',
                      }}
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    />

                    <h3 className="text-xl font-bold text-white mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Índice de Risco Estrutural
                    </h3>

                    {/* Animated circle */}
                    <div className="relative w-48 h-48 mb-8">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="96"
                          cy="96"
                          r="88"
                          fill="none"
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="8"
                        />
                        <motion.circle
                          cx="96"
                          cy="96"
                          r="88"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={553}
                          initial={{ strokeDashoffset: 553 }}
                          animate={{ strokeDashoffset: 553 - (553 * riskScore) / 100 }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#007BFF" />
                            <stop offset="100%" stopColor="#00A8FF" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span 
                          className={`text-5xl font-bold ${getRiskLevel(riskScore).color}`}
                          animate={animatingBars ? {
                            textShadow: ['0 0 20px currentColor', '0 0 40px currentColor', '0 0 20px currentColor'],
                          } : {}}
                          transition={{ duration: 1, repeat: animatingBars ? 2 : 0 }}
                        >
                          {riskScore}
                        </motion.span>
                        <span className="text-sm text-white/40">/100</span>
                      </div>
                    </div>

                    {/* Risk bars */}
                    <div className="w-full max-w-xs space-y-3 mb-8">
                      {['Exposição', 'Complexidade', 'Volume'].map((label, i) => (
                        <div key={label}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-white/60">{label}</span>
                            <span className="text-white/40">{Math.min(riskScore + i * 10, 100)}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-[#007BFF] to-[#00A8FF]"
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(riskScore + i * 10, 100)}%` }}
                              transition={{ duration: 1, delay: i * 0.2, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <GlassButton onClick={reset}>
                        Refazer
                      </GlassButton>
                      <GlassButton primary>
                        Começar Agora
                      </GlassButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {!showResult && (
                <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                  <GlassButton
                    onClick={() => goToStep(step - 1)}
                    className={step === 1 ? 'opacity-50 pointer-events-none' : ''}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Voltar
                  </GlassButton>
                  
                  {step < 3 ? (
                    <GlassButton
                      primary
                      onClick={() => goToStep(step + 1)}
                      className={(step === 1 && !answers.type) ? 'opacity-50 pointer-events-none' : ''}
                    >
                      Próximo
                      <ChevronRight className="w-4 h-4" />
                    </GlassButton>
                  ) : (
                    <GlassButton
                      primary
                      onClick={handleComplete}
                      className={!answers.profile ? 'opacity-50 pointer-events-none' : ''}
                    >
                      Ver Resultado
                      <BarChart3 className="w-4 h-4" />
                    </GlassButton>
                  )}
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}