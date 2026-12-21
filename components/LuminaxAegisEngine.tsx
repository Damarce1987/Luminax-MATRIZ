import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  ShieldCheck,
  Cpu,
  Lock,
  Layers,
  Activity,
  Flame,
  Zap,
  RefreshCw,
  Trash2,
  Sliders,
  CheckCircle2,
  AlertOctagon,
  Eye,
  Server,
  Terminal,
  Fingerprint,
  Box
} from 'lucide-react';

interface ThreatEvent {
  id: string;
  timestamp: string;
  type: 'SANDWICH_ATTEMPT' | 'FRONT_RUN_BOT' | 'MEMPOOL_SNOOP' | 'SLIPPAGE_EXPLOIT';
  targetTx: string;
  paddingVerified: boolean;
  jitterAppliedMs: number;
  jitoBundleHash: string;
  mitigation: 'JITO_PRIVATE_ROUTED' | 'PADDING_NEUTRALIZED' | 'ENCLAVE_ABSORBED';
  agent: 'Ojos del Ángel' | 'Optimus Prime';
}

export const LuminaxAegisEngine: React.FC = () => {
  const [paddingBytes, setPaddingBytes] = useState<number>(512);
  const [stochasticJitterMs, setStochasticJitterMs] = useState<number>(2.4);
  const [jitoStatus, setJitoStatus] = useState<'ROUTING_PRIVATE' | 'MEMPOOL_BYPASS_ACTIVE'>('ROUTING_PRIVATE');
  const [laplaceEpsilon, setLaplaceEpsilon] = useState<number>(4.0);
  const [tmpfsMemoryBytes, setTmpfsMemoryBytes] = useState<number>(0);
  const [isZeroizing, setIsZeroizing] = useState<boolean>(false);
  const [isSimulatingAttack, setIsSimulatingAttack] = useState<boolean>(false);
  const [simulatedAttackOutcome, setSimulatedAttackOutcome] = useState<string | null>(null);

  const [threatEvents, setThreatEvents] = useState<ThreatEvent[]>([
    {
      id: 'threat-101',
      timestamp: '18:14:02',
      type: 'SANDWICH_ATTEMPT',
      targetTx: '0x49f2...a812',
      paddingVerified: true,
      jitterAppliedMs: 2.14,
      jitoBundleHash: 'jito_bundle_88ef91a271c045b',
      mitigation: 'JITO_PRIVATE_ROUTED',
      agent: 'Ojos del Ángel'
    },
    {
      id: 'threat-102',
      timestamp: '18:16:45',
      type: 'FRONT_RUN_BOT',
      targetTx: '0x17c9...994e',
      paddingVerified: true,
      jitterAppliedMs: 3.05,
      jitoBundleHash: 'jito_bundle_33ad781190bc412',
      mitigation: 'PADDING_NEUTRALIZED',
      agent: 'Optimus Prime'
    },
    {
      id: 'threat-103',
      timestamp: '18:17:33',
      type: 'MEMPOOL_SNOOP',
      targetTx: '0xec21...77b1',
      paddingVerified: true,
      jitterAppliedMs: 1.88,
      jitoBundleHash: 'jito_bundle_55ab4199c0ae981',
      mitigation: 'ENCLAVE_ABSORBED',
      agent: 'Ojos del Ángel'
    }
  ]);

  const [kafkaTopics, setKafkaTopics] = useState([
    { name: 'luminax.security.threat-intercepted', messagesPerSec: 14, isolation: 'Payload Hash Only' },
    { name: 'luminax.transactions.opaque-pointer', messagesPerSec: 38, isolation: 'Opaque Ref' },
    { name: 'luminax.enclave.attestation', messagesPerSec: 4, isolation: 'SGX Sig' },
    { name: 'luminax.agents.angel-eyes', messagesPerSec: 22, isolation: 'ZKP Telemetry' }
  ]);

  // Jitter and differential privacy dynamics
  useEffect(() => {
    const interval = setInterval(() => {
      // Gaussian micro-jitter generator
      const randomJitter = Number((2.0 + (Math.random() - 0.5) * 1.6).toFixed(2));
      setStochasticJitterMs(randomJitter);

      // Memory buffer accumulates transient pointers
      setTmpfsMemoryBytes(prev => Math.min(prev + 512, 1024 * 768));
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  const handleZeroizePurge = useCallback(() => {
    setIsZeroizing(true);
    setTimeout(() => {
      setTmpfsMemoryBytes(0);
      setIsZeroizing(false);
    }, 600);
  }, []);

  const triggerSandwichAttackSimulation = useCallback(() => {
    setIsSimulatingAttack(true);
    setSimulatedAttackOutcome(null);

    setTimeout(() => {
      const newThreat: ThreatEvent = {
        id: `threat-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString(),
        type: 'SANDWICH_ATTEMPT',
        targetTx: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
        paddingVerified: true,
        jitterAppliedMs: stochasticJitterMs,
        jitoBundleHash: `jito_bundle_${Math.random().toString(16).substring(2, 12)}`,
        mitigation: 'JITO_PRIVATE_ROUTED',
        agent: Math.random() > 0.5 ? 'Ojos del Ángel' : 'Optimus Prime'
      };

      setThreatEvents(prev => [newThreat, ...prev.slice(0, 9)]);
      setIsSimulatingAttack(false);
      setSimulatedAttackOutcome('Ataque Sandwich neutralizado exitosamente con 0 slippage. Paquete de 512B enrutado directamente a validadores privados Jito.');
    }, 1200);
  }, [stochasticJitterMs]);

  return (
    <div className="space-y-8 text-slate-100">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white font-mono">
                Luminax Aegis Engine
              </h1>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                Infraestructura soberana y resiliente anti-MEV con computación confidencial y privacidad de huella cero
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-4 font-mono">
            <span>Next.js 14 / Wasm ZK-SNARKs</span>
            <span aria-hidden="true">·</span>
            <span>Rust Tokio Zero-Copy</span>
            <span aria-hidden="true">·</span>
            <span>Apache Kafka Isolation</span>
            <span aria-hidden="true">·</span>
            <span>W3C DIDs ed25519</span>
            <span aria-hidden="true">·</span>
            <span>TEE Intel SGX</span>
            <span aria-hidden="true">·</span>
            <span>Jito Block Engine</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={triggerSandwichAttackSimulation}
            disabled={isSimulatingAttack}
            className="px-4 py-2.5 rounded-xl font-mono text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            <Flame className={`w-4 h-4 ${isSimulatingAttack ? 'animate-bounce text-amber-400' : ''}`} />
            <span>{isSimulatingAttack ? 'Inyectando Ataque MEV...' : 'Simular Ataque Sandwich MEV'}</span>
          </button>

          <button
            onClick={handleZeroizePurge}
            disabled={isZeroizing}
            className="px-4 py-2.5 rounded-xl font-mono text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            <Trash2 className={`w-4 h-4 ${isZeroizing ? 'animate-spin' : ''}`} />
            <span>{isZeroizing ? 'Zeroize en Proceso...' : 'Sanitizar RAM (Zeroize)'}</span>
          </button>
        </div>
      </div>

      {/* Attack Feedback Banner */}
      <AnimatePresence>
        {simulatedAttackOutcome && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs font-mono text-emerald-300"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{simulatedAttackOutcome}</span>
            </div>
            <button
              onClick={() => setSimulatedAttackOutcome(null)}
              className="text-slate-400 hover:text-white px-2 py-1"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Normalización de Paquete</span>
            <Box className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {paddingBytes} Bytes
          </div>
          <div className="text-[11px] text-emerald-400 font-mono mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Padding estándar anti-correlación activo</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Micro-Jitter Estocástico</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-cyan-300 tabular-nums">
            {stochasticJitterMs} ms
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Distribución Gaussiana contra bots MEV
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Enrutador Jito Block Engine</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-amber-300">
            FUERA DE MEMPOOL
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Validadores privados en Solana
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Memoria Volátil (/tmpfs)</span>
            <Trash2 className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {tmpfsMemoryBytes === 0 ? '0 Bytes' : `${(tmpfsMemoryBytes / 1024).toFixed(1)} KB`}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Zeroize sanitization lista
          </div>
        </div>
      </div>

      {/* Main Grid: MEV Defense Pipeline + Dual Sentinels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Pipeline & Kafka Bus (Left 7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
                Bus Kafka: Event Payload Isolation
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              Solo Hashes y Punteros Opacos
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {kafkaTopics.map((topic, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-white font-bold">{topic.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Aislamiento: <span className="text-emerald-400">{topic.isolation}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-cyan-300 font-bold tabular-nums">{topic.messagesPerSec} msg/s</div>
                  <div className="text-[10px] text-slate-500">Zero-Copy rkyv</div>
                </div>
              </div>
            ))}
          </div>

          {/* Differential Privacy Laplace Curve Box */}
          <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-indigo-300 flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-400" />
                Privacidad Diferencial Local (Ruido de Laplace)
              </span>
              <span className="text-white font-bold tabular-nums">Epsilon = {laplaceEpsilon.toFixed(1)}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
              Perturbación estocástica añadida a telemetrías salientes en enclaves TEE / Intel SGX. Impide reconstrucción forense de patrones de trading.
            </p>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1.0"
                max="8.0"
                step="0.5"
                value={laplaceEpsilon}
                onChange={(e) => setLaplaceEpsilon(Number(e.target.value))}
                className="w-full accent-indigo-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] font-mono text-slate-500 shrink-0">ε = 4.0 (Opt)</span>
            </div>
          </div>
        </div>

        {/* Dual Sentinels & Interception Log (Right 5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
                Agentes Centinela Activos
              </h2>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              VIGILANCIA 100%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-1">
              <div className="text-cyan-300 font-bold">Ojos del Ángel</div>
              <div className="text-[10px] text-slate-400">Detección de Slippage & Front-Running</div>
              <div className="text-[10px] text-emerald-400 pt-1">Latencia: 0.42ms</div>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
              <div className="text-indigo-300 font-bold">Optimus Prime</div>
              <div className="text-[10px] text-slate-400">Verificación de Padding 512B & Jito</div>
              <div className="text-[10px] text-emerald-400 pt-1">Latencia: 0.38ms</div>
            </div>
          </div>

          {/* Intercepted Threats Feed */}
          <div className="space-y-3 font-mono text-xs">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">
              Amenazas Interceptadas en Tiempo Real
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
              {threatEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bold">{event.type}</span>
                    <span className="text-[10px] text-slate-500">{event.timestamp}</span>
                  </div>
                  <div className="text-[11px] text-slate-300 flex items-center justify-between">
                    <span>Target: {event.targetTx}</span>
                    <span className="text-emerald-400 font-bold">{event.mitigation}</span>
                  </div>
                  <div className="text-[9px] text-slate-500 flex items-center justify-between">
                    <span>Agente: {event.agent}</span>
                    <span className="tabular-nums">Jitter: +{event.jitterAppliedMs}ms</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuminaxAegisEngine;
