import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layers, MapPin, ShieldCheck, Zap, ShieldAlert, Heart, Info, AlertTriangle } from 'lucide-react';
import { getMineralisAssets, MineralisAsset } from '../services/resources/luminaXMineralisService';

const LuminaXMineralisDashboard: React.FC = () => {
    const [assets, setAssets] = useState<MineralisAsset[]>([]);
    const [filter, setFilter] = useState<'All' | 'Granted' | 'Pending'>('All');

    useEffect(() => {
        getMineralisAssets().then(setAssets);
    }, []);

    const filteredAssets = assets.filter(asset => {
        if (filter === 'All') return true;
        return asset.ancestralPermission === filter;
    });

    return (
        <div className="bg-[#0b1120] border border-white/10 rounded-3xl p-8 shadow-2xl space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">LuminaX Mineralis</h2>
                    <p className="text-xs text-amber-500 font-bold uppercase tracking-[0.2em] mt-1 italic">Geopolítica y Legado de Minerales Raros</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex gap-1">
                        {(['All', 'Granted', 'Pending'] as const).map(f => (
                            <button 
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${filter === f ? 'bg-amber-500 text-black' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <div className="p-3 bg-amber-500/10 rounded-2xl">
                        <Layers className="w-6 h-6 text-amber-500" />
                    </div>
                </div>
            </div>

            {/* Protocolo de Manejo de Información */}
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ShieldAlert className="w-24 h-24 text-red-500" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">Protocolo de Gestión de Riesgos: Minerales Sin Registro</h3>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed italic mb-4 max-w-3xl">
                        "El manejo de información sobre minerales raros sin registros previos es de carácter crítico. Priorizamos la salud, la paz mental y el entorno de nuestra fundadora. Bajo el principio de precaución: ante cualquier indicio de riesgo o represalia, la operación se detiene inmediatamente. No arriesgamos la integridad vital por activos materiales."
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Heart className="w-3 h-3 text-red-500" />
                            <span className="text-[9px] text-white font-black uppercase">Prioridad: Salud & Paz</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-3 h-3 text-emerald-500" />
                            <span className="text-[9px] text-white font-black uppercase">Seguridad en Frecuencias Altas</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAssets.map(asset => (
                    <motion.div 
                        key={asset.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/5 border border-white/5 rounded-3xl p-6 hover:border-amber-500/30 transition-all group relative overflow-hidden"
                    >
                        {asset.riskLevel === 'Delicate' && (
                            <div className="absolute top-0 right-0 px-3 py-1 bg-red-500/10 border-b border-l border-red-500/20 rounded-bl-xl">
                                <span className="text-[8px] font-black text-red-500 uppercase tracking-widest">Manejo Delicado</span>
                            </div>
                        )}
                        
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-white text-lg group-hover:text-amber-400 transition-colors leading-tight">{asset.name}</h3>
                                    {!asset.isRegistered && (
                                        <div className="px-2 py-0.5 bg-slate-950 border border-white/10 rounded text-[7px] text-slate-500 font-black uppercase">Sin Registro</div>
                                    )}
                                </div>
                                <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{asset.archaeologicalHorizon}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${
                                    asset.regulatoryStatus === 'Compliant' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                }`}>{asset.regulatoryStatus}</span>
                                <span className={`text-[8px] font-bold uppercase ${
                                    asset.riskLevel === 'Low' ? 'text-emerald-500' : 
                                    asset.riskLevel === 'Medium' ? 'text-blue-400' : 
                                    'text-red-500'
                                }`}>Riesgo: {asset.riskLevel}</span>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 my-4">
                            {asset.isotopes && (
                                <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5">
                                    <span className="block text-[8px] text-slate-600 font-black uppercase">Δ³⁰Si (‰)</span>
                                    <span className="text-sm font-black text-amber-500">{asset.isotopes.delta30Si}</span>
                                </div>
                            )}
                            <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 flex flex-col justify-center">
                                <span className="block text-[8px] text-slate-600 font-black uppercase text-center mb-1">Protocolo</span>
                                <div className="flex justify-center gap-1">
                                     <div className={`w-2 h-2 rounded-full ${!asset.isRegistered ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} title="Estado de Registro"></div>
                                     <div className={`w-2 h-2 rounded-full ${asset.riskLevel === 'Delicate' ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} title="Nivel de Riesgo"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
                                <span className='flex items-center gap-1'><Zap className="w-3 h-3" /> {asset.type}</span>
                                {asset.seismicFrequency && (
                                    <span className='text-[8px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded'>{asset.seismicFrequency}</span>
                                )}
                                {asset.isotopes?.enrichment && (
                                    <span className='text-[8px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded'>ENR: {asset.isotopes.enrichment}</span>
                                )}
                            </div>
                            {!asset.isRegistered && (
                                <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                                    <p className="text-[8px] text-red-400 leading-relaxed italic">
                                        * Alerta: Mineral sin registros previos. Solo se procesa en frecuencias de alta vibración y bajo blindaje total.
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <Info className="w-8 h-8 text-blue-400 shrink-0" />
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                        Nuestra base de datos de minerales raros se actualiza en tiempo real. Los activos sin registro son analizados primero desde la ciencia independiente y la ética antes de cualquier gestión externa.
                    </p>
                </div>
                <button className="bg-amber-600 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-xl hover:bg-amber-500 transition-all shadow-lg shadow-amber-500/20">
                    Evaluar Riesgo Vital (Protocolo 14/05)
                </button>
            </div>
        </div>
    );
};

export default LuminaXMineralisDashboard;
