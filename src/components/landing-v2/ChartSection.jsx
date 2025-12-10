import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, Shield } from 'lucide-react';
import GlassCard from './GlassCard';

const data = [
  { month: 'Jan', sem: 100, com: 100 },
  { month: 'Fev', sem: 92, com: 98 },
  { month: 'Mar', sem: 78, com: 96 },
  { month: 'Abr', sem: 65, com: 95 },
  { month: 'Mai', sem: 52, com: 97 },
  { month: 'Jun', sem: 45, com: 98 },
  { month: 'Jul', sem: 38, com: 96 },
  { month: 'Ago', sem: 30, com: 97 },
  { month: 'Set', sem: 25, com: 98 },
  { month: 'Out', sem: 22, com: 99 },
  { month: 'Nov', sem: 18, com: 98 },
  { month: 'Dez', sem: 15, com: 99 },
];

const stats = [
  { icon: TrendingDown, value: '-85%', label: 'Sem Monitoramento', color: 'text-red-400', bgColor: 'from-red-500/20 to-red-500/5' },
  { icon: Shield, value: '99%', label: 'Com Monitoramento', color: 'text-green-400', bgColor: 'from-green-500/20 to-green-500/5' },
  { icon: AlertTriangle, value: '6.5x', label: 'Riscos Evitados', color: 'text-amber-400', bgColor: 'from-amber-500/20 to-amber-500/5' },
  { icon: TrendingUp, value: '340%', label: 'ROI Médio', color: 'text-[#00A8FF]', bgColor: 'from-[#00A8FF]/20 to-[#00A8FF]/5' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0A0F1C]/95 backdrop-blur-xl p-4 rounded-xl border border-white/10 shadow-2xl">
        <p className="font-semibold text-white mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name === 'sem' ? 'Sem Monitoramento' : 'Com Monitoramento'}: {entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ChartSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [animatedData, setAnimatedData] = useState([]);

  useEffect(() => {
    if (isInView) {
      data.forEach((point, index) => {
        setTimeout(() => {
          setAnimatedData(prev => [...prev, point]);
        }, index * 100);
      });
    }
  }, [isInView]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Impacto do Monitoramento
          </h2>
          <p className="text-xl text-[#C7D0E0]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Comparativo de segurança operacional ao longo de 12 meses
          </p>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className={`p-6 bg-gradient-to-br ${stat.bgColor}`} hover3D>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <span className="text-sm text-white/60">{stat.label}</span>
                  </div>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassCard className="p-8">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={animatedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="lineGradientRed" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient id="lineGradientGreen" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={1} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="month" 
                    stroke="rgba(255,255,255,0.3)"
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.3)"
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                    tickFormatter={(value) => `${value}%`}
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="sem" 
                    stroke="url(#lineGradientRed)"
                    strokeWidth={3}
                    dot={{ fill: '#EF4444', strokeWidth: 0, r: 4, filter: 'url(#glow)' }}
                    activeDot={{ r: 6, strokeWidth: 0, filter: 'url(#glow)' }}
                    name="sem"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="com" 
                    stroke="url(#lineGradientGreen)"
                    strokeWidth={3}
                    dot={{ fill: '#22C55E', strokeWidth: 0, r: 4, filter: 'url(#glow)' }}
                    activeDot={{ r: 6, strokeWidth: 0, filter: 'url(#glow)' }}
                    name="com"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-3 h-3 rounded-full bg-red-500"
                  animate={{ boxShadow: ['0 0 10px #EF4444', '0 0 20px #EF4444', '0 0 10px #EF4444'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm text-white/60">Sem monitoramento</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-3 h-3 rounded-full bg-green-500"
                  animate={{ boxShadow: ['0 0 10px #22C55E', '0 0 20px #22C55E', '0 0 10px #22C55E'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm text-white/60">Com monitoramento</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}