import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Radio, Activity, Lock, Unlock, ShieldAlert } from 'lucide-react';

const FrequencyFilter: React.FC = () => {
  const [isActive, setIsActive] = useState(true);
  const [interferenceLevel, setInterferenceLevel] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setInterferenceLevel(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(0, Math.min(100, prev + delta));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Filtro de Frecuencia Ético</h3>
            <p className="text-[10px] text-slate-500 font-mono">Anti-Interference Cognitive Shield</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsActive(!isActive)}
          className={`p-2.5 rounded-xl border transition-all ${
            isActive 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
          }`}
        >
          {isActive ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
        </motion.button>
      </div>

      <div className="flex items-end justify-between gap-1 h-32 mb-6">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isActive ? [20, 60 + Math.random() * 40, 20] : [2, 10 + Math.random() * 100, 2],
              backgroundColor: isActive ? '#10b981' : '#f43f5e',
              opacity: isActive ? 0.6 : 0.3
            }}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.05 }}
            className="w-full rounded-t-sm"
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[8px] text-slate-500 font-mono font-bold uppercase">Interference</span>
            <ShieldAlert className={`w-3 h-3 ${interferenceLevel > 80 ? 'text-rose-500 animate-pulse' : 'text-slate-600'}`} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-white font-mono">{interferenceLevel}</span>
            <span className="text-[8px] text-slate-600 font-mono">dBm</span>
          </div>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[8px] text-slate-500 font-mono font-bold uppercase">Signal Quality</span>
            <Activity className="w-3 h-3 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-white font-mono">{isActive ? '98.4' : '12.2'}</span>
            <span className="text-[8px] text-slate-600 font-mono">%</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
        <span className="text-[8px] text-slate-500 font-mono font-bold uppercase tracking-widest">
          {isActive ? 'Shielding cognitive patterns from external algorithms' : 'Vulnerable to algorithmic interference'}
        </span>
      </div>
    </div>
  );
};

export default FrequencyFilter;
