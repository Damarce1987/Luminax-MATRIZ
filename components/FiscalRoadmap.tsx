
import React from 'react';
import { motion } from 'motion/react';
import { Calendar, TrendingUp, Shield, Rocket, Target, BarChart3 } from 'lucide-react';

const FiscalRoadmap: React.FC = () => {
    const periods = [
        {
            year: "2023",
            phase: "Semilla & I+D",
            focus: "BioLLM & LuminaOfSol Core",
            action: "Registro de activos intangibles formados.",
            status: "Completed",
            color: "blue"
        },
        {
            year: "2024",
            phase: "Consolidación IP",
            focus: "Secretos Industriales",
            action: "Validación de topes tributarios y Declaración.",
            status: "Completed",
            color: "indigo"
        },
        {
            year: "2025",
            phase: "Tracción SaaS",
            focus: "Escalabilidad Global",
            action: "Formulario 160 • Activos Exterior.",
            status: "Active",
            color: "emerald"
        },
        {
            year: "2026",
            phase: "Maduración Contable",
            focus: "Monetización Cambiaria",
            action: "Reporte Banco República • Auditoría 78%.",
            status: "Active",
            color: "amber"
        }
    ];

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Evolución Fiscal & Patrimonial</h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">Hoja de Ruta Histórica • 2023-2026</p>
                </div>
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                    <TrendingUp className="text-emerald-400 w-5 h-5" />
                    <div>
                        <p className="text-[8px] text-slate-500 uppercase font-black">Patrimonio IP</p>
                        <p className="text-white font-mono text-xs font-bold leading-none">$2.5M USD</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                {/* Timeline Line */}
                <div className="absolute top-12 left-0 right-0 h-px bg-white/5 hidden lg:block" />

                {periods.map((p, idx) => (
                    <motion.div 
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="relative z-10"
                    >
                        <div className={`w-10 h-10 rounded-2xl bg-${p.color}-500 flex items-center justify-center mb-6 shadow-lg shadow-${p.color}-500/30 font-black text-white`}>
                            {p.year}
                        </div>
                        <div className="p-6 bg-white/5 border border-white/5 rounded-3xl group hover:border-white/10 transition-all">
                            <div className="mb-2">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{p.phase}</span>
                                <h4 className="text-white font-bold text-sm leading-tight">{p.focus}</h4>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                                {p.action}
                            </p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter ${p.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400 animate-pulse'}`}>
                                    {p.status}
                                </span>
                                {p.status === 'Completed' ? <Target className="w-3 h-3 text-emerald-500" /> : <Rocket className="w-3 h-3 text-amber-500" />}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                    <BarChart3 className="w-6 h-6 text-indigo-400" />
                    <div>
                        <h5 className="text-white font-bold text-xs">Crecimiento Compuesto</h5>
                        <p className="text-[10px] text-slate-500">Escalabilidad validada interanual.</p>
                    </div>
                </div>
                <div className="p-5 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                    <Shield className="w-6 h-6 text-emerald-400" />
                    <div>
                        <h5 className="text-white font-bold text-xs">Blindaje Retroactivo</h5>
                        <p className="text-[10px] text-slate-500">Histórico de rendimientos auditado.</p>
                    </div>
                </div>
                <div className="p-5 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                    <Calendar className="w-6 h-6 text-blue-400" />
                    <div>
                        <h5 className="text-white font-bold text-xs">Monitoreo 2026</h5>
                        <p className="text-[10px] text-slate-500">Facturación electrónica activa.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FiscalRoadmap;
