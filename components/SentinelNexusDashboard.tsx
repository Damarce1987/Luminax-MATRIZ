import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, BrainCircuit, AlertTriangle, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const SentinelNexusDashboard: React.FC = () => {
    const { toggleSection } = useAppStore();
    return (
        <div className="bg-black border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <ShieldCheck className="text-emerald-400 w-8 h-8" />
                Sentinel Nexus: Gobernanza Ética
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/5 p-6 rounded-2xl border border-emerald-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Integridad del Sistema</p>
                    <p className="text-emerald-400 text-4xl font-black">99.99%</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-emerald-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Decisiones Éticas (BioLLM)</p>
                    <p className="text-white text-4xl font-black">1,248</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-emerald-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Estado Proactivo</p>
                    <p className="text-emerald-400 flex items-center gap-2 text-2xl font-black italic">
                        <BrainCircuit className="w-6 h-6" /> MONITORIZANDO
                    </p>
                </div>
            </div>
            <button 
                onClick={() => toggleSection('showSentinelADN')}
                className="w-full flex items-center justify-between p-4 bg-emerald-900/20 hover:bg-emerald-900/40 border border-emerald-500/20 rounded-xl transition-all"
            >
                <span className="text-white text-xs font-bold uppercase tracking-wider">Activar Sentinel ADN</span>
                <Zap className="text-emerald-400 w-4 h-4" />
            </button>
        </div>
    );
};

export default SentinelNexusDashboard;
