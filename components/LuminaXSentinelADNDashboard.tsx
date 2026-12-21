import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ShieldCheck, Zap, Lock, BrainCircuit } from 'lucide-react';

const LuminaXSentinelADNDashboard: React.FC = () => {
    const [frequency, setFrequency] = useState(50);
    const [isFiltering, setIsFiltering] = useState(false);
    const [dnaHash, setDnaHash] = useState<string>('');

    const toggleFilter = () => {
        setIsFiltering(!isFiltering);
        if (!isFiltering) {
            setDnaHash(Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
        }
    };

    return (
        <div className="bg-[#020617] border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <ShieldCheck className="text-emerald-400 w-8 h-8" />
                LuminaX Sentinel ADN
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 p-6 rounded-2xl border border-emerald-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-4">Filtrado de Frecuencia Activo</p>
                    <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={frequency} 
                        onChange={(e) => setFrequency(Number(e.target.value))}
                        className="w-full mb-4 accent-emerald-500"
                    />
                    <button 
                        onClick={toggleFilter}
                        className={`w-full py-3 rounded-lg font-black uppercase text-xs transition-all ${
                            isFiltering ? 'bg-emerald-600 text-white' : 'bg-emerald-900/50 text-emerald-400'
                        }`}
                    >
                        {isFiltering ? 'DESACTIVAR FILTRO' : 'ACTIVAR FILTRADO ADN'}
                    </button>
                    {isFiltering && (
                        <p className="text-emerald-400 text-xs mt-4 font-mono">
                            Filtro Estable en: {frequency}Hz
                        </p>
                    )}
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-emerald-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-4">Integridad TecADN (Simulado ZKP)</p>
                    <div className="bg-black/50 p-4 rounded-xl border border-white/10 font-mono text-emerald-400 text-[10px] break-words">
                        {dnaHash || 'Estatus: Inactivo. Esperando Firma...'}
                    </div>
                    {isFiltering && (
                        <div className="mt-4 flex items-center gap-2 text-emerald-500">
                            <Lock className="w-4 h-4" />
                            <span className="text-[10px] uppercase font-bold">ZKP Validado</span>
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-8 p-6 bg-emerald-950/20 border border-emerald-900/50 rounded-2xl">
                <p className="text-emerald-300 font-mono text-sm">
                    <BrainCircuit className="inline w-5 h-5 mr-2" />
                    [Nucleo Consciente]: Discernimiento de intenciones en curso. Señales de avaricia filtradas: 0%. Integridad del Ecosistema: 100%.
                </p>
            </div>
        </div>
    );
};

export default LuminaXSentinelADNDashboard;
