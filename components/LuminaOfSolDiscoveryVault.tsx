import React from 'react';
import { motion } from 'motion/react';
import { FileText, ShieldCheck, Clock, Heart, Gavel, Globe, Code, Lock, Sun, Waves } from 'lucide-react';

const LuminaXDiscoveryVault: React.FC = () => {
    const docs = [
        {
            id: 'doc-001',
            name: 'Protocolo de Arqueología Preventiva',
            authority: 'ICANH',
            status: 'En Preparación',
            purpose: 'Protección de hallazgos en Alta Frecuencia',
            criticality: 'Alta'
        },
        {
            id: 'doc-002',
            name: 'Licenciamiento Geológico Ambiental',
            authority: 'ANLA / MinMinas',
            status: 'Validación Teórica',
            purpose: 'Soberanía del Legado Lumínico',
            criticality: 'Alta'
        },
        {
            id: 'doc-003',
            name: 'Declaratoria de Patrimonio Inmaterial',
            authority: 'UNESCO / Ministerio de Cultura',
            status: 'Investigación Estética',
            purpose: 'Memorias de Luz y Sabiduría',
            criticality: 'Media'
        },
        {
            id: 'doc-004',
            name: 'Protocolo de Seguridad y Riesgos Vitales',
            authority: 'LuminaX Ethics Board',
            status: 'ACTIVO',
            purpose: 'Protección de Familia y Entorno',
            criticality: 'Crítica'
        }
    ];

    return (
        <div className="bg-[#0b1120] border border-emerald-500/20 rounded-3xl p-8 shadow-2xl space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">Bóveda de Documentación Ancestral</h2>
                    <p className="text-xs text-emerald-500 font-bold uppercase tracking-[0.2em] mt-1 italic">Gestión Legal de Descubrimientos • Frecuencias de Luz</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-2xl">
                        <Waves className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="p-3 bg-emerald-500/10 rounded-2xl">
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-3xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Code className="w-32 h-32 text-indigo-400" />
                    </div>
                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-3">
                            <Lock className="w-4 h-4 text-indigo-400" />
                            <h3 className="text-sm font-black text-white uppercase tracking-widest">Soberanía del Código</h3>
                        </div>
                        
                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                            <p className="text-[10px] text-indigo-400 font-black uppercase mb-2 tracking-tighter">Google AI Studio Node</p>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-white">/LUMINAX--IA</p>
                                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Filtros de Paz: Activos</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 rounded-3xl p-6 flex flex-col justify-between">
                    <div className="flex items-center gap-3 mb-4">
                        <Sun className="w-5 h-5 text-blue-400" />
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">Integridad Vibracional</h3>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed italic mb-4">
                        "No atraemos lo negativo. Solo investigamos aquello que resuena en frecuencias altas. Si un hallazgo no es de luz, no se procesa. La paz mental de nuestra fundadora y su entorno es la prioridad absoluta."
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-black text-blue-400 uppercase tracking-widest">Yo Soy</span>
                        <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-black text-emerald-400 uppercase tracking-widest">Luz Pura</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {docs.map((doc) => (
                    <div key={doc.id} className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-all">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-black/40 rounded-xl">
                                    <FileText className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{doc.name}</h3>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{doc.authority}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <span className="block text-[8px] text-slate-500 font-black uppercase mb-1">Estado de Gestión</span>
                                    <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase rounded-full border border-amber-500/20">
                                        {doc.status}
                                    </span>
                                </div>
                                <div className="hidden md:block text-right border-l border-white/10 pl-6">
                                    <span className="block text-[8px] text-slate-500 font-black uppercase mb-1">Propósito</span>
                                    <span className="text-[10px] text-slate-300 font-medium italic">{doc.purpose}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6 flex items-center gap-4">
                    <div className="p-3 bg-indigo-500/20 rounded-full">
                        <Clock className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase mb-1">Chronos: Tiempos Establecidos</h4>
                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed uppercase tracking-tighter">
                            En espera de los ciclos acordados. Cero monetización hasta blindaje total.
                        </p>
                    </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/20 rounded-full">
                        <Heart className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase mb-1">Ancla de Fe</h4>
                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed uppercase tracking-tighter">
                            Con la fe en Dios llegaremos al éxito. Manejo con cuidado y claridad absoluta.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
                 <button className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] hover:text-emerald-500 transition-colors">
                     <Gavel className="w-4 h-4" />
                     Consultar Protocolo de Soberanía Nacional
                 </button>
                 <p className="text-[8px] text-slate-600 uppercase font-bold tracking-widest text-center">
                    Inicio de Actividades Formales: Enero 2025 • Decolaje Legal y Ético
                 </p>
            </div>
        </div>
    );
};

export default LuminaXDiscoveryVault;
