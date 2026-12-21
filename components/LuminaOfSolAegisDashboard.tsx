import React, { useState } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const LuminaOfSolAegisDashboard: React.FC = () => {
  const [shieldActive, setShieldActive] = useState(true);
  const [threatLevel, setThreatLevel] = useState<'Minimal' | 'Detected' | 'Neutralized'>('Minimal');

  const toggleShield = () => {
    setShieldActive(!shieldActive);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-red-900/40 via-black to-slate-900/60 border border-red-500/30 rounded-[40px] p-8 backdrop-blur-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-500/20 rounded-xl">
                <Icon name="shield-check" className="w-6 h-6 text-red-500" />
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tighter">LuminaOfSol Aegis</h2>
            </div>
            <p className="text-red-400 text-xs font-mono uppercase tracking-[0.2em] mb-4">Mirror Protocol • Defensa Proactiva Cuántica</p>
          </div>
          <button 
            onClick={toggleShield}
            className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all ${shieldActive ? 'bg-red-500 text-white shadow-[0_0_20px_-5px_rgba(239,68,68,0.5)]' : 'bg-white/5 text-gray-500 border border-white/10'}`}
          >
            {shieldActive ? 'ESCUDO ACTIVO' : 'SISTEMA STANDBY'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Mirror Algorithm */}
        <div className="bg-black border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
           <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
           <Icon name="refresh_ccw" className="w-8 h-8 text-red-500 mb-4" />
           <h3 className="text-sm font-bold text-white mb-2">Algoritmo Espejo</h3>
           <p className="text-gray-500 text-[10px] leading-relaxed uppercase">Reflexión activa de payloads maliciosos hacia el origen. Neutralización sin persistencia.</p>
        </div>

        {/* Trojan Detection */}
        <div className="bg-black border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
           <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
           <Icon name="search" className="w-8 h-8 text-red-500 mb-4" />
           <h3 className="text-sm font-bold text-white mb-2">Análisis Heurístico</h3>
           <p className="text-gray-500 text-[10px] leading-relaxed uppercase">Detección de troyanos en entornos cuánticos híbridos. Escaneo de kernel activo.</p>
        </div>

        {/* Audio Inhibitor */}
        <div className="bg-black border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
           <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
           <Icon name="audio_spark" className="w-8 h-8 text-emerald-500 mb-4" />
           <h3 className="text-sm font-bold text-white mb-2">Inhibidor de Audio</h3>
           <p className="text-gray-500 text-[10px] leading-relaxed uppercase">Prevención física de activación de micrófonos. Privacidad del yo garantizada.</p>
        </div>

        {/* Global Telemetry */}
        <div className="bg-black border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
           <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
           <Icon name="globe" className="w-8 h-8 text-blue-500 mb-4" />
           <h3 className="text-sm font-bold text-white mb-2">Telemetría Global</h3>
           <p className="text-gray-500 text-[10px] leading-relaxed uppercase">Información táctica de amenazas en tiempo real. Orquestación K8s en nubes soberanas.</p>
        </div>
      </div>

      {/* Adversary Intelligence Status */}
      <div className="bg-white/5 border border-white/5 rounded-3xl p-6">
        <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Inteligencia Adversaria: Reporte en Tiempo Real</h3>
        <div className="flex items-center gap-6">
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-gray-400">INTEGRIDAD DEL KERNEL</span>
              <span className="text-emerald-500">100% SECURE</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-full" />
            </div>
          </div>
          <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl">
             <span className="text-[10px] font-black text-red-500 uppercase">Alertas: 0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuminaOfSolAegisDashboard;
