import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
    Cpu, 
    ShieldAlert, 
    Lock, 
    Network, 
    Zap, 
    Terminal, 
    HardDrive, 
    Activity,
    ShieldCheck,
    Container,
    Key
} from 'lucide-react';

const LuminaxSovereignNode: React.FC = () => {
    const [uptime, setUptime] = useState('00:00:00');
    const [isEncrypted, setIsEncrypted] = useState(true);
    const [hsmStatus, setHsmStatus] = useState('ACTIVE');
    const [activeVms, setActiveVms] = useState(['dom0', 'sys-net', 'sys-firewall', 'vault-dmz', 'app-python-3.12']);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setUptime(now.toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const features = [
        { icon: <Lock className="w-4 h-4" />, label: "Cifrado LUKS", status: "AES-256-XTS" },
        { icon: <Key className="w-4 h-4" />, label: "HSM Hardware", status: "FIPS 140-2 L3" },
        { icon: <Network className="w-4 h-4" />, label: "OPNsense FW", status: "Deny-All" },
        { icon: <ShieldCheck className="w-4 h-4" />, label: "Cifrado Homomórfico", status: "Enabled" }
    ];

    const hardwareMetrics = [
        { label: "TEE Isolated RAM", value: "64GB ECC", color: "text-indigo-400" },
        { label: "TPM 2.0 State", value: "Verified Boot", color: "text-emerald-400" },
        { label: "SAI Double Conversion", value: "100% Load Ready", color: "text-amber-400" }
    ];

    return (
        <div className="bg-[#020617] border border-slate-800 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden mb-12">
            {/* Cyberpunk Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            
            <div className="relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                    <div className="flex items-center gap-6">
                        <div className="p-5 bg-indigo-600/20 border border-indigo-500/40 rounded-3xl shadow-lg shadow-indigo-500/10">
                            <Cpu className="w-10 h-10 text-indigo-400 animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Luminax Sovereign Node</h2>
                            <p className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-[0.3em] mt-1">
                                Ecosistema de Computación Aislada • Military-Grade
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="px-5 py-3 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col items-end">
                            <span className="text-[8px] text-slate-500 font-mono uppercase font-bold">Node Uptime (Local)</span>
                            <span className="text-sm font-mono font-bold text-white tracking-widest">{uptime}</span>
                        </div>
                        <div className="px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex flex-col items-end">
                            <span className="text-[8px] text-emerald-500 font-mono uppercase font-bold">Encrypted Storage</span>
                            <span className="text-sm font-mono font-bold text-emerald-400">LUKS ACTIVE</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Panel: Virtualization Architecture */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="bg-black/40 border border-slate-800 rounded-[2rem] p-8">
                            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                                <Container className="w-4 h-4 text-indigo-500" /> Virtualización Qubes OS • Topología Deny-All
                            </h3>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {activeVms.map((vm, i) => (
                                    <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:bg-indigo-500/10 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-rose-500' : 'bg-emerald-500 animate-pulse'}`} />
                                            <span className="text-[10px] font-mono text-white font-bold">{vm}</span>
                                        </div>
                                        <ShieldCheck className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400" />
                                    </div>
                                ))}
                                <div className="p-4 border border-dashed border-white/10 rounded-2xl flex items-center justify-center">
                                    <span className="text-[9px] font-mono text-slate-600 uppercase font-bold tracking-widest">+ New VM Sandbox</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-800">
                                <div className="flex flex-wrap gap-4">
                                    {features.map((f, i) => (
                                        <div key={i} className="flex items-center gap-3 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
                                            {f.icon}
                                            <div className="flex flex-col">
                                                <span className="text-[8px] text-slate-500 uppercase font-bold">{f.label}</span>
                                                <span className="text-[10px] text-white font-mono font-bold">{f.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Hardware Hardening Status */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {hardwareMetrics.map((m, i) => (
                                <div key={i} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
                                    <p className="text-[9px] text-slate-500 font-mono uppercase font-bold mb-1">{m.label}</p>
                                    <p className={`text-sm font-black tracking-tight ${m.color}`}>{m.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Panel: Terminal Monitor */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className="flex-1 bg-[#0a0f1e] border border-slate-800 rounded-[2rem] overflow-hidden flex flex-col shadow-inner">
                            <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex items-center justify-between">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/30" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/30" />
                                </div>
                                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                                    <Terminal className="w-3 h-3" /> Zsh / Tmux Node Console
                                </span>
                            </div>
                            <div className="p-6 font-mono text-[10px] space-y-2 flex-1 overflow-y-auto bg-black/20">
                                <p className="text-emerald-500">root@luminax-sovereign-node:~$ systemctl status luks-encryption</p>
                                <p className="text-slate-400">● luks-encryption.service - LUKS Partition Monitoring</p>
                                <p className="text-slate-400 ml-4">Loaded: loaded (/lib/systemd/system/luks.service; enabled)</p>
                                <p className="text-emerald-400 ml-4">Active: active (running) since Wed 2026-07-24</p>
                                <p className="text-slate-500 mt-4 underline">[SECURITY AUDIT LOG]</p>
                                <p className="text-indigo-400">INFRA: OPNsense Microsegmentation active in VLAN 10</p>
                                <p className="text-indigo-400">HSM: Hardware Key Ingest authorized via TEE</p>
                                <p className="text-amber-400">WARN: BIOS/UEFI Hardening check: Physical ports locked</p>
                                <p className="text-slate-400">INGEST: Sandbox data cleansing active [DMZ-01]</p>
                                <div className="flex items-center gap-1">
                                    <span className="text-emerald-500">_</span>
                                    <motion.div animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1.5 h-3 bg-emerald-500" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <ShieldAlert className="w-12 h-12 text-rose-500" />
                            </div>
                            <h4 className="text-[10px] font-mono font-black text-rose-400 uppercase tracking-widest mb-2">Protocolo Air-Gapped</h4>
                            <p className="text-[9px] text-slate-500 leading-relaxed font-medium">
                                Aislamiento físico de red configurado. Ingesta manual permitida únicamente vía Jump Server auditado. Telemetría de procesos eliminada.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-xl bg-slate-800 border-2 border-[#020617] flex items-center justify-center">
                                    <Lock className="w-3 h-3 text-indigo-400" />
                                </div>
                            ))}
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest">Aislamiento por Hardware TEE Active</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                            <span className="text-[9px] font-mono text-indigo-400 font-black uppercase">Python 3.12 Runtime • Cifrado Homomórfico</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaxSovereignNode;
