import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Server, Code2, Globe, Database, ShieldCheck, Zap, Cloud } from 'lucide-react';

const TechStackArchitect: React.FC = () => {
    const stackItems = [
        {
            category: "Core AI & Processor",
            icon: <Cpu className="w-5 h-5 text-indigo-400" />,
            items: ["Google AI Studio (Gemini 2.0/3.0)", "Quantum Predictive Heuristics", "LuminaOfSol Neural Orchestrator"],
            color: "indigo"
        },
        {
            category: "Infrastructure & Security",
            icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
            items: ["Firebase Enterprise Edition", "Quantum-Resident Data Vaults", "Encrypted Sovereign Relays"],
            color: "emerald"
        },
        {
            category: "Operational SaaS",
            icon: <Cloud className="w-5 h-5 text-blue-400" />,
            items: ["OmniPulse Business Intelligence", "LuminaX Mineral Ledger", "Global Geo-Logistics Mapping"],
            color: "blue"
        },
        {
            category: "Future Integrations",
            icon: <Zap className="w-5 h-5 text-amber-400" />,
            items: ["BioLLM Hybrid Life Support", "Holograulic Trading Terminals", "Ancestral Signal Decoding"],
            color: "amber"
        }
    ];

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Arquitectura Tecno-Emprendimiento</h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">Stack Tecnológico • LuminaX 2026</p>
                </div>
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse delay-75" />
                    <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse delay-150" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stackItems.map((item, idx) => (
                    <motion.div 
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="p-6 bg-white/5 border border-white/5 rounded-3xl group transition-all hover:bg-white/[0.07]"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`p-2 bg-${item.color}-500/10 rounded-xl`}>{item.icon}</div>
                            <h4 className="text-white font-black text-[10px] uppercase tracking-widest">{item.category}</h4>
                        </div>
                        <ul className="space-y-3">
                            {item.items.map((it, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <div className="w-1 h-1 rounded-full bg-slate-700 mt-1.5" />
                                    <span className="text-[11px] text-slate-400 font-medium leading-tight">{it}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl overflow-hidden relative">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <Code2 className="w-8 h-8 text-indigo-400" />
                        <div>
                            <h4 className="text-white font-bold text-sm">Estado de Desarrollo: SaaS Alpha v4</h4>
                            <p className="text-slate-400 text-[10px] uppercase tracking-widest">Optimización de Código Permanente • Analisado</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-center px-4 py-2 bg-black/40 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Downtime</p>
                            <p className="text-emerald-400 font-mono text-sm leading-none">0.000%</p>
                        </div>
                        <div className="text-center px-4 py-2 bg-black/40 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Latency</p>
                            <p className="text-indigo-400 font-mono text-sm leading-none">24ms</p>
                        </div>
                        <div className="text-center px-4 py-2 bg-black/40 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Sovereignty</p>
                            <p className="text-white font-mono text-sm leading-none">100%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TechStackArchitect;
