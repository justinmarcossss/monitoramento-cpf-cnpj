import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, DollarSign, Clock, Users, AlertTriangle } from 'lucide-react';

export default function LossCalculator() {
  const [inputs, setInputs] = useState({
    cpfs: 50,
    cnpjs: 20,
    hoursPerMonth: 40,
    hourlyRate: 80,
  });
  
  const [displayedLoss, setDisplayedLoss] = useState(0);

  const calculateLoss = () => {
    // Simple calculation: documents * time factor * hourly rate
    const docCount = inputs.cpfs + inputs.cnpjs;
    const timeFactor = 0.15; // 15% extra time due to manual processing
    const monthlyLoss = (docCount * timeFactor * inputs.hourlyRate) + (inputs.hoursPerMonth * inputs.hourlyRate * 0.4);
    return Math.round(monthlyLoss);
  };

  const actualLoss = calculateLoss();

  // Animate the counter
  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = actualLoss / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= actualLoss) {
        setDisplayedLoss(actualLoss);
        clearInterval(timer);
      } else {
        setDisplayedLoss(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [actualLoss]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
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
            Calculadora de Prejuízo Potencial
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Descubra quanto sua operação perde mensalmente sem automação
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-[#E4E7EC] shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-[#007BFF]/10 flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-[#007BFF]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#001B2E]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Parâmetros da Operação
                  </h3>
                  <p className="text-sm text-[#58616E]">Ajuste os valores conforme sua realidade</p>
                </div>
              </div>

              <div className="space-y-8">
                {/* CPFs */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="flex items-center gap-2 text-[#001B2E]">
                      <Users className="w-4 h-4 text-[#007BFF]" />
                      Quantidade de CPFs
                    </Label>
                    <span className="text-lg font-bold text-[#007BFF]">{inputs.cpfs}</span>
                  </div>
                  <Slider
                    value={[inputs.cpfs]}
                    onValueChange={(value) => handleInputChange('cpfs', value[0])}
                    min={0}
                    max={500}
                    step={5}
                  />
                  <div className="flex justify-between text-xs text-[#9CA3AF] mt-2">
                    <span>0</span>
                    <span>500</span>
                  </div>
                </div>

                {/* CNPJs */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="flex items-center gap-2 text-[#001B2E]">
                      <Users className="w-4 h-4 text-[#007BFF]" />
                      Quantidade de CNPJs
                    </Label>
                    <span className="text-lg font-bold text-[#007BFF]">{inputs.cnpjs}</span>
                  </div>
                  <Slider
                    value={[inputs.cnpjs]}
                    onValueChange={(value) => handleInputChange('cnpjs', value[0])}
                    min={0}
                    max={200}
                    step={5}
                  />
                  <div className="flex justify-between text-xs text-[#9CA3AF] mt-2">
                    <span>0</span>
                    <span>200</span>
                  </div>
                </div>

                {/* Hours per month */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="flex items-center gap-2 text-[#001B2E]">
                      <Clock className="w-4 h-4 text-[#007BFF]" />
                      Horas gastas por mês (manual)
                    </Label>
                    <span className="text-lg font-bold text-[#007BFF]">{inputs.hoursPerMonth}h</span>
                  </div>
                  <Slider
                    value={[inputs.hoursPerMonth]}
                    onValueChange={(value) => handleInputChange('hoursPerMonth', value[0])}
                    min={1}
                    max={160}
                    step={1}
                  />
                  <div className="flex justify-between text-xs text-[#9CA3AF] mt-2">
                    <span>1h</span>
                    <span>160h</span>
                  </div>
                </div>

                {/* Hourly rate */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="flex items-center gap-2 text-[#001B2E]">
                      <DollarSign className="w-4 h-4 text-[#007BFF]" />
                      Custo da hora do colaborador
                    </Label>
                    <span className="text-lg font-bold text-[#007BFF]">R$ {inputs.hourlyRate}</span>
                  </div>
                  <Slider
                    value={[inputs.hourlyRate]}
                    onValueChange={(value) => handleInputChange('hourlyRate', value[0])}
                    min={20}
                    max={300}
                    step={5}
                  />
                  <div className="flex justify-between text-xs text-[#9CA3AF] mt-2">
                    <span>R$ 20</span>
                    <span>R$ 300</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Result Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col"
            >
              <div className="bg-gradient-to-br from-[#001B2E] to-[#003366] rounded-2xl p-8 text-white flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-medium">Prejuízo Estimado</span>
                </div>

                <div className="mb-8">
                  <p className="text-white/60 text-sm mb-2">Você perde aproximadamente</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-white/80">R$</span>
                    <motion.span 
                      className="text-6xl md:text-7xl font-bold"
                      key={displayedLoss}
                    >
                      {displayedLoss.toLocaleString('pt-BR')}
                    </motion.span>
                  </div>
                  <p className="text-white/60 text-lg mt-2">por mês sem automação</p>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/10">
                  <div className="flex justify-between">
                    <span className="text-white/60">Prejuízo anual estimado</span>
                    <span className="font-bold text-amber-400">
                      R$ {(displayedLoss * 12).toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Documentos monitorados</span>
                    <span className="font-bold">{inputs.cpfs + inputs.cnpjs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Horas desperdiçadas/ano</span>
                    <span className="font-bold">{inputs.hoursPerMonth * 12}h</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="text-sm text-amber-800">
                  <strong>Nota:</strong> Este cálculo considera custos diretos de mão de obra e ineficiência operacional. 
                  Riscos jurídicos e perdas por fraudes não detectadas podem aumentar significativamente este valor.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}