import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RefreshCw, 
  Bell, 
  FileSearch, 
  BarChart3, 
  Shield,
  Clock
} from 'lucide-react';

const features = [
  {
    icon: RefreshCw,
    title: 'Atualização Mensal Automática',
    description: 'Todas as certidões são renovadas automaticamente todo mês, sem você precisar fazer nada.',
  },
  {
    icon: Bell,
    title: 'Alertas Instantâneos',
    description: 'Seja notificado imediatamente quando algo mudar: novos protestos, ações ou pendências.',
  },
  {
    icon: BarChart3,
    title: 'Score de Conformidade',
    description: 'Acompanhe sua pontuação mensal e veja a evolução da sua regularidade documental.',
  },
  {
    icon: FileSearch,
    title: 'Painel Unificado',
    description: 'Visualize todas as suas certidões, status e histórico em um único lugar organizado.',
  },
  {
    icon: Shield,
    title: 'Dados Seguros',
    description: 'Suas informações são protegidas com criptografia e armazenadas com segurança.',
  },
  {
    icon: Clock,
    title: 'Histórico Completo',
    description: 'Acesse o histórico de todas as suas consultas e acompanhe mudanças ao longo do tempo.',
  },
];

export default function FeaturesSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-8" style={{ zIndex: 20, position: 'relative', backgroundColor: '#FFFFFF' }}>
      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}
          >
            Recursos da Plataforma
          </h2>
          <p className="text-lg" style={{ fontFamily: 'Inter, sans-serif', color: '#718096' }}>
            Tecnologia a serviço da sua tranquilidade
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative group cursor-pointer"
              >
                <motion.div
                  className="relative h-full p-6 md:p-8 rounded-lg overflow-hidden shadow-sm"
                  style={{ 
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    position: 'relative',
                    zIndex: 10,
                    isolation: 'isolate'
                  }}
                  animate={{
                    y: isHovered ? -2 : 0,
                    borderColor: isHovered ? '#2B6CB0' : '#E2E8F0',
                    boxShadow: isHovered 
                      ? '0 4px 12px rgba(0, 0, 0, 0.08)' 
                      : '0 1px 3px rgba(0, 0, 0, 0.05)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                    style={{
                      backgroundColor: 'rgba(43, 108, 176, 0.1)',
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: '#2B6CB0' }} />
                  </div>

                  <h3 
                    className="text-lg font-semibold mb-3"
                    style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}
                  >
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                    {feature.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}