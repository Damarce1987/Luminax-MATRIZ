import React from 'react';
import { ShieldCheck, Target, Zap } from 'lucide-react';

const SentinelNexusAdmin: React.FC = () => {
    return (
        <div className="bg-slate-950 border border-teal-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-6">
                <ShieldCheck className="text-teal-400 w-8 h-8" />
                Sentinel Nexus Admin
            </h2>
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-teal-950/20 p-6 rounded-2xl border border-teal-500/20">
                     <Target className="text-teal-400 mb-4" />
                     <h3 className="text-white font-bold mb-2">Planeación Estratégica</h3>
                     <p className="text-slate-400 text-sm">Monitoreo de nodos de computación cuántica virtual.</p>
                </div>
                <div className="bg-teal-950/20 p-6 rounded-2xl border border-teal-500/20">
                     <Zap className="text-teal-400 mb-4" />
                     <h3 className="text-white font-bold mb-2">Seguridad Proactiva</h3>
                     <p className="text-slate-400 text-sm">BioLLM en modo de defensa activa.</p>
                </div>
            </div>
        </div>
    );
};

export default SentinelNexusAdmin;
