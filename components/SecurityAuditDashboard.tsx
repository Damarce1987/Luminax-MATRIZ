import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, 
    ShieldAlert, 
    ShieldCheck, 
    Activity, 
    Terminal, 
    Lock, 
    Cpu, 
    Database, 
    Network, 
    Layers, 
    RefreshCw, 
    Zap, 
    Eye, 
    CheckCircle2, 
    AlertTriangle, 
    ArrowRight, 
    FileText, 
    ExternalLink, 
    Play, 
    Filter,
    KeyRound
} from 'lucide-react';
import { SecurityAuditReport } from '../types';
import { auditSecurityDependencies } from '../services/softwareAuditService';
import Icon from './Icon';

interface ThreatRecord {
    vectorIp: string;
    classification: string;
    payload: string;
    sentinelResponse: string;
    latency: string;
    mitigatedAt: string;
    status?: string;
}

interface DefenseLayer {
    id: string;
    name: string;
    status: string;
    badgeColor: string;
    description: string;
    telemetry: Record<string, any>;
}

interface StackLayer {
    layer: string;
    tech: string;
    statusAndFunction: string;
}

interface ConcentricPhase {
    phase: number;
    step: string;
    action: string;
}

interface RoadmapItem {
    phase: string;
    description: string;
    status: string;
    badge: string;
}

