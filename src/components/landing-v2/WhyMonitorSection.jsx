import React from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Home, 
  Briefcase, 
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Scale,
  Calculator,
  Plane
} from 'lucide-react';

const useCases = [
  {
    icon: CreditCard,
    title: 'Controle de Riscos para Crédito',
    description: 'Saiba sua situação antes de solicitar empréstimos ou financiamentos',
  },
  {
    icon: Home,
    title: 'Compra de Imóveis',
    description: 'Regularize pendências antes de processos de compra ou financiamento imobiliário',
  },
  {
    icon: Briefcase,
    title: 'Abertura de Empresa',
    description: 'Verifique restrições que podem impedir a constituição de nova empresa',
  },
  {
    icon: Scale,
    title: 'Advogados e Contadores',
    description: 'Documentação periódica para profissionais que precisam comprovar regularidade',
  },
  {
    icon: Calculator,
    title: 'Profissionais Autônomos',
    description: 'Mantenha certidões atualizadas para participar de licitações e contratos',
  },
  {
    icon: Plane,
    title: 'Viagens Internacionais',
    description: 'Evite surpresas com restrições ao solicitar passaporte ou vistos',
  },
];

const benefits = [
  'Evite surpresas desagradáveis em momentos importantes',
  'Antecipe-se a problemas antes que eles cresçam',
  'Tenha todas as certidões em um só lugar, sempre atualizadas',
  'Receba alertas imediatos sobre qualquer alteração',
  'Acompanhe sua evolução com histórico mensal',
  'Economize tempo e dinheiro com consultas automatizadas',
];

export default function WhyMonitorSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-8" style={{ zIndex: 20, position: 'relative', backgroundColor: '#F4F6F8' }}>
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
            Por que monitorar seu CPF ou CNPJ?
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ fontFamily: 'Inter, sans-serif', color: '#718096' }}>
            Manter-se informado sobre a situação do seu documento é essencial para evitar 
            problemas e aproveitar oportunidades. Veja por que o monitoramento contínuo 
            faz diferença na sua vida financeira e empresarial.
          </p>
        </motion.div>

        {/* Main Content com depth layering */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-24">
          {/* Why it matters */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="depth-layer-1 layer-3d-item"
          >
            <div 
              className="p-8 md:p-10 h-full rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                position: 'relative',
                zIndex: 10,
                isolation: 'isolate'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                  <AlertCircle className="w-5 h-5" style={{ color: '#2B6CB0' }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                  Os riscos de não monitorar
                </h3>
              </div>
              
              <div className="space-y-4" style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                <p>
                  Protestos, ações judiciais e pendências fiscais podem surgir sem aviso prévio e 
                  impactar diretamente suas decisões financeiras. Muitas pessoas só descobrem 
                  problemas quando tentam:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span style={{ color: '#2B6CB0' }}>•</span>
                    Solicitar um empréstimo e ser negado
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: '#2B6CB0' }}>•</span>
                    Financiar um imóvel e ter o processo bloqueado
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: '#2B6CB0' }}>•</span>
                    Participar de licitações e ser desclassificado
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: '#2B6CB0' }}>•</span>
                    Abrir uma empresa e encontrar restrições
                  </li>
                </ul>
                <p>
                  Com o monitoramento mensal, você fica sempre um passo à frente, 
                  podendo resolver pendências antes que se tornem obstáculos.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="depth-layer-2 layer-3d-item"
          >
            <div 
              className="p-8 md:p-10 h-full rounded-lg shadow-sm"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                position: 'relative',
                zIndex: 10,
                isolation: 'isolate'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#2B6CB0' }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                  Benefícios do monitoramento
                </h3>
              </div>
              
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <ArrowRight className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#2B6CB0' }} />
                    <span style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                      {benefit}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Use Cases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h3 
            className="text-2xl font-bold mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}
          >
            Exemplos de Uso
          </h3>
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#718096' }}>
            Ideal para diferentes perfis e necessidades
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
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
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(43, 108, 176, 0.1)' }}>
                      <Icon className="w-6 h-6" style={{ color: '#2B6CB0' }} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-base" style={{ fontFamily: 'Montserrat, sans-serif', color: '#4A5568' }}>
                        {useCase.title}
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#718096', lineHeight: '1.6' }}>
                        {useCase.description}
                      </p>
                    </div>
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