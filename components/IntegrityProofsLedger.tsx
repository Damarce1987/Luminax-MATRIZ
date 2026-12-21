import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  AlertTriangle,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Clock,
  RefreshCw,
  Search,
  Filter,
  Activity,
  Cpu,
  Lock,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  Database,
  Radio,
  FileCheck2
} from 'lucide-react';

export type StreamStatus = 'VALIDATED' | 'UNVERIFIED' | 'FLAGGED';

export interface IntegrityProofStream {
  id: string;
  streamName: string;
  sourceCategory: 'RWA_ORACLE' | 'RESERVE_CUSTODY' | 'SOLANA_ECN' | 'TREASURY_ESCROW' | 'COMPLIANCE_FEED';
  status: StreamStatus;
  confidenceScore: number;
  lastProofHash: string;
  verificationLatencyMs: number;
  timestamp: string;
  details: string;
  anomalyReason?: string;
  auditorEnclave: string;
}

export const IntegrityProofsLedger: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | StreamStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedStreamId, setSelectedStreamId] = useState<string | null>(null);

  const [streams, setStreams] = useState<IntegrityProofStream[]>([
    {
      id: 'PRF-8821',
      streamName: 'ANM Mineral Reserve Volumetric Telemetry (Title 865209)',
      sourceCategory: 'RWA_ORACLE',
      status: 'VALIDATED',
      confidenceScore: 99.8,
      lastProofHash: 'zk_snark_0x9a3e21ff04c',
      verificationLatencyMs: 0.42,
      timestamp: 'Just now',
      details: 'Cubication and geological spectroscopic density validated against physical vault deposit.',
      auditorEnclave: 'Wasm-SGX Enclave #01'
    },
    {
      id: 'PRF-8822',
      streamName: 'Solana High-Speed Settlement & Liquidity Channel ($LMNX)',
      sourceCategory: 'SOLANA_ECN',
      status: 'VALIDATED',
      confidenceScore: 99.4,
      lastProofHash: 'zk_snark_0x3f5c18ee902',
      verificationLatencyMs: 0.18,
      timestamp: '12s ago',
      details: 'Sub-second slot state confirmed with zero rollbacks and atomic settlement consensus.',
      auditorEnclave: 'Solana RPC Validator Hub'
    },
    {
      id: 'PRF-8823',
      streamName: 'Delaware Sovereign Trust Escrow Account Balance',
      sourceCategory: 'RESERVE_CUSTODY',
      status: 'VALIDATED',
      confidenceScore: 98.9,
      lastProofHash: 'zk_snark_0x7b22a01dd89',
      verificationLatencyMs: 0.65,
      timestamp: '45s ago',
      details: 'Bank escrow confirmation signed with corporate WebAuthn multi-sig key.',
      auditorEnclave: 'Delaware Custody Node'
    },
    {
      id: 'PRF-8824',
      streamName: 'Offshore Secondary Smelter Yield Estimate',
      sourceCategory: 'RWA_ORACLE',
      status: 'UNVERIFIED',
      confidenceScore: 74.2,
      lastProofHash: 'pending_0x00000000000',
      verificationLatencyMs: 1.85,
      timestamp: '1m ago',
      details: 'Awaiting secondary spectroscopic sensor calibration. Multi-oracle quorum at 2/3.',
      auditorEnclave: 'Pending Oracle Quorum'
    },
    {
      id: 'PRF-8825',
      streamName: 'DIAN Real-Time Tax Clearance Gateway (Sync v2.4)',
      sourceCategory: 'COMPLIANCE_FEED',
      status: 'UNVERIFIED',
      confidenceScore: 81.0,
      lastProofHash: 'pending_0x2c4e1a007bc',
      verificationLatencyMs: 2.10,
      timestamp: '2m ago',
      details: 'Batch reconciliation handshake in progress. Electronic invoice batch queue #401.',
      auditorEnclave: 'DIAN Secure Relay'
    },
    {
      id: 'PRF-8826',
      streamName: 'External Synthetic Commodity Price Index Feed',
      sourceCategory: 'TREASURY_ESCROW',
      status: 'FLAGGED',
      confidenceScore: 42.6,
      lastProofHash: 'flagged_0xee8821990fa',
      verificationLatencyMs: 4.80,
      timestamp: '3m ago',
      details: 'AI Engine detected a 14.8% statistical divergence against spot mineral benchmarks.',
      anomalyReason: 'Synthetic Drift / Data Feed Anomaly (AI Engine Outlier Filter triggered)',
      auditorEnclave: 'AI Sentinel Neural Filter'
    },
    {
      id: 'PRF-8827',
      streamName: 'Third-Party Unauthenticated Liquidity Pool Bridge',
      sourceCategory: 'SOLANA_ECN',
      status: 'FLAGGED',
      confidenceScore: 31.5,
      lastProofHash: 'flagged_0xcc19488a011',
      verificationLatencyMs: 5.20,
      timestamp: '5m ago',
      details: 'Signature verification mismatch: origin payload lacked valid ZKP proof of origin.',
      anomalyReason: 'Invalid Cryptographic Signature / Unregistered Relayer Node',
      auditorEnclave: 'Security Firewall Core'
    }
  ]);

  const validatedCount = streams.filter(s => s.status === 'VALIDATED').length;
  const unverifiedCount = streams.filter(s => s.status === 'UNVERIFIED').length;
  const flaggedCount = streams.filter(s => s.status === 'FLAGGED').length;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setStreams(prev =>
        prev.map(item => ({
          ...item,
          verificationLatencyMs: Number((Math.max(0.1, item.verificationLatencyMs + (Math.random() * 0.2 - 0.1))).toFixed(2)),
          timestamp: 'Just now'
        }))
      );
      setIsRefreshing(false);
    }, 600);
  };

  const filteredStreams = streams.filter(s => {
    const matchesFilter = filter === 'ALL' || s.status === filter;
    const matchesSearch =
      s.streamName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sourceCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div id="integrity-proofs-ledger" className="space-y-6">
      {/* Component Header & Stats Bar */}
      <div className="bg-slate-950 border border-emerald-500/20 rounded-[28px] p-6 backdrop-blur-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black text-emerald-400 uppercase tracking-[0.25em]">
                  Pruebas Criptográficas en Vivo
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[9px] font-mono font-bold uppercase">
                  Zero-Knowledge Proofs
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mt-0.5">
                Integrity Proofs & Stream Sentinel
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-2 active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
              <span>{isRefreshing ? 'Verificando...' : 'Re-verificar Streams'}</span>
            </button>
          </div>
        </div>

        {/* Real-time Status Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => setFilter(filter === 'VALIDATED' ? 'ALL' : 'VALIDATED')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              filter === 'VALIDATED'
                ? 'bg-emerald-500/15 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-900/60 border-emerald-500/20 hover:border-emerald-500/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-black uppercase text-emerald-300">Validados (ZKP)</span>
              </div>
              <span className="text-xl font-black font-mono text-emerald-400">{validatedCount}</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-2">
              Pruebas matemáticas verificadas con consenso criptográfico completo.
            </p>
          </button>

          <button
            onClick={() => setFilter(filter === 'UNVERIFIED' ? 'ALL' : 'UNVERIFIED')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              filter === 'UNVERIFIED'
                ? 'bg-amber-500/15 border-amber-500/50 shadow-lg shadow-amber-500/10'
                : 'bg-slate-900/60 border-amber-500/20 hover:border-amber-500/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-black uppercase text-amber-300">Sin Verificar</span>
              </div>
              <span className="text-xl font-black font-mono text-amber-400">{unverifiedCount}</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-2">
              Pendiente de quórum de oráculos o calibración de sensores espectroscópicos.
            </p>
          </button>

          <button
            onClick={() => setFilter(filter === 'FLAGGED' ? 'ALL' : 'FLAGGED')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              filter === 'FLAGGED'
                ? 'bg-rose-500/15 border-rose-500/50 shadow-lg shadow-rose-500/10'
                : 'bg-slate-900/60 border-rose-500/20 hover:border-rose-500/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-black uppercase text-rose-300">Marcados por IA</span>
              </div>
              <span className="text-xl font-black font-mono text-rose-400">{flaggedCount}</span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 mt-2">
              Anomalías de datos, desviación estadística o discrepancias de firma detectadas.
            </p>
          </button>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por ID, stream o categoría..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black/50 border border-white/10 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/5 font-mono text-xs w-full sm:w-auto justify-center">
            {(['ALL', 'VALIDATED', 'UNVERIFIED', 'FLAGGED'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-lg font-bold uppercase transition-all ${
                  filter === f
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f === 'ALL' ? 'Todos' : f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Proofs Streams List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredStreams.map(stream => {
            const isValidated = stream.status === 'VALIDATED';
            const isUnverified = stream.status === 'UNVERIFIED';
            const isFlagged = stream.status === 'FLAGGED';

            const statusColor = isValidated
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'
              : isUnverified
              ? 'border-amber-500/30 bg-amber-500/5 text-amber-400'
              : 'border-rose-500/30 bg-rose-500/5 text-rose-400';

            const badgeBg = isValidated
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : isUnverified
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/30';

            const StatusIcon = isValidated ? CheckCircle2 : isUnverified ? HelpCircle : AlertTriangle;

            return (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className={`p-5 rounded-2xl border transition-all ${statusColor} bg-slate-950/80 hover:border-white/20 space-y-3`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-xl mt-0.5 shrink-0 ${badgeBg} border`}>
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-black text-white">{stream.id}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/10 text-slate-400 uppercase font-bold">
                          {stream.sourceCategory}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">• {stream.timestamp}</span>
                      </div>
                      <h4 className="text-sm font-black text-white mt-1">{stream.streamName}</h4>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="text-right font-mono text-xs">
                      <div className="text-[10px] text-slate-500 uppercase">Confianza</div>
                      <div className={`font-black ${isValidated ? 'text-emerald-400' : isUnverified ? 'text-amber-400' : 'text-rose-400'}`}>
                        {stream.confidenceScore}%
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <div className="text-[10px] text-slate-500 uppercase">Latencia</div>
                      <div className="text-slate-300 font-bold">{stream.verificationLatencyMs} ms</div>
                    </div>

                    <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase border flex items-center gap-1.5 ${badgeBg}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{stream.status}</span>
                    </span>
                  </div>
                </div>

                {/* Proof Details and Hash Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 border-t border-white/5 text-xs font-mono">
                  <div className="md:col-span-2 p-2.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-bold block">Detalle de Auditoría</span>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{stream.details}</p>
                    {stream.anomalyReason && (
                      <div className="text-rose-400 font-bold text-[10px] pt-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Motivo de Alerta IA: {stream.anomalyReason}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-2.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-bold block">Hash de Prueba Criptográfica</span>
                    <div className="text-indigo-300 font-bold text-[11px] truncate">{stream.lastProofHash}</div>
                    <div className="text-[9px] text-slate-500 pt-0.5">Enclave: {stream.auditorEnclave}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredStreams.length === 0 && (
          <div className="p-8 text-center bg-slate-950/60 border border-white/10 rounded-2xl font-mono text-slate-400 text-xs">
            No se encontraron streams de prueba de integridad que coincidan con los filtros seleccionados.
          </div>
        )}
      </div>
    </div>
  );
};

export default IntegrityProofsLedger;
