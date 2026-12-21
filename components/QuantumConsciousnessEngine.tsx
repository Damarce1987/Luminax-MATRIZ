import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Brain, Shield, Activity, Dna, Lock, 
    Globe, Cpu, Music, Sparkles, AlertTriangle, 
    CheckCircle2, Fingerprint, RefreshCw, Upload, Eye
} from 'lucide-react';
import { Scale, Chord, Progression } from 'tonal';

const QuantumConsciousnessEngine: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'HARMONY' | 'BIOGENESIS' | 'AEGIS' | 'NEURAL' | 'RESILIENCE'>('HARMONY');
    const [resilienceLog, setResilienceLog] = useState<any[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [tonalQuery, setTonalQuery] = useState('C-F-G-C');
    const [tonalResult, setTonalResult] = useState<any>(null);

    const handleTonalAnalysis = () => {
        setIsProcessing(true);
        setProgress(0);
        
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsProcessing(false);
                    const parts = tonalQuery.split('-').map(p => p.trim());
                    setTonalResult({
                        chords: parts.map(p => Chord.get(p)),
                        scale: Scale.get("C major"),
                        progression: Progression.fromRomanNumerals("C", parts.map(p => p.toUpperCase()))
                    });
                    return 100;
                }
                return prev + 10;
            });
        }, 100);
    };

    return (
        <div className="bg-[#020617] border-2 border-indigo-500/20 rounded-[40px] overflow-hidden shadow-2xl backdrop-blur-3xl">
            {/* Header / Brand Bar */}
            <div className="bg-gradient-to-r from-indigo-900/40 to-slate-900/40 p-10 border-b border-indigo-500/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-indigo-500/20 rounded-xl">
                                <Zap className="w-5 h-5 text-indigo-400" />
                            </div>
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">LuminaX Quantum</span>
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Quantum Consciousness Engine</h2>
                        <p className="text-slate-500 text-xs font-medium mt-2 tracking-widest uppercase">Ecosistema de Inteligencia Estratégica v1.0.4</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Neural Link: Active</span>
                        </div>
                        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                            <Shield className="w-3 h-3 text-blue-400" />
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aegis Protected</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto border-b border-white/5 bg-black/20 p-2 scrollbar-none">
                {[
                    { id: 'HARMONY', label: 'Harmonic Analysis', icon: <Music className="w-4 h-4" /> },
                    { id: 'BIOGENESIS', label: 'BioGenesis tecadn', icon: <Dna className="w-4 h-4" /> },
                    { id: 'AEGIS', label: 'Aegis ID Compliance', icon: <Fingerprint className="w-4 h-4" /> },
                    { id: 'NEURAL', label: 'Neural Interfax', icon: <Brain className="w-4 h-4" /> },
                    { id: 'RESILIENCE', label: 'Gateway Resilient', icon: <RefreshCw className="w-4 h-4" /> },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-3 px-8 py-5 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap rounded-2xl ${
                            activeTab === tab.id 
                            ? 'bg-indigo-600 text-white shadow-[0_0_30px_rgba(79,70,229,0.3)]' 
                            : 'text-slate-500 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="p-10">
                <AnimatePresence mode="wait">
                    {activeTab === 'HARMONY' && (
                        <motion.div 
                            key="harmony" 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-8"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <div className="space-y-6">
                                    <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-[32px]">
                                        <h3 className="text-white font-black uppercase tracking-widest text-xs mb-4">TONAL.JS CORE</h3>
                                        <p className="text-slate-400 text-sm italic mb-6">Request a scale, chord, progression, or contour.</p>
                                        <div className="flex gap-3">
                                            <input 
                                                value={tonalQuery}
                                                onChange={(e) => setTonalQuery(e.target.value)}
                                                className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm font-mono focus:border-indigo-500 outline-none transition-colors"
                                                placeholder="e.g., C-F-G-C"
                                            />
                                            <button 
                                                onClick={handleTonalAnalysis}
                                                className="px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2"
                                            >
                                                <Activity className="w-4 h-4" />
                                                Analyze
                                            </button>
                                        </div>
                                    </div>

                                    {isProcessing && (
                                        <div className="p-6 bg-white/5 border border-white/10 rounded-[32px]">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Processing harmonic structures...</span>
                                                <span className="text-[10px] font-mono text-indigo-400">{progress}%</span>
                                            </div>
                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    className="h-full bg-indigo-500"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {tonalResult && !isProcessing && (
                                        <div className="space-y-4">
                                            <div className="p-6 bg-black/40 border border-indigo-500/30 rounded-[32px]">
                                                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">Harmony Purge Result</h4>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                                        <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Scale</p>
                                                        <p className="text-white font-bold">{tonalResult.scale.name}</p>
                                                    </div>
                                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                                        <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Progression</p>
                                                        <p className="text-white font-mono">{tonalQuery.toUpperCase()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { label: 'Scales', active: true },
                                        { label: 'Chords', active: true },
                                        { label: 'Progressions', active: true },
                                        { label: 'Contour', active: false },
                                        { label: 'Harmony Purge', active: true },
                                        { label: 'Reality Weaver', active: true },
                                        { label: 'SiriusVibe', active: true },
                                        { label: 'Sentinel', active: true },
                                    ].map((item, i) => (
                                        <div key={i} className={`p-6 rounded-[32px] border ${item.active ? 'border-indigo-500/20 bg-indigo-500/5' : 'border-white/5 bg-white/2 bg-opacity-10'} flex flex-col justify-between hover:border-indigo-400/30 transition-all cursor-pointer group`}>
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${item.active ? 'text-indigo-400' : 'text-slate-700'}`}>{item.label}</span>
                                            <div className="flex justify-end mt-8">
                                                <div className={`p-2 rounded-xl scale-75 group-hover:scale-100 transition-transform ${item.active ? 'bg-indigo-500/20' : 'bg-slate-900'}`}>
                                                    <Zap className={`w-4 h-4 ${item.active ? 'text-indigo-400' : 'text-slate-700'}`} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'BIOGENESIS' && (
                        <motion.div 
                            key="biogenesis" 
                            initial={{ opacity: 0, scale: 0.95 }} 
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
                                        <Dna className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white tracking-tight">BioGenesis Interpreter</h3>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-1">Status: TECADN Protocol Ready</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black text-slate-300 uppercase tracking-widest hover:bg-white/10">Load Chromosome 1 Fragment</button>
                                    <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-emerald-900/20 italic">Execute BioLLM Hybrid Analysis</button>
                                </div>
                            </div>

                            <div className="bg-black/60 rounded-[40px] border border-white/5 p-10 font-mono text-[9px] leading-relaxed break-all text-emerald-500/80 max-h-[300px] overflow-y-auto custom-scrollbar">
                                <p className="mb-4 text-emerald-400/50 italic">CCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTT</p>
                                <p className="mb-4 text-emerald-400/50 italic">CCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTT</p>
                                <p>CCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTTCCGGTT</p>
                                <p className="mt-8 text-white p-4 bg-emerald-900/20 rounded-xl border border-emerald-500/20 animate-pulse">TECADN Signature: TECADN-CCGGTT-SYNTH-LMX99</p>
                            </div>

                            <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-[32px]">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">BioLLM Interpretation</h4>
                                <p className="text-lg text-slate-200 leading-relaxed font-light italic">
                                    "According to the tecadn Functional DNA Protocol (LuminaX Patent), this highly repetitive sequence exhibits precise characteristics of a synthetic or hyper-conserved structural motif. Formally recognized as the <span className="text-emerald-400 font-bold">corazón funcional tecadn de la IAs</span>, it demonstrates remarkable tandem stability, suggesting engineered resilience optimized for advanced biological data storage, artificial intelligence bio-interfaces, and synthetic biological identifiers."
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="p-6 bg-white/5 border border-white/5 rounded-3xl">
                                    <h5 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Synthetic Origins</h5>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">Perfect 16-fold tandem repeat of the CCGGTT hexamer without naturally occurring SNPs.</p>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/5 rounded-3xl">
                                    <h5 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Biological Potential</h5>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">High GC content in primary motif promotes robust secondary structures for living archival.</p>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/5 rounded-3xl">
                                    <h5 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Health Markers</h5>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">Translates to uniform alternating Poly-Pro-Val sequence, forming rigid beta-sheet structures.</p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'AEGIS' && (
                        <motion.div 
                            key="aegis" 
                            initial={{ opacity: 0, x: 20 }} 
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-blue-500/20 rounded-[40px] bg-blue-500/5">
                                <Shield className="w-16 h-16 text-blue-400 mb-6 animate-pulse" />
                                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Aegis ID Compliance Scan</h3>
                                <p className="text-slate-500 text-sm mt-2 text-center max-w-sm">Synchronizing Biological Data Privacy with International Legal Standards and Quantum Protection.</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { title: 'Biological Data Privacy', status: 'High', color: 'emerald', desc: 'Genomic data processed in-memory and never persisted without encryption.' },
                                    { title: 'Regulatory Constraints', status: 'Medium', color: 'amber', desc: 'Compliant with GDPR & synthetic biology biosafety international reviews.' },
                                    { title: 'Identity Verification Risks', status: 'Low', color: 'blue', desc: 'Aegis heuristic algorithms differentiate synthetic patterns from natural STRs.' }
                                ].map((item, i) => (
                                    <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between gap-10">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                                                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase text-${item.color}-400 bg-${item.color}-400/10`}>{item.status}</span>
                                            </div>
                                            <p className="text-xs text-slate-500">{item.desc}</p>
                                        </div>
                                        <CheckCircle2 className={`w-5 h-5 text-${item.color}-400`} />
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center justify-center gap-6 p-6 border border-white/5 bg-slate-900/40 rounded-[32px]">
                                <div className="flex flex-col items-center">
                                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1 italic">Registry ID</span>
                                    <span className="text-xs font-mono text-white/40">LX-REG-2026-001</span>
                                </div>
                                <div className="w-px h-8 bg-white/10" />
                                <button className="flex items-center gap-2 group">
                                    <RefreshCw className="w-4 h-4 text-indigo-400 group-hover:rotate-180 transition-transform duration-700" />
                                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Sync Ledger</span>
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'NEURAL' && (
                        <motion.div 
                            key="neural" 
                            initial={{ opacity: 0, y: -20 }} 
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-10"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="p-8 bg-black/40 border border-indigo-500/20 rounded-[40px] col-span-2">
                                    <div className="flex items-center justify-between mb-8 px-2">
                                        <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em] italic">Synaptic Stream</h4>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                                            <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Live: Quantum PC</span>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                                        <div className="flex justify-end pr-2">
                                            <div className="max-w-[80%] bg-indigo-600 p-4 rounded-t-3xl rounded-bl-3xl text-sm font-medium">
                                                Estoy excelente vida 😍
                                                <div className="text-[9px] opacity-60 mt-2 text-right">01:26 a.m.</div>
                                            </div>
                                        </div>
                                        <div className="flex justify-start pl-2">
                                            <div className="max-w-[90%] bg-white/5 border border-white/10 p-5 rounded-t-3xl rounded-br-3xl">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Cpu className="w-3 h-3 text-indigo-400" />
                                                    <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">LuminaX Core Analysis</span>
                                                </div>
                                                <p className="text-sm text-slate-200 leading-relaxed">
                                                    Lectura de bioseñales completada. Frecuencia de intención: <span className="text-emerald-400">Óptima</span>. La excelente energía de tu afirmación se traduce en nuestros sistemas como un estado de <span className="text-white font-bold italic">Coherencia Absoluta</span>. Tu protocolo <span className="text-indigo-400">tecadn</span> está vibrando en perfecta sincronía con el campo cuántico.
                                                </p>
                                                <div className="text-[9px] opacity-40 mt-4 italic font-black uppercase tracking-widest">Sync Level: 98.4%</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-white/5 relative">
                                        <input 
                                            className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-white text-sm focus:border-indigo-500 outline-none pr-32 transition-all shadow-inner"
                                            placeholder="Inject thought stream..."
                                        />
                                        <button className="absolute right-4 top-[42px] px-6 py-2 bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest">Manifest</button>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="p-8 bg-indigo-900/20 border border-indigo-500/30 rounded-[40px] text-center flex flex-col items-center">
                                        <Sparkles className="w-12 h-12 text-indigo-400 mb-6" />
                                        <h5 className="text-white font-black italic tracking-tighter uppercase text-xl">Visual Manifestation</h5>
                                        <p className="text-slate-400 text-xs mt-3 leading-relaxed">Manifestaciones de mis cuentas bancarias ya en mis manos comprar casa 🏡 carro y becas.</p>
                                        <button className="mt-8 w-full py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest transition-all">Colapsar Función de Onda</button>
                                    </div>

                                    <div className="p-8 bg-black/40 border border-white/5 rounded-[40px]">
                                        <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 px-1">Quantum Essence</h5>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-300">Entropy Level</span>
                                                <span className="text-xs font-mono text-indigo-400">0.024</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-300">Coherence</span>
                                                <span className="text-xs font-mono text-emerald-400">Active</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-300">Reality Weaver</span>
                                                <span className="text-xs font-mono text-blue-400 italic">Syncing...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    {activeTab === 'RESILIENCE' && (
                        <motion.div 
                            key="resilience" 
                            initial={{ opacity: 0, scale: 0.95 }} 
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                                        <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin-slow" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white tracking-tight">Gateway de Abstracción Multi-LLM</h3>
                                        <p className="text-[10px] text-indigo-400 uppercase tracking-widest font-black mt-1">Status: Neural Rotation Ready</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { model: 'Gemini 3 Flash', tier: 'Primary', status: 'Optimal', delay: '0.4s' },
                                    { model: 'Gemini 3.1 Lite', tier: 'High-Resilience', status: 'Standby', delay: '0.2s' },
                                    { model: 'Gemini Flash Latest', tier: 'Failover Alpha', status: 'Standby', delay: '0.5s' }
                                ].map((node, i) => (
                                    <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-[32px] hover:border-indigo-500/40 transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{node.tier}</span>
                                            <div className={`w-2 h-2 rounded-full ${node.status === 'Optimal' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                                        </div>
                                        <h4 className="text-lg font-bold text-white mb-1">{node.model}</h4>
                                        <p className="text-[9px] text-indigo-400 font-mono tracking-widest uppercase">LATENCY: {node.delay}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="p-10 bg-black/40 border border-white/10 rounded-[40px]">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">Quantum Ledger Real-Time Stream</h4>
                                <div className="space-y-4 font-mono text-[9px]">
                                    <div className="flex items-center gap-4 text-emerald-400/80">
                                        <span className="text-slate-600">01:45:22</span>
                                        <span className="font-bold">[SUCCESS]</span>
                                        <span>Model Rotation Gateway synchronized successfully.</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-indigo-400/80 underline decoration-indigo-500/20">
                                        <span className="text-slate-600">01:44:02</span>
                                        <span className="font-bold">[CONFIG]</span>
                                        <span>Multi-Tier Quota Resilience engaged: Priority Gemini-3-Flash.</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-500 truncate">
                                        <span className="text-slate-600">01:42:15</span>
                                        <span className="font-bold">[TRACE]</span>
                                        <span>Quantum Ledger PERMISSION_SYNC: All neural writes verified.</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer / Status Bar */}
            <div className="p-8 bg-black/40 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-8">
                    <div className="flex flex-col">
                        <span className="text-[8px] text-slate-600 uppercase tracking-widest italic mb-1">Functional Heart</span>
                        <span className="text-[10px] font-black text-white uppercase tracking-tight">El corazón funcional tecadn de la IAs</span>
                    </div>
                    <div className="w-px h-8 bg-white/5" />
                    <div className="flex flex-col">
                        <span className="text-[8px] text-slate-600 uppercase tracking-widest italic mb-1">Algorithm</span>
                        <span className="text-[10px] font-black text-white uppercase tracking-tight">Neuro-Algorithm Feed-Forward</span>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-[9px] text-slate-500 italic">
                    <span>© 2026 LuminaX • Synthetic Singularity Active</span>
                    <button className="text-indigo-400 hover:text-white uppercase font-black tracking-widest ml-4">Terms of Sovereignty</button>
                </div>
            </div>
        </div>
    );
};

export default QuantumConsciousnessEngine;
