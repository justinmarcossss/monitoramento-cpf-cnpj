import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileCheck, 
  AlertTriangle, 
  BarChart3, 
  History,
  Shield,
  Bell,
  FileText,
  Building2
} from 'lucide-react';

const monthlyDeliveries = [
  {
    icon: FileCheck,
    title: 'Certidões Atualizadas',
    description: 'Certidões dos principais órgãos públicos atualizadas mensalmente',
  },
  {
    icon: Bell,
    title: 'Alertas de Pendências',
    description: 'Notificações de novos protestos, ações judiciais e pendências',
  },
  {
    icon: BarChart3,
    title: 'Score de Conformidade',
    description: 'Pontuação de 0 a 100% baseada na sua regularidade documental',
  },
  {
    icon: History,
    title: 'Histórico Completo',
    description: 'Acompanhe a evolução da sua situação ao longo do tempo',
  },
];

const cpfDocuments = [
  'Situação do CPF na Receita Federal',
  'Certidão Negativa do MPF',
  'Certidão de Débitos (MT)',
  'CNDT – TST (Débitos Trabalhistas)',
  'Pesquisa de Participação Societária',
  'Pesquisa de Protestos',
  'Certidão Negativa de Débitos Federais',
];

const cnpjDocuments = [
  'Situação do CNPJ na Receita Federal',
  'Certidão Negativa de FGTS',
  'Certidão Negativa do MPF',
  'Certidão de Débitos (MT)',
  'CNDT – TST (Débitos Trabalhistas)',
  'Pesquisa de Protestos',
  'Certidão Negativa de Débitos Federais',
];

export default function MonitoringInfoSection() {
  return (
    <section className="relative pt-0 pb-32 px-6 md:px-8" style={{ zIndex: 20, position: 'relative', backgroundColor: '#FFFFFF' }}>
      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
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
            Como Funciona o Monitoramento
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif', color: '#718096' }}>
            Mantenha sua documentação em dia com um painel exclusivo que reúne as principais 
            certidões e pesquisas vinculadas ao seu CPF ou CNPJ.
          </p>
        </motion.div>

        {/* Monthly Deliveries com depth layering */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-24">
          {monthlyDeliveries.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                className={`depth-layer-${(index % 3) + 1} layer-3d-item`}
              >
                <div 
                  className="p-6 md:p-8 h-full rounded-lg shadow-sm"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    position: 'relative',
                    zIndex: 10,
                    isolation: 'isolate'
                  }}
                >
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                    <Icon className="w-6 h-6" style={{ color: '#2B6CB0' }} />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Documents Included */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 
            className="text-2xl font-bold text-center mb-10"
            style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}
          >
            O que está incluído na sua assinatura
          </h3>

          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {/* CPF Documents */}
            <div 
              className="p-8 md:p-10 rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                position: 'relative',
                zIndex: 10,
                isolation: 'isolate'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                  <Shield className="w-5 h-5 md:w-6 md:h-6" style={{ color: '#2B6CB0' }} />
                </div>
                <h4 className="text-xl md:text-2xl font-semibold" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                  Pessoa Física (CPF)
                </h4>
              </div>
              <ul className="space-y-3">
                {cpfDocuments.map((doc, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#2B6CB0' }} />
                    <span className="text-sm" style={{ color: '#718096' }}>{doc}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CNPJ Documents */}
            <div 
              className="p-8 md:p-10 rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                position: 'relative',
                zIndex: 10,
                isolation: 'isolate'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                  <Building2 className="w-5 h-5 md:w-6 md:h-6" style={{ color: '#2B6CB0' }} />
                </div>
                <h4 className="text-xl md:text-2xl font-semibold" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                  Pessoa Jurídica (CNPJ)
                </h4>
              </div>
              <ul className="space-y-3">
                {cnpjDocuments.map((doc, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#2B6CB0' }} />
                    <span className="text-sm" style={{ color: '#718096' }}>{doc}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Score Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div 
            className="p-8 md:p-12 rounded-lg shadow-sm"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              position: 'relative',
              zIndex: 10,
              isolation: 'isolate'
            }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium mb-6" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)', color: '#2B6CB0' }}>
                  <BarChart3 className="w-4 h-4" />
                  Score de Conformidade
                </div>
                <h3 
                  className="text-2xl font-bold mb-4"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}
                >
                  Como funciona o Score
                </h3>
                <p className="leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                  A cada mês, um score de 0 a 100% é atribuído com base na quantidade de certidões 
                  com status positivo. Quanto maior o número de certidões regulares, maior sua pontuação. 
                  Você acompanha sua evolução diretamente no painel do cliente.
                </p>
              </div>
              
              <div className="flex justify-center">
                <div className="relative">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="12"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      fill="none"
                      stroke="#2B6CB0"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={553}
                      initial={{ strokeDashoffset: 553 }}
                      whileInView={{ strokeDashoffset: 553 * 0.2 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold" style={{ color: '#4A5568' }}>80%</span>
                    <span className="text-sm font-medium" style={{ color: '#2B6CB0' }}>Muito Bom</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}