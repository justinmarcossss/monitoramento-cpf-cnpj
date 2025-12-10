import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Terminal } from 'lucide-react';

const terminalLines = [
  { text: '$ monitor --batch --source=database', type: 'command' },
  { text: '→ Conectando ao servidor seguro...', type: 'info' },
  { text: '→ Autenticação bem-sucedida', type: 'success' },
  { text: '$ query --type=cpf --count=127', type: 'command' },
  { text: '  [████████░░] 80% Consultando CPF ***.123.456-**', type: 'progress' },
  { text: '  └─ Status: Regular', type: 'success' },
  { text: '  └─ Última atualização: 2 dias', type: 'info' },
  { text: '$ query --type=cnpj --count=45', type: 'command' },
  { text: '  [██████████] 100% Consultando CNPJ **.345.678/0001-**', type: 'progress' },
  { text: '  └─ 2 protestos identificados', type: 'warning' },
  { text: '  └─ Alteração cadastral detectada', type: 'warning' },
  { text: '$ analyze --risk-score', type: 'command' },
  { text: '→ Processando modelo estatístico...', type: 'info' },
  { text: '→ Risco consolidado: 47/100 (Médio)', type: 'warning' },
  { text: '$ report --generate --format=json', type: 'command' },
  { text: '✓ Relatório gerado: report_2024_001.json', type: 'success' },
  { text: '✓ 172 documentos processados em 3.2s', type: 'success' },
];

const backgroundCode = `
function analyzeDocument(doc) {
  const risks = calculateRiskFactors(doc);
  const history = fetchHistoricalData(doc.id);
  return mergeAnalysis(risks, history);
}

async function batchProcess(documents) {
  const results = await Promise.all(
    documents.map(doc => analyzeDocument(doc))
  );
  return consolidateResults(results);
}

class MonitoringEngine {
  constructor(config) {
    this.config = config;
    this.cache = new LRUCache(1000);
  }
  
  async run() {
    while (this.isActive) {
      await this.checkDocuments();
      await this.sleep(this.config.interval);
    }
  }
}
`.trim();

export default function TerminalSection() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    const addLine = () => {
      if (currentLine < terminalLines.length) {
        setVisibleLines(prev => [...prev, terminalLines[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }
    };

    const timer = setTimeout(addLine, currentLine === 0 ? 500 : 300 + Math.random() * 200);
    return () => clearTimeout(timer);
  }, [isInView, currentLine]);

  // Reset animation after complete
  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      const resetTimer = setTimeout(() => {
        setVisibleLines([]);
        setCurrentLine(0);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentLine]);

  const getLineColor = (type) => {
    switch (type) {
      case 'command': return 'text-[#00A8FF]';
      case 'success': return 'text-green-400';
      case 'warning': return 'text-amber-400';
      case 'progress': return 'text-purple-400';
      default: return 'text-white/60';
    }
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Light trail effect */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #00A8FF, transparent)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Pulsing border */}
      <motion.div
        className="absolute inset-0 border-l-2 border-r-2 border-[#007BFF]/20"
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Processamento em Lote
          </h2>
          <p className="text-xl text-[#C7D0E0]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Terminal futurista com análise automatizada
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Terminal container */}
          <div className="relative rounded-2xl overflow-hidden bg-[#0D1117] border border-white/10 shadow-2xl shadow-black/50">
            {/* Background code with blur */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
              <pre className="text-xs text-[#00A8FF] p-8 blur-[1px] font-mono whitespace-pre-wrap">
                {backgroundCode}
              </pre>
            </div>

            {/* Terminal header */}
            <div className="relative flex items-center gap-3 px-6 py-4 bg-[#161B22] border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Terminal className="w-4 h-4 text-white/40" />
                <span className="text-white/40 text-sm font-mono">monitoramento.sh — bash</span>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-green-500"
                />
                <span className="text-green-500/60 text-xs font-mono">LIVE</span>
              </div>
            </div>

            {/* Terminal content */}
            <div className="relative p-6 min-h-[450px] font-mono text-sm leading-relaxed overflow-hidden">
              {visibleLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.3 }}
                  className={`${getLineColor(line.type)} mb-1`}
                >
                  {line.text}
                </motion.div>
              ))}
              
              {/* Blinking cursor */}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2.5 h-5 bg-[#00A8FF]"
              />

              {/* Glow effect at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D1117] to-transparent pointer-events-none" />
            </div>

            {/* Status bar */}
            <div className="relative px-6 py-3 bg-[#161B22] border-t border-white/10 flex justify-between text-xs text-white/30 font-mono">
              <span>CPU: 23% | MEM: 512MB</span>
              <span>Latência: 12ms</span>
              <span>Documentos/s: 847</span>
              <span>Uptime: 99.97%</span>
            </div>
          </div>

          {/* Glow behind terminal */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-[#007BFF]/20 to-transparent blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}