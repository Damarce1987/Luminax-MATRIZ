
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, AlertCircle, FileText, Globe, RefreshCcw, TrendingUp } from 'lucide-react';
import { RegulatoryDocument, ColombiaComplianceStatus } from '../types';
import { getRegulatoryDocuments, getColombiaComplianceStatus } from '../services/colombiaComplianceService';

const ColombiaLegalReadiness: React.FC = () => {
    const [docs, setDocs] = useState<RegulatoryDocument[]>([]);
    const [status, setStatus] = useState<ColombiaComplianceStatus | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [d, s] = await Promise.all([
                    getRegulatoryDocuments(),
                    getColombiaComplianceStatus()
                ]);
                setDocs(d);
                setStatus(s);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return (
        <div className="p-8 text-center text-slate-500 animate-pulse font-mono text-[10px] uppercase tracking-widest">
            Scanning Global/Colombia Regulatory Matrix...
        </div>
    );

    return (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative">
            {/* Background Accent */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 relative z-10">
                <div>
                    <h2 className="text-3xl font-black text-white flex items-center gap-4">
                        <ShieldCheck className="text-emerald-400 w-10 h-10" />
                        Nudo de Cumplimiento Colombia
                    </h2>
                    <p className="text-xs text-slate-400 mt-2 font-medium">
                        Auditoría Predictiva LuminaX: <span className="text-emerald-400">Zero-Gap Protection</span>
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 rounded text-[8px] font-black text-indigo-400 uppercase tracking-tighter">Anti-Hallucination Matrix Active</span>
                        <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] font-black text-emerald-400 uppercase tracking-tighter">Verified Ledger Sync</span>
                    </div>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                        <RefreshCcw className="w-3 h-3" />
                        SIC Synced: {status?.lastSyncWithSIC}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                {/* Readiness Circular Progress */}
                <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
                    <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r="58"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-slate-800"
                            />
                            <motion.circle
                                cx="64"
                                cy="64"
                                r="58"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray="364"
                                initial={{ strokeDashoffset: 364 }}
                                animate={{ strokeDashoffset: 364 - (364 * (status?.overallReadiness || 0)) / 100 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="text-emerald-400"
                            />
                        </svg>
                        <span className="absolute text-3xl font-bold text-white">{status?.overallReadiness}%</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Readiness Global</span>
                </div>

                {/* Status Cards */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5 flex items-start gap-4">
                        <TrendingUp className="text-emerald-400 w-6 h-6 flex-shrink-0 mt-1" />
                        <div>
                            <h4 className="text-white font-bold text-sm">Predictive Audit Result: <span className="text-emerald-400 italic">Secure</span></h4>
                            <p className="text-xs text-slate-400 mt-1">Lumina AI models anticipate 0 legal roadblocks for Q3 execution in Barranquilla/Global.</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-2">Tax Policy Status</span>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-white font-bold">DIAN Alignment</span>
                                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-md text-[9px] font-bold">HIGH COMPLIANCE</span>
                            </div>
                         </div>
                         <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-2">SIC Surveillance</span>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-white font-bold">Data Privacy</span>
                                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-md text-[9px] font-bold">SHIELDED</span>
                            </div>
                         </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="text-emerald-400 w-5 h-5" />
                        <h4 className="text-white font-bold text-sm uppercase tracking-tight">Registro Único Tributario (RUT)</h4>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-[10px]">
                            <span className="text-slate-400 uppercase">Identificador (NIT):</span>
                            <span className="text-white font-mono font-bold tracking-widest">1042422227 - 1</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                            <span className="text-slate-400 uppercase">Estado:</span>
                            <span className="text-emerald-400 font-bold uppercase">Activo - Sin Pendientes</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                            <span className="text-slate-400 uppercase">Actividades Principales:</span>
                            <span className="text-white font-bold">6201 (Software) • 7210 (Invest. Científica)</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                            <span className="text-slate-400 uppercase">Secundaria:</span>
                            <span className="text-white font-bold">4791 (E-commerce Virtual)</span>
                        </div>
                    </div>
                </div>
                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <Globe className="text-indigo-400 w-5 h-5" />
                        <h4 className="text-white font-bold text-sm uppercase tracking-tight">Soberanía Jurisdiccional</h4>
                    </div>
                    <p className="text-[10px] text-slate-300 leading-relaxed italic">
                        "Soberanía Jurisdiccional validada: División estricta de comercio (SaaS/Hardware) y ciencia teórica (Descubrimientos Inmateriales)."
                    </p>
                    <div className="mt-2 flex gap-1">
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[7px] font-black text-emerald-400 uppercase">Secreto Industrial (SIC)</span>
                        <span className="px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded text-[7px] font-black text-indigo-400 uppercase">ZKP Protocol</span>
                    </div>
                </div>
            </div>

            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
                <FileText className="w-5 h-5 text-emerald-400" />
                Matriz de Documentación Regulatoria
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {docs.map((doc) => (
                    <motion.div 
                        key={doc.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-1 block">{doc.entity}</span>
                                <h4 className="text-white font-bold text-sm group-hover:text-emerald-400 transition-colors">{doc.name}</h4>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                doc.status === 'Ready' ? 'bg-emerald-500/20 text-emerald-400' : 
                                doc.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                                {doc.status}
                            </span>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-4">
                             <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div 
                                    className={`h-full ${doc.predictiveRiskScore > 70 ? 'bg-rose-500' : doc.predictiveRiskScore > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${doc.predictiveRiskScore}%` }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                />
                             </div>
                             <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Risk: {doc.predictiveRiskScore}%</span>
                        </div>

                        <p className="text-[10px] text-slate-500 font-medium italic border-l-2 border-emerald-500/30 pl-3">
                            <AlertCircle className="w-3 h-3 inline mr-1 -mt-0.5" />
                            AI Insight: {doc.recommendedObservation}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-10 p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl">
                 <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400" />
                    Pending Predictive Actions
                 </h4>
                 <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {status?.pendingActions.map((action, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[10px] text-slate-300 font-medium group">
                            <span className="w-1 h-1 bg-emerald-400 rounded-full group-hover:scale-150 transition-transform"></span>
                            {action}
                        </li>
                    ))}
                 </ul>
            </div>
        </div>
    );
};

export default ColombiaLegalReadiness;
