
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Globe, Shield, Cpu, Database, Network, 
    Lock, Eye, Activity, Layers, Terminal, 
    Fingerprint, Scale, Server, Share2, 
    Code, Braces, Binary, Workflow
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const BioQuantumSphere = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center min-h-[300px] select-none">
            {/* Pulsing Radial Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_60%)] animate-pulse" />
            
            {/* Outer Rotating Energy Rings */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-80 h-80 rounded-full border border-emerald-500/10 border-dashed"
            />
            <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-72 h-72 rounded-full border border-emerald-500/20 border-dotted"
            />
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute w-60 h-60 rounded-full border-[0.5px] border-emerald-400/30"
                style={{ transform: "rotateX(75deg)" }}
            />
            
            {/* Main Morphing Quantum Sphere */}
            <div className="relative w-52 h-52 flex items-center justify-center">
                {/* Glow Effects */}
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full filter blur-xl animate-pulse" />
                <div className="absolute inset-4 bg-emerald-400/10 rounded-full filter blur-md animate-pulse" />
                
                {/* SVG Morphing Object */}
                <svg className="w-full h-full relative z-10" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="quantumGlow" cx="40%" cy="40%" r="60%">
                            <stop offset="0%" stopColor="#34d399" />
                            <stop offset="50%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#047857" />
                        </radialGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    
                    {/* Morphing Liquid/Quantum Core */}
                    <motion.path
                        animate={{
                            d: [
                                "M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z",
                                "M100,25 C145,15 175,65 175,100 C175,135 150,175 100,175 C50,175 25,135 25,100 C25,65 55,25 100,25 Z",
                                "M100,20 C135,30 180,50 180,100 C180,150 135,170 100,180 C65,170 20,150 20,100 C20,50 65,30 100,20 Z",
                                "M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="url(#quantumGlow)"
                        opacity="0.8"
                        filter="url(#glow)"
                    />
                    
                    {/* Overlay Grid lines for Techy/3D Structure */}
                    <motion.path
                        animate={{
                            d: [
                                "M40,100 C40,70 160,70 160,100 M40,100 C40,130 160,130 160,100",
                                "M35,100 C35,60 165,60 165,100 M35,100 C35,140 165,140 165,100",
                                "M40,100 C40,70 160,70 160,100 M40,100 C40,130 160,130 160,100"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="none"
                        stroke="rgba(255,255,255,0.4)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                    />
                    
                    <motion.path
                        animate={{
                            d: [
                                "M100,40 C70,40 70,160 100,160 M100,40 C130,40 130,160 100,160",
                                "M100,35 C60,35 60,165 100,165 M100,35 C140,35 140,165 100,165",
                                "M100,40 C70,40 70,160 100,160 M100,40 C130,40 130,160 100,160"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="none"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1.2"
                    />
                    
                    {/* Orbiting Quantum Electrons/Data Nodes */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth="0.5" />
                </svg>

                {/* Satellite Floating Quantum Nodes */}
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div className="absolute top-2 left-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_#fff] border-2 border-emerald-500" />
                    <div className="absolute bottom-2 left-1/2 w-2 h-2 bg-emerald-300 rounded-full shadow-[0_0_8px_#34d399]" />
                </motion.div>

                <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-6 pointer-events-none"
                >
                    <div className="absolute top-2 left-4 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa]" />
                    <div className="absolute bottom-2 right-4 w-3.5 h-3.5 bg-purple-500 rounded-full shadow-[0_0_12px_#a855f7] border-2 border-white" />
                </motion.div>
            </div>
            
            {/* Holographic Matrix Data Readout lines */}
            <div className="absolute right-4 top-1/4 flex flex-col gap-1 items-end pointer-events-none">
                <span className="text-[6px] font-mono text-emerald-400 tracking-widest uppercase">COHERENCE: 99.81%</span>
                <span className="text-[6px] font-mono text-slate-500 tracking-widest uppercase">SYS_LOAD: EST</span>
                <span className="text-[6px] font-mono text-emerald-400 tracking-widest uppercase">ZKP: SECURED</span>
            </div>
        </div>
    );
};

const QuantumLedgerItem = ({ id, timestamp, type, hash, status }: any) => (
    <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all"
    >
        <div className="flex items-center gap-4">
            <div className={`w-2 h-2 rounded-full ${status === 'Valid' ? 'bg-emerald-500 animate-pulse' : 'bg-blue-500'}`} />
            <div>
                <p className="text-[10px] text-slate-500 font-mono tracking-tighter">{timestamp}</p>
                <p className="text-sm font-bold text-white uppercase">{type}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-[8px] text-emerald-500 font-mono mb-1">{hash.substring(0, 16)}...</p>
            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[8px] text-emerald-400 font-black tracking-widest uppercase">
                {status}
            </span>
        </div>
    </motion.div>
);

const NexusQuantumCluster = () => {
    const [stats, setStats] = useState<any[]>([
        { name: 'Nexus Alpha', qubits: 1024, function: 'Orquestación', color: 'bg-emerald-500', load: 45 },
        { name: 'Nexus Beta', qubits: 2048, function: 'Bio-Inferencia', color: 'bg-blue-500', load: 72 },
        { name: 'Nexus Gamma', qubits: 512, function: 'Criptografía ZKP', color: 'bg-purple-500', load: 15 },
    ]);

    // Simulate live qubit fluctuations
    React.useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => prev.map(node => ({
                ...node,
                load: Math.min(100, Math.max(0, node.load + (Math.random() * 10 - 5)))
            })));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((node, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-dark border border-white/10 p-6 rounded-[32px] relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500"
                >
                    <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-10 ${node.color} group-hover:opacity-30 transition-opacity`} />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Cpu className={`w-3 h-3 ${node.load > 80 ? 'text-rose-500' : 'text-emerald-400'}`} />
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{node.name}</span>
                            </div>
                            <div className={`w-1.5 h-1.5 rounded-full ${node.color} ${node.load > 80 ? 'animate-ping' : 'animate-pulse'}`} />
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-black text-white tracking-tighter">
                                {Math.floor(node.qubits * (node.load / 100 + 0.5)).toLocaleString()}
                            </span>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">vQubits Coherentes</span>
                        </div>
                        <p className="mt-2 text-[10px] font-bold text-emerald-400 uppercase tracking-tighter italic opacity-80">{node.function}</p>
                        
                        <div className="mt-6 flex items-center justify-between text-[8px] font-black uppercase text-slate-500 mb-2">
                            <span>Sincronía de Fase</span>
                            <span className={node.load > 80 ? 'text-rose-400' : 'text-emerald-400'}>{node.load.toFixed(1)}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                animate={{ width: `${node.load}%` }} 
                                transition={{ duration: 1 }}
                                className={`h-full ${node.color} shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
                            />
                        </div>

                        <div className="mt-4 grid grid-cols-4 gap-1 h-4">
                            {Array.from({ length: 4 }).map((_, j) => (
                                <motion.div 
                                    key={j}
                                    animate={{ height: [4, 8, 4] }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: j * 0.2 }}
                                    className={`w-full rounded-full ${node.color} opacity-20`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const LuminaXCore: React.FC = () => {
    const { user } = useAppStore();
    const [frequency, setFrequency] = useState(432);
    const [isMirrorActive, setIsMirrorActive] = useState(true);
    const [isZKPEnabled, setIsZKPEnabled] = useState(true);

    const stackItems = [
        { name: 'Axum Engine (Rust)', status: 'Operational', detail: '0.4ms', icon: Cpu },
        { name: 'SurrealDB Graph', status: 'Synced', detail: '1.2M objects', icon: Database },
        { name: 'LoRA BioLLM', status: 'Active', detail: '99.2% adaptation', icon: Binary },
        { name: 'ZKP Auth', status: 'Secured', detail: 'WebAuthn', icon: Fingerprint },
        { name: 'Nexus Nodes', status: 'Hybrid', detail: '128 nodes', icon: Server },
    ];

    const k8sIcon = Server;

    return (
        <section className="space-y-12 animate-in fade-in duration-1000">
            {/* Hero Header */}
            <div className="relative glass-dark rounded-[60px] p-12 overflow-hidden border border-emerald-500/20">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none flex items-center justify-center">
                    <BioQuantumSphere />
                </div>

                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                        <Zap className="w-3 h-3 text-emerald-400" />
                        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Quantum Engine Active</span>
                    </div>
                    <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-4">
                        LuminaX Bio-Quantum <br />
                        <span className="text-emerald-500">Matrix Core</span>
                    </h2>
                    <p className="text-lg text-slate-400 font-medium leading-relaxed mb-8">
                        Sinfonía Bio-Digital: Inteligencia Híbrida Cuántica con Privacidad de Espejo y Soberanía de Datos Directa en el Nexus.
                    </p>
                    
                    <div className="flex flex-wrap gap-4">
                        <button className="px-8 py-4 bg-emerald-500 text-slate-900 rounded-[20px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                            Sincronizar Nexus
                        </button>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-[20px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                            Terminal de Control
                        </button>
                    </div>
                </div>
            </div>

            {/* Nexus Quantum Monitoring Cluster */}
            <div className="space-y-6">
                <div className="flex items-center gap-4 px-6">
                    <div className="w-12 h-[1px] bg-emerald-500/30" />
                    <h3 className="text-sm font-black text-white uppercase tracking-[0.4em]">Núcleo Nexus: Red de Confianza Cuántica Virtual</h3>
                </div>
                <NexusQuantumCluster />
            </div>

            {/* Stack Status & Bio-Matrix */}
            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="glass rounded-[40px] p-8 border border-white/5 h-full">
                        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                            <Workflow className="w-5 h-5 text-emerald-400" />
                            Stack Manifest (Infinix)
                        </h3>
                        <div className="space-y-4">
                            {stackItems.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl group hover:bg-emerald-500/10 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <item.icon className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                                        <div>
                                            <p className="text-xs font-bold text-white uppercase">{item.name}</p>
                                            <p className="text-[8px] text-emerald-500 font-black uppercase tracking-tighter">{item.detail}</p>
                                        </div>
                                    </div>
                                    <span className="px-2 py-0.5 bg-emerald-500/10 text-[8px] text-emerald-400 font-black uppercase rounded-full border border-emerald-500/20">
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass rounded-[40px] p-8 border border-emerald-500/20 bg-emerald-500/5">
                        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                            <Eye className="w-5 h-5 text-emerald-400" />
                            Filtro de Frecuencia
                        </h3>
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <span>Resonancia Actual</span>
                                    <span className="text-emerald-400">{frequency} Hz</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="396" 
                                    max="963" 
                                    value={frequency}
                                    onChange={(e) => setFrequency(parseInt(e.target.value))}
                                    className="w-full h-1 bg-emerald-900/50 rounded-full appearance-none cursor-pointer accent-emerald-500"
                                />
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/5">
                                <div>
                                    <p className="text-[10px] font-black text-white uppercase">Espejo Ético</p>
                                    <p className="text-[8px] text-slate-500 uppercase tracking-widest">Procesamientos de Ecos s/ Almacenamiento</p>
                                </div>
                                <button 
                                    onClick={() => setIsMirrorActive(!isMirrorActive)}
                                    className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${isMirrorActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-sm ${isMirrorActive ? 'translate-x-6' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-8 space-y-8">
                    {/* Pipeline RAG Dinámico */}
                    <div className="glass rounded-[40px] p-8 border border-white/5 relative overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/30">
                                    <Braces className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">Pipeline RAG Dinámico LoRA</h3>
                                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Adaptación Proactiva de Bio-Marcadores</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            <div className="flex-1 w-full bg-black/40 p-6 rounded-3xl border border-white/5">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black text-slate-500 uppercase">Input Bio-Data</span>
                                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                                </div>
                                <div className="h-2 bg-emerald-900/20 rounded-full overflow-hidden">
                                    <motion.div animate={{ width: ['0%', '100%'] }} transition={{ duration: 2, repeat: Infinity }} className="h-full bg-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]" />
                                </div>
                                <p className="mt-4 text-[8px] font-mono text-emerald-400/60 leading-tight">
                                    INGESTING: {user?.email || 'ANONYMOUS'}_BIO_SIGNATURE... <br />
                                    MAPPING TO: LoRA_LAYER_7_ADAPTIVE...
                                </p>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="w-8 h-8 rounded-full border border-emerald-500/20 flex items-center justify-center">
                                    <div className="w-1 hex-line bg-emerald-500/40 h-4" />
                                </div>
                            </div>
                            <div className="flex-1 w-full bg-emerald-500/5 p-6 rounded-3xl border border-emerald-500/20">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black text-emerald-400 uppercase">BioLLM Inferencia</span>
                                    <Cpu className="w-4 h-4 text-emerald-400" />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[8px] font-bold text-white uppercase">
                                        <span>Confianza</span>
                                        <span>99.8%</span>
                                    </div>
                                    <div className="h-1 bg-emerald-900/50 rounded-full overflow-hidden">
                                        <div className="w-[99.8%] h-full bg-emerald-500" />
                                    </div>
                                </div>
                                <p className="mt-4 text-[8px] font-mono text-white/40 leading-tight italic">
                                    "La coherencia cuántica detectada sugiere una alineación total con el ADN funcional del agente Sentinel."
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bio-Geospatial Grid */}
                    <div className="glass h-[500px] rounded-[40px] border border-white/10 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-50" />
                        
                        {/* Simulation Grid */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                            <div className="w-full h-full border border-emerald-500/10 grid grid-cols-12 grid-rows-12">
                                {Array.from({ length: 144 }).map((_, i) => (
                                    <div key={i} className="border-[0.5px] border-emerald-500/5" />
                                ))}
                            </div>
                        </div>

                        <div className="absolute top-8 left-8 z-10">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Matriz Geo-IA Synapse</h3>
                            <p className="text-xs text-emerald-500 font-bold uppercase tracking-[0.3em] mt-1">Mapeo de Biosensores Real-time</p>
                        </div>

                        <div className="absolute bottom-8 left-8 right-8 z-10 flex items-center justify-between bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-3xl">
                            <div className="flex gap-8">
                                <div className="text-center">
                                    <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Carga Synapse</p>
                                    <p className="text-lg font-black text-emerald-400">42.8%</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Nodos Activos</p>
                                    <p className="text-lg font-black text-white">89/128</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Telemetría</p>
                                    <p className="text-lg font-black text-white">12.4 GB/s</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Inference Hub OK</span>
                            </div>
                        </div>

                        {/* Interactive UI Overlay for Geo Map */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Network className="w-64 h-64 text-emerald-500/20 animate-pulse" />
                            <div className="absolute flex flex-col items-center">
                                <div className="w-32 h-32 border-2 border-emerald-500/20 rounded-full animate-spin-slow flex items-center justify-center p-4">
                                    <div className="w-full h-full border-2 border-emerald-500/40 rounded-full animate-reverse-spin border-dashed" />
                                </div>
                                <p className="mt-4 text-[10px] text-emerald-500 font-mono animate-pulse">ESTABLECIENDO ENLACE CUÁNTICO...</p>
                            </div>
                        </div>
                    </div>

                    {/* Quantum Ledger */}
                    <div className="glass rounded-[40px] p-8 border border-white/5">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/30">
                                    <Lock className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">Ledger Cuántico Inmutable</h3>
                                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Trazabilidad Ética & Auditoría Nexus</p>
                                </div>
                            </div>
                            <button className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 text-[10px] text-slate-400 font-bold uppercase tracking-widest transition-all">
                                <Share2 className="w-3 h-3" />
                                Exportar Auditoría
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <QuantumLedgerItem 
                                timestamp="2026-05-19 08:32:01" 
                                type="Bio-Marker Validation" 
                                hash="QE_BIO_7756_YVUM_RQHD_YZUD" 
                                status="Valid" 
                            />
                            <QuantumLedgerItem 
                                timestamp="2026-05-19 08:31:45" 
                                type="Neural Synapse Echo" 
                                hash="NS_ECHO_P_001_8823_LX" 
                                status="Valid" 
                            />
                            <QuantumLedgerItem 
                                timestamp="2026-05-19 08:30:12" 
                                type="Ethical Mirror Audit" 
                                hash="EM_AUDIT_TRUST_NET_X" 
                                status="Valid" 
                            />
                            <QuantumLedgerItem 
                                timestamp="2026-05-19 08:28:55" 
                                type="ZKP Authentication" 
                                hash="ZKP_AUTH_USER_LX_99" 
                                status="Secured" 
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Architecture Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-12 bg-white/5 rounded-[60px] border border-white/10">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Scale className="w-5 h-5 text-emerald-500" />
                        <h4 className="text-sm font-black text-white uppercase tracking-widest">Espejo Ético</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Arquitectura de procesamiento de ecos de pensamiento sin almacenamiento de intenciones primarias. Privacidad del Yo garantizada.
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Terminal className="w-5 h-5 text-emerald-500" />
                        <h4 className="text-sm font-black text-white uppercase tracking-widest">Inferencia Híbrida</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        BioLLM refactorizado con capas LoRA dinámicas para especialización proactiva en biomarcadores geo-localizados.
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Server className="w-5 h-5 text-emerald-500" />
                        <h4 className="text-sm font-black text-white uppercase tracking-widest">Orquestación Nexus</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Capa de abstracción cuántica virtual integrando infraestructura Infinix con nodos de computación híbrida.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LuminaXCore;
