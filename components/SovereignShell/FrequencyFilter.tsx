import React, { useState } from 'react';
import { Activity, ShieldCheck, Zap } from 'lucide-react';

export const FrequencyFilter: React.FC = () => {
  const [frequency, setFrequency] = useState(432);
  const [filterActive, setFilterActive] = useState(true);

  return (
    <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">Filtro de Frecuencia Ético</h3>
            <p className="text-[11px] text-slate-400">Invisibilidad operativa y calibración de ruido en Solana</p>
          </div>
        </div>

        <button
          onClick={() => setFilterActive(!filterActive)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            filterActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
          }`}
        >
          {filterActive ? 'FILTRO ACTIVO' : 'FILTRO INACTIVO'}
        </button>
      </div>

      <div className="space-y-2 font-mono text-xs">
        <div className="flex justify-between text-slate-400">
          <span>Calibración Emisión (Hz):</span>
          <span className="text-purple-400 font-bold">{frequency} Hz</span>
        </div>
        <input
          type="range"
          min="100"
          max="800"
          value={frequency}
          onChange={(e) => setFrequency(Number(e.target.value))}
          className="w-full accent-purple-500"
        />
      </div>
    </div>
  );
};

export default FrequencyFilter;
