import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, 
  Shield, 
  Clock, 
  MapPin, 
  Lock, 
  Radio, 
  RefreshCw, 
  Trash2, 
  EyeOff, 
  AlertTriangle, 
  CheckCircle2, 
  Share2, 
  Crosshair, 
  Layers, 
  Cpu, 
  Key, 
  Compass, 
  Server,
  Zap,
  Sliders
} from 'lucide-react';

interface OperationalNode {
  id: string;
  codename: string;
  lat: number;
  lng: number;
  accuracyM: number;
  status: 'SYNCHRONIZED' | 'STEALTH_ACTIVE' | 'RELAYING' | 'MIRROR_PURGED';
  riskScore: number;
  encryptedHash: string;
  lastPingMs: number;
  transitProto: 'gRPC/WireGuard' | 'PostGIS-Mem' | 'ZKP-Ephemeral';
}

export const LuminaxShadowProtocol: React.FC = () => {
  const [isStealthActive, setIsStealthActive] = useState<boolean>(true);
  const [temporalDriftMs, setTemporalDriftMs] = useState<number>(0.24);
  const [syncStatus, setSyncStatus] = useState<'LOCKED' | 'CALIBRATING' | 'DRIFTING'>('LOCKED');
  const [memoryFootprintBytes, setMemoryFootprintBytes] = useState<number>(0);
  const [isPurging, setIsPurging] = useState<boolean>(false);
  const [selectedNode, setSelectedNode] = useState<string>('node-bogota');
  const [frequencyIntervalMs, setFrequencyIntervalMs] = useState<number>(850);
  const [autoPurgeTimer, setAutoPurgeTimer] = useState<number>(60);
  const [zkpVerified, setZkpVerified] = useState<boolean>(true);
  const [riskFilterLevel, setRiskFilterLevel] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('LOW');

  const initialNodes: OperationalNode[] = [
    {
      id: 'node-bogota',
      codename: 'Shadow-Bogotá (DIAN/HQ)',
      lat: 4.7110,
      lng: -74.0721,
      accuracyM: 1.4,
      status: 'SYNCHRONIZED',
      riskScore: 12,
      encryptedHash: '0x8f4b23c91a0e66bd9a3f2187d903e1cfa28b52a1',
      lastPingMs: 14,
      transitProto: 'gRPC/WireGuard'
    },
    {
      id: 'node-delaware',
      codename: 'Shadow-Delaware (LLC Vault)',
      lat: 39.7391,
      lng: -75.5398,
      accuracyM: 0.8,
      status: 'STEALTH_ACTIVE',
      riskScore: 8,
      encryptedHash: '0x3c7a911e2f890b0d87a412c9f564e9a8b123cd44',
      lastPingMs: 28,
      transitProto: 'PostGIS-Mem'
    },
    {
      id: 'node-frankfurt',
      codename: 'Shadow-Frankfurt (Enclave SGX)',
      lat: 50.1109,
      lng: 8.6821,
      accuracyM: 0.5,
      status: 'SYNCHRONIZED',
      riskScore: 5,
      encryptedHash: '0x17b3d90f23a88c7e112d45a90e32f518a994ef02',
      lastPingMs: 42,
      transitProto: 'ZKP-Ephemeral'
    },
    {
      id: 'node-singapore',
      codename: 'Shadow-Singapore (Edge Relay)',
      lat: 1.3521,
      lng: 103.8198,
      accuracyM: 1.1,
      status: 'RELAYING',
      riskScore: 18,
      encryptedHash: '0x99e4f201a88b4d21e002c918a335f6e80bca1149',
      lastPingMs: 65,
      transitProto: 'gRPC/WireGuard'
    }
  ];

  const [nodes, setNodes] = useState<OperationalNode[]>(initialNodes);
  const [auditStream, setAuditStream] = useState<string[]>([
    '[SHADOW-RELAY] Go microservice worker initialized on port 50051 (gRPC low-latency).',
    '[POSTGIS-MEM] Spatial memory index created in volatile tmpfs (ST_DWithin buffer initialized).',
    '[ZKP-AUTH] Zero-Knowledge ed25519 cryptographic identity handshake verified.',
    '[TEMPORAL-SYNC] Atomic clock calibrated (delta 0.24ms across 4 operational nodes).'
  ]);

  // Periodic simulated packet streaming & jitter calibration
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(n => {
        const jitter = (Math.random() - 0.5) * 0.0004;
        const pingJitter = Math.floor(Math.random() * 8) - 4;
        return {
          ...n,
          lat: Number((n.lat + jitter).toFixed(5)),
          lng: Number((n.lng + jitter).toFixed(5)),
          lastPingMs: Math.max(8, n.lastPingMs + pingJitter)
        };
      }));

      // Memory footprint in RAM grows slightly with ephemeral packets until Mirror Purge
      setMemoryFootprintBytes(prev => Math.min(prev + 512, 1024 * 1024));

      // Drift micro-updates
      setTemporalDriftMs(prev => Number((Math.max(0.08, prev + (Math.random() - 0.49) * 0.05)).toFixed(3)));
    }, frequencyIntervalMs);

    return () => clearInterval(interval);
  }, [frequencyIntervalMs]);

  // Countdown timer for automatic zero-footprint memory purge
  useEffect(() => {
    const timer = setInterval(() => {
      setAutoPurgeTimer(prev => {
        if (prev <= 1) {
          triggerMirrorPurge();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const triggerMirrorPurge = useCallback(() => {
    setIsPurging(true);
    setMemoryFootprintBytes(0);
    setAuditStream(prev => [
      `[MIRROR-PURGE] Activating Mirror Protocol at ${new Date().toISOString()}`,
      `[ZERO-FOOTPRINT] Volatile tmpfs memory wiped to 0 Bytes. Forensic trails sanitized.`,
      `[POSTGIS-MEM] In-memory spatial coordinate index zeroized. No disk writes performed.`,
      ...prev.slice(0, 10)
    ]);

    setTimeout(() => {
      setIsPurging(false);
      setNodes(prev => prev.map(n => ({
        ...n,
        status: 'MIRROR_PURGED'
      })));
      setTimeout(() => {
        setNodes(initialNodes);
      }, 1200);
    }, 800);
  }, [initialNodes]);

  const activeNodeData = useMemo(() => {
    return nodes.find(n => n.id === selectedNode) || nodes[0];
  }, [nodes, selectedNode]);

  return (
    <div className="space-y-8 text-slate-100">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Radar className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white font-mono">
                Luminax Shadow Protocol
              </h1>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                Encrypted real-time geolocation and synchronization system for ethical surveillance operations
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-4 font-mono">
            <span>Next.js 14 / Tailwind</span>
            <span aria-hidden="true">·</span>
            <span>Go gRPC Relay</span>
            <span aria-hidden="true">·</span>
            <span>PostGIS Volatile RAM</span>
            <span aria-hidden="true">·</span>
            <span>ZKP ed25519 Auth</span>
            <span aria-hidden="true">·</span>
            <span>AWS Private VPC</span>
          </div>
        </div>

        {/* Primary Interactive Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsStealthActive(!isStealthActive)}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all flex items-center gap-2 border ${
              isStealthActive 
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <EyeOff className="w-4 h-4" />
            <span>{isStealthActive ? 'Modo Sigilo: ACTIVO' : 'Modo Sigilo: INACTIVO'}</span>
          </button>

          <button
            onClick={triggerMirrorPurge}
            disabled={isPurging}
            className="px-4 py-2.5 rounded-xl font-mono text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            <Trash2 className={`w-4 h-4 ${isPurging ? 'animate-spin' : ''}`} />
            <span>{isPurging ? 'Purgando RAM...' : 'Protocolo Espejo (Purgar Huella)'}</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Sincronización Temporal</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {temporalDriftMs} ms
          </div>
          <div className="text-[11px] text-emerald-400 font-mono mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Reloj atómico coordinado (Delta &lt; 0.5ms)</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Huella en Memoria (/tmpfs)</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {memoryFootprintBytes === 0 ? '0 Bytes' : `${(memoryFootprintBytes / 1024).toFixed(1)} KB`}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Zero-Footprint · Auto-purga en {autoPurgeTimer}s
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Autenticación ZKP ed25519</span>
            <Key className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-indigo-300">
            {zkpVerified ? 'VALIDADA' : 'REGENERANDO'}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Sin exposición de identidad ni posición
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Riesgo Perimetral Automatizado</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">
            BAJO (9.4/100)
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Filtro de geocerca anti-triangulación OK
          </div>
        </div>
      </div>

      {/* Main Grid: PostGIS Tactical Radar + Ephemeral Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Tactical Radar Display (Left 7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
                Radar Geoespacial PostGIS (Cómputo en Memoria Volátil)
              </h2>
            </div>
            <span className="text-xs text-cyan-400 font-mono bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
              ST_DWithin Indexing
            </span>
          </div>

          {/* Interactive Radar Canvas Simulation */}
          <div className="relative h-80 w-full rounded-2xl bg-[#030914] border border-cyan-500/20 overflow-hidden flex items-center justify-center">
            {/* Radar Concentric Rings */}
            <div className="absolute w-72 h-72 rounded-full border border-cyan-500/10 animate-pulse" />
            <div className="absolute w-52 h-52 rounded-full border border-cyan-500/15" />
            <div className="absolute w-32 h-32 rounded-full border border-cyan-500/20" />
            <div className="absolute w-12 h-12 rounded-full border border-cyan-500/30" />
            
            {/* Crosshairs */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-px bg-cyan-500/15" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-full w-px bg-cyan-500/15" />
            </div>

            {/* Sweep Needle */}
            <div className="absolute w-72 h-72 rounded-full origin-center animate-spin-slow pointer-events-none">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-400/25 to-transparent rounded-tl-full origin-bottom-right" />
            </div>

            {/* Node Pins on Radar */}
            {nodes.map((node, idx) => {
              const offsets = [
                { top: '35%', left: '42%' },
                { top: '25%', left: '68%' },
                { top: '65%', left: '32%' },
                { top: '58%', left: '72%' }
              ];
              const pos = offsets[idx % offsets.length];
              const isSelected = selectedNode === node.id;

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  style={{ top: pos.top, left: pos.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center z-10 transition-transform ${
                    isSelected ? 'scale-125' : 'hover:scale-110'
                  }`}
                >
                  <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-cyan-400 ring-4 ring-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.8)]' 
                      : 'bg-indigo-400 ring-2 ring-indigo-400/20'
                  }`} />
                  <span className="text-[10px] font-mono text-slate-300 mt-1 whitespace-nowrap bg-black/70 px-1.5 py-0.5 rounded border border-white/10 group-hover:text-cyan-300">
                    {node.codename.split(' ')[0]}
                  </span>
                </button>
              );
            })}

            {/* In-Radar Status Kicker */}
            <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-400 bg-black/60 px-2 py-1 rounded border border-white/10">
              Protocolo: gRPC v1.62 · Tránsito Cifrado ChaCha20-Poly1305
            </div>
          </div>

          {/* Node Selector Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {nodes.map(n => (
              <button
                key={n.id}
                onClick={() => setSelectedNode(n.id)}
                className={`p-3 rounded-xl border text-left transition-all font-mono ${
                  selectedNode === n.id 
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-bold truncate">{n.codename.split(' ')[1] || n.codename}</div>
                <div className="text-[10px] text-slate-500 mt-1 tabular-nums">{n.lastPingMs}ms · Lat {n.lat}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Node Cryptographic Inspector (Right 5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
                Telemetría de Enlace Transitorio
              </h2>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {activeNodeData.status}
            </span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <div className="text-slate-400 text-[10px] uppercase">Identificador de Misión</div>
              <div className="text-white font-bold">{activeNodeData.codename}</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                <span className="text-[10px] text-slate-500">Latitud PostGIS</span>
                <div className="text-white font-bold mt-1 tabular-nums">{activeNodeData.lat}</div>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                <span className="text-[10px] text-slate-500">Longitud PostGIS</span>
                <div className="text-white font-bold mt-1 tabular-nums">{activeNodeData.lng}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Hash Criptográfico de Posición (ZKP)</span>
                <span>SHA-256</span>
              </div>
              <div className="text-cyan-300 font-mono text-[11px] break-all">
                {activeNodeData.encryptedHash}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Canal de Transporte</span>
                <span className="text-emerald-400">{activeNodeData.transitProto}</span>
              </div>
              <div className="text-slate-300 text-[11px]">
                Enlace gRPC directo a microservicio Go con aislamiento de memoria en tmpfs.
              </div>
            </div>

            {/* Frequency Control Slider */}
            <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20 space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Cadencia de Emisión Sigilosa
                </span>
                <span className="text-cyan-300 font-bold tabular-nums">{frequencyIntervalMs} ms</span>
              </div>
              <input 
                type="range" 
                min="400" 
                max="2500" 
                step="50"
                value={frequencyIntervalMs}
                onChange={(e) => setFrequencyIntervalMs(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-500">
                <span>Ultra-Rápido (400ms)</span>
                <span>Invisibilidad Óptima (850ms)</span>
                <span>Bajo Consumo (2.5s)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log Stream */}
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-white">
              Registro Transitorio de Eventos (Mirror Ephemeral Bus)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Retención: 0 min (Wiped upon event conclusion)
          </span>
        </div>

        <div className="space-y-2 max-h-36 overflow-y-auto pr-2 custom-scrollbar font-mono text-xs">
          {auditStream.map((log, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-slate-300 flex items-center justify-between">
              <span className="truncate">{log}</span>
              <span className="text-[10px] text-slate-500 shrink-0 ml-4">
                {idx === 0 ? 'AHORA' : `${idx * 4}s`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LuminaxShadowProtocol;
