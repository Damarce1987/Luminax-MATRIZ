import React, { useState } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const EvidenceVaultDashboard: React.FC = () => {
    const [entries] = useState([
        { id: 'EV-001', title: 'Registro Transaccional-Energia', status: 'Secured/Blockchain', date: '2026-04-27' },
        { id: 'EV-002', title: 'Comunicación Interna #449', status: 'Cifrado E2E', date: '2026-04-26' },
        { id: 'EV-003', title: 'Auditoría Ambiental Reginoal', status: 'Anclada', date: '2026-04-25' },
    ]);

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-900/40 to-black/60 border border-blue-500/30 rounded-3xl p-8 backdrop-blur-xl">
                 <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Icon name="shield-check" className="text-blue-400" />
                    Bóveda de Evidencia: Inmutabilidad Legal
                </h2>
                <p className="text-gray-300 text-sm mt-2 max-w-2xl">Gestión de expedientes con anclaje blockchain, cifrado AES-256-GCM.</p>
            </div>
            
            <div className="bg-black/40 border border-white/5 p-6 rounded-3xl">
                <h3 className="text-lg font-bold text-white mb-6">Expedientes Activos (Blockchain)</h3>
                <div className="space-y-4">
                    {entries.map(entry => (
                        <div key={entry.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all">
                             <div className="flex gap-4 items-center">
                                 <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400">
                                     <Icon name="lock" />
                                 </div>
                                 <div className="text-sm">
                                     <p className="font-bold text-white">{entry.title}</p>
                                     <p className="text-gray-500 text-[10px]">{entry.id} | {entry.date}</p>
                                 </div>
                             </div>
                             <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold rounded-full uppercase">
                                 {entry.status}
                             </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EvidenceVaultDashboard;
