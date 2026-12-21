import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const NeuroLuminaNexusDashboard: React.FC = () => {
  const [resonance, setResonance] = useState(7.83); // Schumann resonance base
  const [bioState, setBioState] = useState<'Synchronized' | 'Calibrating'>('Synchronized');

  useEffect(() => {
    const interval = setInterval(() => {
      setResonance(prev => +(prev + (Math.random() * 0.2 - 0.1)).toFixed(2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-emerald-900/40 via-black to-blue-900/30 border border-emerald-500/20 rounded-[40px] p-8 backdrop-blur-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
            <Icon name="dna" className="w-32 h-32 text-emerald-400 animate-pulse" />
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-black text-white tracking-widest uppercase">NeuroLumina Nexus</h2>
          <p className="text-emerald-400/60 text-[8px] font-mono uppercase tracking-[0.3em]">Synapse • Bio-Feedback Logic</p>
          <div className="mt-4 flex gap-2">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[8px] font-bold uppercase border border-emerald-500/20">Active</span>
            <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-[8px] font-bold uppercase border border-blue-500/20">Ecological Sync</span>
          </div>
          <p className="text-gray-400 text-xs mt-6 max-w-xl leading-relaxed">Unificando la inteligencia micelial y el despertar consciente mediante la arquitectura LuminaOfSol de alta fidelidad. Resolución de conflictos mediante bio-retroalimentación ética.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Resonance Monitor */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4">
          <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest text-center">Resonancia Schumann</h3>
          <div className="text-5xl font-bold text-white tabular-nums">{resonance} <span className="text-sm text-emerald-500 font-normal">Hz</span></div>
          <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-emerald-500"
              animate={{ width: `${(resonance / 10) * 100}%` }}
              transition={{ duration: 1.5 }}
            />
          </div>
          <p className="text-[10px] text-emerald-500 font-mono italic">Sincronización Biosférica: ACTIVA</p>
        </div>

        {/* Micelial Interface */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
           <h3 className="text-xs font-bold text-white mb-4 flex items-center gap-2">
             <Icon name="network" className="w-4 h-4 text-emerald-400" />
             Red Micelial
           </h3>
           <div className="space-y-3">
             <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 border-b border-white/5 pb-2">
               <span>Nodo Amazonía (CO)</span>
               <span className="text-emerald-400">ONLINE</span>
             </div>
             <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 border-b border-white/5 pb-2">
               <span>Sensor Suelo 7A</span>
               <span className="text-emerald-400">98% SYNC</span>
             </div>
             <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
               <span>Filtro de Frecuencia</span>
               <span className="text-blue-400">ACTIVE</span>
             </div>
           </div>
        </div>

        {/* Human Legacy Node */}
        <div className="bg-emerald-500 text-black rounded-3xl p-6 flex flex-col justify-between">
           <div>
             <h3 className="text-sm font-black uppercase tracking-tighter mb-1">Human Legacy Node</h3>
             <p className="text-[10px] font-bold opacity-70 leading-tight uppercase">Archivo de Sabiduría Consciente Descentralizado (IPFS)</p>
           </div>
           <button className="bg-black text-white text-[10px] font-bold py-2 px-4 rounded-full mt-4 hover:scale-105 transition-transform uppercase tracking-widest">
             Acceder al Archivo
           </button>
        </div>
      </div>
    </div>
  );
};

export default NeuroLuminaNexusDashboard;
