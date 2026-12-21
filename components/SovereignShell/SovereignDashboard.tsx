import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Network, Cpu, LayoutGrid, Eye, Search, AlertTriangle, UserCheck, Lock, FileText, Sparkles } from 'lucide-react';
import MirrorProcessor from './MirrorProcessor';
import FrequencyFilter from './FrequencyFilter';
import IPVault from './IPVault';
import CognitiveResilienceScore from './CognitiveResilienceScore';
import StrategicBusinessMasterHub from './StrategicBusinessMasterHub';
import LuminaSovereigntyReportView from '../LuminaSovereigntyReportView';
import NodeSyncStatusPanel from './NodeSyncStatusPanel';
import SovereignForeignInvestmentAndUsaLlcmWidget from './SovereignForeignInvestmentAndUsaLlcmWidget';
import SovereignActasRegistryWidget from './SovereignActasRegistryWidget';

interface AuditLogEntry {
  time: string;
  event: string;
  type: string;
  hash?: string;
}

const SovereignDashboard: React.FC = () => {
  const [showSovereigntyModal, setShowSovereigntyModal] = useState<boolean>(false);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    { time: '03:01:44', event: 'External Telemetry Intercepted', type: 'BLOCKED' },
    { time: '02:55:12', event: 'Encrypted Handshake Validated', type: 'SECURE' },
    { time: '02:40:05', event: 'Unidentified Signal Filtered', type: 'FILTERED' },
  ]);

  const handleResilienceDrop = (drop: { score: number; timestamp: string; hash: string }) => {
    const newEntry: AuditLogEntry = {
      time: drop.timestamp,
      event: `Cognitive Resilience Drop (${drop.score}%) [SQLCipher Encrypted]`,
      type: 'SQLC_ENC',
      hash: drop.hash
    };
    setAuditLogs(prev => [newEntry, ...prev].slice(0, 7));
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans selection:bg-indigo-500/30">
      {/* Sovereign Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shadow-2xl shadow-indigo-500/10">
                <Shield className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="h-8 w-px bg-white/10" />
              <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-[0.4em]">LuminaX Sovereign Shell</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">
              Arquitectura de Blindaje Cognitivo
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl font-medium leading-relaxed">
              Sistema de orquestación de privacidad soberana y ejecución de señales volátiles para el ecosistema distribuido LuminaX.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <button
              id="btn-sovereign-report-header"
              onClick={() => setShowSovereigntyModal(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              <FileText className="w-4 h-4 text-black" />
              Generar Reporte de Soberanía
            </button>

            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Sovereign Identity Active</span>
              </div>
              <span className="text-[9px] text-slate-600 font-mono uppercase">User ID: JC_1042422227_S</span>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center p-0.5">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Global Stats / Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Privacy Mesh', value: 'Active', icon: Network, color: 'text-indigo-400' },
            { label: 'Mirror Mode', value: 'Isolated', icon: Eye, color: 'text-purple-400' },
            { label: 'Network Audit', value: 'Safe', icon: Search, color: 'text-emerald-400' },
            { label: 'Cognitive Load', value: 'Optimized', icon: Cpu, color: 'text-amber-400' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 bg-white/5 border border-white/5 rounded-3xl group hover:bg-white/10 transition-all">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <LayoutGrid className="w-3.5 h-3.5 text-slate-600" />
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-xl font-black text-white uppercase tracking-tight">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Estado de Sincronización de Nodos con LuminaOfSol e Infraestructura Global de Oráculos */}
        <div className="mb-12 space-y-8">
          <NodeSyncStatusPanel />
          <SovereignForeignInvestmentAndUsaLlcmWidget />
          <SovereignActasRegistryWidget />
        </div>

        {/* Main Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <CognitiveResilienceScore onResilienceDrop={handleResilienceDrop} />
            <MirrorProcessor />
            <IPVault />
          </div>
          <div className="lg:col-span-4 space-y-8">
            <FrequencyFilter />
            
            {/* Real-time Audit Alert Log */}
            <div className="bg-slate-900/40 border border-rose-500/10 rounded-3xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <h3 className="text-sm font-black text-white uppercase tracking-widest">Network Audit Logs</h3>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                  <Lock className="w-2.5 h-2.5 text-indigo-400" />
                  <span className="text-[7px] font-mono text-indigo-300 uppercase tracking-widest">SQLCipher</span>
                </div>
              </div>
              <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
                {auditLogs.map((log, index) => (
                  <div key={index} className="flex flex-col gap-1 p-2.5 bg-white/5 border border-white/5 rounded-xl">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[9px] text-slate-500 font-mono">{log.time}</p>
                        <p className="text-[10px] text-white font-medium uppercase tracking-tight">{log.event}</p>
                      </div>
                      <span className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded border shrink-0 ${
                        log.type === 'SECURE' ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5' :
                        log.type === 'SQLC_ENC' ? 'border-indigo-500/20 text-indigo-400 bg-indigo-500/5' :
                        'border-rose-500/20 text-rose-400 bg-rose-500/5'
                      }`}>
                        {log.type}
                      </span>
                    </div>
                    {log.hash && (
                      <div className="text-[8px] font-mono text-slate-500 bg-black/40 px-2 py-1 rounded border border-white/5 truncate">
                        Hash: {log.hash}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <motion.button
                whileHover={{ x: 5 }}
                className="mt-6 flex items-center gap-2 text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                View Full Audit History →
              </motion.button>
            </div>
          </div>
        </div>

        {/* Strategic Business, Trading, DIAN & Ethics Master Hub */}
        <div className="mt-12">
          <StrategicBusinessMasterHub />
        </div>

        {/* Sovereign Footer */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest font-black">LuminaX Sovereign Core v2.4.0</span>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Mirror Mode Protocol: ACTIVE</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-slate-600 uppercase">Architecture: Sovereign Mesh Mesh Topology</span>
            <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-[8px] font-mono text-slate-400 uppercase font-black">Zero-Knowledge Certified</span>
            </div>
          </div>
        </div>

        {/* Sovereignty Report Modal */}
        <AnimatePresence>
          {showSovereigntyModal && (
            <LuminaSovereigntyReportView 
              isOpen={showSovereigntyModal} 
              onClose={() => setShowSovereigntyModal(false)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SovereignDashboard;
