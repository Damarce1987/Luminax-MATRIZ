import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Globe, FileText, Gavel, FileSignature, CheckCircle2, Lock, Scale, AlertCircle } from 'lucide-react';

const LuminaXGlobalPolicyHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'guarantees' | 'clauses' | 'compliance'>('guarantees');

    const globalGuarantees = [
        {
            title: "Integridad Algorítmica",
            description: "Garantía total sobre la precisión de los modelos de IA y LuminaOfSol OS en el procesamiento de datos.",
            scope: "Global"
        },
        {
            title: "Soberanía del Dato Digital",
            description: "Protección absoluta de la propiedad intelectual de LuminaX y de los datos transaccionados por clientes.",
            scope: "Global - Cifrado Quantum"
        },
        {
            title: "Continuidad del Servicio SaaS",
            description: "SLA del 99.9% para nodos de monitoreo virtual Solaris y Ecovalt.",
            scope: "Global - Nube Distribuida"
        }
    ];

    const majorClauses = [
        {
            id: "CL-XON-01",
            name: "Exoneración de Responsabilidad Operativa",
            content: "LuminaX suministra software. El licenciatario es el único responsable de la ejecución física, social y ambiental del proyecto e infraestructura vinculada."
        },
        {
            id: "CL-PYC-02",
            name: "Paz y Salvo Histórico",
            content: "LuminaX no hereda ni asume deudas, litigios o pasivos de clanes o corporaciones previos al registro formal de 2025."
        },
        {
            id: "CL-WAY-03",
            name: "Salvaguarda Ancestral",
            content: "Todo uso de tecnología en territorios indígenas debe pasar por el filtro de respeto y ética LuminaX, sin que esto implique responsabilidad legal sobre la gestión del cliente."
        }
    ];

    return (
        <div className="bg-[#0b1120] border border-indigo-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
                <Globe className="w-64 h-64 text-indigo-500" />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-indigo-500/20 rounded-2xl">
                        <FileSignature className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Hub Global de Políticas y Garantías</h2>
                        <p className="text-xs text-indigo-400 font-bold uppercase tracking-[0.2em] mt-1 italic">Blindaje Contractual LuminaX • Venta de Tecnología Virtual</p>
                    </div>
                </div>
                
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    <button 
                        onClick={() => setActiveTab('guarantees')}
                        className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTab === 'guarantees' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Garantías
                    </button>
                    <button 
                        onClick={() => setActiveTab('clauses')}
                        className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTab === 'clauses' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Cláusulas
                    </button>
                    <button 
                        onClick={() => setActiveTab('compliance')}
                        className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTab === 'compliance' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Cumplimiento
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'guarantees' && (
                    <motion.div 
                        key="guarantees"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {globalGuarantees.map((g, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-indigo-500/50 transition-all">
                                <ShieldCheck className="w-6 h-6 text-emerald-500 mb-3" />
                                <h4 className="text-sm font-black text-white uppercase mb-2">{g.title}</h4>
                                <p className="text-xs text-slate-400 leading-relaxed mb-4">{g.description}</p>
                                <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest">{g.scope}</span>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === 'clauses' && (
                    <motion.div 
                        key="clauses"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                    >
                        {majorClauses.map((c, idx) => (
                            <div key={idx} className="flex gap-4 p-5 bg-black/40 border border-red-500/10 rounded-2xl">
                                <div className="p-3 bg-red-500/10 rounded-xl h-fit">
                                    <Scale className="w-5 h-5 text-red-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[9px] font-black text-red-500 uppercase">{c.id}</span>
                                        <h4 className="text-sm font-bold text-white uppercase">{c.name}</h4>
                                    </div>
                                    <p className="text-xs text-slate-400 italic">"{c.content}"</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === 'compliance' && (
                    <motion.div 
                        key="compliance"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl">
                            <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-6 border-b border-emerald-500/20 pb-2">Certificaciones Globales SaaS</h4>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span className="text-xs text-white font-medium uppercase tracking-tighter">ISO/IEC 27001 (Control de Datos Virtuales)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span className="text-xs text-white font-medium uppercase tracking-tighter">GDPR Compliance (Soberanía Digital Europea)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span className="text-xs text-white font-medium uppercase tracking-tighter">Individual CLA (Gemini 2025 Collaboration)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span className="text-xs text-white font-medium uppercase tracking-tighter">SOC 2 Type II (Seguridad en la Nube)</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-3xl">
                            <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-6 border-b border-amber-500/20 pb-2">Protocolos de Auditoría Activos</h4>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="w-4 h-4 text-amber-500 mt-1" />
                                    <div>
                                        <p className="text-xs text-white font-bold uppercase">Due Diligence de Clientes</p>
                                        <p className="text-[10px] text-slate-500 italic">LuminaX solo vende software a empresas con licencia social vigente y respeto Wayuu verificado.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Lock className="w-4 h-4 text-blue-400 mt-1" />
                                    <div>
                                        <p className="text-xs text-white font-bold uppercase">Cifrado de Propiedad Inmaterial</p>
                                        <p className="text-[10px] text-slate-500 italic">Protección de algoritmos de descubrimiento para evitar robos intelectuales por corporaciones nacionales.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Contratos Globales Actualizados al 13/05/2026</span>
                </div>
                <p className="text-[9px] text-slate-500 font-bold uppercase italic">La Fe en Dios y la Verdad en el Código.</p>
            </div>
        </div>
    );
};

export default LuminaXGlobalPolicyHub;
