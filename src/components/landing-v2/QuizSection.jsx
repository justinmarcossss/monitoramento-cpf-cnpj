import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Building2, 
  Users, 
  AlertTriangle, 
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Shield,
  TrendingUp,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "Qual é o seu perfil?",
    type: "single",
    options: [
      { id: 'pf', label: 'Pessoa Física', subtitle: 'Quero monitorar meu próprio CPF', icon: User, score: 5 },
      { id: 'empresa', label: 'Empresa / Gestor', subtitle: 'Monitoro funcionários ou fornecedores', icon: Building2, score: 15 },
      { id: 'rh', label: 'RH / Compliance', subtitle: 'Responsável por admissões e due diligence', icon: Users, score: 20 },
      { id: 'credito', label: 'Análise de Crédito', subtitle: 'Avalio riscos de clientes/parceiros', icon: TrendingUp, score: 25 },
    ],
  },
  {
    id: 2,
    question: "Quantos CPFs ou CNPJs você precisa monitorar?",
    type: "single",
    options: [
      { id: '1-5', label: '1 a 5', subtitle: 'Monitoramento pessoal ou pontual', icon: User, score: 5 },
      { id: '6-20', label: '6 a 20', subtitle: 'Pequeno time ou fornecedores-chave', icon: Users, score: 10 },
      { id: '21-50', label: '21 a 50', subtitle: 'Operação de médio porte', icon: Building2, score: 15 },
      { id: '50+', label: 'Mais de 50', subtitle: 'Base extensa de monitoramento', icon: TrendingUp, score: 25 },
    ],
  },
  {
    id: 3,
    question: "Você já teve problemas com CPFs/CNPJs irregulares?",
    type: "single",
    options: [
      { id: 'nunca', label: 'Nunca tive problemas', subtitle: 'Prevenção é meu foco', icon: Shield, score: 5 },
      { id: 'raros', label: 'Alguns casos isolados', subtitle: '1-2 situações nos últimos anos', icon: AlertCircle, score: 15 },
      { id: 'frequente', label: 'Sim, com certa frequência', subtitle: 'Já enfrentei múltiplas situações', icon: AlertTriangle, score: 25 },
      { id: 'grave', label: 'Prejuízos significativos', subtitle: 'Tive perdas financeiras ou operacionais', icon: AlertTriangle, score: 35 },
    ],
  },
  {
    id: 4,
    question: "Qual é o principal uso do monitoramento?",
    type: "single",
    conditional: (answers) => answers[1]?.id !== 'pf',
    options: [
      { id: 'admissao', label: 'Admissão de funcionários', subtitle: 'Validação pré-contratação', icon: Users, score: 15 },
      { id: 'fornecedores', label: 'Homologação de fornecedores', subtitle: 'Due diligence de parceiros', icon: Building2, score: 20 },
      { id: 'clientes', label: 'Análise de clientes', subtitle: 'Avaliação de risco de crédito', icon: Target, score: 20 },
      { id: 'compliance', label: 'Compliance / Auditoria', subtitle: 'Controle contínuo e relatórios', icon: Shield, score: 25 },
    ],
  },
  {
    id: 5,
    question: "Com que frequência você precisa dessas informações?",
    type: "single",
    options: [
      { id: 'pontual', label: 'Consultas pontuais', subtitle: 'Quando surge a necessidade', icon: Clock, score: 5 },
      { id: 'mensal', label: 'Atualização mensal', subtitle: 'Revisão periódica regular', icon: Clock, score: 15 },
      { id: 'continuo', label: 'Monitoramento contínuo', subtitle: 'Alertas imediatos de mudanças', icon: AlertTriangle, score: 25 },
      { id: 'tempo-real', label: 'Tempo real crítico', subtitle: 'Necessidade urgente de informação', icon: TrendingUp, score: 30 },
    ],
  },
];

const getRiskAnalysis = (score, answers) => {
  return {
    title: 'Seu diagnóstico indica necessidade de monitoramento contínuo',
    message: 'Pelas suas respostas, você lida com riscos que só podem ser prevenidos com acompanhamento documental mensal. O monitoramento completo reúne certidões oficiais, alertas automáticos e revisão contínua de CPFs e CNPJs para evitar surpresas e falhas operacionais.',
  };
};

