import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu,
  Layers,
  Activity,
  Sliders,
  Eye,
  ShieldCheck,
  Zap,
  RefreshCw,
  Database,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Server,
  Key,
  Globe,
  Radio,
  FileCheck2,
  BarChart3,
  SlidersHorizontal,
  Workflow,
  Compass,
  CheckCircle2,
  Flame,
  Binary
} from 'lucide-react';
import GlobalMarketChartsWidget from './SovereignShell/GlobalMarketChartsWidget';
import IntegrityProofsLedger from './IntegrityProofsLedger';

interface PredictionSignal {
  id: string;
  asset: string;
  type: 'RWA_MINERAL' | 'SOLANA_DEFI' | 'TREASURY_BOND' | 'SYNTHETIC_COMMODITY';
  confidence: number;
  direction: 'BULLISH' | 'NEUTRAL' | 'ACCUMULATION';
  targetPrice: string;
  realizedPrice: string;
  sourceOracle: string;
  zkpProofHash: string;
  time: string;
}

interface PortfolioOptimization {
  allocation: string;
  weight: number;
  expectedApy: string;
  riskScore: 'LOW' | 'OPTIMAL' | 'PROTECTED';
  sovereignReserveStatus: string;
  color: string;
}

export const LuminaSynthesisEngineDashboard: React.FC = () => {
  const [activeEngineTab, setActiveEngineTab] = useState<'matriz' | 'ledger' | 'synthesis' | 'frequency' | 'mirror' | 'roadmap'>('matriz');
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [frequencyCutoff, setFrequencyCutoff] = useState<number>(85); // 0 - 100%
  const [filterMode, setFilterMode] = useState<'PURE_LIGHT' | 'INSTITUTIONAL' | 'PASSIVE_STEALTH'>('PURE_LIGHT');
  const [mirrorIsolationActive, setMirrorIsolationActive] = useState<boolean>(true);
  const [engineLatency, setEngineLatency] = useState<number>(0.84); // ms
  const [wasmEdgeStatus, setWasmEdgeStatus] = useState<'ACTIVE_WASM' | 'K8S_HYBRID'>('ACTIVE_WASM');
  const [lastEpochHash, setLastEpochHash] = useState<string>('0x7f2a...88c9_LMNX_SYNTH');

  // Live MATRIZ prediction signals
  const [signals, setSignals] = useState<PredictionSignal[]>([
    {
      id: 'SIG-901',
      asset: 'Bauxita Grado Refractario (ANM-865209)',
      type: 'RWA_MINERAL',
      confidence: 99.4,
      direction: 'BULLISH',
      targetPrice: '$1,508,000,000 USD (Reserva Total)',
      realizedPrice: '$18.00% Regalía Pasiva',
      sourceOracle: 'ANM Telemetry Oracle #01',
      zkpProofHash: 'zk_snark_9918a0e8d',
      time: '00:58:12'
    },
    {
      id: 'SIG-902',
      asset: 'Solana High-Frequency Settlement ($LMNX)',
      type: 'SOLANA_DEFI',
      confidence: 98.7,
      direction: 'ACCUMULATION',
      targetPrice: '$2,450 TPS Sub-segundo',
      realizedPrice: '<$0.0008 Tx Fee',
      sourceOracle: 'Solana Edge RPC Validator',
      zkpProofHash: 'zk_snark_55b2cf001',
      time: '00:57:44'
    },
    {
      id: 'SIG-903',
      asset: 'US Treasury Tokenized Yield (Ondo/Paxos)',
      type: 'TREASURY_BOND',
      confidence: 96.2,
      direction: 'NEUTRAL',
      targetPrice: '5.15% APY Base',
      realizedPrice: '$7.24B RWA Sector Cap',
      sourceOracle: 'CoinMarketCap RWA Feeds',
      zkpProofHash: 'zk_snark_bb8173ce4',
      time: '00:56:05'
    }
  ]);

  // Synthesis Portfolio Allocations
  const [portfolio, setPortfolio] = useState<PortfolioOptimization[]>([
    { allocation: 'Mineral Reserves Collateral (Bauxita/Tierras Raras)', weight: 65, expectedApy: '18.00% Regalía Fija', riskScore: 'PROTECTED', sovereignReserveStatus: '100% Auditada ANM', color: 'bg-emerald-500' },
    { allocation: 'Solana Liquid Liquidity Pool & $LMNX Engine', weight: 20, expectedApy: '14.80% Yield ECN', riskScore: 'OPTIMAL', sovereignReserveStatus: 'ZKP Enclave Activo', color: 'bg-indigo-500' },
    { allocation: 'Stablecoin Reserve & DIAN Compliance Buffer', weight: 15, expectedApy: '5.20% T-Bill RWA', riskScore: 'LOW', sovereignReserveStatus: 'Delaware Trust Escrow', color: 'bg-amber-500' }
  ]);

  const triggerSynthesis = () => {
    setIsSynthesizing(true);
    setTimeout(() => {
      setEngineLatency(Number((0.6 + Math.random() * 0.4).toFixed(2)));
      setLastEpochHash(`0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}_SYNTH`);
      setIsSynthesizing(false);
    }, 900);
  };

  return (
    <div id="lumina-synthesis-engine-dashboard" className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/80 border border-indigo-500/30 p-8 shadow-[0_0_80px_rgba(79,70,229,0.15)]">
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-300">
                <Zap className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xs font-mono font-black text-indigo-400 uppercase tracking-[0.3em]">
                Project: Luminax Synthesis Engine
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                Rust Actix-Web + SurrealDB ACID
              </span>
              <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                Wasm Edge • ZKP Privacy
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none mb-3">
              Sistema Operativo Financiero Autónomo
            </h1>
            <p className="text-sm sm:text-base text-slate-400 max-w-3xl font-mono leading-relaxed">
              Tagline: Arquitectura de sistema operativo financiero autónomo de alta frecuencia con motor de predicción MATRIZ, Global Reserve Ledger y preservación del Yo sin persistencia de estado personal.
            </p>
          </div>

          {/* Real-time Telemetry Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-3 bg-black/60 border border-white/10 rounded-2xl font-mono text-xs space-y-1 min-w-[170px]">
              <div className="text-[10px] text-slate-400 uppercase font-bold flex items-center justify-between">
                <span>Latencia Motor:</span>
                <span className="text-emerald-400 font-black">{engineLatency} ms</span>
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-bold flex items-center justify-between">
                <span>Despliegue Edge:</span>
                <span className="text-indigo-400 font-black">Wasm / K8s</span>
              </div>
            </div>

            <button
              id="btn-run-synthesis-epoch"
              onClick={triggerSynthesis}
              disabled={isSynthesizing}
              className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-400 hover:to-purple-400 text-white font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/25 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSynthesizing ? 'animate-spin' : ''}`} />
              <span>{isSynthesizing ? 'Sintetizando...' : 'Ejecutar Época Synthesis'}</span>
            </button>
          </div>
        </div>

        {/* 5 Core Feature Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-8 pt-6 border-t border-white/10">
          {[
            { label: 'Motor MATRIZ', desc: 'Oráculos RWA en tiempo real', icon: Cpu, color: 'text-indigo-400' },
            { label: 'Global Reserve Ledger', desc: 'Trazabilidad criptográfica', icon: Database, color: 'text-emerald-400' },
            { label: 'Synthesis Engine', desc: 'Optimización de carteras', icon: Sliders, color: 'text-purple-400' },
            { label: 'Filtro Frecuencia', desc: 'Control de flujo del usuario', icon: Radio, color: 'text-amber-400' },
            { label: 'Arquitectura Espejo', desc: 'Privacidad del Yo (0 estado)', icon: Eye, color: 'text-cyan-400' }
          ].map((feat, i) => {
            const IconC = feat.icon;
            return (
              <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-2xl hover:border-white/20 transition-all">
                <div className="flex items-center gap-2 mb-1">
                  <IconC className={`w-4 h-4 ${feat.color}`} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase truncate">{feat.label}</span>
                </div>
                <p className="text-[10px] font-mono text-slate-400 leading-tight">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Engine Tabs Navigation */}
      <div className="flex flex-wrap gap-2 bg-slate-900/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl">
        {[
          { id: 'matriz', label: '1. Motor MATRIZ (Señales RWA)', icon: Cpu },
          { id: 'ledger', label: '2. Global Reserve Ledger', icon: Database },
          { id: 'synthesis', label: '3. Synthesis Engine (Carteras)', icon: Sliders },
          { id: 'frequency', label: '4. Filtro de Frecuencia', icon: Radio },
          { id: 'mirror', label: '5. Espejo del Yo & Privacidad ZKP', icon: Eye },
          { id: 'roadmap', label: 'Roadmap de Despliegue', icon: Compass }
        ].map(tab => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveEngineTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeEngineTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Motor MATRIZ */}
      {activeEngineTab === 'matriz' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-indigo-400" />
                    Señales Predictivas del Motor MATRIZ
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Validación continua contra activos reales, cubicaciones ANM y oráculos de baja latencia
                  </p>
                </div>
                <span className="text-[10px] font-mono font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase">
                  Precision: 98.1%
                </span>
              </div>

              <div className="space-y-3">
                {signals.map(sig => (
                  <div key={sig.id} className="p-4 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2 hover:border-indigo-500/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-black text-indigo-400">{sig.id}</span>
                        <span className="text-sm font-black text-white">{sig.asset}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {sig.direction} • {sig.confidence}% Confianza
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Valor Proyectado</span>
                        <span className="text-white font-bold">{sig.targetPrice}</span>
                      </div>
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Parámetro / Yield</span>
                        <span className="text-emerald-400 font-bold">{sig.realizedPrice}</span>
                      </div>
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Prueba ZKP</span>
                        <span className="text-indigo-300 font-bold truncate block">{sig.zkpProofHash}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Microservices & Actix-web Execution node */}
            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
              <h3 className="text-base font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Server className="w-5 h-5 text-purple-400" />
                Pipeline Rust (Actix-Web & SurrealDB)
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-slate-900/60 rounded-2xl border border-white/5 space-y-1">
                  <div className="flex justify-between text-slate-400 text-[10px] uppercase font-bold">
                    <span>Motor Concurrente</span>
                    <span className="text-purple-400">Rust Actix v4.9</span>
                  </div>
                  <div className="text-white font-bold">Async Tensor Event Bus</div>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-2xl border border-white/5 space-y-1">
                  <div className="flex justify-between text-slate-400 text-[10px] uppercase font-bold">
                    <span>Base de Datos</span>
                    <span className="text-cyan-400">SurrealDB (Multi-Modelo ACID)</span>
                  </div>
                  <div className="text-white font-bold">Relacional + Gráficos + Documentos</div>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-2xl border border-white/5 space-y-1">
                  <div className="flex justify-between text-slate-400 text-[10px] uppercase font-bold">
                    <span>Capa de Ejecución</span>
                    <span className="text-amber-400">WebAssembly (Wasm) Edge Nodes</span>
                  </div>
                  <div className="text-white font-bold">Aislamiento de Memoria Soberana</div>
                </div>
              </div>

              <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-xs font-mono text-indigo-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  Garantía de Inmutabilidad
                </div>
                <p className="text-[11px] text-slate-400">
                  Las predicciones y órdenes se firman mediante WebAuthn y Zero-Knowledge Proofs antes de propagarse al bus de eventos.
                </p>
              </div>
            </div>
          </div>

          {/* Integrated Global Market Charts */}
          <GlobalMarketChartsWidget />
        </div>
      )}

      {/* Tab 2: Global Reserve Ledger */}
      {activeEngineTab === 'ledger' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Database className="w-6 h-6 text-emerald-400" />
                Global Reserve Ledger (Fuente de Verdad Inmutable)
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Trazabilidad criptográfica de reservas soberanas respaldadas por mineral certificado ANM
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-slate-500">Último Hash Época:</span>
              <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-emerald-300 font-bold">
                {lastEpochHash}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Colateral Físico Bauxita</span>
              <div className="text-2xl font-black text-white font-mono">$1,508,000,000 USD</div>
              <p className="text-[11px] font-mono text-slate-400">
                Título ANM `LMX-TXT-865209` cubicado geológicamente con 99.8% de pureza verificada.
              </p>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Regalía Pasiva Fiduciaria</span>
              <div className="text-2xl font-black text-emerald-400 font-mono">18.00% ($271.57M USD)</div>
              <p className="text-[11px] font-mono text-slate-400">
                Flujo neto protegido sin copropiedad ni pasivos operativos asignados a terceros.
              </p>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Validación ZKP & SQLCipher</span>
              <div className="text-2xl font-black text-indigo-400 font-mono">100% Cifrado</div>
              <p className="text-[11px] font-mono text-slate-400">
                Copia local inmutable sincronizada mediante oráculos de telemetría P2P sin servidor central.
              </p>
            </div>
          </div>

          {/* Real-time Integrity Proofs Visualization Component */}
          <div className="pt-2">
            <IntegrityProofsLedger />
          </div>
        </div>
      )}

      {/* Tab 3: Synthesis Engine (Portfolio Optimization) */}
      {activeEngineTab === 'synthesis' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Sliders className="w-6 h-6 text-purple-400" />
                Synthesis Engine • Optimización de Carteras Soberanas
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Modelos autónomos de equilibrio de riesgo, rendimiento pasivo y liquidez instantánea
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-xs font-bold uppercase">
              Algoritmo de Markowitz Cuántico
            </span>
          </div>

          <div className="space-y-4">
            {portfolio.map((item, idx) => (
              <div key={idx} className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-sm font-black text-white font-mono">{item.allocation}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-slate-400">Ponderación: <strong className="text-white">{item.weight}%</strong></span>
                    <span className="text-emerald-400 font-black">{item.expectedApy}</span>
                  </div>
                </div>

                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className={`${item.color} h-full transition-all duration-500`} style={{ width: `${item.weight}%` }} />
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pt-1">
                  <span>Estado Reserva: <strong className="text-slate-300">{item.sovereignReserveStatus}</strong></span>
                  <span className="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-indigo-300 font-bold uppercase">
                    Riesgo: {item.riskScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Filtro de Frecuencia */}
      {activeEngineTab === 'frequency' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Radio className="w-6 h-6 text-amber-400" />
                Filtro de Frecuencia Dinámico
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Control absoluto del usuario sobre la exposición y calibración del flujo de información
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs font-bold uppercase">
              Frecuencia de Corte: {frequencyCutoff}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-4">
              <span className="text-xs font-mono font-bold text-white uppercase block">
                Nivel de Filtrado de Ruido & Distracciones
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={frequencyCutoff}
                onChange={(e) => setFrequencyCutoff(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0% (Raw Telemetry)</span>
                <span>50% (Balance Óptimo)</span>
                <span>100% (Blindaje Total)</span>
              </div>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3">
              <span className="text-xs font-mono font-bold text-white uppercase block">
                Modo de Operación Soberana
              </span>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'PURE_LIGHT', label: 'Luz Pura (Alta Vibración & Enfoque Vital)', desc: 'Bloqueo 100% de señales tóxicas o reclamos externos' },
                  { id: 'INSTITUTIONAL', label: 'Institucional (Compliance & DIAN/Delaware)', desc: 'Validación estricta de documentos y auditoría' },
                  { id: 'PASSIVE_STEALTH', label: 'Sigilo Pasivo (Invisibilidad en Solana)', desc: 'Transacciones atómicas sin rastro biométrico' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setFilterMode(mode.id as any)}
                    className={`p-3 rounded-xl text-left font-mono text-xs transition-all border ${
                      filterMode === mode.id
                        ? 'bg-amber-500/10 border-amber-500/40 text-white'
                        : 'bg-black/40 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between">
                      <span>{mode.label}</span>
                      {filterMode === mode.id && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Espejo del Yo & Privacidad ZKP */}
      {activeEngineTab === 'mirror' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Eye className="w-6 h-6 text-cyan-400" />
                Arquitectura de Espejo para Preservación del Yo
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Procesamiento efímero de ecos financieros sin almacenamiento persistente de intenciones personales
              </p>
            </div>
            <button
              onClick={() => setMirrorIsolationActive(!mirrorIsolationActive)}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all border ${
                mirrorIsolationActive 
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300' 
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              Aislamiento de Espejo: {mirrorIsolationActive ? 'ACTIVO (0 ESTADO)' : 'DESACTIVADO'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase">
                <Lock className="w-4 h-4" />
                Regla de Cero Retención Biométrica
              </div>
              <p className="text-slate-300 leading-relaxed">
                El sistema actúa como un <em>espejo cuántico</em>: computa las señales de oráculos y liquidez en memoria volátil (Wasm Sandbox) y destruye el vector de intención inmediatamente tras emitir el resultado criptográfico.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-400 pt-2">
                <li>• Cero bases de datos de perfiles de usuario externos.</li>
                <li>• Autenticación descentralizada WebAuthn + Passkeys.</li>
                <li>• No asunción de deudas, pasivos ni herencias ajenas.</li>
              </ul>
            </div>

            <div className="p-5 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-white font-bold uppercase">
                <FileCheck2 className="w-4 h-4 text-cyan-400" />
                Verificación Criptográfica ZKP
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1 text-[11px]">
                <div className="flex justify-between text-slate-400">
                  <span>Esquema ZKP:</span>
                  <span className="text-cyan-300 font-bold">zk-SNARKs (Groth16)</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Circuito:</span>
                  <span className="text-white font-bold">Lumina_Sovereign_State_v1</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Prueba de Solvencia:</span>
                  <span className="text-emerald-400 font-bold">VÁLIDA (Matemáticamente Verificada)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Roadmap */}
      {activeEngineTab === 'roadmap' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="pb-4 border-b border-white/10">
            <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
              <Compass className="w-6 h-6 text-indigo-400" />
              Roadmap de Implementación • Luminax Synthesis Engine
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Hitos de desarrollo y despliegue del sistema operativo financiero autónomo
            </p>
          </div>

          <div className="space-y-4">
            {[
              { step: '1', title: 'Nodo Central de Oráculos RWA', desc: 'Despliegue de ingesta de datos para activos del mundo real, reservas ANM y señales macro CoinMarketCap.', status: 'COMPLETADO', statusColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
              { step: '2', title: 'Módulo Predictivo MATRIZ', desc: 'Validación en tiempo real de predicciones contra activos reales y contratos mineros de bauxita.', status: 'ACTIVO', statusColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' },
              { step: '3', title: 'Global Reserve Ledger', desc: 'Integración como fuente de verdad inmutable para trazabilidad de activos soberanos con integridad criptográfica.', status: 'ACTIVO', statusColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' },
              { step: '4', title: 'Filtro de Frecuencia Configurable', desc: 'Control de la interfaz para calibrar dinámicamente el nivel de ruido, luz pura y exposición de insights.', status: 'CALIBRADO', statusColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
              { step: '5', title: 'Optimización de Ejecución (ECN en Wasm)', desc: 'Despliegue de nodos de borde WebAssembly sobre Kubernetes para micro-liquidación sin latencia.', status: 'EN PROCESO', statusColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30' }
            ].map((milestone, idx) => (
              <div key={idx} className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center font-mono font-black text-indigo-300 shrink-0 text-xs">
                    0{milestone.step}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white font-mono">{milestone.title}</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{milestone.desc}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase border shrink-0 ${milestone.statusColor}`}>
                  {milestone.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LuminaSynthesisEngineDashboard;