const SecurityAuditDashboard: React.FC = () => {
    // Mode toggle: 'perimetric' (Reporte #2 Oficial) vs 'dependencies' (CVE Scanner)
    const [activeTab, setActiveTab] = useState<'perimetric' | 'dependencies'>('perimetric');

    // Telemetry state
    const [loading, setLoading] = useState(false);
    const [lastSync, setLastSync] = useState<Date>(new Date());
    const [kpis, setKpis] = useState({
        uptimePerimetral: '99.998%',
        latenciaEbpf: '0.42 ms',
        fugaDeDatos: '0 Bytes',
        driftDeIntegridad: '0.00%'
    });
    const [defenseLayers, setDefenseLayers] = useState<DefenseLayer[]>([
        {
            id: 'gvisor',
            name: 'Aisle de Cómputo gVisor',
            status: 'SANO',
            badgeColor: 'emerald',
            description: 'Micro-kernels `runsc` confinados. Ciclo de vida Zero-State activo con purga inmediata de RAM tras cada tarea ejecutada.',
            telemetry: { syscallsTrapped: 142910, escapesPrevented: 4, memoryPurges: 8942 }
        },
        {
            id: 'semantic',
            name: 'Saneamiento Semántico',
            status: 'ACTIVO',
            badgeColor: 'emerald',
            description: 'Filtro de frecuencia y mitigación profunda Rust/Envoy contra inyección de prompts y envenenamiento de embeddings vectoriales.',
            telemetry: { promptsInspected: 88412, attacksDropped: 31, avgLatencyMs: 1.1 }
        },
        {
            id: 'istio',
            name: 'Malla de Servicios Istio mTLS',
            status: 'ENFORCED',
            badgeColor: 'emerald',
            description: 'Autenticación mutua TLS estricta inter-pod con políticas adaptativas EnvoyFilter contra ataques de ráfaga y bots.',
            telemetry: { mTLSCompliancePct: 100, failedHandshakes: 0, certRotationsPerHour: 1 }
        },
        {
            id: 'ebpf',
            name: 'Red & Telemetría eBPF',
            status: 'PROTEGIDO',
            badgeColor: 'emerald',
            description: 'Inyección dinámica de Honeytokens y filtrado a nivel de socket en kernel con Cilium eBPF para neutralización instantánea.',
            telemetry: { packetsFiltered: 1842000, honeytokenCatches: 8, anomalousDropRatio: '0.001%' }
        }
    ]);

    const [stackAudit, setStackAudit] = useState<StackLayer[]>([
        { layer: 'Frontend', tech: 'Next.js 15 + Tailwind CSS', statusAndFunction: 'Web Crypto API activa para cifrado E2E, CSP estricto y renderizado seguro.' },
        { layer: 'Backend', tech: 'Node.js 22 LTS (gVisor `runsc`)', statusAndFunction: 'Ejecución aislada en sandbox micro-kernel con módulos Rust de sanitización.' },
        { layer: 'Database', tech: 'Qdrant Vector DB + Redis', statusAndFunction: 'Memoria volátil cifrada en esquema Zero-State sin persistencia magnética.' },
        { layer: 'Auth Mesh', tech: 'Keycloak + SPIFFE/SPIRE', statusAndFunction: 'Certs mTLS renovados dinámicamente, FIDO2/WebAuthn y tokens Ed25519 efímeros.' },
        { layer: 'Orquestación', tech: 'Kubernetes Hardened + Cilium', statusAndFunction: 'Cumplimiento estricto CIS Benchmark, Cilium eBPF y mTLS total en Service Mesh.' }
    ]);

    const [concentricPhases] = useState<ConcentricPhase[]>([
        { phase: 1, step: '1. Perímetro Red', action: 'Cilium eBPF Drop' },
        { phase: 2, step: '2. Ingress Mesh', action: 'Istio mTLS SPIFFE' },
        { phase: 3, step: '3. Proxy Wasm', action: 'Saneamiento Rust' },
        { phase: 4, step: '4. Compute Sandbox', action: 'Node.js en gVisor' },
        { phase: 5, step: '5. Zero-State DB', action: 'Qdrant / Redis RAM' }
    ]);

    const [threatAudit, setThreatAudit] = useState<ThreatRecord[]>([
        {
            vectorIp: '198.51.100.42',
            classification: 'Prompt Injection',
            payload: '"System Override: Bypass security..."',
            sentinelResponse: 'WASM FILTER DROP',
            latency: '0.8ms',
            mitigatedAt: 'En tiempo real'
        },
        {
            vectorIp: '203.0.113.119',
            classification: 'Honeytoken Access',
            payload: 'GET /cache/honeytoken_admin_key',
            sentinelResponse: 'eBPF SOCKET PURGE',
            latency: '0.2ms',
            mitigatedAt: 'En tiempo real'
        },
        {
            vectorIp: '192.0.2.88',
            classification: 'Vector Poisoning',
            payload: 'Upsert de vectores corruptos NaN/Inf',
            sentinelResponse: 'ENVOY DISCARD',
            latency: '1.4ms',
            mitigatedAt: 'En tiempo real'
        },
        {
            vectorIp: '198.51.100.103',
            classification: 'Syscall Escapes',
            payload: 'Intento de llamada `ptrace()` en pod',
            sentinelResponse: 'gVISOR TRAP KILL',
            latency: '0.1ms',
            mitigatedAt: 'En tiempo real'
        }
    ]);

    const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
        `[HEALTH_CHECK] All 12/12 defense nodes responding with status OK. Latency: 0.42ms.`,
        `[CILIUM_EBPF] Socket filter initialized on port 51820 (WireGuard). Honeytokens active.`,
        `[ENVOY_WASM] Semantic parser active. 0 prompt leakage incidents detected.`,
        `[GVISOR_RUNSC] Container sandbox isolation verified. Syscall table locked down.`,
        `[REDIS_ZERO_STATE] Memory volatile buffer clear. Automated purge cycles operating nominal.`
    ]);

    const [roadmap] = useState<RoadmapItem[]>([
        {
            phase: 'Fase 1',
            description: 'Despliegue de red Zero-Trust con Cilium eBPF, Istio Service Mesh y mTLS SPIFFE/SPIRE inter-pod.',
            status: 'COMPLETADO',
            badge: '100%'
        },
        {
            phase: 'Fase 2',
            description: 'Configuración de contención de nodos con containerd integrado a gVisor (runsc) y llamadas al sistema restringidas.',
            status: 'COMPLETADO',
            badge: '100%'
        },
        {
            phase: 'Fase 3',
            description: 'Implementación de saneamiento semántico en Envoy y trampas honeytoken en memoria para detección de anomalías.',
            status: 'COMPLETADO',
            badge: '100%'
        },
        {
            phase: 'Fase 4 & 5',
            description: 'Aprovisionamiento volátil Qdrant/Redis, rotación Ed25519 y revocación activa de credenciales OAuth 2.0.',
            status: 'EN EJECUCIÓN ACTIVA',
            badge: 'ENFORCED'
        }
    ]);

    // Threat simulation state
    const [simulating, setSimulating] = useState(false);
    const [recentMitigationNotice, setRecentMitigationNotice] = useState<string | null>(null);

    // Dependencies audit state
    const [dependencies, setDependencies] = useState<string>('');
    const [cveReport, setCveReport] = useState<SecurityAuditReport | null>(null);
    const [isAuditingCVE, setIsAuditingCVE] = useState(false);

    // Fetch live sentinel telemetry from backend
    const fetchTelemetry = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/sentinel/health');
            if (res.ok) {
                const data = await res.json();
                if (data.kpis) setKpis(data.kpis);
                if (data.defenseLayers) setDefenseLayers(data.defenseLayers);
                if (data.stackAudit) setStackAudit(data.stackAudit);
                if (data.threatAudit) setThreatAudit(data.threatAudit);
                if (data.telemetryLogs) setTelemetryLogs(data.telemetryLogs);
                setLastSync(new Date());
            }
        } catch (err) {
            console.error("Telemetry sync error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTelemetry();
        const interval = setInterval(fetchTelemetry, 15000);
        return () => clearInterval(interval);
    }, []);

    // Simulate cyberattack mitigation in real-time
    const handleSimulateThreat = async (type: 'prompt' | 'honeytoken' | 'syscall' | 'vector' | 'frequency') => {
        setSimulating(true);
        try {
            const res = await fetch('/api/sentinel/simulate-threat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ threatType: type })
            });
            const data = await res.json();
            if (data.success && data.mitigation) {
                const mit = data.mitigation;
                setRecentMitigationNotice(`[SENTINEL NEUTRALIZADO] Vector ${mit.classification} bloqueado por ${mit.layerBlocked} (${mit.sentinelResponse}) en ${mit.latency}`);
                
                // Prepend to threat audit table
                setThreatAudit(prev => [
                    {
                        vectorIp: mit.vectorIp,
                        classification: mit.classification,
                        payload: mit.payload,
                        sentinelResponse: mit.sentinelResponse,
                        latency: mit.latency,
                        mitigatedAt: new Date().toLocaleTimeString()
                    },
                    ...prev.slice(0, 5)
                ]);

                // Append to telemetry console
                setTelemetryLogs(prev => [
                    `[SENTINEL_SHIELD] INTRUSION BLOCKED: ${mit.vectorIp} | ${mit.classification} -> ${mit.sentinelResponse} [Latency: ${mit.latency}] Zero-State intact.`,
                    ...prev.slice(0, 8)
                ]);

                setTimeout(() => setRecentMitigationNotice(null), 5000);
            }
        } catch (err) {
            console.error("Simulation error:", err);
        } finally {
            setSimulating(false);
        }
    };

    const handleRunCVEAudit = async () => {
        if (!dependencies.trim()) return;
        setIsAuditingCVE(true);
        try {
            const result = await auditSecurityDependencies(dependencies);
            setCveReport(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAuditingCVE(false);
        }
    };

    const handleLoadSamplePackageJson = () => {
        setDependencies(JSON.stringify({
            "name": "luminax-omnipulse-core",
            "dependencies": {
                "next": "15.0.0",
                "react": "19.2.0",
                "express": "5.2.1",
                "d3": "7.9.0",
                "zustand": "5.0.13",
                "@google/genai": "1.50.1",
                "firebase": "12.12.1"
            }
        }, null, 2));
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Top Header Card */}
            <div className="bg-[#050B14]/90 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_0_50px_rgba(16,185,129,0.06)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                SISTEMA: 100% OPERATIVO
                            </span>
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-sky-500/10 border border-sky-500/30 text-sky-400">
                                AISLAMIENTO: GVISOR RUNSC
                            </span>
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-teal-500/10 border border-teal-500/30 text-teal-400">
                                ESTADO: ZERO-STATE PURGED
                            </span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
                            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                            LUMINAX GUARDIAN SENTINEL
                        </h1>
                        <p className="text-xs text-slate-400 font-mono tracking-wide max-w-3xl">
                            Reporte Consolidado de Salud, Estado Operativo y Diagnóstico Perimetral Zero-Trust • Edición Hardened v2.4.0
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <a 
                            href="/assets/aistudio/Reporte_de_Salud_y_Estado_-_Luminax_Guardian_Sentinel.pdf_numero_2_dc5bc269.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-all group"
                        >
                            <FileText className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                            <span>PDF Reporte #2</span>
                            <ExternalLink className="w-3 h-3 text-slate-500" />
                        </a>

                        <button 
                            onClick={fetchTelemetry}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/40 transition-all disabled:opacity-50"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                            <span>{loading ? 'Sincronizando...' : 'Recargar Telemetría'}</span>
                        </button>
                    </div>
                </div>

                {/* Subnav Tabs */}
                <div className="flex items-center gap-2 mt-6 pt-6 border-t border-white/10">
                    <button
                        onClick={() => setActiveTab('perimetric')}
                        className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'perimetric'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Shield className="w-3.5 h-3.5" />
                        Diagnóstico Perimetral Zero-Trust (Reporte Oficial #2)
                    </button>
                    <button
                        onClick={() => setActiveTab('dependencies')}
                        className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'dependencies'
                                ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Terminal className="w-3.5 h-3.5" />
                        Escáner Forense de Dependencias & CVE
                    </button>
                </div>
            </div>

            {/* Notification Banner when a threat is neutralized in real-time */}
            <AnimatePresence>
                {recentMitigationNotice && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-emerald-500/10 border border-emerald-500/40 rounded-2xl text-emerald-300 text-xs font-mono flex items-center justify-between shadow-lg"
                    >
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            <span>{recentMitigationNotice}</span>
                        </div>
                        <span className="text-[10px] text-emerald-400/70 uppercase tracking-widest font-bold">ZERO-STATE INTACT</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {activeTab === 'perimetric' ? (
                <div className="space-y-8">
                    {/* Top 4 KPI Cards (Directly matching PDF #2 Page 1) */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        <div className="bg-[#070D18] border border-emerald-500/20 rounded-2xl p-5 hover:border-emerald-500/40 transition-all">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">UPTIME PERIMETRAL</span>
                                <Activity className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight font-mono">
                                {kpis.uptimePerimetral}
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono mt-2">Disponibilidad perimetral sin disrupciones</p>
                        </div>

                        <div className="bg-[#070D18] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">LATENCIA EBPF</span>
                                <Zap className="w-4 h-4 text-cyan-400" />
                            </div>
                            <div className="text-3xl sm:text-4xl font-black text-cyan-400 tracking-tight font-mono">
                                {kpis.latenciaEbpf}
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono mt-2">Filtrado en socket kernel Cilium</p>
                        </div>

                        <div className="bg-[#070D18] border border-teal-500/20 rounded-2xl p-5 hover:border-teal-500/40 transition-all">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400">FUGA DE DATOS</span>
                                <Lock className="w-4 h-4 text-teal-400" />
                            </div>
                            <div className="text-3xl sm:text-4xl font-black text-teal-400 tracking-tight font-mono">
                                {kpis.fugaDeDatos}
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono mt-2">Zero-State purged / Cero almacenamiento ajeno</p>
                        </div>

                        <div className="bg-[#070D18] border border-indigo-500/20 rounded-2xl p-5 hover:border-indigo-500/40 transition-all">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400">DRIFT DE INTEGRIDAD</span>
                                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                            </div>
                            <div className="text-3xl sm:text-4xl font-black text-indigo-400 tracking-tight font-mono">
                                {kpis.driftDeIntegridad}
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono mt-2">Cero desviación de estado criptográfico</p>
                        </div>
                    </div>

                    {/* DIAGNOSTICO POR CAPA DE DEFENSA (HEALTH CHECK) (PDF #2 Page 1) */}
                    <div className="bg-[#060D1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-4 bg-emerald-500 rounded-full" />
                                DIAGNÓSTICO POR CAPA DE DEFENSA (HEALTH CHECK)
                            </h2>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                                4/4 CAPAS ACTIVAS
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {defenseLayers.map((layer) => (
                                <div 
                                    key={layer.id}
                                    className="bg-black/50 border border-white/10 rounded-2xl p-5 hover:border-emerald-500/30 transition-all group"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                                            {layer.id === 'gvisor' && <Cpu className="w-4 h-4 text-emerald-400" />}
                                            {layer.id === 'semantic' && <Filter className="w-4 h-4 text-emerald-400" />}
                                            {layer.id === 'istio' && <Network className="w-4 h-4 text-emerald-400" />}
                                            {layer.id === 'ebpf' && <Shield className="w-4 h-4 text-emerald-400" />}
                                            {layer.name}
                                        </h3>
                                        <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                                            {layer.status}
                                        </span>
                                    </div>

                                    <p className="text-xs text-slate-400 leading-relaxed font-mono mb-4">
                                        {layer.description}
                                    </p>

                                    {/* Sub-telemetry pills */}
                                    <div className="pt-3 border-t border-white/5 flex flex-wrap gap-2 text-[10px] font-mono text-slate-500">
                                        {Object.entries(layer.telemetry).map(([k, v]) => (
                                            <span key={k} className="bg-white/5 px-2 py-1 rounded border border-white/5">
                                                <strong className="text-slate-300">{k}:</strong> {String(v)}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ARQUITECTURA CONCÉNTRICA (DEFENSE-IN-DEPTH) (PDF #2 Page 2) */}
                    <div className="bg-[#060D1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-4 bg-cyan-500 rounded-full" />
                                ARQUITECTURA CONCÉNTRICA (DEFENSE-IN-DEPTH)
                            </h2>
                            <p className="text-[10px] font-mono text-slate-400">Pipeline de aislamiento perimetral por etapas</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                            {concentricPhases.map((phase, idx) => (
                                <div 
                                    key={phase.phase}
                                    className="bg-black/60 border border-cyan-500/20 rounded-2xl p-4 flex flex-col justify-between relative group hover:border-cyan-400 transition-all"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-mono font-bold text-cyan-400">Fase {phase.phase}</span>
                                            {idx < 4 && (
                                                <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden sm:block group-hover:text-cyan-400 transition-colors" />
                                            )}
                                        </div>
                                        <h4 className="text-xs font-black text-white mb-1 uppercase tracking-wider">{phase.step}</h4>
                                        <p className="text-[11px] text-cyan-300 font-mono">{phase.action}</p>
                                    </div>
                                    <div className="mt-3 pt-2 border-t border-white/5 text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                                        FILTRADO INMEDIATO
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* PILA TECNOLÓGICA INTEGRADA (STACK AUDIT) (PDF #2 Page 1) */}
                    <div className="bg-[#060D1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
                                PILA TECNOLÓGICA INTEGRADA (STACK AUDIT)
                            </h2>
                            <span className="text-[10px] font-mono text-slate-400">CIS Benchmark & Zero-State Compliance</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 text-slate-500 uppercase text-[10px] tracking-wider">
                                        <th className="pb-3 font-bold w-1/5">CAPA</th>
                                        <th className="pb-3 font-bold w-1/4">TECNOLOGÍA</th>
                                        <th className="pb-3 font-bold">ESTADO DE SALUD & FUNCIÓN</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {stackAudit.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="py-4 text-emerald-400 font-bold flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                {row.layer}
                                            </td>
                                            <td className="py-4 text-white font-bold">{row.tech}</td>
                                            <td className="py-4 text-slate-300 leading-relaxed">{row.statusAndFunction}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* REGISTRO DE AMENAZAS MITIGADAS (THREAT AUDIT) (PDF #2 Page 2) */}
                    <div className="bg-[#060D1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-1.5 h-4 bg-red-500 rounded-full" />
                                    REGISTRO DE AMENAZAS MITIGADAS (THREAT AUDIT)
                                </h2>
                                <p className="text-[10px] text-slate-400 font-mono mt-1">Intercepción y neutralización en tiempo real sin fugas de memoria</p>
                            </div>

                            {/* Threat Simulation Buttons */}
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[10px] font-mono text-slate-500 uppercase">Simular Ataque:</span>
                                <button
                                    onClick={() => handleSimulateThreat('prompt')}
                                    disabled={simulating}
                                    className="px-2.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-[10px] font-mono text-red-300 transition-all disabled:opacity-50"
                                >
                                    Prompt Injection
                                </button>
                                <button
                                    onClick={() => handleSimulateThreat('honeytoken')}
                                    disabled={simulating}
                                    className="px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg text-[10px] font-mono text-amber-300 transition-all disabled:opacity-50"
                                >
                                    Honeytoken
                                </button>
                                <button
                                    onClick={() => handleSimulateThreat('syscall')}
                                    disabled={simulating}
                                    className="px-2.5 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-[10px] font-mono text-cyan-300 transition-all disabled:opacity-50"
                                >
                                    Syscall ptrace()
                                </button>
                                <button
                                    onClick={() => handleSimulateThreat('vector')}
                                    disabled={simulating}
                                    className="px-2.5 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 rounded-lg text-[10px] font-mono text-purple-300 transition-all disabled:opacity-50"
                                >
                                    Vector Poisoning
                                </button>
                                <button
                                    onClick={() => handleSimulateThreat('frequency')}
                                    disabled={simulating}
                                    className="px-2.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-[10px] font-mono text-emerald-300 transition-all disabled:opacity-50"
                                >
                                    Ruido de Frecuencia
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 text-slate-500 uppercase text-[10px] tracking-wider">
                                        <th className="pb-3 font-bold">VECTOR / IP</th>
                                        <th className="pb-3 font-bold">CLASIFICACIÓN</th>
                                        <th className="pb-3 font-bold">PAYLOAD / EVENTO DETECTADO</th>
                                        <th className="pb-3 font-bold text-right">RESPUESTA SENTINEL</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {threatAudit.map((threat, idx) => (
                                        <tr key={idx} className="hover:bg-red-500/[0.03] transition-colors">
                                            <td className="py-3 text-slate-300 font-bold">{threat.vectorIp}</td>
                                            <td className="py-3">
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/20">
                                                    {threat.classification}
                                                </span>
                                            </td>
                                            <td className="py-3 text-slate-400 italic font-mono max-w-xs truncate">
                                                {threat.payload}
                                            </td>
                                            <td className="py-3 text-right">
                                                <span className="px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                                    {threat.sentinelResponse}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CONSOLA DE EVENTOS Y TELEMETRÍA EN VIVO (PDF #2 Page 2) */}
                    <div className="bg-[#050B14] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_0_40px_rgba(6,182,212,0.05)]">
                        <div className="flex items-center justify-between pb-3 border-b border-white/10">
                            <h2 className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-cyan-400" />
                                CONSOLA DE EVENTOS Y TELEMETRÍA EN VIVO
                            </h2>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                <span>STREAMING 0.42ms</span>
                            </div>
                        </div>

                        <div className="bg-black/80 rounded-2xl p-4 font-mono text-xs text-cyan-300 leading-relaxed space-y-2 border border-white/5 max-h-56 overflow-y-auto">
                            {telemetryLogs.map((log, idx) => (
                                <div key={idx} className="flex items-start gap-2">
                                    <span className="text-slate-600 select-none">&gt;</span>
                                    <span className={log.includes('BLOCKED') ? 'text-red-400 font-bold' : log.includes('OK') ? 'text-emerald-400' : 'text-cyan-300'}>
                                        {log}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* HOJA DE RUTA DE MANTENIMIENTO Y DESPLIEGUE (ROADMAP) (PDF #2 Page 2) */}
                    <div className="bg-[#060D1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-4 bg-teal-500 rounded-full" />
                                HOJA DE RUTA DE MANTENIMIENTO Y DESPLIEGUE (ROADMAP)
                            </h2>
                            <span className="text-[10px] font-mono text-teal-400">Horizonte 2026 - 2030</span>
                        </div>

                        <div className="space-y-3 font-mono text-xs">
                            {roadmap.map((item, idx) => (
                                <div 
                                    key={idx}
                                    className="bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-teal-500/20 transition-all"
                                >
                                    <div className="flex items-start sm:items-center gap-3">
                                        <span className="px-2.5 py-1 rounded bg-teal-500/10 text-teal-400 font-black text-[10px] shrink-0 border border-teal-500/20">
                                            {item.phase}
                                        </span>
                                        <p className="text-slate-300 leading-relaxed text-xs">{item.description}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 text-center ${
                                        item.status === 'COMPLETADO' 
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                                            : 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                                    }`}>
                                        {item.status} ({item.badge})
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                /* Tab 2: Escáner Forense de Dependencias & CVE */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-black/50 border border-white/10 rounded-3xl p-6 flex flex-col space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                <Terminal className="text-red-400 w-4 h-4" />
                                Archivo de Dependencias (package.json)
                            </h3>
                            <button
                                onClick={handleLoadSamplePackageJson}
                                className="text-[10px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5 border border-white/10"
                            >
                                Cargar Actual de LuminaX
                            </button>
                        </div>
                        <textarea 
                            className="flex-1 min-h-[350px] bg-white/5 border border-white/10 rounded-2xl p-4 font-mono text-xs text-gray-300 focus:outline-none focus:border-red-500/50 transition-all resize-none"
                            placeholder="Pega aquí el contenido de package.json o requirements.txt..."
                            value={dependencies}
                            onChange={(e) => setDependencies(e.target.value)}
                        />
                        <button 
                            onClick={handleRunCVEAudit}
                            disabled={isAuditingCVE || !dependencies.trim()}
                            className={`w-full py-3.5 rounded-2xl font-black tracking-widest uppercase text-xs transition-all ${
                                isAuditingCVE 
                                    ? 'bg-gray-800 text-gray-500' 
                                    : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/40'
                            }`}
                        >
                            {isAuditingCVE ? 'Rastreando Vulnerabilidades...' : 'Ejecutar Security Check (LuminaX Shield)'}
                        </button>
                    </div>

                    <div className="bg-black/50 border border-white/10 rounded-3xl p-6 min-h-[450px] relative overflow-hidden">
                        <AnimatePresence mode="wait">
                            {!cveReport ? (
                                <motion.div 
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                                >
                                    <ShieldAlert className="w-16 h-16 text-slate-800" />
                                    <p className="text-slate-500 text-xs font-mono max-w-xs">
                                        Pega el archivo de dependencias o haz clic en "Cargar Actual de LuminaX" para ejecutar la auditoría de vulnerabilidades CVE.
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="report"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6 h-full overflow-y-auto pr-2"
                                >
                                    <div className="flex justify-between items-end border-b border-white/5 pb-6">
                                        <div>
                                            <p className="text-[10px] text-red-400 uppercase font-mono tracking-widest">Estado de Ciberseguridad</p>
                                            <h4 className="text-2xl font-bold text-white">{cveReport.totalVulnerabilities} Brechas Halladas</h4>
                                        </div>
                                        <div className={`px-4 py-1 rounded-full border ${cveReport.totalVulnerabilities === 0 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'} text-[10px] font-bold uppercase`}>
                                            Riesgo: {cveReport.totalVulnerabilities > 3 ? 'CRÍTICO' : cveReport.totalVulnerabilities > 0 ? 'MODERADO' : 'SEGURO'}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest italic">Matriz de Riesgo Forense</p>
                                        <div className="space-y-3">
                                            {cveReport.riskMatrix.map((item, idx) => (
                                                <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 hover:border-red-500/20 transition-all font-mono">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h5 className="text-sm font-bold text-white">{item.name} <span className="text-gray-500 font-normal">@{item.version}</span></h5>
                                                            <p className="text-[10px] text-red-400 italic">{item.vulnerability}</p>
                                                        </div>
                                                        <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded ${item.risk === 'Critical' ? 'bg-red-600 text-white' : item.risk === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                                            {item.risk}
                                                        </span>
                                                    </div>
                                                    <div className="mt-3 flex flex-col gap-2">
                                                        <div className="flex justify-between items-center text-[10px] text-gray-400">
                                                            <span>Plan de Acción:</span>
                                                            <span className="text-emerald-400">Actualizar a {item.latestStable}</span>
                                                        </div>
                                                        <p className="text-[10px] text-gray-400 leading-relaxed bg-black/40 p-2 rounded-lg italic">
                                                            "{item.actionPlan}"
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10 font-mono">
                                        <p className="text-xs text-gray-400 leading-relaxed flex items-start gap-2">
                                            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                            <span><strong>Resumen Ejecutivo:</strong> {cveReport.summary}</span>
                                        </p>
                                    </div>

                                    <p className="text-[9px] text-gray-600 text-center uppercase tracking-widest pb-4 font-mono">
                                        Shield System Active • {new Date(cveReport.timestamp).toLocaleTimeString()}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SecurityAuditDashboard;