export default function QuizSection() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', phone: '' });

  const activeQuestions = questions.filter(q => 
    !q.conditional || q.conditional(answers)
  );

  const totalSteps = activeQuestions.length;
  const currentQuestion = activeQuestions[currentStep];

  const handleAnswer = (option) => {
    const newAnswers = { ...answers, [currentStep]: option };
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResult(true), 300);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateScore = () => {
    return Object.values(answers).reduce((sum, answer) => sum + (answer?.score || 0), 0);
  };

  const result = showResult ? getRiskAnalysis(calculateScore(), answers) : null;

  const handleReset = () => {
    setStarted(false);
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
    setShowContactForm(false);
    setContactData({ name: '', email: '', phone: '' });
  };

  if (!started) {
    return (
      <>
      <section className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-0 pt-10 relative z-10 mb-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div 
              className="bg-white border border-[#E1E5EB] rounded-xl shadow-sm p-10 text-center"
            >
              <div className="flex justify-center">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692cf32ab431d388588822ce/b8d57881f_WhatsApp_Image_2025-08-18_at_233936-removebg-preview.png"
                  alt="Documento no Brasil"
                  className="h-12 md:h-16 mx-auto mb-4"
                />
              </div>

              <h2 
                className="text-[#4E5765] font-semibold text-3xl md:text-4xl text-center leading-tight"
                style={{ 
                  fontFamily: 'Montserrat, sans-serif'
                }}
              >
                Faça uma análise instantânea e descubra se você precisa de um monitoramento completo da sua base.
              </h2>

              <p 
                className="text-[#64707D] text-lg md:text-xl text-center mt-4 mb-8 leading-relaxed" 
                style={{ 
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                Responda 5 perguntas rápidas e receba uma análise personalizada do seu perfil de risco 
                e como o monitoramento pode proteger sua operação.
              </p>

              <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm md:text-base mb-10 mt-2" style={{ color: '#718096' }}>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" style={{ color: '#2B6CB0' }} />
                  Sem complicação
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: '#2B6CB0' }} />
                  ~2 minutos
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" style={{ color: '#2B6CB0' }} />
                  Resultado instantâneo
                </span>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  onClick={() => setStarted(true)}
                  className="px-8 py-4 text-base font-semibold text-white rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
                  style={{ 
                    backgroundColor: '#2B6CB0',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#2C5282'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#2B6CB0'}
                >
                  <span className="flex items-center justify-center gap-2">
                    Começar Análise
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-12 mb-16">
        <div 
          className="rounded-xl shadow-sm border border-[#E1E5EB] overflow-hidden bg-white"
        >
          <div className="relative w-full" style={{ paddingBottom: "calc(50.4762% + 41px)" }}>
            <iframe
              src="https://demo.arcade.software/a0UsuU72isjRVC9xxdOC?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true"
              title="Baixar relatórios e certidões de um pedido monitorado"
              loading="lazy"
              allow="clipboard-write"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
              style={{ colorScheme: "light", border: "0" }}
          />
        </div>
      </div>
    </section>
      </>
    );
  }

  if (showResult && result) {
    return (
      <>
      <section className="w-full max-w-5xl mx-auto px-6 md:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div 
              className="p-8 md:p-12 rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
              }}
            >
              <div className="text-center mb-10">
                <motion.div 
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg mb-8"
                  style={{ 
                    backgroundColor: '#2B6CB0',
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                  <span className="text-sm font-medium text-white">Análise Concluída</span>
                </motion.div>

                <h3 
                  className="text-2xl md:text-3xl font-bold mb-8 leading-tight"
                  style={{ 
                    fontFamily: 'Montserrat, sans-serif', 
                    color: '#4A5568',
                    lineHeight: '1.3'
                  }}
                >
                  {result.title}
                </h3>

                <p 
                  className="text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto" 
                  style={{ 
                    fontFamily: 'Inter, sans-serif', 
                    color: '#718096',
                    lineHeight: '1.6'
                  }}
                >
                  {result.message}
                </p>
              </div>

              <div className="text-center">
                <motion.a
                  href="https://documentonobrasil.com.br/monitoramento-cpf-cnpj?utm_source=quiz&utm_medium=cpc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    className="px-8 py-4 text-base font-semibold text-white rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
                    style={{ 
                      backgroundColor: '#2B6CB0',
                      fontFamily: 'Inter, sans-serif'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#2C5282'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#2B6CB0'}
                  >
                    <span className="flex items-center justify-center gap-2">
                      ACESSAR MONITORAMENTO
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </button>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-12 mb-16">
        <div 
          className="rounded-xl shadow-sm border border-[#E1E5EB] overflow-hidden bg-white"
        >
          <div className="relative w-full" style={{ paddingBottom: "calc(50.4762% + 41px)" }}>
            <iframe
              src="https://demo.arcade.software/a0UsuU72isjRVC9xxdOC?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true"
              title="Baixar relatórios e certidões de um pedido monitorado"
              loading="lazy"
              allow="clipboard-write"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
              style={{ colorScheme: "light", border: "0" }}
          />
        </div>
      </div>
    </section>
      </>
    );
  }

  return (
    <>
    <section className="w-full max-w-5xl mx-auto px-6 md:px-8">
      <div>
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm md:text-base font-medium" style={{ color: '#718096' }}>
              Passo {currentStep + 1} de {totalSteps}
            </span>
            <span className="text-sm md:text-base font-medium" style={{ color: '#718096' }}>
              {Math.round(((currentStep + 1) / totalSteps) * 100)}%
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#F4F6F8' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: '#2B6CB0' }}
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 30, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div 
              className="p-8 md:p-10 rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
              }}
            >
              <h3 
                className="text-2xl md:text-3xl font-bold mb-10 leading-tight"
                style={{ 
                  fontFamily: 'Montserrat, sans-serif', 
                  color: '#4A5568',
                  lineHeight: '1.3'
                }}
              >
                {currentQuestion.question}
              </h3>

              <div className="space-y-4">
                {currentQuestion.options.map((option) => {
                  const Icon = option.icon;
                  const isSelected = answers[currentStep]?.id === option.id;

                  return (
                    <motion.button
                      key={option.id}
                      onClick={() => handleAnswer(option)}
                      className="w-full p-6 rounded-lg border transition-all duration-300 text-left shadow-sm hover:shadow-md"
                      style={{
                        borderColor: isSelected ? '#2B6CB0' : '#E2E8F0',
                        backgroundColor: isSelected ? 'rgba(43, 108, 176, 0.05)' : '#FFFFFF',
                      }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      onMouseEnter={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = '#2B6CB0';
                          e.currentTarget.style.backgroundColor = '#F4F6F8';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = '#E2E8F0';
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                        }
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div 
                          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                          style={{
                            backgroundColor: isSelected ? '#2B6CB0' : '#F4F6F8',
                          }}
                        >
                          <Icon 
                            className="w-6 h-6 transition-colors duration-300"
                            style={{ color: isSelected ? '#FFFFFF' : '#718096' }}
                          />
                        </div>
                        <div className="flex-1">
                          <p 
                            className="font-semibold mb-1.5 text-base" 
                            style={{ 
                              fontFamily: 'Montserrat, sans-serif', 
                              color: '#4A5568' 
                            }}
                          >
                            {option.label}
                          </p>
                          <p 
                            className="text-sm" 
                            style={{ color: '#718096' }}
                          >
                            {option.subtitle}
                          </p>
                        </div>
                        <ChevronRight 
                          className="w-5 h-5 flex-shrink-0 transition-all duration-300"
                          style={{ 
                            color: isSelected ? '#2B6CB0' : '#718096',
                            opacity: isSelected ? 1 : 0,
                            transform: isSelected ? 'translateX(0)' : 'translateX(-8px)'
                          }}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {currentStep > 0 && (
                <div className="mt-8 pt-8" style={{ borderTop: '1px solid #E2E8F0' }}>
                  <motion.button
                    onClick={handleBack}
                    className="flex items-center gap-2 transition-all duration-300 group"
                    style={{ color: '#718096' }}
                    whileHover={{ x: -4 }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#4A5568'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#718096'}
                  >
                    <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    <span className="text-sm md:text-base font-medium">Voltar</span>
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>

    <section className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-12 mb-16">
      <div 
        className="rounded-xl shadow-sm border border-[#E1E5EB] overflow-hidden bg-white"
      >
        <div className="relative w-full" style={{ paddingBottom: "calc(50.4762% + 41px)" }}>
          <iframe
            src="https://demo.arcade.software/a0UsuU72isjRVC9xxdOC?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true"
            title="Baixar relatórios e certidões de um pedido monitorado"
            loading="lazy"
            allow="clipboard-write"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
            style={{ colorScheme: "light", border: "0" }}
          />
        </div>
      </div>
    </section>
    </>
  );
}
