import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Activity, Cpu, Dna, Zap, RefreshCw, Layers, Brain, CheckCircle2 
} from 'lucide-react';

const LoRaAdaptationDashboard: React.FC = () => {
    const [step, setStep] = useState(0);
    const adaptationSteps = [
        { label: 'Ingestion de Biomarcadores', desc: 'Mapeo inicial de señales ruidosas.' },
        { label: 'Análisis de Baja Resolución', desc: 'Filtrado de ruido espectral ionosférico.' },
        { label: 'Proyección de Rango BAJO (LoRA)', desc: 'Reducción de dimensionalidad de rasgos.' },
        { label: 'Ajuste de Pesos (Adapters)', desc: 'Refinamiento de capas de activación.' },
        { label: 'Fusión de Biomarcadores (Mapping)', desc: 'Sincronía final en ciclo de inferencia.' }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prev) => (prev + 1) % adaptationSteps.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [adaptationSteps.length]);

    return (
        <div className="bg-[#020617] border-2 border-indigo-500/20 rounded-[40px] overflow-hidden shadow-2xl p-10 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">LoRA Adaptation: Bio-Mapping</h2>
                    <p className="text-slate-500 text-[10px] font-black mt-2 tracking-widest uppercase">Inference Cycle Progression • LuminaX Core</p>
                </div>
                <div className="p-3 bg-indigo-500/20 rounded-2xl">
                    <Brain className="w-8 h-8 text-indigo-400" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    {adaptationSteps.map((s, i) => (
                        <div 
                            key={i} 
                            className={`p-6 rounded-3xl border transition-all duration-500 ${i === step ? 'bg-indigo-600/20 border-indigo-500/50' : 'bg-white/5 border-white/5'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black ${i <= step ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-500'}`}>
                                    {i + 1}
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">{s.label}</h4>
                                    <p className="text-[10px] text-slate-400">{s.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-black/60 rounded-[40px] border border-white/5 p-8 flex flex-col justify-center items-center h-full space-y-6">
                    <div className="relative w-48 h-48">
                        <motion.div 
                            className="absolute inset-0 border-4 border-indigo-500/30 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        />
                        <div className="absolute inset-2 border-t-4 border-emerald-500 rounded-full animate-spin" />
                        <Dna className="absolute inset-0 m-auto w-16 h-16 text-emerald-400" />
                    </div>
                    <div className="text-center">
                        <h5 className="text-white font-black uppercase text-xl">Inference cycle: {step + 1}</h5>
                        <p className="text-indigo-400 font-mono text-xs">{adaptationSteps[step].label}</p>
                    </div>
                </div>
            </div>
            
            <div className="pt-6 border-t border-white/5 flex gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <span className="flex items-center gap-2"> <Activity className="w-4 h-4 text-emerald-400"/> Status: Sincronizando</span>
                <span className="flex items-center gap-2"> <Cpu className="w-4 h-4 text-indigo-400"/> Core: LoRA-v5-BioNode</span>
            </div>
        </div>
    );
};

export default LoRaAdaptationDashboard;
