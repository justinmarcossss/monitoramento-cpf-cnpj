import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Shield, ScanLine } from 'lucide-react';

const simulationMessages = [
  "Validando documentos…",
  "Verificando fontes públicas…",
  "Mapeando possíveis riscos…",
  "Comparando com padrões estatísticos…",
  "Simulação concluída."
];

export default function HeroScanner() {
  const [documents, setDocuments] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(-1);
  const [showResult, setShowResult] = useState(false);

  const handleSimulate = () => {
    if (!documents.trim()) return;
    
    setIsSimulating(true);
    setShowResult(false);
    setCurrentMessageIndex(0);

    simulationMessages.forEach((_, index) => {
      setTimeout(() => {
        setCurrentMessageIndex(index);
        if (index === simulationMessages.length - 1) {
          setTimeout(() => {
            setShowResult(true);
            setIsSimulating(false);
          }, 800);
        }
      }, (index + 1) * 1200);
    });
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Scanner Animation Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#007BFF] to-transparent opacity-30"
          animate={{
            top: ['0%', '100%', '0%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,123,255,0.03),transparent_70%)]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#007BFF]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#007BFF]" />
              </div>
              <span className="text-sm font-medium text-[#007BFF] tracking-wide">
                MONITORAMENTO INTELIGENTE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-[#001B2E] leading-[1.1] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Monitoramento Contínuo de Múltiplos CPFs e CNPJs
            </h1>

            <p className="text-lg text-[#58616E] leading-relaxed mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              Acompanhe alterações, restrições e ocorrências em escala, com alertas automáticos.
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-[#58616E]">
              {['Alertas em tempo real', 'Histórico completo', 'API disponível'].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#007BFF]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Interactive Scanner */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl border border-[#E4E7EC] shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-8">
              <div className="flex items-center gap-3 mb-6">
                <ScanLine className="w-5 h-5 text-[#007BFF]" />
                <span className="font-semibold text-[#001B2E]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Scanner de Documentos
                </span>
              </div>

              <Textarea
                placeholder="Cole seus CPFs ou CNPJs aqui (um por linha)&#10;&#10;Exemplo:&#10;123.456.789-00&#10;12.345.678/0001-90"
                value={documents}
                onChange={(e) => setDocuments(e.target.value)}
                className="min-h-[160px] mb-6 resize-none border-[#E4E7EC] focus:border-[#007BFF] focus:ring-[#007BFF]/20 text-[#58616E] placeholder:text-[#9CA3AF]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />

              <Button
                onClick={handleSimulate}
                disabled={isSimulating || !documents.trim()}
                className="w-full h-12 bg-[#007BFF] hover:bg-[#0056b3] text-white font-medium rounded-lg transition-all duration-300"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {isSimulating ? (
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Analisando registros...
                  </motion.span>
                ) : (
                  'Simular Monitoramento'
                )}
              </Button>

              {/* Simulation Messages */}
              <AnimatePresence>
                {currentMessageIndex >= 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 p-4 bg-[#F7F9FC] rounded-lg border border-[#E4E7EC]"
                  >
                    {simulationMessages.slice(0, currentMessageIndex + 1).map((msg, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 py-1"
                      >
                        <motion.span
                          animate={idx === currentMessageIndex && !showResult ? { opacity: [1, 0.3, 1] } : {}}
                          transition={{ duration: 0.5, repeat: Infinity }}
                          className={`w-2 h-2 rounded-full ${
                            idx < currentMessageIndex || showResult ? 'bg-green-500' : 'bg-[#007BFF]'
                          }`}
                        />
                        <span className="text-sm text-[#58616E] font-mono">{msg}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Result */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <p className="text-green-700 font-medium text-sm">
                      ✓ {documents.trim().split('\n').filter(l => l.trim()).length} documento(s) prontos para monitoramento
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#007BFF]/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#007BFF]/5 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}