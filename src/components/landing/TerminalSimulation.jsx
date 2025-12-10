import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const terminalLines = [
  { text: '> Iniciando monitoramento em lote...', delay: 0 },
  { text: '> Consultando CPF ***.123.456-**...', delay: 800 },
  { text: '  └─ Analisando situação cadastral...', delay: 1600 },
  { text: '  └─ Status: Regular', delay: 2200, type: 'success' },
  { text: '> Consultando CNPJ **.345.678/0001-**...', delay: 3000 },
  { text: '  └─ Buscando protestos...', delay: 3800 },
  { text: '  └─ 2 protestos encontrados', delay: 4400, type: 'warning' },
  { text: '> Comparando com histórico anterior...', delay: 5200 },
  { text: '  └─ Nova alteração detectada', delay: 6000, type: 'info' },
  { text: '> Calculando índice de risco...', delay: 6800 },
  { text: '  └─ Risco estimado: Médio (47/100)', delay: 7600, type: 'warning' },
  { text: '> Processamento concluído.', delay: 8400, type: 'success' },
  { text: '> 127 documentos analisados em 3.2s', delay: 9000 },
];

export default function TerminalSimulation() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timers = terminalLines.map((line, index) => {
      return setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
        
        if (index === terminalLines.length - 1) {
          setTimeout(() => {
            setVisibleLines([]);
            setIsRunning(true);
          }, 3000);
        }
      }, line.delay);
    });

    return () => timers.forEach(clearTimeout);
  }, [isRunning, visibleLines.length === 0]);

  const getLineColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'info': return 'text-blue-400';
      default: return 'text-green-300/90';
    }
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
            Processamento em Lote
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Visualize como o sistema processa múltiplos documentos simultaneamente
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#001B2E] rounded-2xl overflow-hidden shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center gap-3 px-6 py-4 bg-[#001020] border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Terminal className="w-4 h-4 text-white/50" />
                <span className="text-white/50 text-sm font-mono">monitoramento.sh</span>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="p-6 min-h-[400px] font-mono text-sm leading-relaxed">
              {visibleLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`${getLineColor(line.type)} mb-1`}
                >
                  {line.text}
                </motion.div>
              ))}
              
              {/* Cursor */}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-green-400 ml-1"
              />
            </div>

            {/* Status Bar */}
            <div className="px-6 py-3 bg-[#001020] border-t border-white/10 flex justify-between text-xs text-white/40 font-mono">
              <span>Status: Ativo</span>
              <span>Latência: 12ms</span>
              <span>Uptime: 99.97%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}