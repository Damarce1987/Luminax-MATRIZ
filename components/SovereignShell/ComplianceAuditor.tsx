import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, ShieldCheck, AlertTriangle, Play, CheckCircle, XCircle, RefreshCw, Lock } from 'lucide-react';

interface TradeProposal {
  id: string;
  asset: string;
  action: 'BUY' | 'SELL';
  amount: number;
  aiConfidence: number;
  ethicalScore: number;
  status: 'PENDING_AUDIT' | 'APPROVED' | 'BLOCKED_ETHICS_VIOLATION' | 'WARNING';
  reason: string;
}

export const ComplianceAuditor: React.FC = () => {
  const [proposals, setProposals] = useState<TradeProposal[]>([
    { id: 'TP-901', asset: 'NASDAQ:AAPL', action: 'BUY', amount: 15000, aiConfidence: 94.2, ethicalScore: 98.5, status: 'APPROVED', reason: 'Complies with ZKP privacy and low volatility thresholds.' },
    { id: 'TP-902', asset: 'NYSE:MSFT', action: 'SELL', amount: 42000, aiConfidence: 81.0, ethicalScore: 72.1, status: 'WARNING', reason: 'High concentration volume warning under professional AI governance rule #4.' },
    { id: 'TP-903', asset: 'BVC:ECOPETROL', action: 'BUY', amount: 8500, aiConfidence: 89.5, ethicalScore: 99.0, status: 'APPROVED', reason: 'Fully aligned with regional fiscal guidelines and Habeas Data.' },
  ]);

  const [isRunningAudit, setIsRunningAudit] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<TradeProposal | null>(null);

  const runNewSimulation = () => {
    setIsRunningAudit(true);
    setTimeout(() => {
      const assets = ['NASDAQ:NVDA', 'NYSE:TSLA', 'INDEX:SPX', 'NASDAQ:AMZN'];
      const actions: ('BUY' | 'SELL')[] = ['BUY', 'SELL'];
      const randomAsset = assets[Math.floor(Math.random() * assets.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const randomAmount = Math.floor(Math.random() * 50000) + 5000;
      const confidence = Number((Math.random() * 20 + 75).toFixed(1));
      const ethical = Number((Math.random() * 30 + 70).toFixed(1));

      let status: TradeProposal['status'] = 'APPROVED';
      let reason = 'AI operations verified against professional compliance guidelines.';

      if (ethical < 80) {
        status = 'BLOCKED_ETHICS_VIOLATION';
        reason = 'Blocked by AI Ethics Sentinel: Volatility anomaly exceeds permitted risk profile.';
      } else if (ethical < 90) {
        status = 'WARNING';
        reason = 'Preventive Alert: Requires manual Sovereign Node authorization before execution.';
      }

      const newProp: TradeProposal = {
        id: `TP-${Math.floor(Math.random() * 900) + 100}`,
        asset: randomAsset,
        action: randomAction,
        amount: randomAmount,
        aiConfidence: confidence,
        ethicalScore: ethical,
        status,
        reason
      };

      setProposals(prev => [newProp, ...prev.slice(0, 5)]);
      setIsRunningAudit(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Compliance Auditor & AI Ethics Sentinel</h3>
            <p className="text-[10px] text-slate-500 font-mono">Análisis en tiempo real de operaciones bursátiles sugeridas por IA</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runNewSimulation}
            disabled={isRunningAudit}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRunningAudit ? 'animate-spin' : ''}`} />
            {isRunningAudit ? 'Auditando...' : 'Simular Operación IA'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Compliance Status</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-black text-white font-mono">Activo & Monitoreando</span>
          </div>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Reglas Profesionales IA</span>
          <div className="text-xs font-black text-indigo-400 font-mono mt-1">12 Estándares Enforzados</div>
        </div>
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Habeas Data & ZKP</span>
          <div className="text-xs font-black text-emerald-400 font-mono mt-1">Protección Verificada</div>
        </div>
      </div>

      <div className="space-y-3">
        {proposals.map((prop) => (
          <div 
            key={prop.id} 
            className={`p-4 rounded-2xl border transition-all ${
              prop.status === 'APPROVED' ? 'bg-emerald-500/5 border-emerald-500/20' :
              prop.status === 'WARNING' ? 'bg-amber-500/5 border-amber-500/20' :
              'bg-rose-500/5 border-rose-500/20'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl shrink-0 ${
                  prop.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' :
                  prop.status === 'WARNING' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-rose-500/20 text-rose-400'
                }`}>
                  {prop.status === 'APPROVED' ? <CheckCircle className="w-5 h-5" /> :
                   prop.status === 'WARNING' ? <AlertTriangle className="w-5 h-5" /> :
                   <XCircle className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400">{prop.id}</span>
                    <span className="text-xs font-black text-white font-mono">{prop.asset}</span>
                    <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded ${
                      prop.action === 'BUY' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>{prop.action}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{prop.reason}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 justify-between md:justify-end">
                <div className="text-right">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Volumen</span>
                  <span className="text-xs font-black font-mono text-white">${prop.amount.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Ética Score</span>
                  <span className={`text-xs font-black font-mono ${prop.ethicalScore >= 90 ? 'text-emerald-400' : prop.ethicalScore >= 80 ? 'text-amber-400' : 'text-rose-400'}`}>
                    {prop.ethicalScore}%
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Estado</span>
                  <span className={`text-[9px] font-mono font-bold uppercase px-2 py-1 rounded border ${
                    prop.status === 'APPROVED' ? 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10' :
                    prop.status === 'WARNING' ? 'border-amber-500/30 text-amber-300 bg-amber-500/10' :
                    'border-rose-500/30 text-rose-300 bg-rose-500/10'
                  }`}>
                    {prop.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComplianceAuditor;
