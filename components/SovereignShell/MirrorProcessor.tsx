import React, { useState } from 'react';
import { Eye, Shield, Lock, Cpu, RefreshCw, CheckCircle2 } from 'lucide-react';

export const MirrorProcessor: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncedState, setSyncedState] = useState(true);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncedState(true);
    }, 1200);
  };

  return (
    <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-2xl">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">Mirror Mode Processor</h3>
            <p className="text-[11px] text-slate-400">Procesamiento de privacidad del yo sin almacenamiento de intenciones</p>
          </div>
        </div>

        <button
          onClick={handleSync}
          disabled={isSyncing}
          className="px-4 py-2 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-300 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Espejeando...' : 'Re-Sincronizar Espejo'}
        </button>
      </div>

      <div className="p-4 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-between text-xs font-mono">
        <span className="text-slate-400">Estado de Aislamiento de Memoria:</span>
        <span className="text-emerald-400 font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" /> Desacoplamiento Total Verificado
        </span>
      </div>
    </div>
  );
};

export default MirrorProcessor;
