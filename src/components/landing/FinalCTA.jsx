import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Shield, Zap, Users } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-br from-[#001B2E] via-[#002847] to-[#001B2E] py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#007BFF]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Trust Badges */}
          <div className="flex justify-center gap-6 mb-12">
            {[
              { icon: Shield, text: 'Dados Seguros' },
              { icon: Zap, text: 'Setup em minutos' },
              { icon: Users, text: '+5000 empresas' },
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 text-white/60"
              >
                <badge.icon className="w-4 h-4" />
                <span className="text-sm">{badge.text}</span>
              </motion.div>
            ))}
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Pronto para ativar seu
            <br />
            <span className="text-[#007BFF]">monitoramento</span>?
          </h2>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12" style={{ fontFamily: 'Inter, sans-serif' }}>
            Configure múltiplos CPFs e CNPJs em minutos.
            <br />
            Sem burocracia. Sem compromisso inicial.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 0 0 rgba(0, 123, 255, 0.4)',
                  '0 0 0 15px rgba(0, 123, 255, 0)',
                ],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="rounded-xl"
            >
              <Button 
                size="lg"
                className="bg-[#007BFF] hover:bg-[#0056b3] text-white text-lg px-10 py-7 rounded-xl font-semibold gap-3 transition-all duration-300"
              >
                Começar Agora
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>

            <Button 
              variant="outline"
              size="lg"
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-lg px-10 py-7 rounded-xl font-semibold gap-3 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com Suporte
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-12 pt-12 border-t border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '99.9%', label: 'Uptime garantido' },
                { value: '<50ms', label: 'Latência média' },
                { value: '24/7', label: 'Suporte técnico' },
                { value: 'LGPD', label: 'Conformidade' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}