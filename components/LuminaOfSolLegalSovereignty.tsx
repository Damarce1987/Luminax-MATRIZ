import React from 'react';
import { motion } from 'motion/react';
import { Gavel, ShieldCheck, Scale, AlertOctagon, Calendar, CheckCircle2, FileWarning, Globe } from 'lucide-react';

const LuminaXLegalSovereignty: React.FC = () => {
    const legalRoadmap = [
        {
            year: "2023 - 2024",
            stage: "Fase de Descubrimiento e Investigación Teórica",
            status: "Completo",
            desc: "Identificación de activos y nodos. Sin actividad comercial o legal vinculante. Investigaciones bajo radar."
        },
        {
            year: "2025 (Q1-Q2)",
            stage: "Registro de Soberanía y Trámites Formales",
            status: "En Preparación",
            desc: "Inicio de formalización ante ICANH y ANLA. Constitución de la estructura legal LuminaX con blindaje de propiedad intelectual."
        },
        {
            year: "2025 (Q3-Q4)",
            stage: "Auditoría de Pasivos Externos y Desacople",
            status: "Planificado",
            desc: "Ejecución de protocolos de exoneración. Separación definitiva de errores de corporaciones previas."
        }
    ];

    return (
        <div className="bg-[#0f172a] border border-blue-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
            <div className="flex items-center gap-4 mb-10">
                <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                    <Scale className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Protocolo de Soberanía Legal y Exoneración</h2>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.2em] mt-1 whitespace-pre-wrap">Blindaje contra Pasivos Ajenos • RoadMap 2025</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Roadmap Column */}
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> Cronograma de Formalización
                    </h3>
                    <div className="relative border-l border-white/5 ml-2 pl-6 space-y-8">
                        {legalRoadmap.map((item, i) => (
                            <div key={i} className="relative">
                                <div className="absolute -left-[31px] top-0 w-3 h-3 rounded-full bg-blue-500 border-4 border-[#0f172a]" />
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-black text-blue-500 uppercase">{item.year}</span>
                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${
                                        item.status === 'Completo' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-400'
                                    }`}>
                                        {item.status}
                                    </span>
                                </div>
                                <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-tight">{item.stage}</h4>
                                <p className="text-xs text-slate-500 leading-relaxed italic">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 p-6 bg-gradient-to-br from-emerald-500/20 to-blue-500/10 border border-emerald-500/40 rounded-3xl relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 opacity-5">
                            <ShieldCheck className="w-40 h-40 text-emerald-500" />
                        </div>
                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-4">Certificado de Paz y Salvo Ético</h4>
                        <p className="text-xs text-white/90 leading-relaxed italic mb-4">
                            "Declaramos que al 13 de mayo de 2026, LuminaX se encuentra en estado de PAZ Y SALVO frente a pasivos sociales, ambientales y corporativos de terceros. Nuestra soberanía está blindada."
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-emerald-500/20">
                            <div>
                                <span className="block text-[8px] text-slate-500 uppercase font-black">Fecha de Certificación</span>
                                <span className="text-[9px] text-emerald-500 font-black">13 MAYO 2026</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-[8px] text-slate-500 uppercase font-black">Estado Mental</span>
                                <span className="text-[9px] text-blue-400 font-black uppercase tracking-tighter">Paz Mental Absoluta</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Exoneration Matrix */}
                <div className="bg-black/60 border border-white/5 rounded-3xl p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-6 text-red-500">
                        <AlertOctagon className="w-5 h-5" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">Matriz de Deslinde de Responsabilidad</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <FileWarning className="w-4 h-4 text-red-400 shrink-0 mt-1" />
                                <div>
                                    <p className="text-xs text-white font-black uppercase mb-1">Pasivos de Terceros (Nacionales/Extranjeros)</p>
                                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                        LuminaX declara total desconocimiento y falta de vinculación con las irregularidades operativas o sociales de corporaciones previas en La Guajira. No se asumen deudas legales, sociales o ambientales ajenas.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                                <div>
                                    <p className="text-xs text-white font-black uppercase mb-1">Declaración de Transparencia 2025</p>
                                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                        Nuestra verdad se basa en la investigación científica independiente de los activos. Procederemos con registro formal y trámites ante ICANH/ANLA garantizando el respeto absoluto a los clanes Wayuu. Una estructura sólida y bien justificada.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <Gavel className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                                <div>
                                    <p className="text-xs text-white font-black uppercase mb-1">Acción de Defensa de Marca</p>
                                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                        Cualquier intento de vincular a Jhoana Cabana o LuminaX con problemas históricos de otros actores será enfrentado con evidencia técnica y defensa legal externa para limpiar el nombre y el legado.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <Globe className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
                                <div>
                                    <p className="text-xs text-white font-black uppercase mb-1">Naturaleza Comercial: Software y SaaS</p>
                                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                        LuminaX opera como vendedor de tecnología virtual (SaaS) para proyectos como Solaris, Ecovalt y otros. Nuestra responsabilidad se limita al suministro de software y algoritmos de optimización. No somos operadores de campo ni propietarios de la infraestructura física.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-center">
                        <div className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" /> Protocolo Yo Soy - Blindaje Activado
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaXLegalSovereignty;
