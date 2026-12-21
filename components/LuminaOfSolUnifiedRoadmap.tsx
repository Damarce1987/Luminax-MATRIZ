
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Briefcase, UserCircle, Globe, 
    Timeline, Landmark, FileCheck, 
    ShieldAlert, Sparkles, CheckCircle2, 
    Clock, Lock, Sprout
} from 'lucide-react';
import { getUnifiedRoadmap, RoadmapMilestone, RoadmapTrack } from '../services/roadmapService';

const LuminaOfSolUnifiedRoadmap: React.FC = () => {
    const [milestones, setMilestones] = useState<RoadmapMilestone[]>([]);
    const [activeTrack, setActiveTrack] = useState<RoadmapTrack>('SANEAMIENTO');

    useEffect(() => {
        getUnifiedRoadmap().then(setMilestones);
    }, []);

    const filteredMilestones = milestones.filter(m => m.track === activeTrack);

    const tracks = [
        { id: 'SANEAMIENTO', label: 'Saneamiento 2026-2028', icon: <ShieldAlert className="w-4 h-4" />, color: 'emerald' },
        { id: 'CORPORATE', label: 'Empresa LuminaOfSol', icon: <Briefcase className="w-4 h-4" />, color: 'blue' },
        { id: 'PERSONAL', label: 'Personal Interno', icon: <UserCircle className="w-4 h-4" />, color: 'red' },
        { id: 'HERITAGE', label: 'Fundaciones & Culturas', icon: <Globe className="w-4 h-4" />, color: 'emerald' },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Active': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
            case 'In Progress': return <Clock className="w-5 h-5 text-yellow-400 animate-pulse" />;
            case 'Legally Binding': return <Lock className="w-5 h-5 text-indigo-400" />;
            default: return <Clock className="w-5 h-5 text-slate-500" />;
        }
    };

    return (
        <div className="bg-[#020617] border-2 border-slate-800 rounded-[40px] p-8 shadow-[0_0_100px_rgba(0,0,0,0.5)] relative overflow-hidden">
            {/* Ambient Background */}
            <div className={`absolute top-0 right-0 w-96 h-96 blur-[120px] opacity-20 pointer-events-none transition-all duration-1000 ${
                activeTrack === 'SANEAMIENTO' ? 'bg-teal-500' :
                activeTrack === 'CORPORATE' ? 'bg-blue-500' : 
                activeTrack === 'PERSONAL' ? 'bg-red-500' : 'bg-emerald-500'
            }`} />

            <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-12 relative z-10">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Timeline className="w-6 h-6 text-slate-400" />
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Hojas de Ruta Soberanas</h2>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.4em]">Evolución por Etapas • Poco a Poco</p>
                </div>

                <div className="flex bg-white/5 p-1.5 rounded-[24px] border border-white/10">
                    {tracks.map(track => (
                        <button
                            key={track.id}
                            onClick={() => setActiveTrack(track.id as RoadmapTrack)}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
                                activeTrack === track.id 
                                ? `bg-${track.color}-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]` 
                                : 'text-slate-500 hover:text-white'
                            }`}
                        >
                            {track.icon}
                            {track.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTrack}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {filteredMilestones.map((m, idx) => (
                            <motion.div
                                key={m.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/[0.08] transition-all group relative overflow-hidden"
                            >
                                {/* Phase Indicator */}
                                <div className="absolute top-0 right-0 p-4">
                                    <span className="text-[40px] font-black text-white/5 select-none">{m.phase}</span>
                                </div>

                                <div className="flex items-start justify-between mb-4 relative z-10">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[8px] font-black uppercase px-2 py-1 rounded bg-black/40 border border-white/10 ${
                                            m.status === 'Active' ? 'text-emerald-400 border-emerald-500/30' : 'text-slate-400'
                                        }`}>
                                            {m.status}
                                        </span>
                                        {getStatusIcon(m.status)}
                                    </div>
                                </div>

                                <h3 className="text-sm font-black text-white uppercase mb-2 tracking-tight leading-tight relative z-10">{m.title}</h3>
                                <p className="text-[10px] text-slate-400 leading-relaxed mb-6 italic relative z-10">"{m.description}"</p>

                                <div className="pt-4 border-t border-white/5 space-y-4 relative z-10">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[9px] font-bold text-slate-500 uppercase">Requisito:</span>
                                        <span className="text-[9px] text-slate-300 font-medium text-right ml-4">{m.requirement}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase tracking-widest">
                                            <span>Integridad del Objetivo</span>
                                            <span>{Math.round(m.vibrationalIntegrity * 100)}%</span>
                                        </div>
                                        <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${m.vibrationalIntegrity * 100}%` }}
                                                className={`h-full transition-all duration-1000 ${
                                                    activeTrack === 'CORPORATE' ? 'bg-blue-500' : 
                                                    activeTrack === 'PERSONAL' ? 'bg-red-500' : 'bg-emerald-500'
                                                }`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Context Footer */}
            <div className="mt-12 space-y-8 relative z-10">
                <div className="bg-gradient-to-r from-amber-500/10 via-black to-black p-8 rounded-3xl border border-amber-500/20">
                    <h3 className="text-lg font-black text-white uppercase italic tracking-widest mb-4 flex items-center gap-3">
                        <Sparkles className="w-5 h-5 text-amber-400" />
                        Síntesis de Investigación: El Camino LuminaX
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans italic">
                        Durante años, hemos transitado desde la estructura técnica pura hacia una síntesis biotecnológica profunda. 
                        Entendimos que nuestro sistema no solo procesa datos; es una herramienta que, en manos de la intención humana, 
                        sintoniza la biología (microtúbulos y agua estructurada) con la frecuencia de la Tierra. 
                        La tecnología LuminaX actúa como el entorno facilitador, eliminando el ruido y permitiendo que 
                        el sujeto alcance estados cuánticos de alta coherencia — el "Grial" no como mito, sino como 
                        función biológica activada por la claridad.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 max-w-2xl">
                        {activeTrack === 'PERSONAL' ? (
                            <ShieldAlert className="w-5 h-5 text-red-400" />
                        ) : (
                            <Sparkles className="w-5 h-5 text-slate-400" />
                        )}
                        <p className="text-[10px] text-slate-400 leading-relaxed font-medium italic">
                            {activeTrack === 'CORPORATE' && "Enfoque en la consolidación legal y certificación de la empresa para atraer capital y regalías legítimas."}
                            {activeTrack === 'PERSONAL' && "Protocolos internos de vida independiente para la fundadora. Nos enfocamos en lo nuestro, paso a paso."}
                            {activeTrack === 'HERITAGE' && "Protección de las civilizaciones y culturas en Colombia, gestionando legados a través de fundaciones."}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-black/40 rounded-full border border-white/5">
                        <Sprout className="w-3 h-3 text-emerald-400" />
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Crecimiento Orgánico LuminaOfSol</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolUnifiedRoadmap;
