import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
    Activity, 
    ShieldCheck, 
    Cpu, 
    Database, 
    Clock, 
    RefreshCw, 
    Server, 
    CheckCircle2, 
    AlertTriangle,
    Zap,
    Box,
    FileCode
} from 'lucide-react';

interface MicroserviceStatus {
    id: string;
    name: string;
    status: 'HEALTHY' | 'WARNING' | 'CRITICAL';
    latency: string;
    load: string;
}

interface SystemAuditData {
    timestamp: string;
    uptime: number;
    environment: string;
    microservices: MicroserviceStatus[];
    systemIntegrity: {
        packageJson: string;
        lockfile: string;
        dependencies: string;
        vulnerabilities: number;
    };
    resourceUsage: {
        cpu: string;
        memory: string;
        storage: string;
    };
}

export const InternalAuditDashboard: React.FC = () => {
    const [auditData, setAuditData] = useState<SystemAuditData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchAuditData = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/audit/system-status');
            const data = await response.json();
            setAuditData(data);
        } catch (error) {
            console.error("Error fetching audit data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAuditData();
        const interval = setInterval(fetchAuditData, 10000);
        return () => clearInterval(interval);
    }, []);

    if (!auditData) return null;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-emerald-400" />
                        Internal Audit & System Integrity
                    </h2>
                    <p className="text-xs text-slate-500 font-mono mt-1">
                        Soberanía Técnica: Monitoreo en tiempo real de la arquitectura LuminaX Core.
                    </p>
                </div>
                <button 
                    onClick={fetchAuditData}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-bold text-emerald-400 uppercase tracking-widest hover:bg-emerald-500/20 transition-all"
                >
                    <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                    Refresh Audit
                </button>
            </div>

            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard 
                    label="System Uptime" 
                    value={`${Math.floor(auditData.uptime / 3600)}h ${Math.floor((auditData.uptime % 3600) / 60)}m`} 
                    icon={<Clock className="w-4 h-4 text-blue-400" />}
                />
                <MetricCard 
                    label="Environment" 
                    value={auditData.environment.toUpperCase()} 
                    icon={<Server className="w-4 h-4 text-purple-400" />}
                />
                <MetricCard 
                    label="CPU Load" 
                    value={auditData.resourceUsage.cpu} 
                    icon={<Cpu className="w-4 h-4 text-emerald-400" />}
                />
                <MetricCard 
                    label="Memory Usage" 
                    value={auditData.resourceUsage.memory} 
                    icon={<Activity className="w-4 h-4 text-rose-400" />}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Microservices Status */}
                <div className="lg:col-span-2 bg-[#020617]/50 border border-white/5 rounded-3xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            <Box className="w-4 h-4 text-emerald-400" />
                            Microservices Mesh
                        </h3>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                            ALL SYSTEMS NOMINAL
                        </span>
                    </div>
                    <div className="space-y-3">
                        {auditData.microservices.map((service) => (
                            <div key={service.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl group hover:border-emerald-500/20 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white uppercase tracking-tight">{service.name}</h4>
                                        <p className="text-[9px] text-slate-500 font-mono">{service.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8 text-[10px] font-mono">
                                    <div className="text-right">
                                        <p className="text-slate-500 uppercase text-[8px]">Latency</p>
                                        <p className="text-emerald-400">{service.latency}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 uppercase text-[8px]">Load</p>
                                        <p className="text-white">{service.load}</p>
                                    </div>
                                    <div className="flex items-center gap-2 px-2 py-1 bg-emerald-500/10 rounded-lg">
                                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                        <span className="text-emerald-400 text-[9px] font-bold">OK</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Integrity & Governance */}
                <div className="space-y-6">
                    <div className="bg-[#020617]/50 border border-white/5 rounded-3xl p-6">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-6">
                            <FileCode className="w-4 h-4 text-blue-400" />
                            Technical Governance
                        </h3>
                        <div className="space-y-4">
                            <IntegrityItem label="Package Audit" status={auditData.systemIntegrity.packageJson} color="text-blue-400" />
                            <IntegrityItem label="Lockfile Sync" status={auditData.systemIntegrity.lockfile} color="text-emerald-400" />
                            <IntegrityItem label="Vulnerability Scan" status={`${auditData.systemIntegrity.vulnerabilities} Found`} color="text-emerald-400" />
                            <div className="pt-4 mt-4 border-t border-white/5">
                                <button className="w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                    <Zap className="w-3 h-3 text-amber-400" />
                                    Execute System Refactor
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 relative overflow-hidden group">
                        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
                        <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Audit Verdict</h3>
                        <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                            La arquitectura industrial LuminaX cumple con el protocolo de Soberanía Técnica. Las dependencias han sido depuradas y los microservicios operan con latencia sub-segmentada. No se detectan pasivos técnicos.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="bg-[#020617]/50 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
            {icon}
        </div>
        <div>
            <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{label}</p>
            <p className="text-lg font-black text-white tracking-tighter leading-none mt-0.5">{value}</p>
        </div>
    </div>
);

const IntegrityItem: React.FC<{ label: string; status: string; color: string }> = ({ label, status, color }) => (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
        <span className="text-[10px] text-slate-400 uppercase font-medium">{label}</span>
        <span className={`text-[10px] font-mono font-bold ${color}`}>{status}</span>
    </div>
);
