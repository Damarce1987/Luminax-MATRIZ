import React from 'react';
import { Database, Lock, ShieldAlert, FileCode } from 'lucide-react';

export const IPVault: React.FC = () => {
  return (
    <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-xl space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl">
          <Database className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">Bóveda Inmutable de Propiedad Intelectual</h3>
          <p className="text-[11px] text-slate-400">Protección de patentes, clausulados y secreto industrial LuminaOfSol</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
          <span className="text-slate-400">Patente Quantum Ledger</span>
          <span className="text-amber-400 font-bold">LUM-2026-PAT-001</span>
        </div>
        <div className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
          <span className="text-slate-400">Clausulado de Secrecía</span>
          <span className="text-emerald-400 font-bold">FIRMADO (ZKP)</span>
        </div>
      </div>
    </div>
  );
};

export default IPVault;
