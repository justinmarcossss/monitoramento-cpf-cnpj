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
  CheckSquare
} from 'lucide-react';

const cardTypes = [
  { id: 1, text: 'Protesto encontrado', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { id: 2, text: 'Restrição removida', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  { id: 3, text: 'CNPJ ativo', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 4, text: 'CPF regular', icon: User, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  { id: 5, text: 'Nova certidão disponível', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { id: 6, text: 'Divergência detectada', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  { id: 7, text: 'Averbação identificada', icon: FileCheck, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { id: 8, text: 'Consulta concluída', icon: Search, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-200' },
  { id: 9, text: 'Dados atualizados', icon: RefreshCw, color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-200' },
  { id: 10, text: 'Pendência resolvida', icon: CheckSquare, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { id: 11, text: 'Alteração cadastral', icon: User, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  { id: 12, text: 'Documento validado', icon: FileCheck, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
];

const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function DynamicCardsGrid() {
  const [cards, setCards] = useState(cardTypes);
  const [shuffleKey, setShuffleKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(shuffleArray(cardTypes));
      setShuffleKey(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#001B2E] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Alertas em Tempo Real
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Monitoramento contínuo com notificações instantâneas de todas as alterações
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={`${card.id}-${shuffleKey}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ 
                    duration: 0.4,
                    delay: index * 0.03,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  }}
                  className={`${card.bg} ${card.border} border rounded-xl p-5 flex flex-col items-center justify-center gap-3 min-h-[120px]`}
                >
                  <Icon className={`w-6 h-6 ${card.color}`} />
                  <span className={`text-sm font-medium ${card.color} text-center`} style={{ fontFamily: 'Inter, sans-serif' }}>
                    {card.text}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-[#9CA3AF]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Atualização automática a cada 2 segundos
          </p>
        </motion.div>
      </div>
    </section>
  );
}