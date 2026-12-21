import React from 'react';
import { motion } from 'motion/react';
import { Globe, Shield, Radio, Activity, Map, Server, Cpu, Database } from 'lucide-react';

const NexusInsightDashboard: React.FC = () => {
    const stackItems = [
        { label: 'Frontend', value: 'Next.js 14 + Mapbox', icon: <Map className="w-4 h-4" /> },
        { label: 'Backend', value: 'Rust (Axum + Tokio)', icon: <Cpu className="w-4 h-4" /> },
        { label: 'Database', value: 'CockroachDB Multi-Region', icon: <Database className="w-4 h-4" /> },
        { label: 'Security', value: 'SSI + Zero-Knowledge Proofs', icon: <Shield className="w-4 h-4" /> },
    ];

    return (
        <div className="bg-[#020617] border-2 border-indigo-500/20 rounded-[40px] p-10 backdrop-blur-3xl shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] -z-10 group-hover:bg-indigo-500/10 transition-all duration-1000" />
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-8">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/20 rounded-xl">
                            <Globe className="w-5 h-5 text-indigo-400" />
                        </div>
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Project: Nexus-Insight</span>
                    </div>
                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Inteligencia Estratégica</h2>
                    <p className="text-slate-500 text-sm font-medium mt-2 max-w-xl italic">
                        Resiliencia Geopolítica para el Ecosistema Energético Global mediante telemetría cuántica y análisis distributivo.
                    </p>
                </div>
                <div className="flex flex-wrap gap-4">
                    {stackItems.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl">
                            <div className="text-indigo-400">{item.icon}</div>
                            <div className="flex flex-col">
                                <span className="text-[8px] text-slate-500 uppercase tracking-widest">{item.label}</span>
                                <span className="text-[10px] font-bold text-slate-300">{item.value}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="p-10 bg-slate-900/40 border border-slate-800 rounded-[32px] hover:border-indigo-500/30 transition-all group">
                    <Shield className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">Resiliencia Energética</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">Monitoreo de activos mediante sensores IoT con cifrado cuántico-resistente. Ingesta de telemetría de alta concurrencia en Reino Unido y Asia.</p>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: '85%' }}
                            className="h-full bg-emerald-500" 
                        />
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Active Assets</span>
                        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">85% Sync</span>
                    </div>
                </div>

                <div className="p-10 bg-slate-900/40 border border-slate-800 rounded-[32px] hover:border-amber-500/30 transition-all group">
                    <Radio className="w-10 h-10 text-amber-400 mb-6 group-hover:animate-pulse" />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">Inteligencia Geopolítica</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">Mapeo OSINT avanzado para detectar fricciones en las cadenas de suministro regionales y soberanía de datos perimetral.</p>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] font-black uppercase text-blue-400">UK</div>
                            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] font-black uppercase text-red-400">SG</div>
                            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] font-black uppercase text-emerald-400">CO</div>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Global Edge Coverage</span>
                    </div>
                </div>

                <div className="p-10 bg-slate-900/40 border border-slate-800 rounded-[32px] hover:border-violet-500/30 transition-all group">
                    <Activity className="w-10 h-10 text-violet-400 mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">Filtro de Frecuencia</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">Malla de servicios Istio operando bajo un modelo de 'Espejo Ético'. Limpieza profunda de ruido para el operador estratégico.</p>
                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 flex items-center justify-between">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic font-black">Status</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
                            <span className="text-[9px] font-black text-violet-400 uppercase tracking-widest font-black">Coherent</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 p-8 bg-indigo-900/10 border border-indigo-500/20 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-indigo-500/20 rounded-2xl">
                        <Server className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest">Edge Deployment Registry</h4>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">LuminaOfSol Legacy Infrastructure</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-indigo-500 opacity-20 animate-pulse" />
                    </div>
                    <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Mirroring Sync Active</span>
                </div>
            </div>
        </div>
    );
};

export default NexusInsightDashboard;
