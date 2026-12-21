import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Microchip, Coins, Scale, Binary, Activity, Zap } from 'lucide-react';
import { getProjectIntegrityMetrics, ProjectMetric } from '../services/projectIntegrityService';

const ScientificTechnoNexus: React.FC = () => {
    const [metrics, setMetrics] = useState<ProjectMetric[]>([]);

    useEffect(() => {
        getProjectIntegrityMetrics().then(setMetrics);
    }, []);

    const getIcon = (category: string) => {
        switch (category) {
            case 'Technology': return <Microchip className="w-5 h-5 text-cyan-400" />;
            case 'Finance': return <Coins className="w-5 h-5 text-yellow-400" />;
            case 'Legal': return <Scale className="w-5 h-5 text-indigo-400" />;
            case 'Science': return <Binary className="w-5 h-5 text-emerald-400" />;
            default: return <Activity className="w-5 h-5 text-blue-400" />;
        }
    };

    return (
        <div className="bg-[#020617] border-2 border-cyan-500/30 rounded-[40px] p-8 shadow-[0_0_80px_rgba(34,211,238,0.15)] relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#22d3ee 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}>
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-12">
                {/* Side Legend: The "Why" */}
                <div className="lg:w-1/3 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Zap className="w-8 h-8 text-cyan-400 fill-cyan-400/20" />
                            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">NEXO CIENTÍFICO</h2>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            LuminaX trasciende la narrativa espiritual para consolidarse como una estructura de **Ingeniería Social y Financiera**. 
                            Aquí, la IA y la tecnología son herramientas vitales, separadas de la religión pero armonizadas con el avance científico global.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <Activity className="w-4 h-4 text-cyan-400 mt-1" />
                                <div>
                                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Estado del Capital</h4>
                                    <p className="text-[9px] text-slate-500 uppercase">Seguimiento de activos sin confusión dogmática.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {metrics.map((metric, idx) => (
                        <motion.div 
                            key={metric.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-black/60 border border-white/5 p-6 rounded-3xl group hover:border-cyan-500/50 transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-white/5 rounded-xl">
                                    {getIcon(metric.category)}
                                </div>
                                <div>
                                    <span className="text-[8px] font-black text-cyan-500/80 uppercase tracking-[0.2em]">{metric.category}</span>
                                    <h3 className="text-xs font-bold text-white uppercase">{metric.indicator}</h3>
                                </div>
                                <span className={`ml-auto px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${
                                    metric.status === 'Ready' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-cyan-500/20 text-cyan-400'
                                }`}>
                                    {metric.status}
                                </span>
                            </div>
                            
                            <div className="mb-4">
                                <p className="text-lg font-black text-white tracking-tight leading-none mb-1">{metric.value}</p>
                                <p className="text-[9px] text-slate-500 uppercase font-medium">Infraestructura Verificada</p>
                            </div>

                            <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                <p className="text-[10px] text-slate-400 italic leading-snug">
                                    <span className="text-cyan-400 font-bold mr-1">Rigor:</span>
                                    {metric.scientificValidation}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-shadow-sm">Soberanía Tecnológica Independiente • Google Cloud & Firebase Engine</p>
                </div>
                <div className="text-[9px] text-cyan-400/60 font-medium italic">
                    "La ciencia es el lenguaje de la creación en el plano de la materia."
                </div>
            </div>
        </div>
    );
};

export default ScientificTechnoNexus;
