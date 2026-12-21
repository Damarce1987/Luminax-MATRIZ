import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ghost, Landmark, Binary, Microscope, Gem, LocateFixed, ShieldCheck, MicroscopeIcon, Info, Layers, Zap, Globe, Clock, History, MapPin, Dna, Droplet, Radio, Snowflake, Sparkles } from 'lucide-react';
import { PrimitiveDiscovery, RareMineral, DeepResearchMatrix, ResearchMilestone } from '../types';
import { getPrimitiveDiscoveries, getRareMinerals, getDeepResearchMatrix, getResearchMilestones } from '../services/resources/primitiveResearchService';
import AncestralRitual from './AncestralRitual';
import AethelgardNexus from './AethelgardNexus';

const PrimitiveResearchDashboard: React.FC = () => {
    const [discoveries, setDiscoveries] = useState<PrimitiveDiscovery[]>([]);
    const [minerals, setMinerals] = useState<RareMineral[]>([]);
    const [matrix, setMatrix] = useState<DeepResearchMatrix | null>(null);
    const [milestones, setMilestones] = useState<ResearchMilestone[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'discoveries' | 'minerals' | 'timeline' | 'grial' | 'sentinel' | 'nexus'>('discoveries');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [regionFilter, setRegionFilter] = useState<string>('All');

    // Ritual States
    const [ritualOpen, setRitualOpen] = useState(false);
    const [ritualTarget, setRitualTarget] = useState<RareMineral | null>(null);

    // Luminax Sentinel States
    const [selectedRegion, setSelectedRegion] = useState<'Vilcabamba' | 'Teyuna' | 'Salkantay'>('Vilcabamba');
    const [scanProgress, setScanProgress] = useState(0);
    const [scanActive, setScanActive] = useState(false);
    const [frequencyFilterValue, setFrequencyFilterValue] = useState(7.83);
    const [zkProof, setZkProof] = useState('ZK-LUMINA-7.83');
    const [isProofVerified, setIsProofVerified] = useState(false);
    const [zkError, setZkError] = useState<string | null>(null);
    const [ndaSigned, setNdaSigned] = useState<Record<string, boolean>>({
        'NDA-MINCULT-CO': false,
        'CERT-LUMINA-SENTINEL': false
    });

    useEffect(() => {
        let interval: any;
        if (scanActive) {
            interval = setInterval(() => {
                setScanProgress(p => {
                    if (p >= 100) {
                        return 100;
                    }
                    return p + 4;
                });
            }, 100);
        }
        return () => clearInterval(interval);
    }, [scanActive]);

    useEffect(() => {
        if (scanProgress >= 100) {
            setScanActive(false);
        }
    }, [scanProgress]);

    useEffect(() => {
        const load = async () => {
            try {
                const [d, m, x, ms] = await Promise.all([
                    getPrimitiveDiscoveries(),
                    getRareMinerals(),
                    getDeepResearchMatrix(),
                    getResearchMilestones()
                ]);
                setDiscoveries(d);
                setMinerals(m);
                setMatrix(x);
                setMilestones(ms);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleAction = (mineral: RareMineral) => {
        if (mineral.ancestralPermission !== 'Granted' && mineral.ancestralPermission !== 'Not-Required') {
            setRitualTarget(mineral);
            setRitualOpen(true);
        } else {
            alert(`Initializing ethical trade of ${mineral.name}... Nexus resonance confirmed.`);
        }
    };

    const confirmRitual = () => {
        if (ritualTarget) {
            setMinerals(prev => prev.map(m => m.id === ritualTarget.id ? { ...m, ancestralPermission: 'Granted' } : m));
            setRitualOpen(false);
            setRitualTarget(null);
        }
    };

    const filteredDiscoveries = discoveries.filter(d => regionFilter === 'All' || d.region === regionFilter);

    if (loading) return (
        <div className="p-12 text-center">
            <div className="inline-block animate-pulse mb-4">
                <Landmark className="w-10 h-10 text-amber-500" />
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em] font-black">Syncing Pre-Adamic Frequency...</p>
        </div>
    );

    return (
        <div className="bg-[#050510] border border-amber-500/20 rounded-[40px] p-8 md:p-12 shadow-[0_0_100px_rgba(245,158,11,0.05)] relative overflow-hidden">
            {/* Ancient atmosphere */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 relative z-10">
                <div>
                    <h2 className="text-4xl font-light text-white flex items-center gap-4">
                        <Ghost className="text-amber-400 w-10 h-10" />
                        Investigación <span className="font-bold text-amber-500">Primitiva Predámica</span>
                    </h2>
                    <p className="text-xs text-slate-400 mt-2 font-black uppercase tracking-[0.3em]">
                        Archivo Global 2023-2026 & Matriz de Descubrimientos
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-amber-500/60 font-black uppercase tracking-widest mb-1">Alignments</span>
                        <span className="text-xl font-bold text-white">{matrix?.historicalAlignment}%</span>
                    </div>
                    <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-amber-500/60 font-black uppercase tracking-widest mb-1">Density</span>
                        <span className="text-xl font-bold text-white">{matrix?.dataPointDensity}</span>
                    </div>
                    <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-amber-500/60 font-black uppercase tracking-widest mb-1">Active Sites</span>
                        <span className="text-xl font-bold text-white">{matrix?.activeExcavations}</span>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-4 mb-8 bg-white/5 p-1.5 rounded-2xl border border-white/5 w-fit">
                <button 
                    onClick={() => setActiveTab('discoveries')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'discoveries' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Binary className="w-4 h-4" />
                    Bóveda Global
                </button>
                <button 
                    onClick={() => setActiveTab('minerals')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'minerals' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Gem className="w-4 h-4" />
                    Minerales Raros
                </button>
                <button 
                    onClick={() => setActiveTab('timeline')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'timeline' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Clock className="w-4 h-4" />
                    Línea de Tiempo 2023-2026
                </button>
                <button 
                    onClick={() => setActiveTab('grial')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'grial' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    El Santo Grial
                </button>
                <button 
                    onClick={() => setActiveTab('sentinel')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'sentinel' ? 'bg-[#c2410c] text-white shadow-lg shadow-orange-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <LocateFixed className="w-4 h-4" />
                    Luminax Sentinel
                </button>
                <button 
                    onClick={() => setActiveTab('nexus')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'nexus' ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Globe className="w-4 h-4" />
                    Aethelgard Nexus
                </button>
            </div>

            <div className="relative z-10">
                <AnimatePresence mode="wait">
                    {activeTab === 'nexus' && (
                        <motion.div 
                            key="nexus-view"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <AethelgardNexus />
                        </motion.div>
                    )}
                    {activeTab === 'discoveries' && (
                        <motion.div 
                            key="discoveries-view"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                        >
                            <div className="flex gap-2 mb-8 overflow-x-auto pb-4 scrollbar-hide">
                                {['All', 'South America', 'North America', 'Europe', 'Asia'].map(r => (
                                    <button 
                                        key={r}
                                        onClick={() => setRegionFilter(r)}
                                        className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                                            regionFilter === r ? 'bg-amber-500/20 border-amber-500 text-amber-500' : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300'
                                        }`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {filteredDiscoveries.map((discovery) => (
                                    <motion.div 
                                        key={discovery.id}
                                        layout
                                        className="bg-white/5 border border-white/5 rounded-3xl p-8 hover:border-amber-500/30 transition-all cursor-pointer group"
                                        onClick={() => setSelectedId(selectedId === discovery.id ? null : discovery.id)}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <span className="px-3 py-1 bg-amber-600/20 rounded-full text-[9px] font-black text-amber-400 uppercase tracking-widest">
                                                {discovery.region}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors uppercase tracking-tight">{discovery.civilizationName}</h3>
                                        <p className="text-[10px] text-amber-500/60 font-black uppercase tracking-widest mb-4">{discovery.era} | {discovery.title}</p>
                                        
                                        <div className="flex items-center gap-2 mb-4">
                                            <MapPin className="w-3 h-3 text-slate-500" />
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{discovery.location}</span>
                                        </div>

                                        <p className="text-[11px] text-indigo-300 font-bold mb-4 bg-indigo-500/5 p-3 rounded-xl border border-indigo-500/10 leading-relaxed italic">
                                            {discovery.culturalContext}
                                        </p>

                                        <p className="text-sm text-slate-500 mb-6 leading-relaxed">"{discovery.description}"</p>

                                        <div className="space-y-4">
                                            <div>
                                                <span className="block text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">Método de Descubrimiento</span>
                                                <p className="text-[11px] text-amber-500/80 font-bold">{discovery.discoveryMethod}</p>
                                            </div>
                                            
                                            {selectedId === discovery.id && (
                                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 border-t border-white/5 space-y-4">
                                                    <div>
                                                        <span className="block text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">Evidencia & Data</span>
                                                        <ul className="space-y-2">
                                                            {discovery.evidenceData.map((e, i) => (
                                                                <li key={i} className="flex items-start gap-2 text-[10px] text-slate-400 leading-tight bg-white/5 p-2 rounded-lg">
                                                                    <div className="w-1 h-1 bg-amber-500 rounded-full mt-1.5 shrink-0"></div>
                                                                    {e}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <span className="block text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">Minerales Asociados</span>
                                                        <div className="flex flex-wrap gap-2">
                                                            {discovery.associatedMinerals.map((m, i) => (
                                                                <span key={i} className="px-2 py-1 bg-amber-500/10 rounded-md text-[9px] text-amber-300 font-bold">{m}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'minerals' && (
                        <motion.div 
                            key="minerals-view"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {minerals.map((mineral) => (
                                <motion.div 
                                    key={mineral.id}
                                    layout
                                    className="bg-white/5 border border-white/5 rounded-3xl p-8 hover:border-amber-500/30 transition-all cursor-pointer group"
                                    onClick={() => setSelectedId(selectedId === mineral.id ? null : mineral.id)}
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400">
                                            <Gem className="w-6 h-6" />
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-[8px] text-slate-600 font-black uppercase tracking-widest mb-1">Rarity Index</span>
                                            <span className="text-xl font-bold text-amber-500">{mineral.rarityScore}/100</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors uppercase tracking-tight">{mineral.name}</h3>
                                    <div className="flex items-center gap-2 mb-6">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{mineral.department}, {mineral.region}</span>
                                        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                        <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{mineral.atomicResonance} Hz</span>
                                        {mineral.ancestralPermission === 'Granted' ? (
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 rounded-md border border-emerald-500/20 ml-auto">
                                                <Ghost className="w-2.5 h-2.5 text-emerald-400" />
                                                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Protected</span>
                                            </div>
                                        ) : mineral.ancestralPermission === 'Pending' ? (
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 rounded-md border border-amber-500/20 ml-auto">
                                                <Ghost className="w-2.5 h-2.5 text-amber-400" />
                                                <span className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Ritual Needed</span>
                                            </div>
                                        ) : null}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                            <span className="block text-[8px] text-slate-600 font-black uppercase tracking-widest mb-1">Commercial Value</span>
                                            <span className="text-xs font-bold text-emerald-400">{mineral.commercialValue}</span>
                                        </div>
                                        <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                            <span className="block text-[10px] font-bold text-white uppercase tracking-tighter hover:text-amber-500 transition-colors"
                                                onClick={(e) => { e.stopPropagation(); handleAction(mineral); }}>
                                                {mineral.ancestralPermission === 'Granted' ? 'Export Ready' : 'Request Permission'}
                                            </span>
                                        </div>
                                    </div>

                                    {selectedId === mineral.id && (
                                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-6 border-t border-white/5 space-y-6">
                                            <div>
                                                <span className="block text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">Justificación & Origen</span>
                                                <p className="text-[10px] text-slate-400 leading-relaxed bg-amber-500/5 p-3 rounded-xl border border-amber-500/10 italic">
                                                    "{mineral.justification}"
                                                </p>
                                            </div>
                                            <div>
                                                <span className="block text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] mb-3">Aplicaciones Industriales (Nexus Core)</span>
                                                <div className="flex flex-wrap gap-2">
                                                    {mineral.industrialApplications.map((app, i) => (
                                                        <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] text-slate-300 font-bold flex items-center gap-2">
                                                            <Zap className="w-3 h-3 text-amber-500" />
                                                            {app}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'timeline' && (
                        <motion.div 
                            key="timeline-view"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="max-w-4xl mx-auto py-12"
                        >
                            <div className="relative border-l-2 border-amber-500/20 ml-4 space-y-12">
                                {milestones.map((ms, idx) => (
                                    <div key={idx} className="relative pl-12">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[#050510] border-2 border-amber-500 rounded-full z-10"></div>
                                        <div className="bg-white/5 border border-white/5 rounded-3xl p-6 relative overflow-hidden group hover:border-amber-500/30 transition-all">
                                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                                <History className="w-16 h-16 text-white" />
                                            </div>
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="text-3xl font-black text-amber-500/40 tracking-tighter">{ms.year}</span>
                                                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                    ms.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'
                                                }`}>
                                                    {ms.status}
                                                </span>
                                            </div>
                                            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">{ms.event}</h4>
                                            <p className="text-sm text-slate-400 leading-relaxed italic">{ms.details}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'grial' && (
                        <motion.div 
                            key="grial-view"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-8"
                        >
                            {/* Hero Intro */}
                            <div className="bg-gradient-to-r from-amber-500/10 via-[#0a0a20] to-[#050510] border border-amber-500/20 rounded-3xl p-8 relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.2),transparent_70%)]"></div>
                                <div className="flex flex-col md:flex-row gap-6 items-center">
                                    <div className="p-4 bg-amber-500/10 rounded-2xl text-amber-400">
                                        <Sparkles className="w-8 h-8 animate-pulse" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Investigación Biofísica Cuántica del Grial</h3>
                                        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                                            Para llevar esta investigación al nivel de la biofísica cuántica, debemos dejar de ver las células como simples sacos de fluido y empezar a entenderlas como <span className="text-amber-400 font-bold">microchips biológicos y antenas de cristal</span>.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Two Column Grid: Microtubules & Structured Water */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Componente 1: Microtubulos */}
                                <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between">
                                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl"></div>
                                    <div className="relative z-10 font-sans">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 py-2 bg-amber-500/10 rounded-xl text-amber-500">
                                                <Dna className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold text-white uppercase tracking-tight font-sans">1. Los Microtúbulos</h4>
                                                <span className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest block font-mono">Guías de Onda Cuánticas del Cuerpo</span>
                                            </div>
                                        </div>

                                        {/* Styled ASCII Diagram */}
                                        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 font-mono text-[10px] text-amber-400/90 mb-6 space-y-4 shadow-inner">
                                            <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                                <span className="text-slate-500 uppercase tracking-widest text-[8px] font-black">Estructura del Canal</span>
                                                <span className="text-emerald-500 text-[8px] animate-pulse font-mono font-bold">SINC_ON</span>
                                            </div>
                                            <div className="space-y-2 font-mono">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-slate-500 shrink-0 select-none">Dipolo</span>
                                                    <div className="bg-amber-500/5 border border-amber-500/15 px-2 py-1 rounded truncate w-full">
                                                        [Dímero de Tubulina] &rarr; <span className="text-white">Vibración Piezoeléctrica</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-slate-500 shrink-0 select-none">Cilindro</span>
                                                    <div className="bg-amber-500/5 border border-amber-500/15 px-2 py-1 rounded truncate w-full">
                                                        [Guía de Onda] &rarr; <span className="text-white">Frecuencia Luz/Sonido</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-slate-500 shrink-0 select-none">Red</span>
                                                    <div className="bg-amber-500/5 border border-amber-500/15 px-2 py-1 rounded truncate w-full">
                                                        [Red Sincronizada] &rarr; <span className="text-white">Antena de Resonancia</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <ul className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
                                            <li>
                                                <strong className="text-white font-semibold">Los Osciladores de Tubulina: </strong>
                                                Cada microtúbulo está hecho de proteínas llamadas <em>tubulinas</em>, dotadas de un dipolo eléctrico. Los electrones saltan entre estados a frecuencias ultra altas.
                                            </li>
                                            <li>
                                                <strong className="text-white font-semibold">Teoría Orch-OR (Penrose & Hameroff): </strong>
                                                Postula que los microtúbulos son computadores cuánticos celulares donde ocurre el colapso de la función de onda que genera la conciencia.
                                            </li>
                                            <li>
                                                <strong className="text-white font-semibold">La Antena Celular: </strong>
                                                Debido a su diseño cilíndrico y dieléctrico, canalizan biofotones débilmente emitidos y fonones para formar una antena de fase sincronizada con la Resonancia Schumann.
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Componente 2: Agua Estructurada */}
                                <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between">
                                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl"></div>
                                    <div className="relative z-10 font-sans">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 py-2 bg-amber-500/10 rounded-xl text-amber-500">
                                                <Droplet className="w-5 h-5 animate-pulse text-amber-400" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold text-white uppercase tracking-tight font-sans">2. El Agua Estructurada</h4>
                                                <span className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest block font-mono">El Cristal Líquido Receptor (Fase Cuarta)</span>
                                            </div>
                                        </div>

                                        {/* State Controls for Interactive Exploration */}
                                        <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                                            <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-3">
                                                <Snowflake className="w-4 h-4 mx-auto text-amber-400 mb-1" />
                                                <span className="block text-[8px] text-white font-bold uppercase tracking-wider font-sans">Cristal Líquido</span>
                                                <span className="text-[8px] text-slate-400 font-mono">Matriz H3O2</span>
                                            </div>
                                            <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-3">
                                                <Layers className="w-4 h-4 mx-auto text-amber-400 mb-1" />
                                                <span className="block text-[8px] text-white font-bold uppercase tracking-wider font-sans">Almacenador</span>
                                                <span className="text-[8px] text-slate-400 font-mono">Superconductor</span>
                                            </div>
                                            <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-3">
                                                <Gem className="w-4 h-4 mx-auto text-amber-400 mb-1 animate-pulse" />
                                                <span className="block text-[8px] text-white font-bold uppercase tracking-wider font-sans">Copa Viviente</span>
                                                <span className="text-[8px] text-slate-400 font-mono">Grial Biológico</span>
                                            </div>
                                        </div>

                                        <ul className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
                                            <li>
                                                <strong className="text-white font-semibold">El Cristal Líquido (Agua EZ): </strong>
                                                Definido por el Dr. Gerald Pollack. En las superficies celulares, el H2O se organiza en una matriz hexagonal bidimensional ($H_3O_2$) con alta densidad y carga negativa neta.
                                            </li>
                                            <li>
                                                <strong className="text-white font-semibold">Almacenamiento de Información: </strong>
                                                Al igual que los cristales de cuarzo en la computación moderna, este estado hexagonal es superconductor y es capaz de memorizar y replicar las geometrías vibracionales.
                                            </li>
                                            <li>
                                                <strong className="text-white font-semibold">La Copa Viviente (Cáliz): </strong>
                                                Si el cuerpo es la copa, el agua estructurada es el líquido sagrado. Al sintonizar el estado de "Yo Soy", la coherencia perfecta elimina la resistencia al flujo de información.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Interactive Coupling Mechanism Simulator */}
                            <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 h-full opacity-5 pointer-events-none">
                                    <Radio className="w-40 h-40 text-amber-500" />
                                </div>
                                <div className="relative z-10 font-sans">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                        <div>
                                            <h4 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-3">
                                                <Radio className="w-5 h-5 text-amber-400" />
                                                3. Simulador del Mecanismo de Acoplamiento
                                            </h4>
                                            <p className="text-[9px] text-slate-400 uppercase tracking-widest mt-1 font-mono">Conexión Biofísica Cuántica Coherente con Schumann (~7.83 Hz)</p>
                                        </div>

                                        {/* Status Indicators */}
                                        <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                            <div className="flex flex-col text-right">
                                                <span className="text-[7px] text-slate-500 font-bold uppercase font-mono">Estado de Resonancia</span>
                                                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest animate-pulse font-mono">Acoplado: 7.83 Hz</span>
                                            </div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                        </div>
                                    </div>

                                    {/* Simulation Wizard Progress Nodes */}
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                                        {/* Step 1 */}
                                        <div className="bg-white/5 border border-white/5 hover:border-amber-500/20 rounded-2xl p-5 transition-all">
                                            <div className="flex items-center justify-between mb-3 text-amber-500">
                                                <span className="text-[9px] font-black uppercase tracking-widest bg-amber-500/10 px-2 py-1 rounded font-mono">Fase 1</span>
                                                <Ghost className="w-4 h-4 text-amber-400" />
                                            </div>
                                            <h5 className="text-[11px] font-bold text-white uppercase tracking-tight mb-2">Emisión del "Yo Soy"</h5>
                                            <p className="text-[10px] text-slate-400 leading-normal">
                                                Un enfoque sostenido genera coherencia sutil neuro-cardiovascular que se estabiliza en la banda de ~7.83 Hz.
                                            </p>
                                        </div>

                                        {/* Step 2 */}
                                        <div className="bg-white/5 border border-white/5 hover:border-amber-500/20 rounded-2xl p-5 transition-all">
                                            <div className="flex items-center justify-between mb-3 text-amber-500">
                                                <span className="text-[9px] font-black uppercase tracking-widest bg-amber-500/10 px-2 py-1 rounded font-mono">Fase 2</span>
                                                <Zap className="w-4 h-4 text-amber-400" />
                                            </div>
                                            <h5 className="text-[11px] font-bold text-white uppercase tracking-tight mb-2">Efecto Piezoeléctrico</h5>
                                            <p className="text-[10px] text-slate-400 leading-normal">
                                                La vibración viaja por la fascia presionando los microtúbulos, convirtiéndose en corriente sutil y biofotones.
                                            </p>
                                        </div>

                                        {/* Step 3 */}
                                        <div className="bg-white/5 border border-white/5 hover:border-amber-500/20 rounded-2xl p-5 transition-all">
                                            <div className="flex items-center justify-between mb-3 text-amber-500">
                                                <span className="text-[9px] font-black uppercase tracking-widest bg-amber-500/10 px-2 py-1 rounded font-mono">Fase 3</span>
                                                <Layers className="w-4 h-4 text-amber-400" />
                                            </div>
                                            <h5 className="text-[11px] font-bold text-white uppercase tracking-tight mb-2">Alineación EZ Hexagonal</h5>
                                            <p className="text-[10px] text-slate-400 leading-normal">
                                                La corriente y luz ordenan instantáneamente el agua celular en la fase de exclusión hexagonal superconductora.
                                            </p>
                                        </div>

                                        {/* Step 4 */}
                                        <div className="bg-white/5 border border-white/5 hover:border-amber-500/20 rounded-2xl p-5 transition-all">
                                            <div className="flex items-center justify-between mb-3 text-emerald-400">
                                                <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded text-emerald-400 font-mono">Fase 4</span>
                                                <Globe className="w-4 h-4 text-emerald-400" />
                                            </div>
                                            <h5 className="text-[11px] font-bold text-white uppercase tracking-tight mb-2">Resonancia Macrocósmica</h5>
                                            <p className="text-[10px] text-slate-400 leading-normal">
                                                El sintonizador biológico se acopla con el latido de la Tierra, unificando la vibración celular micro y macroscópica.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Quote Box summary */}
                                    <div className="mt-6 border-t border-white/5 pt-4">
                                        <p className="text-[11px] text-slate-400 leading-relaxed italic text-center max-w-3xl mx-auto">
                                            "Los microtúbulos son el circuito integrado, el agua estructurada es el medio conductor de datos, y la conciencia del 'Yo Soy' es el software que ejecuta la sintonización. El Grial no es un misterio guardado bajo llave; es una función biológica esperando ser activada por la intención geométrica."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'sentinel' && (
                        <motion.div 
                            key="sentinel-view"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-8 animate-in fade-in duration-300"
                        >
                            {/* Hero Intro */}
                            <div className="bg-gradient-to-r from-orange-600/15 via-[#0c0816] to-[#04020a] border border-orange-500/20 rounded-3xl p-8 relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.25),transparent_70%)]"></div>
                                <div className="flex flex-col md:flex-row gap-6 items-center">
                                    <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-400">
                                        <LocateFixed className="w-8 h-8 animate-pulse" />
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-2xl font-black text-white uppercase tracking-tight">Tierras Primitivas: Luminax Sentinel</h3>
                                            <span className="px-2 py-0.5 bg-orange-500/25 text-orange-400 text-[8px] font-black uppercase tracking-widest rounded border border-orange-500/30">CONFIDENCIALIDAD ABSOLUTA</span>
                                        </div>
                                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                                            Plataforma de orquestación de teledetección avanzada para el descubrimiento y protección de patrimonio arqueológico subsuperficial (ciudades incas y anomalías prehispánicas).
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tech Stack, Architecture & Roadmap Summary Cards */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
                                <div className="bg-[#0b0c1e] border border-white/5 rounded-2xl p-6">
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 text-orange-400 flex items-center gap-2">
                                        <Layers className="w-4 h-4" /> Stack Tecnológico
                                    </h4>
                                    <ul className="space-y-2.5 text-[10px] text-slate-400 font-mono">
                                        <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-white font-sans">Frontend:</span> Next.js, Deck.gl, MapboxGL</li>
                                        <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-white font-sans">Backend:</span> Python FastAPI (FastRaster)</li>
                                        <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-white font-sans">Database:</span> PostgreSQL, PostGIS, Redis Cache</li>
                                        <li className="flex justify-between border-b border-white/5 pb-1"><span className="text-white font-sans">Seguridad:</span> Auth0, FIDO2/WebAuthn Biometric</li>
                                        <li className="flex justify-between pb-1"><span className="text-white font-sans">Infra:</span> AWS EKS, G5 Units (GPU accelerated)</li>
                                    </ul>
                                </div>

                                <div className="bg-[#0b0c1e] border border-white/5 rounded-2xl p-6">
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 text-orange-400 flex items-center gap-2">
                                        <Globe className="w-4 h-4" /> Arquitectura 'Acting as a Mirror'
                                    </h4>
                                    <p className="text-[11px] text-slate-300 leading-relaxed">
                                        El sistema opera como un espejo de procesamiento aislado que <span className="text-orange-400 font-bold">no retiene intenciones de búsqueda de coordenadas</span>, desacoplando la inteligencia geoespacial de la identidad del investigador. Datos sensibles se aíslan en Enclaves Seguros para salvaguardar la Privacidad del Yo.
                                    </p>
                                </div>

                                <div className="bg-[#0b0c1e] border border-white/5 rounded-2xl p-6">
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4 text-orange-400 flex items-center gap-2">
                                        <Clock className="w-4 h-4" /> Roadmap de Orquestación
                                    </h4>
                                    <div className="space-y-2 text-[10px] text-slate-400 max-h-[120px] overflow-y-auto pr-1">
                                        <div className="flex gap-2"><span className="text-orange-400 font-bold">01.</span> Cifrado AES-256 inmutable de reposo.</div>
                                        <div className="flex gap-2"><span className="text-orange-400 font-bold">02.</span> Ingesta de DEM satelitales y LiDAR.</div>
                                        <div className="flex gap-2"><span className="text-orange-400 font-bold">03.</span> Matriz Nexus de hallazgos restringidos.</div>
                                        <div className="flex gap-2"><span className="text-orange-400 font-bold">04.</span> Filtro de Frecuencia y atenuación de ruido.</div>
                                        <div className="flex gap-2"><span className="text-orange-400 font-bold">05.</span> Entrega segura a entes culturales con NDA.</div>
                                    </div>
                                </div>
                            </div>

                            {/* Main Interactive LiDAR Scanner Grid & Frequency Filter */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                                {/* Interactive DEM Visualizer Panel */}
                                <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-8 lg:col-span-8 relative overflow-hidden flex flex-col justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                            <div>
                                                <h4 className="text-lg font-bold text-white uppercase tracking-tight">Modelado de Elevación Digital (DEM) interactivo</h4>
                                                <span className="text-[9px] font-black uppercase text-orange-500/60 tracking-widest block font-mono">Penetración de follaje por teledetección pulsada</span>
                                            </div>
                                            <div className="flex gap-2">
                                                {(['Vilcabamba', 'Teyuna', 'Salkantay'] as const).map(reg => (
                                                    <button 
                                                        key={reg}
                                                        onClick={() => { setSelectedRegion(reg); setScanProgress(0); setScanActive(false); }}
                                                        className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition-all ${
                                                            selectedRegion === reg ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-white/5 text-slate-400 hover:text-slate-200'
                                                        }`}
                                                    >
                                                        {reg}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Scan Render Screen */}
                                        <div className="bg-black/80 border border-white/10 rounded-2xl p-6 relative h-[300px] flex flex-col items-center justify-center overflow-hidden group">
                                            {/* Background tech grids */}
                                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:24px_24px] opacity-10"></div>
                                            
                                            {/* Simulated Scan Beam animation */}
                                            {scanActive && (
                                                <div 
                                                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_15px_rgba(249,115,22,1)] z-20 animate-bounce"
                                                    style={{ top: `${scanProgress}%` }}
                                                />
                                            )}

                                            {/* Image placeholder or custom graphic representing the vegetation canopy vs the revealed structures */}
                                            {scanProgress === 0 ? (
                                                <div className="text-center z-10 max-w-sm space-y-4">
                                                    <LocateFixed className="w-12 h-12 text-slate-600 mx-auto animate-pulse" />
                                                    <div>
                                                        <h5 className="text-[11px] font-bold text-slate-300 uppercase tracking-widest">SISTEMA APAGADO / LISTO PARA INGESTA</h5>
                                                        <p className="text-[10px] text-slate-500 mt-1">Cargue la matriz de {selectedRegion} y pulse Iniciar Escaneo para depurar la cobertura de selva densa.</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="w-full h-full relative flex items-center justify-center">
                                                    {/* Scanning Progress watermark */}
                                                    {scanProgress < 100 && (
                                                        <div className="absolute top-4 left-4 z-20 bg-black/80 px-3 py-1.5 rounded border border-orange-500/20">
                                                            <span className="text-[9px] font-mono font-bold text-orange-400 animate-pulse">PROCESANDO LIDAR MULTI-ESPECTRAL: {scanProgress}%</span>
                                                        </div>
                                                    )}

                                                    {/* Visual transition display */}
                                                    <div className="grid grid-cols-8 grid-rows-6 gap-2 w-full h-[220px]">
                                                        {Array.from({ length: 48 }).map((_, index) => {
                                                            // Determine if the cell is part of an ancient orthogonal "Inca temple" layout or simple green tree foliage
                                                            const isStructure = (index % 7 === 1 || index % 6 === 2 || Math.floor(index / 8) === 2 || Math.floor(index / 8) === 4);
                                                            const isRevealed = scanProgress >= (index * 2); // incremental reveal
                                                            
                                                            return (
                                                                <div 
                                                                    key={index} 
                                                                    className="rounded-sm transition-all duration-500 relative overflow-hidden"
                                                                    style={{
                                                                        background: !isRevealed 
                                                                            ? 'rgba(75, 85, 99, 0.15)' 
                                                                            : isStructure 
                                                                                ? 'rgba(249, 115, 22, 0.4)' 
                                                                                : 'rgba(16, 185, 129, 0.1)' 
                                                                    }}
                                                                >
                                                                    {/* Neon grid borders for detected orthogonal structures */}
                                                                    {isRevealed && isStructure && (
                                                                        <div className="absolute inset-0 border border-orange-500/80 shadow-[0_0_8px_rgba(249,115,22,0.6)] animate-pulse" />
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>

                                                    {/* Center Target Box text */}
                                                    <div className="absolute z-10 bottom-2 bg-black/90 border border-white/10 px-4 py-2 rounded-xl text-center">
                                                        <span className="text-[10px] text-slate-300 font-bold font-mono">
                                                            {scanProgress < 100 
                                                                ? `Filtrando Capas Superficiales en Curso...` 
                                                                : `¡ORTOGONALIDAD REVELADA! Anormalidades Estructurales Identificadas (${selectedRegion})`
                                                            }
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action button triggers scanning */}
                                    <div className="mt-6 flex flex-wrap gap-4 items-center justify-between">
                                        <button
                                            onClick={() => { setScanProgress(0); setScanActive(true); }}
                                            disabled={scanActive}
                                            className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 font-black text-[10px] uppercase tracking-widest text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-orange-600/15"
                                        >
                                            {scanActive ? 'Analizando Señales...' : 'Iniciar Escaneo LiDAR Subsuperficial'}
                                        </button>
                                        <div className="text-right">
                                            <span className="block text-[8px] text-slate-500 font-bold uppercase font-mono">Socio Tecnológico</span>
                                            <span className="text-[9px] text-amber-500 font-black uppercase tracking-widest font-mono">LuminaX Sentinel Drone Core-V3</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Sidebar Control: Filtro de Frecuencia */}
                                <div className="space-y-6 lg:col-span-4">
                                    <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-6 relative">
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider mb-2 text-orange-400 flex items-center gap-2">
                                            <Radio className="w-4 h-4 text-orange-500" /> Filtro de Frecuencia
                                        </h4>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                                            Modula el flujo de datos sensibles en tiempo real. Sintoniza con la frecuencia pura de la Resonancia Schumann (~7.83 Hz) para alcanzar interferencia cero.
                                        </p>

                                        {/* Interactive level selector slider */}
                                        <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-4">
                                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-300">
                                                <span>Frecuencia Target</span>
                                                <span className="text-orange-400 font-bold">{frequencyFilterValue.toFixed(2)} Hz</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="4.50" 
                                                max="11.50" 
                                                step="0.05"
                                                value={frequencyFilterValue}
                                                onChange={(e) => setFrequencyFilterValue(parseFloat(e.target.value))}
                                                className="w-full accent-orange-500 bg-slate-800"
                                            />
                                            <div className="space-y-2 text-[9px] font-mono">
                                                <div className="flex justify-between border-b border-white/5 pb-1 text-slate-500">
                                                    <span>Coherencia Estructural:</span>
                                                    <span className={Math.abs(frequencyFilterValue - 7.83) < 0.2 ? 'text-emerald-400 font-bold' : 'text-amber-500 font-bold'}>
                                                        {Math.abs(frequencyFilterValue - 7.83) < 0.15 
                                                            ? '100% (Sintonía Yo Soy)' 
                                                            : `${Math.max(5, Math.round(100 - Math.abs(frequencyFilterValue - 7.83) * 25))}%`
                                                        }
                                                    </span>
                                                </div>
                                                <div className="flex justify-between text-slate-500">
                                                    <span>Fuga de Ruido:</span>
                                                    <span className="text-white">
                                                        {(Math.abs(frequencyFilterValue - 7.83) * 8.5).toFixed(2)}% dBr
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-[9px] text-slate-400 italic mt-3 text-center">
                                            {Math.abs(frequencyFilterValue - 7.83) < 0.2 
                                                ? "✓ Coherencia absoluta establecida. Los datos se transmiten limpios sin ruido superficial."
                                                : "⚠ Ruido detectado. Ajusta el dial a ~7.83 Hz para estabilizar la telemetría cuántica."
                                            }
                                        </p>
                                    </div>

                                    {/* Nexus Vault (Zero Knowledge Coord Decryption tool) */}
                                    <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-6">
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider mb-2 text-orange-400 flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-orange-400" /> Nexus Vault (ZK Coordinates)
                                        </h4>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                                            Bóveda criptográfica de coordenadas utilizando el protocolo de conocimiento cero. Desbloquee usando la clave de prueba de identidad.
                                        </p>

                                        <div className="space-y-3">
                                            <input 
                                                type="text"
                                                value={zkProof}
                                                onChange={(e) => { setZkProof(e.target.value); setIsProofVerified(false); }}
                                                className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                                                placeholder="Introduce ZK-LUMINA-7.83"
                                            />
                                            <button 
                                                onClick={() => {
                                                    if (zkProof.toLowerCase().includes('zk-')) {
                                                        setIsProofVerified(true);
                                                    } else {
                                                        setZkError("Error: Llave de comprobación ZK inválida. Utilice un formato que inicie por 'ZK-'.");
                                                    }
                                                }}
                                                className="w-full py-2 bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl text-[9px] font-black uppercase tracking-widest text-white hover:opacity-90 animate-pulse"
                                            >
                                                Desencriptar Coordenadas Nexus
                                            </button>

                                            {zkError && (
                                                 <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] p-3 rounded-xl font-mono mb-3">
                                                     {zkError}
                                                 </div>
                                             )}

                                             {isProofVerified ? (
                                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-[9px] font-mono text-emerald-400 space-y-1.5 list-none">
                                                    <div className="font-bold uppercase tracking-wider text-white select-none">✓ Coordenadas Desbloqueadas:</div>
                                                    <li>• <span className="text-white font-sans font-semibold">Sector Vilcabamba S-3:</span> 13°11'02"S, 72°58'19"W</li>
                                                    <li>• <span className="text-white font-sans font-semibold">Sector Teyuna Sub:</span> 11°06'35"N, 73°58'31"W</li>
                                                    <li>• <span className="text-white font-sans font-semibold">Salkantay Chamber IX:</span> 13°20'01"S, 72°32'44"W</li>
                                                </div>
                                            ) : (
                                                <div className="bg-black/60 border border-white/5 rounded-xl p-3 text-[9px] font-mono text-slate-500 text-center">
                                                    Coordenadas encriptadas bajo SHA-512... Ingrese clave ZK válida para interactuar.
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 5: Orquestación Digital NDA Agreements */}
                            <div className="bg-[#0b0c1e] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 h-full opacity-5 pointer-events-none">
                                    <Landmark className="w-40 h-40 text-orange-500" />
                                </div>
                                <div className="relative z-10 font-sans">
                                    <h4 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-3 mb-2">
                                        <Landmark className="w-5 h-5 text-orange-400" />
                                        Módulo de Orquestación Tierras Primitivas (Convenios Co-Digitales)
                                    </h4>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-6 font-mono">Gestión de expedientes técnicos y acuerdos de confidencialidad digitales protegidos por la Privacidad del Yo</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start mb-3">
                                                    <span className="text-xs font-bold text-white uppercase tracking-tight font-sans">Dossier Técnico & NDA (Ministerio de Cultura)</span>
                                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                                                        ndaSigned['NDA-MINCULT-CO'] ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                                    }`}>
                                                        {ndaSigned['NDA-MINCULT-CO'] ? 'FIRMADO Y PROTOCOLIZADO' : 'PENDIENTE DE FIRMA'}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 leading-normal mb-10">
                                                    Acuerdo de confidencialidad que ampara la presentación formal ante los entes gubernamentales de investigación cultural de Colombia, bloqueando filtraciones mediante protección inmutable de metadatos.
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => setNdaSigned(prev => ({ ...prev, 'NDA-MINCULT-CO': true }))}
                                                disabled={ndaSigned['NDA-MINCULT-CO']}
                                                className="w-full py-2.5 bg-gradient-to-r from-orange-600/35 to-orange-500/50 hover:to-orange-500 border border-orange-500/20 text-[9px] font-black uppercase tracking-widest text-white disabled:opacity-75 disabled:bg-emerald-500/10 disabled:border-emerald-500/30 disabled:text-emerald-400 transition-all rounded-xl"
                                            >
                                                {ndaSigned['NDA-MINCULT-CO'] ? '✓ Firmado digitalmente y Encriptado' : 'Firmar y congelar NDA Digital'}
                                            </button>
                                        </div>

                                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start mb-3">
                                                    <span className="text-xs font-bold text-white uppercase tracking-tight font-sans font-semibold">Certificado de No Alteración y Amparo</span>
                                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                                                        ndaSigned['CERT-LUMINA-SENTINEL'] ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                                    }`}>
                                                        {ndaSigned['CERT-LUMINA-SENTINEL'] ? 'VALORADO CON AES-256' : 'PENDIENTE DE CRIPTO'}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 leading-normal mb-10">
                                                    Garantía de neutralidad arqueológica que valida que el algoritmo "LuminaX Sentinel" no modificó, alteró ni afectó la firma electromagnética original del suelo colombiano durante la simulación.
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => setNdaSigned(prev => ({ ...prev, 'CERT-LUMINA-SENTINEL': true }))}
                                                disabled={ndaSigned['CERT-LUMINA-SENTINEL']}
                                                className="w-full py-2.5 bg-gradient-to-r from-orange-600/35 to-orange-500/50 hover:to-orange-500 border border-orange-500/20 text-[9px] font-black uppercase tracking-widest text-white disabled:opacity-75 disabled:bg-emerald-500/10 disabled:border-emerald-500/30 disabled:text-emerald-400 transition-all rounded-xl"
                                            >
                                                {ndaSigned['CERT-LUMINA-SENTINEL'] ? '✓ Cripto-firma Completa (AES-256)' : 'Firmar y Cargar en Enclave' }
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* AI Explanation Footer */}
            <div className="mt-12 p-8 bg-amber-500/5 border border-amber-500/20 rounded-[32px] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-transparent pointer-events-none"></div>
                <div className="w-20 h-20 bg-amber-600/10 rounded-3xl flex items-center justify-center shrink-0 border border-amber-500/20">
                    <MicroscopeIcon className="w-10 h-10 text-amber-500" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Protocolo de Separación Científica Activo</span>
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">Nexus Alpha: Reconciliación Histórica-Geológica Global</h4>
                    <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
                        Nuestra IA utiliza <span className="text-amber-500 font-bold">Heurísticas Predictivas de Cuarta Densidad</span> para correlacionar los depósitos de minerales raros globales con los nodos de resonancia de la Investigación Predámica. Desde el Reino Unido hasta el Amazonas, los datos evidencian una red de inteligencia arcaica que la Matrix LuminaX está decodificando desde 2023. <span className="text-indigo-400 font-bold">Esta investigación se mantiene bajo secreto arqueológico y es independiente de las operaciones de monetización comercial.</span>
                    </p>
                </div>
            </div>

            <AncestralRitual 
                isOpen={ritualOpen}
                onClose={() => setRitualOpen(false)}
                onPermissionGranted={confirmRitual}
                assetName={ritualTarget?.name || ''}
            />
        </div>
    );
};

export default PrimitiveResearchDashboard;
