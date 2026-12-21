import React, { useState } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const LuminaOfSolMirrorSyncDashboard: React.FC = () => {
    const [mirrorActive, setMirrorActive] = useState(true);

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-violet-900/40 to-black/80 border border-violet-500/30 rounded-3xl p-8 backdrop-blur-xl">
                 <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Icon name="refresh-ccw" className="text-violet-400" />
                    LuminaOfSol Mirror-Sync
                </h2>
                <p className="text-gray-300 text-sm mt-2 max-w-2xl">Espejado cognitivo y bio-retroalimentación ética. Resolución de conflictos en tiempo real.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-white">Estado del Espejo</h3>
                        <button onClick={() => setMirrorActive(!mirrorActive)} className={`px-4 py-2 rounded-full text-xs font-bold ${mirrorActive ? 'bg-violet-500/20 text-violet-400' : 'bg-gray-800 text-gray-400'}`}>
                            {mirrorActive ? 'Sincronizado' : 'En Pausa'}
                        </button>
                    </div>
                    <div className="h-48 bg-violet-900/10 rounded-2xl flex items-center justify-center border border-violet-500/20 text-violet-400 font-mono italic">
                        {mirrorActive ? "Reflejando frecuencias..." : "Espejo en modo espera"}
                    </div>
                </div>
                
                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl space-y-4">
                    <h3 className="text-lg font-bold text-white">Protocolo de Confianza Zero</h3>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-400">
                             <Icon name="lock" />
                        </div>
                        <div>
                             <p className="text-sm font-bold text-white">ZKP Identity Verified</p>
                             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Activo & Inmutable</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolMirrorSyncDashboard;
