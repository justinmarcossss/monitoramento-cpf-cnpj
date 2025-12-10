import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, Shield } from 'lucide-react';

const data = [
  { month: 'Jan', semMonitoramento: 100, comMonitoramento: 100 },
  { month: 'Fev', semMonitoramento: 92, comMonitoramento: 98 },
  { month: 'Mar', semMonitoramento: 78, comMonitoramento: 96 },
  { month: 'Abr', semMonitoramento: 65, comMonitoramento: 95 },
  { month: 'Mai', semMonitoramento: 52, comMonitoramento: 97 },
  { month: 'Jun', semMonitoramento: 45, comMonitoramento: 98 },
  { month: 'Jul', semMonitoramento: 38, comMonitoramento: 96 },
  { month: 'Ago', semMonitoramento: 30, comMonitoramento: 97 },
  { month: 'Set', semMonitoramento: 25, comMonitoramento: 98 },
  { month: 'Out', semMonitoramento: 22, comMonitoramento: 99 },
  { month: 'Nov', semMonitoramento: 18, comMonitoramento: 98 },
  { month: 'Dez', semMonitoramento: 15, comMonitoramento: 99 },
];

export default function ComparisonChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [animatedData, setAnimatedData] = useState([]);

  useEffect(() => {
    if (isInView) {
      // Animate data points one by one
      data.forEach((point, index) => {
        setTimeout(() => {
          setAnimatedData(prev => [...prev, point]);
        }, index * 150);
      });
    }
  }, [isInView]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-[#E4E7EC]">
          <p className="font-semibold text-[#001B2E] mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section className="bg-white py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#001B2E] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Impacto do Monitoramento
          </h2>
          <p className="text-[#58616E] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Comparativo de segurança operacional ao longo de 12 meses
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-red-50 rounded-xl p-6 border border-red-200"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-sm font-medium text-red-600">Sem Monitoramento</span>
            </div>
            <p className="text-3xl font-bold text-red-700">-85%</p>
            <p className="text-sm text-red-600 mt-1">Queda na segurança</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-green-50 rounded-xl p-6 border border-green-200"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-600">Com Monitoramento</span>
            </div>
            <p className="text-3xl font-bold text-green-700">99%</p>
            <p className="text-sm text-green-600 mt-1">Proteção mantida</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-amber-50 rounded-xl p-6 border border-amber-200"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-sm font-medium text-amber-600">Riscos Evitados</span>
            </div>
            <p className="text-3xl font-bold text-amber-700">6.5x</p>
            <p className="text-sm text-amber-600 mt-1">Mais proteção</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-blue-50 rounded-xl p-6 border border-blue-200"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-blue-600">ROI Médio</span>
            </div>
            <p className="text-3xl font-bold text-blue-700">340%</p>
            <p className="text-sm text-blue-600 mt-1">Retorno anual</p>
          </motion.div>
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl border border-[#E4E7EC] shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-8"
        >
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={animatedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E7EC" />
                <XAxis 
                  dataKey="month" 
                  stroke="#9CA3AF"
                  tick={{ fill: '#58616E', fontSize: 12 }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  tick={{ fill: '#58616E', fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => (
                    <span className="text-sm text-[#58616E]">
                      {value === 'semMonitoramento' ? 'Sem Monitoramento' : 'Com Monitoramento'}
                    </span>
                  )}
                />
                <Line 
                  type="monotone" 
                  dataKey="semMonitoramento" 
                  stroke="#EF4444" 
                  strokeWidth={3}
                  dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  name="semMonitoramento"
                />
                <Line 
                  type="monotone" 
                  dataKey="comMonitoramento" 
                  stroke="#22C55E" 
                  strokeWidth={3}
                  dot={{ fill: '#22C55E', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  name="comMonitoramento"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 pt-6 border-t border-[#E4E7EC] flex items-center justify-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-[#58616E]">Sem monitoramento: deterioração gradual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-[#58616E]">Com monitoramento: estabilidade operacional</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}