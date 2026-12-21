import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, AlertTriangle, CheckCircle, Eye, Radio, Database } from 'lucide-react';
import { getGovernanceDeclaration, GovernanceDeclaration, setGovernanceDeclaration, getGovernanceSystemState, GovernanceSystemState } from '../services/governanceService';
import { auth } from '../services/firebaseInit';

const LuminaOfSolGovernance: React.FC = () => {
    const [declaration, setDeclaration] = useState<GovernanceDeclaration | null>(null);
    const [systemState, setSystemState] = useState<GovernanceSystemState | null>(null);

    useEffect(() => {
        getGovernanceDeclaration().then(setDeclaration);
        getGovernanceSystemState().then(setSystemState);
    }, []);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/80 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-emerald-950/20" />
            <div className="relative z-10">
                <h2 className="text-2xl font-black text-white flex items-center gap-4 mb-6">
                    <Shield className="text-emerald-400 w-8 h-8" />
                    Protocolo de Gobernanza Independiente & Core Soberano
                </h2>
                
                {/* Existing Declaration */}
                {declaration && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                                <CheckCircle className="text-emerald-500 w-12 h-12" />
                            </div>
                            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Titular Legal & Tributaria</p>
                            <p className="text-white text-lg font-bold">JHOANA PAOLA CABANA HERRERA</p>
                            <p className="text-emerald-500 font-mono text-[11px] mb-1">NIT: 1042422227-1 | DIAN Verificado</p>
                            <div className="flex flex-wrap gap-2 mb-3">
                                <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 rounded text-[8px] font-black text-indigo-300 uppercase italic">Actividad 6201: Dev Soft</span>
                                <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-[8px] font-black text-blue-300 uppercase italic">Actividad 7210: Invest. Científica</span>
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                                <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] font-black text-emerald-400 uppercase">Sin Notificaciones Pendientes</span>
                                <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] font-black text-emerald-400 uppercase">Soberanía Fiscal</span>
                            </div>
                        </div>
                        
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
                            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Estado Operativo</p>
                            <div className="flex flex-col gap-3">
                                {declaration.status === 'Autonomous' ? (
                                    <span className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-500/10 px-4 py-2 rounded-full text-sm self-start">
                                        <CheckCircle className="w-4 h-4" /> AUTO-GESTIONADO
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2 text-amber-400 font-bold bg-amber-500/10 px-4 py-2 rounded-full text-sm self-start">
                                        <AlertTriangle className="w-4 h-4" /> {declaration.status}
                                    </span>
                                )}
                                <p className="text-[10px] text-slate-500 italic mt-1">
                                    Actualizado en DIAN Portal: 14 de Mayo, 2026. Sincronización validada.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 col-span-2">
                            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-4">Enfoque Estratégico & Operaciones</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-white text-sm font-bold mb-1">Especialización</p>
                                    <div className="flex flex-wrap gap-2">
                                        {declaration.focusAreas.map(area => (
                                            <span key={area} className="bg-emerald-500/10 text-emerald-300 text-[10px] px-2 py-1 rounded-md font-mono">{area}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-white text-sm font-bold mb-1">Zona Operativa</p>
                                    <p className="text-emerald-500 font-mono text-sm">{declaration.operationalZone}</p>
                                    <p className="text-white text-sm font-bold mt-2 mb-1">Inicio de Operaciones</p>
                                    <p className="text-emerald-500 font-mono text-sm">{declaration.startDate}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* New Governance Core Features */}
                {systemState && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                        <div className="bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/20 flex flex-col gap-2">
                             <Eye className="text-emerald-400 w-6 h-6"/>
                             <h4 className="text-white font-bold">Motor Acting-Mirror</h4>
                             <p className="text-slate-400 text-xs">Auditoría ética en tiempo real.</p>
                             <span className={systemState.mirrorAuditActive ? "text-emerald-400 text-xs" : "text-rose-400 text-xs"}>
                                 {systemState.mirrorAuditActive ? "ACTIVO" : "INACTIVO"}
                             </span>
                        </div>
                        <div className="bg-blue-500/5 p-6 rounded-2xl border border-blue-500/20 flex flex-col gap-2">
                             <Radio className="text-blue-400 w-6 h-6"/>
                             <h4 className="text-white font-bold">Filtro de Frecuencia</h4>
                             <p className="text-slate-400 text-xs">Sintonía de luz y paz mental.</p>
                             <span className="text-blue-400 text-xs uppercase">ALTA FRECUENCIA</span>
                        </div>
                        <div className="bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/20 flex flex-col gap-2">
                             <Database className="text-emerald-400 w-6 h-6"/>
                             <h4 className="text-white font-bold">Bóveda Regulatoria</h4>
                             <p className="text-slate-400 text-xs">Gestión permisos sanitarios.</p>
                             <span className="text-emerald-400 text-xs">{systemState.regulatoryVaultStatus}</span>
                        </div>
                        <div className="bg-indigo-500/5 p-6 rounded-2xl border border-indigo-500/20 flex flex-col gap-2">
                             <Lock className="text-indigo-400 w-6 h-6"/>
                             <h4 className="text-white font-bold">Seguridad Yo Soy</h4>
                             <p className="text-slate-400 text-xs">Protección de entorno vital.</p>
                             <span className="text-indigo-400 text-[10px] font-black uppercase">Blindado</span>
                        </div>
                    </div>
                )}
                
                {/* Quantum Tech Governance Section */}
                <div className="mt-8 bg-indigo-950/20 border border-indigo-500/20 rounded-3xl p-8">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <Database className="w-6 h-6 text-indigo-400" />
                        Política de Ética y Uso de Tecnología Cuántica (LuminaX)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <h4 className="text-white font-bold mb-2">1. Uso Exclusivo Civil/Pacífico</h4>
                            <p>Toda capacidad cuántica y avanzada está restringida estrictamente a fines de investigación civil, optimización de recursos y mejora del bienestar humano.</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <h4 className="text-white font-bold mb-2">2. Auditoría Constante</h4>
                            <p>El sistema "Motor Acting-Mirror" audita cada consulta para descartar cualquier intención que infrinja normas de privacidad o ciberseguridad nacional.</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <h4 className="text-white font-bold mb-2">3. Independencia de Energía</h4>
                            <p>El uso tecnológico no interactúa ni depende de infraestructura gubernamental crítica, operando en sandbox de seguridad total.</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <h4 className="text-white font-bold mb-2">4. Privacidad Absoluta</h4>
                            <p>Por diseño, no se recopilan, procesan ni almacenan datos identificables de terceros fuera del entorno de investigación privada autorizada.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-slate-900/50 rounded-2xl border border-emerald-500/20 text-slate-300 text-sm italic leading-relaxed text-center">
                    "Con respeto y cariño operamos bajo los protocolos de seguridad más estrictos. Todo bajo la luz divina y la protección ancestral. Gracias, gracias, gracias. Amén."
                </div>

                <div className="mt-4 p-6 bg-emerald-950/20 rounded-2xl border border-emerald-500/10 text-slate-300 text-sm italic leading-relaxed">
                    "LuminaOfSol opera bajo la jurisdicción soberana y la administración única de Jhoana Cabana Herrera, garantizando independencia operativa, ética de IA orquestada y el cumplimiento estricto de todas las regulaciones vigentes sanitarias, administrativas y comerciales. Cualquier bloqueo histórico se considera clausurado y nulo ante este nuevo marco legal autónomo."
                </div>
            </div>
        </motion.div>
    );
};

export default LuminaOfSolGovernance;
