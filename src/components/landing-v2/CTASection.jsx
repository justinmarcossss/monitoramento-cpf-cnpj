import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, Clock } from 'lucide-react';
import GlassButton from './GlassButton';

export default function CTASection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-10"
        >
          {[
            { icon: Shield, text: 'Dados Protegidos' },
            { icon: Zap, text: 'Consulta Imediata' },
            { icon: Clock, text: 'Atualização Mensal' },
          ].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 text-white/50">
              <badge.icon className="w-4 h-4 text-[#10B981]" />
              <span className="text-sm">{badge.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Comece a monitorar seu
          <br />
          <span className="bg-gradient-to-r from-[#10B981] via-[#FBBF24] to-[#3B82F6] bg-clip-text text-transparent">
            CPF ou CNPJ hoje
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-white/60 max-w-xl mx-auto mb-10"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Tenha acesso a certidões atualizadas, alertas automáticos e 
          controle total da sua situação documental.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(16,185,129,0.2)',
                '0 0 40px rgba(16,185,129,0.4)',
                '0 0 20px rgba(16,185,129,0.2)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block rounded-xl"
          >
            <GlassButton primary size="large">
              Assinar Agora
              <ArrowRight className="w-5 h-5" />
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-3 gap-8">
            {[
              { value: '7+', label: 'Certidões incluídas' },
              { value: 'Mensal', label: 'Atualização automática' },
              { value: '100%', label: 'Digital e seguro' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}