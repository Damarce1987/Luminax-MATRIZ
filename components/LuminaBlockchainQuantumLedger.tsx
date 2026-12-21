import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Cpu, 
  Shield, 
  Lock, 
  Activity, 
  Zap, 
  Link, 
  Layers, 
  Share2, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  Fingerprint
} from 'lucide-react';

export interface LedgerEntry {
  id: string;
  timestamp: string;
  type: 'BLOCKCHAIN' | 'QUANTUM';
  operation: string;
  status: 'PENDING' | 'VERIFIED' | 'COMMITTED';
  hash: string;
  securityLevel: number;
}

const LuminaBlockchainQuantumLedger: React.FC = () => {
  const [activeLedger, setActiveLedger] = useState<'blockchain' | 'quantum'>('quantum');
  const [entries, setEntries] = useState<LedgerEntry[]>([
    {
      id: 'TX-8842-B',
      timestamp: '2026-09-04 05:15:22',
      type: 'BLOCKCHAIN',
      operation: 'Public Asset Transfer',
      status: 'VERIFIED',
      hash: '0x7e...3f1a',
      securityLevel: 78
    },
    {
      id: 'TX-Q992-A',
      timestamp: '2026-09-04 05:22:10',
      type: 'QUANTUM',
      operation: 'Sovereign ID Validation',
      status: 'COMMITTED',
      hash: '0xQZ...99f2',
      securityLevel: 99.9
    },
    {
      id: 'TX-8843-B',
      timestamp: '2026-09-04 05:25:45',
      type: 'BLOCKCHAIN',
      operation: 'Legacy Smart Contract Execution',
      status: 'PENDING',
      hash: '0x8a...2e4d',
      securityLevel: 82
    }
  ]);

  const [isSyncing, setIsSyncing] = useState(false);

  const simulateNewEntry = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const newEntry: LedgerEntry = {
        id: `TX-${Math.floor(Math.random() * 9000 + 1000)}-${Math.random() > 0.5 ? 'Q' : 'B'}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        type: Math.random() > 0.3 ? 'QUANTUM' : 'BLOCKCHAIN',
        operation: Math.random() > 0.5 ? 'Asset Revaluation' : 'Cross-Chain Audit',
        status: 'VERIFIED',
        hash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(-4)}`,
        securityLevel: Math.random() > 0.5 ? 99.9 : 85.5
      };
      setEntries([newEntry, ...entries.slice(0, 4)]);
      setIsSyncing(false);
    }, 2000);
  };

  return (
    <div className="w-full bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-2xl flex flex-col md:flex-row h-[720px]">
      {/* Sidebar - Gemini Notebook Style */}
      <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-between">
        <div className="space-y-12">
          {/* Brand - Inspired by the uploaded image */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl" />
              <div className="relative flex items-center justify-center h-full">
                <div className="w-12 h-12 flex items-center justify-center">
                  {/* Custom SVG Curves inspired by Gemini Notebook logo */}
                  <svg viewBox="0 0 100 100" className="w-full h-full text-blue-600">
                    <path d="M20 50 C20 20, 80 20, 80 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                    <path d="M30 55 C30 35, 70 35, 70 55" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
                    <path d="M40 60 C40 50, 60 50, 60 60" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
                    <line x1="10" y1="50" x2="20" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.4" />
                    <line x1="80" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.4" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-black text-slate-900 tracking-tight leading-tight">LuminaX Ledgers</h2>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">Dual Integration Engine</p>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setActiveLedger('blockchain')}
              className={`w-full p-4 rounded-3xl flex items-center gap-4 transition-all ${
                activeLedger === 'blockchain' 
                  ? 'bg-white shadow-xl shadow-slate-200/50 border border-slate-100 text-blue-600' 
                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
              }`}
            >
              <Database className={`w-5 h-5 ${activeLedger === 'blockchain' ? 'text-blue-500' : 'text-slate-300'}`} />
              <div className="text-left">
                <span className="block text-xs font-black uppercase tracking-widest">Blockchain</span>
                <span className="text-[10px] opacity-70">Public & Legacy Ledger</span>
              </div>
            </button>

            <button
              onClick={() => setActiveLedger('quantum')}
              className={`w-full p-4 rounded-3xl flex items-center gap-4 transition-all ${
                activeLedger === 'quantum' 
                  ? 'bg-white shadow-xl shadow-slate-200/50 border border-slate-100 text-indigo-600' 
                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
              }`}
            >
              <Cpu className={`w-5 h-5 ${activeLedger === 'quantum' ? 'text-indigo-500' : 'text-slate-300'}`} />
              <div className="text-left">
                <span className="block text-xs font-black uppercase tracking-widest">Quantum</span>
                <span className="text-[10px] opacity-70">Sovereign ZKP Ledger</span>
              </div>
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-900 uppercase">Trust Status</p>
              <p className="text-[9px] text-emerald-600 font-mono">100% Immutable</p>
            </div>
          </div>
          <button 
            onClick={simulateNewEntry}
            disabled={isSyncing}
            className="w-full py-4 bg-slate-900 text-white rounded-3xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 shadow-2xl"
          >
            {isSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {isSyncing ? 'Syncing...' : 'Initiate Audit'}
          </button>
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-1 p-12 overflow-y-auto bg-white custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 mb-2">
              <Activity className="w-4 h-4 animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Real-Time Ledger Stream</span>
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
              {activeLedger === 'quantum' ? 'Quantum Persistence' : 'Blockchain Distribution'}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
              {activeLedger === 'quantum' 
                ? 'Monitoreo de la capa de persistencia soberana mediante pruebas de conocimiento cero (ZKP) y Hardware Security Modules (HSM).' 
                : 'Puente de compatibilidad con redes descentralizadas públicas para el registro de activos de baja sensibilidad y trazabilidad externa.'}
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-6 p-1 bg-slate-50 rounded-3xl border border-slate-100">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100/50">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Stability</p>
              <p className="text-2xl font-black text-slate-900 font-mono">99.98%</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100/50">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Entropy</p>
              <p className="text-2xl font-black text-blue-600 font-mono">0.02%</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100/50">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Latency</p>
              <p className="text-2xl font-black text-indigo-600 font-mono">1.2ms</p>
            </div>
          </div>

          {/* Ledger Stream */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Recent Transactions</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase">Live Sync</span>
              </div>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {entries.filter(e => activeLedger === 'quantum' ? e.type === 'QUANTUM' : e.type === 'BLOCKCHAIN').map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-slate-200 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${entry.type === 'QUANTUM' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
                          {entry.type === 'QUANTUM' ? <Fingerprint className="w-5 h-5" /> : <Link className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-900 uppercase tracking-wider">{entry.operation}</p>
                          <p className="text-[10px] font-mono text-slate-400">{entry.timestamp}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                        entry.status === 'COMMITTED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        entry.status === 'VERIFIED' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                        'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {entry.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100/50">
                        <p className="text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-tighter">Hash Validation</p>
                        <p className="text-[10px] font-mono text-slate-700 truncate">{entry.hash}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100/50">
                        <p className="text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-tighter">Integrity Score</p>
                        <p className={`text-[10px] font-mono font-bold ${entry.securityLevel > 99 ? 'text-indigo-600' : 'text-blue-600'}`}>{entry.securityLevel}%</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RefreshCw: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

export default LuminaBlockchainQuantumLedger;
