import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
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

const monitoringTypes = [
  { id: 'cpf', label: 'CPFs', icon: User, description: 'Pessoas físicas' },
  { id: 'cnpj', label: 'CNPJs', icon: Building2, description: 'Pessoas jurídicas' },
  { id: 'both', label: 'Ambos', icon: Layers, description: 'Completo' },
];

const profileTypes = [
  { id: 'law', label: 'Escritório de Advocacia', icon: Scale },
  { id: 'realestate', label: 'Imobiliária', icon: Home },
  { id: 'company', label: 'Empresa', icon: Briefcase },
  { id: 'individual', label: 'Pessoa Física Avançada', icon: User },
];

export default function MultiStepDiagnostic() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    type: null,
    quantity: 50,
    profile: null,
  });
  const [showResult, setShowResult] = useState(false);
  const [riskScore, setRiskScore] = useState(0);

  const calculateRisk = () => {
    let score = 50;
    
    // Type factor
    if (answers.type === 'both') score += 15;
    else if (answers.type === 'cnpj') score += 10;
    else score += 5;
    
    // Quantity factor
    if (answers.quantity > 200) score += 20;
    else if (answers.quantity > 100) score += 15;
    else if (answers.quantity > 50) score += 10;
    else score += 5;
    
    // Profile factor
    if (answers.profile === 'law') score += 10;
    else if (answers.profile === 'realestate') score += 8;
    else if (answers.profile === 'company') score += 6;
    else score += 3;

    return Math.min(score, 100);
  };

  const handleComplete = () => {
    const score = calculateRisk();
    setShowResult(true);
    
    // Animate score counter
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setRiskScore(current);
      if (current >= score) {
        clearInterval(interval);
        setRiskScore(score);
      }
    }, 20);
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { label: 'Alto', color: 'text-red-600', bg: 'bg-red-500' };
    if (score >= 60) return { label: 'Médio-Alto', color: 'text-orange-600', bg: 'bg-orange-500' };
    if (score >= 40) return { label: 'Médio', color: 'text-yellow-600', bg: 'bg-yellow-500' };
    return { label: 'Baixo', color: 'text-green-600', bg: 'bg-green-500' };
  };

  const resetDiagnostic = () => {
    setStep(1);
    setAnswers({ type: null, quantity: 50, profile: null });
    setShowResult(false);
    setRiskScore(0);
  };

  return (
    <section className="bg-[#F7F9FC] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#001B2E] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Diagnóstico de Risco Estrutural
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Responda 3 perguntas e descubra seu índice de exposição operacional
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#E4E7EC] shadow-[0_2px_6px_rgba(0,0,0,0.06)] overflow-hidden">
            {/* Progress Bar */}
            {!showResult && (
              <div className="h-1 bg-[#E4E7EC]">
                <motion.div
                  className="h-full bg-[#007BFF]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}

            <div className="p-8">
              <AnimatePresence mode="wait">
                {!showResult ? (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step === 1 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#007BFF] mb-4">
                          <FileText className="w-4 h-4" />
                          <span>Etapa 1 de 3</span>
                        </div>
                        <h3 className="text-xl font-bold text-[#001B2E] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          O que você precisa monitorar?
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                          {monitoringTypes.map((type) => {
                            const Icon = type.icon;
                            return (
                              <button
                                key={type.id}
                                onClick={() => setAnswers({ ...answers, type: type.id })}
                                className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                                  answers.type === type.id
                                    ? 'border-[#007BFF] bg-[#007BFF]/5'
                                    : 'border-[#E4E7EC] hover:border-[#007BFF]/50'
                                }`}
                              >
                                <Icon className={`w-8 h-8 mx-auto mb-3 ${
                                  answers.type === type.id ? 'text-[#007BFF]' : 'text-[#58616E]'
                                }`} />
                                <p className="font-semibold text-[#001B2E]">{type.label}</p>
                                <p className="text-xs text-[#58616E] mt-1">{type.description}</p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#007BFF] mb-4">
                          <BarChart3 className="w-4 h-4" />
                          <span>Etapa 2 de 3</span>
                        </div>
                        <h3 className="text-xl font-bold text-[#001B2E] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          Quantidade aproximada?
                        </h3>
                        <div className="py-8">
                          <div className="text-center mb-8">
                            <span className="text-5xl font-bold text-[#007BFF]">{answers.quantity}</span>
                            <span className="text-xl text-[#58616E] ml-2">documentos</span>
                          </div>
                          <Slider
                            value={[answers.quantity]}
                            onValueChange={(value) => setAnswers({ ...answers, quantity: value[0] })}
                            min={1}
                            max={500}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-[#9CA3AF] mt-4">
                            <span>1</span>
                            <span>250</span>
                            <span>500</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-[#007BFF] mb-4">
                          <Briefcase className="w-4 h-4" />
                          <span>Etapa 3 de 3</span>
                        </div>
                        <h3 className="text-xl font-bold text-[#001B2E] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          Qual é o seu perfil de uso?
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {profileTypes.map((profile) => {
                            const Icon = profile.icon;
                            return (
                              <button
                                key={profile.id}
                                onClick={() => setAnswers({ ...answers, profile: profile.id })}
                                className={`p-5 rounded-xl border-2 transition-all duration-200 text-left ${
                                  answers.profile === profile.id
                                    ? 'border-[#007BFF] bg-[#007BFF]/5'
                                    : 'border-[#E4E7EC] hover:border-[#007BFF]/50'
                                }`}
                              >
                                <Icon className={`w-6 h-6 mb-2 ${
                                  answers.profile === profile.id ? 'text-[#007BFF]' : 'text-[#58616E]'
                                }`} />
                                <p className="font-medium text-[#001B2E] text-sm">{profile.label}</p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex justify-between mt-8">
                      <Button
                        variant="outline"
                        onClick={() => setStep(step - 1)}
                        disabled={step === 1}
                        className="gap-2"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Voltar
                      </Button>
                      
                      {step < 3 ? (
                        <Button
                          onClick={() => setStep(step + 1)}
                          disabled={(step === 1 && !answers.type) || (step === 2 && !answers.quantity)}
                          className="bg-[#007BFF] hover:bg-[#0056b3] gap-2"
                        >
                          Próximo
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button
                          onClick={handleComplete}
                          disabled={!answers.profile}
                          className="bg-[#007BFF] hover:bg-[#0056b3] gap-2"
                        >
                          Ver Resultado
                          <BarChart3 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <h3 className="text-xl font-bold text-[#001B2E] mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Índice de Risco Estrutural
                    </h3>

                    <div className="relative w-48 h-48 mx-auto mb-8">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="96"
                          cy="96"
                          r="88"
                          fill="none"
                          stroke="#E4E7EC"
                          strokeWidth="12"
                        />
                        <motion.circle
                          cx="96"
                          cy="96"
                          r="88"
                          fill="none"
                          stroke={getRiskLevel(riskScore).bg.replace('bg-', '#').replace('-500', '')}
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray={553}
                          initial={{ strokeDashoffset: 553 }}
                          animate={{ strokeDashoffset: 553 - (553 * riskScore) / 100 }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className={getRiskLevel(riskScore).bg.replace('bg', 'stroke')}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-5xl font-bold ${getRiskLevel(riskScore).color}`}>
                          {riskScore}
                        </span>
                        <span className="text-sm text-[#58616E]">/100</span>
                      </div>
                    </div>

                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                      getRiskLevel(riskScore).bg
                    } bg-opacity-20 mb-6`}>
                      <div className={`w-2 h-2 rounded-full ${getRiskLevel(riskScore).bg}`} />
                      <span className={`font-semibold ${getRiskLevel(riskScore).color}`}>
                        Risco {getRiskLevel(riskScore).label}
                      </span>
                    </div>

                    <p className="text-[#58616E] max-w-md mx-auto mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {riskScore >= 70
                        ? 'Seu perfil indica alta exposição a riscos documentais. Monitoramento automatizado é essencial.'
                        : riskScore >= 50
                        ? 'Exposição moderada identificada. Recomendamos automação para reduzir vulnerabilidades.'
                        : 'Risco controlado. O monitoramento preventivo pode otimizar sua operação.'}
                    </p>

                    <div className="flex gap-4 justify-center">
                      <Button
                        variant="outline"
                        onClick={resetDiagnostic}
                      >
                        Refazer Diagnóstico
                      </Button>
                      <Button className="bg-[#007BFF] hover:bg-[#0056b3]">
                        Começar Monitoramento
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}