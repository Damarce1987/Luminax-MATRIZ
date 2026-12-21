import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Map, ShieldCheck, Waves, Lock } from 'lucide-react';

const LuminaOfSolBioLLMGeoDashboard: React.FC = () => {
    return (
        <div className="bg-slate-950 border border-violet-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <BrainCircuit className="text-violet-400 w-8 h-8" />
                LuminaOfSol BioLLM Hybrid GEO IA
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-violet-950/20 p-6 rounded-2xl border border-violet-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Waves className="w-5 h-5 text-violet-400" />
                        Filtro de Frecuencia
                    </h3>
                    <p className="text-slate-400 text-sm">Control soberano sobre el flujo de metadatos técnicos.</p>
                </div>
                
                <div className="bg-violet-950/20 p-6 rounded-2xl border border-violet-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Lock className="w-5 h-5 text-violet-400" />
                        Privacidad del Espejo
                    </h3>
                    <p className="text-slate-400 text-sm">Procesamiento efímero de intenciones sin persistencia.</p>
                </div>

                <div className="bg-violet-950/20 p-6 rounded-2xl border border-violet-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Map className="w-5 h-5 text-violet-400" />
                        Sincronización GEO-IA
                    </h3>
                    <p className="text-slate-400 text-sm">Ajuste proactivo del entorno mediante sensores.</p>
                </div>

                <div className="bg-violet-950/20 p-6 rounded-2xl border border-violet-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-violet-400" />
                        Escudo Bio-Digital
                    </h3>
                    <p className="text-slate-400 text-sm">Mitigación predictiva de riesgos personales.</p>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolBioLLMGeoDashboard;
