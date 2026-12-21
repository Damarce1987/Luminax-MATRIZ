import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wind, MapPin, Activity, ShieldAlert, CheckCircle, Info, Database, Gavel, Globe, ShieldCheck } from 'lucide-react';
import { getEnergyProjects, EnergyProject } from '../services/energyAuditService';

const EnergyAuditDashboard: React.FC = () => {
    const [projects, setProjects] = useState<EnergyProject[]>([]);
    const [selectedProject, setSelectedProject] = useState<EnergyProject | null>(null);

    useEffect(() => {
        getEnergyProjects().then(setProjects);
    }, []);

    return (
        <div className="bg-[#0b1120] border border-blue-500/20 rounded-3xl p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">LuminaX Multi-Energy Audit</h2>
                    <p className="text-xs text-blue-400 font-bold uppercase tracking-[0.2em] mt-1">Eólica y Renovables Colombia (2023-Actual)</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-blue-500/10 border border-blue-400/20 rounded-xl flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-black text-white uppercase">Auditoría en Tiempo Real</span>
                    </div>
                    <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/30">
                        <Wind className="w-6 h-6 text-blue-400" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Project List */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Proyectos Identificados</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projects.map((project) => (
                            <motion.div 
                                key={project.id}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => setSelectedProject(project)}
                                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                                    selectedProject?.id === project.id 
                                    ? 'bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/10' 
                                    : 'bg-white/5 border-white/5 hover:border-white/10'
                                }`}
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h4 className="font-bold text-white text-base">{project.name}</h4>
                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                                        project.status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400' :
                                        project.status === 'Suspended' ? 'bg-red-500/10 text-red-400' :
                                        'bg-blue-500/10 text-blue-400'
                                    }`}>
                                        {project.status}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                                        <MapPin className="w-3 h-3 text-slate-500" />
                                        {project.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                                        <Database className="w-3 h-3 text-slate-500" />
                                        {project.admin} • {project.capacity}
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        {project.auditStatus === 'Verified' ? (
                                            <CheckCircle className="w-3 h-3 text-emerald-500" />
                                        ) : project.auditStatus === 'Alert' ? (
                                            <ShieldAlert className="w-3 h-3 text-red-500" />
                                        ) : (
                                            <Activity className="w-3 h-3 text-blue-400" />
                                        )}
                                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Audit: {project.auditStatus}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-600">{project.startDate}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Audit Evidence Panel */}
                <div className="bg-black/40 border border-white/5 rounded-3xl p-6">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Panel de Evidencia y Control</h3>
                    
                    {selectedProject ? (
                        <div className="space-y-6">
                            <div className="bg-blue-500/5 p-4 rounded-2xl border border-blue-500/20">
                                <h5 className="text-white font-bold text-sm mb-1">{selectedProject.name}</h5>
                                <p className="text-[10px] text-slate-500 uppercase font-black">{selectedProject.admin}</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-white font-bold uppercase tracking-wider">Justificación de Estado</p>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mt-1 italic">{selectedProject.justification}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-blue-500/10 rounded-lg">
                                        <Activity className="w-4 h-4 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-white font-bold uppercase tracking-wider">Última Actualización Real</p>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{selectedProject.recentUpdate}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-red-500/10 rounded-lg">
                                        <ShieldAlert className="w-4 h-4 text-red-500" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-white font-bold uppercase tracking-wider">Conflicto Social Detallado</p>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{selectedProject.socialConflicts}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-amber-500/10 rounded-lg">
                                        <Gavel className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-white font-bold uppercase tracking-wider">Solución Regulatoria / Cláusulas</p>
                                        <div className="mt-2 space-y-1">
                                            <p className="text-[10px] text-amber-400 font-bold">{selectedProject.regulatoryFix}</p>
                                            {selectedProject.clauses?.map((clause, i) => (
                                                <p key={i} className="text-[9px] text-slate-500">• {clause}</p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                     <div className="p-2 bg-indigo-500/10 rounded-lg">
                                         <Globe className="w-4 h-4 text-indigo-400" />
                                     </div>
                                     <div>
                                         <p className="text-[11px] text-white font-bold uppercase tracking-wider">Transparencia y Evidencia</p>
                                         <a 
                                             href={selectedProject.documentationUrl} 
                                             target="_blank" 
                                             rel="noreferrer"
                                             className="text-[9px] text-blue-400 font-black uppercase mt-1 flex items-center gap-1"
                                         >
                                             Ver Documentación Oficial ↗
                                         </a>
                                     </div>
                                 </div>
                            </div>

                            {selectedProject.luminaXEvidence && (
                                <motion.div 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="mt-6 p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-2 opacity-10">
                                        <ShieldCheck className="w-12 h-12 text-emerald-500" />
                                    </div>
                                    <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Posición y Verdad LuminaX</h4>
                                    
                                    <div className="space-y-3">
                                        <div>
                                            <span className="block text-[8px] text-slate-500 font-black uppercase">Irregularidad Detectada</span>
                                            <p className="text-[10px] text-slate-300 italic">"{selectedProject.luminaXEvidence.irregularityFound}"</p>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] text-slate-500 font-black uppercase">Deducción de la Verdad</span>
                                            <p className="text-[10px] text-emerald-300 font-bold">"{selectedProject.luminaXEvidence.truthDeduction}"</p>
                                        </div>
                                        {selectedProject.luminaXEvidence.exonerationClause && (
                                            <div>
                                                <span className="block text-[8px] text-red-500 font-black uppercase">Cláusula de Exoneración</span>
                                                <p className="text-[9px] text-white bg-red-950/40 px-2 py-1 rounded mt-1 border border-red-500/20">{selectedProject.luminaXEvidence.exonerationClause}</p>
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-emerald-500/20">
                                            <span className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Blindaje Ético</span>
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                                                selectedProject.luminaXEvidence.decouplingStatus === 'Disconnected' ? 'bg-red-500 text-white' : 
                                                selectedProject.luminaXEvidence.decouplingStatus === 'Exonerated' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' :
                                                selectedProject.luminaXEvidence.decouplingStatus === 'Protected' ? 'bg-blue-500 text-white' : 
                                                'bg-amber-500 text-black'
                                            }`}>
                                                {selectedProject.luminaXEvidence.decouplingStatus}
                                            </span>
                                        </div>
                                        {selectedProject.luminaXEvidence.virtualRole && (
                                            <div className="mt-3 p-2 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                                                <span className="block text-[8px] text-blue-400 font-black uppercase mb-1">Rol Tecnológico Virtual</span>
                                                <p className="text-[10px] text-white font-bold leading-none">{selectedProject.luminaXEvidence.virtualRole}</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}

                            <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                                <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl">
                                    <p className="text-[9px] text-emerald-400 font-black uppercase tracking-widest text-center">Protocolo de Respeto Wayuu Activo</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <button className="w-full bg-blue-600 text-white font-black uppercase text-[10px] tracking-widest py-4 rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/10">
                                        Generar Reporte de Auditoría
                                    </button>
                                    <button className="w-full bg-white/5 border border-white/10 text-slate-400 font-black uppercase text-[9px] tracking-widest py-3 rounded-xl hover:bg-white/10 transition-all">
                                        Solicitar Asesoría Legal Externa
                                    </button>
                                </div>
                                <p className="text-[8px] text-slate-600 text-center uppercase font-bold tracking-widest leading-normal">
                                    LuminaX no asume pasivos de terceros • Inicio de actividades formales 2025 • Soberanía de la Verdad
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="h-64 flex flex-col items-center justify-center text-center opacity-30">
                            <Wind className="w-12 h-12 mb-4" />
                            <p className="text-xs uppercase font-black tracking-widest text-slate-500">Seleccione un proyecto para auditar evidencia</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EnergyAuditDashboard;
