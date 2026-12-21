
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, 
    ShieldAlert, 
    TrendingUp, 
    Box, 
    Truck, 
    CheckCircle2, 
    Activity, 
    BrainCircuit,
    ArrowRight,
    Terminal,
    Search
} from 'lucide-react';
import { getIntelligenceStream } from '../services/analytics/businessDataService';

const IntelligenceStreamMonitoring: React.FC = () => {
    const [streams, setStreams] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStream, setSelectedStream] = useState<string | null>(null);

    useEffect(() => {
        const fetchStreams = async () => {
            const data = await getIntelligenceStream();
            setStreams(data);
            setIsLoading(false);
        };
        fetchStreams();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Crítico': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            case 'Procesando': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'Autorizado': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'En Cola': return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
            default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'Alerta Geopolítica': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
            case 'Abastecimiento Inmediato': return <Zap className="w-4 h-4 text-amber-400" />;
            case 'Adquisición de Emergencia': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
            case 'Reinversión de Capital': return <TrendingUp className="w-4 h-4 text-emerald-400" />;
            default: return <Box className="w-4 h-4 text-slate-400" />;
        }
    };

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Flujo de Inteligencia</h2>
                    <div className="flex items-center gap-3">
                        <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold italic">Monitoreo Cuántico de Cadena de Suministro • Flujo Activo 2026</p>
                        <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-2">
                        <Activity className="w-3 h-3 text-emerald-400" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">99.2% Sincronía</span>
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="h-64 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                        <BrainCircuit className="w-10 h-10 text-indigo-500 animate-spin" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Calculando Rutas Neurales...</span>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-4">
                        {streams.map((stream) => (
                            <motion.div
                                key={stream.id}
                                layoutId={stream.id}
                                onClick={() => setSelectedStream(selectedStream === stream.id ? null : stream.id)}
                                className={`group p-6 rounded-[2rem] border transition-all cursor-pointer ${
                                    selectedStream === stream.id 
                                    ? 'bg-indigo-500/10 border-indigo-500/30' 
                                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-2xl ${getStatusColor(stream.status)}`}>
                                            {getTypeIcon(stream.type)}
                                        </div>
                                        <div>
                                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em]">{stream.type}</p>
                                            <h3 className="text-lg font-black text-white uppercase tracking-tight">{stream.title}</h3>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`px-3 py-1 rounded-full border text-[8px] font-black uppercase tracking-widest ${getStatusColor(stream.status)}`}>
                                            {stream.status}
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-mono mt-1">ID: {stream.id}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div className="space-y-3">
                                        {stream.items.map((item: any, idx: number) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                                                <div className="flex items-center gap-3">
                                                    <Box className="w-3 h-3 text-slate-500" />
                                                    <div>
                                                        <p className="text-[10px] font-bold text-white uppercase leading-tight">{item.name}</p>
                                                        <p className="text-[8px] text-slate-500 font-mono uppercase italic">{item.code}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-xs font-black text-white">{item.qty}</span>
                                                    <p className="text-[8px] text-slate-500 uppercase font-bold">Unidades</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-black/60 rounded-2xl p-4 border border-white/5 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                                        </div>
                                        <h4 className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-2">Trazabilidad de Responsabilidad Neural</h4>
                                        <p className="text-[10px] text-slate-300 leading-relaxed italic mb-4">
                                            "{stream.impact}"
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Confianza</span>
                                            </div>
                                            <span className="text-[10px] font-black text-emerald-400 font-mono">{stream.confidence}%</span>
                                        </div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {selectedStream === stream.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {['Orden Transmitida', 'Pago Verificado', 'Envío Pendiente'].map((step, idx) => (
                                                    <div key={idx} className="flex items-center gap-3">
                                                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black ${idx === 2 ? 'bg-white/5 text-slate-600' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                                            {idx === 2 ? <div className="w-1 h-1 bg-slate-600 rounded-full" /> : <div className="w-1 h-1 bg-emerald-400 rounded-full" />}
                                                        </div>
                                                        <span className={`text-[9px] font-bold uppercase tracking-widest ${idx === 2 ? 'text-slate-600' : 'text-slate-400'}`}>{step}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        <div className="p-8 bg-indigo-500/10 border border-indigo-500/20 rounded-[2.5rem] relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Truck className="w-32 h-32 text-indigo-400" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-6 underline decoration-indigo-500/50 decoration-4 underline-offset-8">
                                    Estado de Centros Globales
                                </h3>
                                <div className="space-y-6">
                                    {[
                                        { loc: 'Oxford Tech Hub', load: 85, status: 'Activo' },
                                        { loc: 'GE Offshore Port', load: 92, status: 'Congestionado' },
                                        { loc: 'LuminaX Foundry', load: 45, status: 'Óptimo' }
                                    ].map((hub, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-end mb-2">
                                                <p className="text-[10px] font-black text-white uppercase tracking-widest">{hub.loc}</p>
                                                <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${hub.status === 'Congestionado' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                                    {hub.status}
                                                </span>
                                            </div>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${hub.load}%` }}
                                                    className={`h-full ${hub.status === 'Congestionado' ? 'bg-rose-500' : 'bg-indigo-500'}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-slate-950/50 border border-white/5 rounded-[2.5rem]">
                            <div className="flex items-center gap-3 mb-6">
                                <Terminal className="w-5 h-5 text-slate-500" />
                                <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Motor Logístico</h4>
                            </div>
                            <div className="p-4 bg-black/40 rounded-2xl border border-white/5 mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl">
                                        <Search className="w-4 h-4 text-indigo-400" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Margen de Reabastecimiento</p>
                                        <p className="text-xs font-mono text-white">ETA: 48h (Predicho)</p>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all group flex items-center justify-center gap-3">
                                <span className="text-[10px] font-black text-white uppercase tracking-widest">Abrir Centro de Analítica</span>
                                <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default IntelligenceStreamMonitoring;
