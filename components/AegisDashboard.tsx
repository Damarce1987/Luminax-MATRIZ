import React, { useState } from 'react';
import { Shield, Lock, Activity, Globe, Zap, Database, FileText, Sparkles, RefreshCw, Radar, ShieldAlert } from 'lucide-react';
import LuminaSovereigntyReportView from './LuminaSovereigntyReportView';
import LuminaxAegisEngine from './LuminaxAegisEngine';
import LuminaxShadowProtocol from './LuminaxShadowProtocol';

export const AegisDashboard: React.FC = () => {
  const [showReport, setShowReport] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'aegis-engine' | 'shadow-protocol' | 'overview'>('aegis-engine');

  return (
    <div className="app-container space-y-8 text-slate-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Shield className="w-10 h-10 text-emerald-400" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-mono">
              LuminaAegis Defensor Cuántico
            </h1>
            <p className="text-xs text-emerald-400/80 font-mono mt-1">
              Perímetro Criptográfico Post-Cuántico (PQC), Anti-MEV & Protocolo Shadow
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="btn-aegis-sovereignty-report"
            onClick={() => setShowReport(!showReport)}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 shrink-0"
          >
            <FileText className="w-4 h-4 text-black" />
            <span>{showReport ? 'Ocultar Reporte' : 'Reporte de Soberanía'}</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-2xl max-w-fit">
        <button
          onClick={() => setActiveSubTab('aegis-engine')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'aegis-engine'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Aegis Anti-MEV Engine</span>
        </button>

        <button
          onClick={() => setActiveSubTab('shadow-protocol')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'shadow-protocol'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Radar className="w-4 h-4" />
          <span>Luminax Shadow Protocol</span>
        </button>

        <button
          onClick={() => setActiveSubTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'overview'
              ? 'bg-white/15 text-white border border-white/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Visión General PQC</span>
        </button>
      </div>

      {showReport && (
        <div className="mb-8">
          <LuminaSovereigntyReportView embedded={true} onClose={() => setShowReport(false)} />
        </div>
      )}

      {/* Tab Content Display */}
      {activeSubTab === 'aegis-engine' && (
        <div className="pt-2">
          <LuminaxAegisEngine />
        </div>
      )}

      {activeSubTab === 'shadow-protocol' && (
        <div className="pt-2">
          <LuminaxShadowProtocol />
        </div>
      )}

      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatusCard title="Estado de Defensa PQC" status="ACTIVO" icon={Lock} color="emerald" />
            <StatusCard title="Nodos Cuánticos" status="OPERATIVOS" icon={Activity} color="indigo" />
            <StatusCard title="Perímetro de red" status="PROTEGIDO" icon={Globe} color="cyan" />
            <StatusCard title="Integridad Cognitiva" status="ESTABLE" icon={Database} color="violet" />
          </div>

          <div className="glass rounded-2xl p-8 border border-slate-700/50 space-y-4">
            <h2 className="text-xl font-semibold font-mono text-white">Visualización Geoespacial y Resiliencia TEE</h2>
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              Enclave de Computación Confidencial Intel SGX con Privacidad Diferencial Local (&epsilon; = 4.0) y canal directo Jito Block Engine.
            </p>
            <div className="h-64 flex items-center justify-center border border-dashed border-slate-700 rounded-xl bg-black/30">
              <p className="text-slate-400 font-mono text-xs text-center px-4">
                Red confidencial sincronizada · Monitoreo continuo mediante agentes Ojos del Ángel y Optimus Prime.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusCard = ({ title, status, icon: Icon, color }: any) => (
  <div className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-3">
    <div className={`flex items-center gap-2 text-${color}-400`}>
      <Icon className="w-5 h-5" />
      <span className="font-mono text-xs uppercase">{title}</span>
    </div>
    <div className="text-2xl font-bold font-mono text-white tabular-nums">{status}</div>
  </div>
);

export default AegisDashboard;
