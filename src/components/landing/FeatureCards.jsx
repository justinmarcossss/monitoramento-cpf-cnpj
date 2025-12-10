import React from 'react';
import { motion } from 'framer-motion';
import { 
  RefreshCw, 
  Bell, 
  History, 
  FileSearch, 
  FileText, 
  Plug 
} from 'lucide-react';

const features = [
  {
    icon: RefreshCw,
    title: 'Monitoramento Contínuo',
    description: 'Verificação automática 24/7 de todos os documentos cadastrados, sem necessidade de ação manual.',
  },
  {
    icon: Bell,
    title: 'Alertas Automáticos',
    description: 'Notificações instantâneas por e-mail ou webhook quando alterações são detectadas.',
  },
  {
    icon: History,
    title: 'Histórico Auditável',
    description: 'Registro completo de todas as consultas e alterações para compliance e auditoria.',
  },
  {
    icon: FileSearch,
    title: 'Consulta de Múltiplos Documentos',
    description: 'Processamento em lote de centenas de CPFs e CNPJs em uma única operação.',
  },
  {
    icon: FileText,
    title: 'Relatórios Consolidados',
    description: 'Dashboards e relatórios exportáveis com visão agregada de toda a carteira.',
  },
  {
    icon: Plug,
    title: 'API e Integrações',
    description: 'REST API documentada para integração com ERPs, CRMs e sistemas internos.',
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#001B2E] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Capacidades Técnicas
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Infraestrutura robusta para operações de qualquer escala
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }}
                className="bg-white rounded-xl border border-[#E4E7EC] shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-8 transition-all duration-300 cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#007BFF]/10 flex items-center justify-center mb-6 group-hover:bg-[#007BFF]/20 transition-colors">
                  <Icon className="w-7 h-7 text-[#007BFF]" />
                </div>

                <h3 className="text-xl font-bold text-[#001B2E] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {feature.title}
                </h3>

                <p className="text-[#58616E] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {feature.description}
                </p>

                <div className="mt-6 pt-6 border-t border-[#E4E7EC]">
                  <div className="flex items-center gap-2 text-sm text-[#007BFF] font-medium group-hover:gap-3 transition-all">
                    <span>Saiba mais</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}