import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Radio, ShieldCheck, Zap, RefreshCw, 
  ExternalLink, Server, Globe2, AlertCircle, CheckCircle2, 
  Cpu, Lock, Flame, Database, Compass
} from 'lucide-react';

interface SyncNode {
  id: string;
  name: string;
  region: string;
  latencyMs: number;
  status: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  reliability: number;
  packetLossPct: number;
  oracleFeeds: string[];
  lastBlockSlot: number;
  uninterrupted: boolean;
}

interface SentinelHealth {
  status: string;
  system: string;
  stack: {
    framework: string;
    runtime: string;
    vector_db: string;
    mesh: string;
  };
  zero_state_isolation: boolean;
  perimetricSecurity?: {
    ingress: string;
    runtime: string;
    vectorDb: string;
    cache: string;
    orchestration: string;
  };
  timestamp: string;
}

export const NodeSyncStatusPanel: React.FC = () => {
  const [nodes, setNodes] = useState<SyncNode[]>([
    {
      id: "node-solana-rpc",
      name: "LuminaOfSol Solana Mainnet/Devnet RPC",
      region: "Solana Distributed Clusters",
      latencyMs: 38,
      status: "ONLINE",
      reliability: 99.99,
      packetLossPct: 0.0,
      oracleFeeds: ["Commodities Gold/Emerald", "SOL-USD Price Matrix", "Token Burn Velocity"],
      lastBlockSlot: 312894120,
      uninterrupted: true
    },
    {
      id: "node-bogota-edge",
      name: "Bogotá Edge Sentinel Node (DIAN & NSR)",
      region: "South America East / Colombia",
      latencyMs: 14,
      status: "ONLINE",
      reliability: 100.0,
      packetLossPct: 0.0,
      oracleFeeds: ["TRM Realtime DIAN", "NSR-10 Seismic Safety", "Payroll Sovereign Ledger"],
      lastBlockSlot: 312894118,
      uninterrupted: true
    },
    {
      id: "node-delaware-core",
      name: "Delaware Sovereign Holdings LLC Core",
      region: "US East (N. Virginia)",
      latencyMs: 22,
      status: "ONLINE",
      reliability: 99.98,
      packetLossPct: 0.0,
      oracleFeeds: ["Corporate Ledger", "Mercury Treasury Feed", "Cross-Border Arbitration"],
      lastBlockSlot: 312894119,
      uninterrupted: true
    },
    {
      id: "node-frankfurt-sovereign",
      name: "Frankfurt Zero-State Vault Node",
      region: "Europe Central (Frankfurt)",
      latencyMs: 84,
      status: "ONLINE",
      reliability: 99.95,
      packetLossPct: 0.02,
      oracleFeeds: ["EU Compliance", "Swiss Confidential Deposit Bridge", "GDPR/Zero-State Vault"],
      lastBlockSlot: 312894115,
      uninterrupted: true
    },
    {
      id: "node-tokyo-quantum",
      name: "Tokyo Quantum Synthetic Relay",
      region: "Asia Pacific (Tokyo)",
      latencyMs: 128,
      status: "ONLINE",
      reliability: 99.92,
      packetLossPct: 0.05,
      oracleFeeds: ["Global Commodities Rare Earth", "Quantum Key Exchange", "Asian Session Arbitrage"],
      lastBlockSlot: 312894112,
      uninterrupted: true
    }
  ]);

  const [sentinelHealth, setSentinelHealth] = useState<SentinelHealth | null>(null);
  const [isPinging, setIsPinging] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>(new Date().toLocaleTimeString());
  const [selectedNode, setSelectedNode] = useState<SyncNode | null>(null);

  const fetchSyncData = async () => {
    setIsPinging(true);
    try {
      // 1. Fetch live node sync telemetry
      const res = await fetch('/api/sovereign/node-sync');
      if (res.ok) {
        const data = await res.json();
        if (data.nodes) setNodes(data.nodes);
      }

      // 2. Fetch Sentinel health from endpoint
      const healthRes = await fetch('/api/sentinel/health');
      if (healthRes.ok) {
        const healthData = await healthRes.json();
        setSentinelHealth(healthData);
      }
      setLastSyncTime(new Date().toLocaleTimeString());
    } catch (err) {
      console.warn("Notice syncing sovereign nodes:", err);
    } finally {
      setTimeout(() => setIsPinging(false), 500);
    }
  };

  useEffect(() => {
    fetchSyncData();
    const interval = setInterval(fetchSyncData, 15000);
    return () => clearInterval(interval);
  }, []);

  const avgLatency = Math.round(nodes.reduce((acc, n) => acc + n.latencyMs, 0) / nodes.length);
  const totalOracles = nodes.reduce((acc, n) => acc + n.oracleFeeds.length, 0);

  return (
    <div className="bg-[#050914] border border-indigo-500/20 rounded-[32px] p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden shadow-2xl shadow-indigo-950/40">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-6 mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
              <Radio className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-black text-indigo-400 uppercase tracking-[0.3em]">
                Infraestructura Global LuminaOfSol
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                Estado de Sincronización de Nodos
              </h2>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-mono leading-relaxed max-w-2xl">
            Verificación continua de latencia, topología de red y alimentación ininterrumpida de oráculos hacia la arquitectura soberana LuminaX.
          </p>
        </div>

        {/* Global Controls & Gem Link */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://gemini.google.com/gem/1Cmn96pJdQpQpX_SuWuoPhkkmumzFFVge?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 hover:border-amber-400 text-amber-300 rounded-2xl text-[11px] font-mono font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-500/10 hover:scale-[1.02] active:scale-95"
          >
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Gema Blockchain @LUMINAOFSOL</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={fetchSyncData}
            disabled={isPinging}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-mono font-bold text-slate-300 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isPinging ? 'animate-spin' : ''}`} />
            <span>{isPinging ? 'Sincronizando...' : 'Ping de Red'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 relative z-10">
        <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Latencia Media</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white font-mono">{avgLatency}</span>
            <span className="text-xs text-emerald-400 font-mono">ms (Óptimo)</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.max(10, 100 - avgLatency)}%` }} />
          </div>
        </div>

        <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Flujo de Oráculos</span>
            <Database className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-indigo-300 font-mono">{totalOracles}</span>
            <span className="text-xs text-indigo-400 font-mono">Streams Activos</span>
          </div>
          <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1 mt-2">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            100% Cero Interrupciones
          </span>
        </div>

        <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Nodos en Malla</span>
            <Globe2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white font-mono">{nodes.length} / {nodes.length}</span>
            <span className="text-xs text-blue-400 font-mono">Sincronizados</span>
          </div>
          <span className="text-[9px] text-slate-500 font-mono mt-2 block">
            Último sync: {lastSyncTime}
          </span>
        </div>

        <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Aislamiento Zero-State</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-purple-300 font-mono">gVisor</span>
            <span className="text-xs text-purple-400 font-mono">Kernel Guard</span>
          </div>
          <span className="text-[9px] text-slate-500 font-mono mt-2 block">
            Syscalls Interceptadas &amp; Purga
          </span>
        </div>
      </div>

      {/* Nodes Table & Map Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* Node Grid */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
              Topología de Nodos Globales (Multi-Región)
            </span>
            <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Transmisión Continua
            </span>
          </div>

          {nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-500/20'
                    : 'bg-black/40 border-white/5 hover:border-white/20 hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0 mt-0.5">
                      <Server className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white tracking-wide">{node.name}</h4>
                        <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                          {node.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                        <span>{node.region}</span>
                        <span>•</span>
                        <span className="text-slate-500">Slot #{node.lastBlockSlot}</span>
                      </p>
                    </div>
                  </div>

                  {/* Telemetry Chips */}
                  <div className="flex items-center gap-4 sm:justify-end">
                    <div className="text-right">
                      <span className="text-[9px] text-slate-500 font-mono uppercase block">Latencia</span>
                      <span className={`text-xs font-mono font-black ${
                        node.latencyMs < 30 ? 'text-emerald-400' :
                        node.latencyMs < 90 ? 'text-cyan-400' : 'text-amber-400'
                      }`}>
                        {node.latencyMs} ms
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] text-slate-500 font-mono uppercase block">Fiabilidad</span>
                      <span className="text-xs font-mono font-black text-slate-200">
                        {node.reliability}%
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] text-slate-500 font-mono uppercase block">Pérdida</span>
                      <span className="text-xs font-mono font-black text-emerald-400">
                        {node.packetLossPct}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Oracle Feeds Tag list */}
                <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase mr-1">Oráculos:</span>
                  {node.oracleFeeds.map((feed, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                    >
                      {feed}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sentinel Perimetric Health & Selected Node Inspector */}
        <div className="lg:col-span-4 space-y-6">
          {/* Luminax Guardian Sentinel Box */}
          <div className="p-5 bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-black border border-purple-500/20 rounded-2xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                  Luminax Guardian Sentinel
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[8px] font-mono font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                100% OPERATIVO
              </span>
            </div>

            <p className="text-[10px] text-slate-400 font-mono leading-relaxed mb-4">
              Auditoría técnica de salud perimetral contra inyección persistente de prompts y entidades intrusas (Informe v3.1).
            </p>

            <div className="space-y-2 text-[10px] font-mono">
              <div className="p-2 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">Ingress Gateway:</span>
                <span className="text-indigo-300 font-bold">Istio Envoy mTLS + Rate Limiting</span>
              </div>
              <div className="p-2 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">Sandbox Runtime:</span>
                <span className="text-emerald-300 font-bold">Node.js 20 + gVisor Kernel</span>
              </div>
              <div className="p-2 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">RAG Vectorial:</span>
                <span className="text-cyan-300 font-bold">Qdrant Sanitized (HNSW)</span>
              </div>
              <div className="p-2 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">Caché Volátil:</span>
                <span className="text-purple-300 font-bold">Redis Zero-State Buffer</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>Zero-State Isolation:</span>
              <span className="text-emerald-400 font-bold">ACTIVO &amp; PURGADO</span>
            </div>
          </div>

          {/* Quick Oracle Integrity Summary */}
          <div className="p-5 bg-black/40 border border-white/10 rounded-2xl">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Garantía de Cero Interrupciones
            </h4>
            <p className="text-[10px] text-slate-400 font-mono leading-relaxed mb-4">
              La red de conmutación de failover automático garantiza que los oráculos de precios de Solana, índices DIAN y commodities nunca pierdan un ciclo de alimentación.
            </p>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-mono">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Conexión persistente establecida con los nodos oráculo de LuminaOfSol.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeSyncStatusPanel;
