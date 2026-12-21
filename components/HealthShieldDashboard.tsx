import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Activity, Heart, Eye, Lock, Zap, Server, Globe, LucideIcon, Database, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { get_health_shield_telemetry } from '../services/analytics/businessDataService';
import { HealthShieldData } from '../services/validationService';

const HealthShieldDashboard: React.FC = () => {
    const [data, setData] = useState<HealthShieldData | null>(null);
    const [loading, setLoading] = useState(true);
    const [auditRunning, setAuditRunning] = useState(false);

    useEffect(() => {
        const fetchHealthData = async () => {
            try {
                const telemetry = await get_health_shield_telemetry();
                setData(telemetry);
            } catch (error) {
                console.error("HealthShield Signal Lost:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHealthData();
        const interval = setInterval(fetchHealthData, 8000);
        return () => clearInterval(interval);
    }, []);

    const handleRunAudit = () => {
        setAuditRunning(true);
        setTimeout(() => setAuditRunning(false), 3000);
    };

    if (loading || !data) return (
        <div className="h-96 flex items-center justify-center">
            <Activity className="w-8 h-8 text-rose-500 animate-pulse" />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header section */}
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                    <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8 uppercase tracking-tighter">
                        <Shield className="text-rose-400 w-8 h-8" />
                        {data.project}
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-6">
                        <button 
                            onClick={handleRunAudit}
                            disabled={auditRunning}
                            className="p-8 bg-rose-500/10 border border-rose-500/20 rounded-3xl hover:bg-rose-500/20 transition-all text-left group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-1">Auditoría de Brechas EPS</h3>
                                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest italic">Puntos Finales de Salud → Análisis de Vulnerabilidad</p>
                                </div>
                                <Activity className={`w-5 h-5 text-rose-400 ${auditRunning ? 'animate-pulse' : ''}`} />
                            </div>
                            {auditRunning ? (
                                <div className="space-y-2">
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2 }} className="h-full bg-rose-500" />
                                    </div>
                                    <p className="text-[10px] text-rose-300 font-mono italic">Escaneando brechas de integridad clínica...</p>
                                </div>
                            ) : (
                                <p className="text-xs text-slate-500 leading-relaxed italic">Haz clic para cerrar brechas de seguridad interna y externa.</p>
                            )}
                        </button>
                        
                        <div className="grid grid-cols-3 gap-4">
                            <StatCard icon={Globe} label="Endpoints Mapeados" value={data.auditStatus.epsEndpointsMapped.toString()} color="text-sky-400" />
                            <StatCard icon={AlertTriangle} label="Fugas Detectadas" value={data.auditStatus.activeLeaksDetected.toString()} color="text-rose-400" />
                            <StatCard icon={CheckCircle2} label="Puntaje Integridad" value={`${data.auditStatus.integrityScore}%`} color="text-emerald-400" />
                        </div>
                    </div>
                </div>

                <div className="lg:w-96 space-y-6">
                    <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                        <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-[.3em] mb-4 flex items-center gap-2">
                            <Zap className="w-3 h-3" />
                            Privacidad del Yo (TEE)
                        </h4>
                        <div className="space-y-4">
                            <EnclaveItem icon={Server} label="Confidential Computing" value={data.privacyEnclave.confidentialComputing} />
                            <EnclaveItem icon={Eye} label="Ephemeral Echo Sync" value={data.privacyEnclave.ephemeralEchos} />
                            <EnclaveItem icon={Lock} label="Sovereign Identity" value={data.privacyEnclave.sovereignIdentity} />
                        </div>
                    </div>

                    <div className="p-6 bg-gradient-to-br from-rose-500 to-indigo-600 rounded-3xl shadow-xl shadow-rose-500/10">
                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1 italic">Tagline</p>
                        <p className="text-sm font-bold text-white leading-relaxed italic">{data.tagline}</p>
                    </div>
                </div>
            </div>

            {/* IoT & Roadmap Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass rounded-[40px] p-8 border border-white/10">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-400">
                                <Heart className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Bio-Monitoreo IoT</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Núcleo Familiar Preventivo</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full uppercase tracking-widest">HL7 FHIR Syncing</span>
                    </div>

                    <div className="space-y-4">
                        {data.biomedicalIoT.map((node) => (
                            <div key={node.deviceId} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center group-hover:border-rose-500/30 transition-colors">
                                        <Activity className="w-5 h-5 text-rose-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-black text-white uppercase tracking-widest">{node.subject}</h4>
                                        <p className="text-[10px] text-slate-500 italic font-mono uppercase">{node.deviceId}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Ritmo Cardíaco</p>
                                        <p className="text-sm font-black font-mono text-rose-400">{node.heartRate} <span className="text-[8px] text-slate-500">BPM</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Saturación O2</p>
                                        <p className="text-sm font-black font-mono text-sky-400">{node.oxygenSaturation}%</p>
                                    </div>
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass rounded-[40px] p-8 border border-white/10">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <Database className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Hoja de Ruta HealthShield</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Soberanía de Datos Clínicos</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {data.roadmap.map((step) => (
                            <div key={step.step} className={`p-4 rounded-2xl flex items-center gap-6 border transition-all ${
                                step.status === 'Done' 
                                ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' 
                                : step.status === 'Active'
                                ? 'bg-indigo-500/10 border-indigo-500/30 scale-[1.02]'
                                : 'bg-white/5 border-white/10 opacity-40'
                            }`}>
                                <span className={`text-lg font-black font-mono ${
                                    step.status === 'Done' ? 'text-emerald-400' : 'text-slate-400'
                                }`}>0{step.step}.</span>
                                <div className="flex-1">
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest mb-1">{step.task}</h4>
                                    <p className={`text-[9px] font-bold uppercase tracking-widest ${
                                        step.status === 'Done' ? 'text-emerald-500' : 'text-slate-500'
                                    }`}>{step.status === 'Done' ? 'Completado' : 'Procesando'}</p>
                                </div>
                                {step.status === 'Done' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Activity className="w-4 h-4 text-indigo-400 animate-pulse" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="p-8 bg-slate-900/50 border border-white/5 rounded-[40px] relative overflow-hidden group">
                <div className="flex flex-col md:flex-row gap-8 items-center justify-between relative z-10">
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 italic">Interoperabilidad Soberana HL7 FHIR</h3>
                        <p className="text-xs text-slate-400 leading-relaxed font-medium">
                            Nuestra arquitectura hexagonal canaliza telemetría IoT mediante buses de datos cifrados, garantizando que el historial clínico soberano actúe como un espejo sin almacenamiento de intenciones en enclaves AWS TEE.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Seguridad</p>
                            <p className="text-sm font-black text-rose-400 uppercase tracking-tighter">Hexagonal gRPC</p>
                        </div>
                        <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Cifrado</p>
                            <p className="text-sm font-black text-indigo-400 uppercase tracking-tighter">Column-Level PG</p>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[120px] rounded-full group-hover:bg-rose-500/10 transition-colors duration-1000" />
            </div>
        </div>
    );
};

interface StatCardProps {
    icon: LucideIcon;
    label: string;
    value: string;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, color }) => (
    <div className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
        <Icon className={`w-5 h-5 ${color} mb-4`} />
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</p>
        <p className={`text-xl font-black font-mono text-white`}>{value}</p>
    </div>
);

interface EnclaveItemProps {
    icon: LucideIcon;
    label: string;
    value: string;
}

const EnclaveItem: React.FC<EnclaveItemProps> = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <Icon className="w-3 h-3 text-rose-400" />
        </div>
        <div>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-0.5">{label}</p>
            <p className="text-[10px] font-bold text-white/80 italic">{value}</p>
        </div>
    </div>
);

export default HealthShieldDashboard;
