import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Rocket, Globe, Microscope, Briefcase, Zap, CheckCircle2, Waves, Eye, Compass, BarChart3 } from 'lucide-react';

const LuminaXCorporateIdentity: React.FC = () => {
    const strategicObjectives = [
        {
            icon: <Eye className="w-6 h-6 text-indigo-400" />,
            title: "Misión: Excelencia en Verificación",
            desc: "Proveer una infraestructura tecnológica de confianza cero para la validación de activos y gestión de identidad soberana, garantizando integridad absoluta en cada transacción digital."
        },
        {
            icon: <Compass className="w-6 h-6 text-emerald-400" />,
            title: "Visión: Estandarización Global",
            desc: "Convertirnos en el estándar de facto para la orquestación de Trust-Chains y auditoría de activos digitales para 2030, liderando la transición hacia economías de datos soberanos."
        },
        {
            icon: <BarChart3 className="w-6 h-6 text-blue-400" />,
            title: "Objetivos de Desarrollo",
            desc: "Optimización de flujos de alta frecuencia, implementación de cifrado homomórfico y consolidación de nodos neurales independientes para la autonomía operativa."
        }
    ];

    const pillars = [
        {
            icon: <Microscope className="w-5 h-5 text-indigo-400" />,
            title: "Investigación Científica",
            desc: "Descubrimiento de activos minerales y energéticos mediante modelos predictivos autónomos."
        },
        {
            icon: <Zap className="w-5 h-5 text-emerald-400" />,
            title: "Inteligencia Predictiva",
            desc: "Suministro de leads verificados y auditoría forense de datos en tiempo real."
        },
        {
            icon: <Globe className="w-5 h-5 text-blue-400" />,
            title: "Soberanía Tecnológica",
            desc: "Expansión empresarial global con base en Colombia, enfocada en la privacidad del Yo."
        }
    ];

    return (
        <div className="bg-[#0b1120] border border-slate-800 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden mb-12">
            {/* Background Accent */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

            <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
                    <div className="p-6 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-[2rem] shadow-xl shadow-indigo-500/20">
                        <Rocket className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-none mb-4">Luminax Trust-Chain Orchestrator</h2>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black text-indigo-400 uppercase tracking-widest">Identidad Soberana</span>
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black text-emerald-400 uppercase tracking-widest">Protocolo CA-Roots</span>
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black text-blue-400 uppercase tracking-widest">Estructura Corporativa</span>
                        </div>
                    </div>
                </div>

                {/* Mission / Vision / Objectives Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {strategicObjectives.map((obj, idx) => (
                        <div key={idx} className="p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:border-indigo-500/30 transition-all group flex flex-col items-center text-center">
                            <div className="mb-6 p-4 bg-indigo-500/10 rounded-2xl group-hover:scale-110 transition-transform">{obj.icon}</div>
                            <h4 className="text-white font-black uppercase text-base mb-4 tracking-tight leading-tight">{obj.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed font-medium">{obj.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-r from-indigo-900/20 to-blue-900/20 border border-white/10 rounded-[2.5rem] p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <ShieldCheck className="w-7 h-7 text-indigo-400" /> Manifiesto de Integridad
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed mb-8 font-medium">
                                Operamos bajo un paradigma de **Confianza Cero**. Nuestra plataforma no solo gestiona datos, sino que blinda la intención y la identidad del usuario a través de validación criptográfica en cada salto de red. La soberanía no es un producto, es nuestra arquitectura base.
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {pillars.map((p, i) => (
                                    <div key={i} className="flex items-start gap-3 p-4 bg-black/20 rounded-2xl border border-white/5">
                                        <div className="mt-1">{p.icon}</div>
                                        <div>
                                            <p className="text-[10px] text-white font-black uppercase mb-1">{p.title}</p>
                                            <p className="text-[9px] text-slate-500 font-medium leading-tight">{p.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl" />
                            <div className="relative bg-black/40 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-6">
                                    <Waves className="w-5 h-5 text-blue-400" />
                                    <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Protocolo de Frecuencia</h4>
                                </div>
                                <p className="text-xs text-slate-400 italic leading-relaxed mb-8 font-medium">
                                    "La soberanía digital es el reflejo de la integridad personal. En Luminax, construimos puentes seguros donde la información fluye con propósito y la identidad se mantiene inexpugnable. No persistimos la intención, solo validamos la verdad."
                                </p>
                                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center font-black text-white text-lg shadow-lg">JC</div>
                                    <div>
                                        <p className="text-xs text-white font-black uppercase tracking-tight">Jhoana Cabana</p>
                                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">CEO & Chief Architect • Luminax Trust-Chain</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <p className="mt-10 text-[10px] text-slate-600 font-bold uppercase text-center tracking-[0.5em]">
                    Soberanía • Transparencia • Criptografía • Innovación Global
                </p>
            </div>
        </div>
    );
};

export default LuminaXCorporateIdentity;
