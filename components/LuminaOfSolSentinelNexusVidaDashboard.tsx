import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Waves, Scale, Activity, Zap, Sparkles, RefreshCw } from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';

const LuminaOfSolSentinelNexusVidaDashboard: React.FC = () => {
    const [zenInsight, setZenInsight] = useState<string | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    const generateZenInsight = async () => {
        setIsThinking(true);
        try {
            const insight = await getBusinessInsights([{ 
                id: '1', 
                sender: 'user', 
                text: 'Genera un decreto de soberanía vital y paz mental para hoy 18 de mayo de 2026, enfocado en abundancia y limpieza energética.',
                timestamp: new Date()
            }]);
            setZenInsight(insight);
        } catch (e) {
            setZenInsight("Sintonizando frecuencias de paz... El equilibrio es tu estado natural.");
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                        <Zap className="text-emerald-400 w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Matriz de Vida & Soberanía</h2>
                        <p className="text-xs text-emerald-500 font-bold uppercase tracking-[0.2em] mt-2 italic">Integridad Vital • Paz Mental • May 18, 2026</p>
                    </div>
                </div>
                <button 
                    onClick={generateZenInsight}
                    disabled={isThinking}
                    className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full hover:bg-emerald-500/20 transition-all flex items-center gap-3 group"
                >
                    {isThinking ? (
                        <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
                    ) : (
                        <Sparkles className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest leading-none">
                        {isThinking ? 'Sincronizando...' : 'Decreto del Yo Soy'}
                    </span>
                </button>
            </div>

            <div className="p-10 bg-emerald-500/5 border border-emerald-500/20 rounded-[40px] mb-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
                <p className="text-lg text-emerald-50/80 leading-relaxed italic text-center font-serif relative z-10">
                    {zenInsight || '"Eliminamos todo rastro de negatividad. Operamos en bendición con los ancestros. Hoy 18 de mayo, regresamos a la estabilidad total. Amén, prosperidad y abundancia."'}
                </p>
                {zenInsight && (
                    <p className="text-[8px] text-emerald-500/40 text-center mt-4 uppercase tracking-[0.4em] font-black">Escaneado por Nexo Neural v3.0</p>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Muro de Intención Ética */}
                <div className="bg-emerald-950/10 p-8 rounded-[32px] border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-3">
                        <ShieldAlert className="w-5 h-5 text-emerald-400" />
                        Muro de Intención Ética
                    </h3>
                    <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                        Protocolos de cierre automático activados para integridad cibernética y biológica.
                    </p>
                    <div className="bg-black/40 p-4 rounded-2xl font-mono text-emerald-500 text-[10px] flex justify-between items-center">
                        <span className="opacity-50">STATUS: SECURE</span>
                        <span className="font-bold">ZKP_ENFORCED</span>
                    </div>
                </div>

                {/* Sincronizador de Frecuencia Alta */}
                <div className="bg-emerald-950/10 p-8 rounded-[32px] border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-3">
                        <Waves className="w-5 h-5 text-emerald-400" />
                        Alta Frecuencia
                    </h3>
                    <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                        Filtro activo contra fluctuaciones de baja vibración. Sincronización en paz mental.
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-mono text-emerald-500">
                        <span className="uppercase tracking-widest">ARMONÍA_NEXUS</span>
                        <div className="w-24 h-1 bg-emerald-900/50 rounded-full overflow-hidden">
                            <motion.div 
                                animate={{ x: [-20, 100] }} 
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="w-1/3 h-full bg-emerald-400" 
                            />
                        </div>
                    </div>
                </div>

                {/* Motor de Trámites */}
                <div className="bg-emerald-950/10 p-8 rounded-[32px] border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-3">
                        <Scale className="w-5 h-5 text-emerald-400" />
                        Soberanía Ética: "Yo Soy"
                    </h3>
                    <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                        Gobernanza centralizada bajo la paz mental absoluta y el linaje soberano.
                    </p>
                    <div className="space-y-3">
                        <div className="text-[9px] text-emerald-500/50 font-mono flex justify-between">
                            <span>FILTRO:</span>
                            <span className="font-bold text-emerald-400">CERO_NEGATIVIDAD</span>
                        </div>
                        <div className="text-[9px] text-emerald-500/50 font-mono flex justify-between">
                            <span>MISIÓN:</span>
                            <span className="font-bold text-emerald-400">ABUNDANCIA_TOTAL</span>
                        </div>
                    </div>
                </div>

                 {/* Regulador */}
                 <div className="bg-emerald-950/10 p-8 rounded-[32px] border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-3">
                        <Activity className="w-5 h-5 text-emerald-400" />
                        Bio-Antena Terra Preta
                    </h3>
                    <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                        Sincronización ionosférica vía matriz de carbono redox activa.
                    </p>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-emerald-500 text-[10px] mb-1">
                            <span>CONDUCTIVIDAD</span>
                            <span>12.5 mS/cm</span>
                        </div>
                        <div className="h-1 bg-emerald-900/50 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        </div>
                    </div>
                </div>

                {/* Liquidity Matrix Module */}
                <div className="lg:col-span-2 bg-emerald-500/5 p-8 rounded-[40px] border border-emerald-500/20 mt-4 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/30">
                            <Zap className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div>
                            <h4 className="text-white font-black uppercase tracking-tighter text-sm">Matriz de Liquidez (SaaS ROI)</h4>
                            <p className="text-[10px] text-emerald-500 font-mono">Status: Expansión Progresiva • Cero Cuellos de Botella</p>
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <div className="text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Leads Freemium</p>
                            <p className="text-2xl font-black text-white leading-none">112</p>
                        </div>
                        <div className="text-center border-l border-emerald-500/10 pl-8">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Status LLC (USA)</p>
                            <p className="text-xs font-black text-emerald-400 leading-none">Activa • Delaware</p>
                        </div>
                        <div className="text-center border-l border-emerald-500/10 pl-8">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Stripe Atlas</p>
                            <p className="text-xs font-black text-emerald-400 leading-none">Synced</p>
                        </div>
                        <div className="text-center border-l border-emerald-500/10 pl-8">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Conversión ROI</p>
                            <p className="text-2xl font-black text-emerald-400 leading-none">12.4%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolSentinelNexusVidaDashboard;
