import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cpu, Shield, Lock, Zap, Layers, RefreshCw, Activity, Database, Fingerprint, GitBranch, Terminal
} from 'lucide-react';

const LuminaMatrixCoreDashboard: React.FC = () => {
    const [encryptionMode, setEncryptionMode] = useState<'TecADN' | 'ZKP' | 'HSM'>('TecADN');
    const [systemSignal, setSystemSignal] = useState(85);

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemSignal(prev => Math.min(100, Math.max(70, prev + (Math.random() - 0.5) * 5)));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#050505] border border-white/10 rounded-[40px] shadow-2xl p-10 space-y-8">
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">LuminaOfSol Matrix Core</h2>
                    <p className="text-emerald-500 text-[10px] font-black mt-2 tracking-[0.2em] uppercase">Soberanía Digital Absoluta • Encriptación Genómica</p>
                </div>
                <div className="flex gap-4">
                     <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono rounded-xl">EdgeMesh Active</span>
                     <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono rounded-xl">Encryption: {encryptionMode}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* TecADN Visualizer */}
                <div className="lg:col-span-2 p-8 bg-[#0a0a0a] rounded-3xl border border-white/5 space-y-6">
                    <div className="flex items-center gap-4">
                        <Fingerprint className="w-8 h-8 text-indigo-500" />
                        <div>
                            <h4 className="text-sm font-black text-white uppercase tracking-wider">Encriptación TecADN</h4>
                            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Bio-Clave Sintética Activa</p>
                        </div>
                    </div>
                    <div className="h-48 flex items-center justify-center bg-black rounded-2xl border border-white/5 font-mono text-[9px] text-emerald-900 overflow-hidden relative">
                         {Array.from({ length: 15 }).map((_, i) => (
                             <motion.div 
                                key={i}
                                className="absolute text-emerald-500/30"
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 200, opacity: [0, 1, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                                style={{ left: `${(i / 15) * 100}%` }}
                             >
                                 {Math.random().toString(36).substring(7).toUpperCase()}
                             </motion.div>
                         ))}
                    </div>
                </div>

                {/* Mirror Mode & Status */}
                <div className="p-8 bg-[#0a0a0a] rounded-3xl border border-white/5 space-y-6">
                    <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                        <GitBranch className="w-5 h-5 text-indigo-500" />
                        Arquitectura Espejo
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                        Procesamiento de datos inmutable. Sin persistencia de estados de intención física.
                    </p>
                    <div className="h-20 bg-emerald-500/5 rounded-2xl flex items-center justify-center border border-emerald-500/10">
                        <div className="text-emerald-500 text-3xl font-black">{systemSignal.toFixed(1)} <span className="text-xs">%</span></div>
                    </div>
                </div>
            </div>

            {/* Matrix Data Panel */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 {[
                     { label: 'Trading Proactivo', icon: Zap, val: 'ACTIVO' },
                     { label: 'Filtro Cuántico', icon: Shield, val: 'H-PASS' },
                     { label: 'Matriz Datos', icon: Database, val: 'INACCESIBLE' },
                     { label: 'Seguridad HSM', icon: Lock, val: 'NODO-1' }
                 ].map((card, i) => (
                     <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                         <card.icon className="w-6 h-6 text-indigo-400" />
                         <div>
                             <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">{card.label}</p>
                             <p className="text-xs font-black text-white">{card.val}</p>
                         </div>
                     </div>
                 ))}
            </div>

            {/* Footer */}
            <div className="pt-8 border-t border-white/5 flex justify-between items-center text-[9px] text-slate-600 font-mono uppercase tracking-widest">
                <span>[LOG_SILENCIO_OPERATIVO: ACTIVADO]</span>
                <span>LUMINA_MATRIX_CORE_v2026</span>
            </div>
        </div>
    );
};

export default LuminaMatrixCoreDashboard;
