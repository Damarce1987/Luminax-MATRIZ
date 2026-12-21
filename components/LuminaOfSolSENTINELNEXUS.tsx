import React from 'react';
import { motion } from 'motion/react';
import { Network, Database, BrainCircuit, Globe, Radio } from 'lucide-react';

const LuminaOfSolSENTINELNEXUS: React.FC = () => {
    return (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <Network className="text-emerald-400 w-8 h-8" />
                LuminaOfSol SENTINEL-NEXUS
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* BioLLM Hybrid GEO IA */}
                <div className="bg-emerald-950/10 p-6 rounded-2xl border border-emerald-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <BrainCircuit className="w-5 h-5 text-emerald-400" />
                        BioLLM Hybrid GEO IA
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">
                        Modelo LoRA especializado para biomarcadores y frecuencias terrestres.
                    </p>
                    <div className="bg-black p-4 rounded-lg font-mono text-emerald-500 text-xs">
                        STATUS: ACTIVE | ADAPTORS: LOADED
                    </div>
                </div>

                {/* Motor Ørsted-Gauss-Jordan */}
                <div className="bg-emerald-950/10 p-6 rounded-2xl border border-emerald-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Globe className="w-5 h-5 text-emerald-400" />
                        Motor Ørsted-Gauss-Jordan
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">
                        Algoritmo de resolución matricial para anomalías magnéticas.
                    </p>
                    <div className="flex justify-between items-center text-sm font-mono text-emerald-500">
                        <span>PRECISION: 99.98%</span>
                        <Radio className="animate-pulse w-5 h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolSENTINELNEXUS;
