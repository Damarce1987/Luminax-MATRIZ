import React from 'react';
import { motion } from 'motion/react';
import { Scale, FileCheck, Landmark, Globe, Briefcase, FileText } from 'lucide-react';

const ColombiaReadinessDashboard: React.FC = () => {
    const pillars = [
        {
            title: "Legalización & DIAN",
            icon: Scale,
            color: "blue",
            items: [
                "Constituir S.A.S. (Sociedad Acción Simplificada)",
                "Obtención de RUT y NIT (Actividad 6201, 6202, 4791)",
                "Facturación Electrónica (Alegra / Siigo / Loggro)",
                "Registro de Software ante la DNDA (Derechos de Autor)"
            ]
        },
        {
            title: "Monetización & Activos",
            icon: Landmark,
            color: "emerald",
            items: [
                "Modelo SaaS (Software as a Service) recurrente",
                "Licenciamiento B2B (No Exclusivo / Industrial Secret)",
                "Pasarelas de Pago (ePayco, Bold, Wompi, Mercado Pago)",
                "Contratos de Licenciamiento Protegidos DNDA"
            ]
        },
        {
            title: "Blindaje & Expansión",
            icon: Globe,
            color: "indigo",
            items: [
                "Cuentas Multidivisa (Wise Business / Payoneer / Mercury)",
                "Estructura LLC en EE.UU. (Delaware / Wyoming)",
                "Cumplimiento GDPR & Ley 1581 Habeas Data",
                "Separación Bancaria (Bancolombia Empresarial)"
            ]
        }
    ];

    return (
        <div className="space-y-8 p-1">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <Briefcase className="text-blue-500 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Colombia Operational Readiness</h2>
                </div>
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em] font-medium leading-relaxed">
                    Hoja de Ruta para la Legalización y Escalabilidad Global de LuminaOfSol
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {pillars.map((pillar, idx) => (
                    <motion.div 
                        key={pillar.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass p-6 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group"
                    >
                        <div className={`w-12 h-12 rounded-2xl bg-${pillar.color}-500/10 flex items-center justify-center mb-6 border border-${pillar.color}-500/20 group-hover:scale-110 transition-transform`}>
                            <pillar.icon className={`w-6 h-6 text-${pillar.color}-400`} />
                        </div>
                        <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">{pillar.title}</h3>
                        <ul className="space-y-4">
                            {pillar.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <FileCheck className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                                    <span className="text-[11px] text-slate-400 font-mono leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-[2rem] flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <FileText className="text-blue-400 w-8 h-8" />
                    <div>
                        <p className="text-xs font-bold text-white uppercase tracking-wider">Plan de Acción Inmediato</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-1 italic">Ventanilla Única Empresarial (VUE) Virtual activa</p>
                    </div>
                </div>
                <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                    Iniciar Trámite SAS
                </button>
            </div>
        </div>
    );
};

export default ColombiaReadinessDashboard;
