import React from 'react';
import { motion } from 'motion/react';
import { Activity, Zap } from 'lucide-react';

const LuminaOfSol: React.FC = () => {
    return (
        <div className="bg-black border border-violet-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <Activity className="text-violet-400 w-8 h-8" />
                LuminaOfSol Trading Frequency
            </h2>
            <div className="h-64 flex items-center justify-center border border-dashed border-violet-500/20 rounded-2xl bg-violet-950/10">
                <p className="text-violet-300/50 font-mono italic">Visualización en tiempo real de frecuencias trading activa...</p>
            </div>
            <div className="mt-6 flex justify-between items-center text-sm font-mono text-violet-400">
                <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> BUCLE CUÁNTICO: ACTIVO</span>
                <span>LATENCIA: 0.0001ms</span>
            </div>
        </div>
    );
};

export default LuminaOfSol;
