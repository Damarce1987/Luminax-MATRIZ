
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IPAsset, GmailTask, EthicalLead, UnifiedEarnings } from '../types';
import { 
    getIPAssets, getGmailTasks, getEthicalLeads, getUnifiedEarnings, 
    addIPAsset, updateIPAsset, deleteIPAsset 
} from '../services/analytics/aimService';
import SoftwareAuditDashboard from './SoftwareAuditDashboard';
import QuantumShieldDashboard from './QuantumShieldDashboard';
import AncestralRitual from './AncestralRitual';
import WalletPanel from './WalletPanel';
import Icon from './Icon';

const AIMDashboard: React.FC = () => {
    const [assets, setAssets] = useState<IPAsset[]>([]);
    const [tasks, setTasks] = useState<GmailTask[]>([]);
    const [leads, setLeads] = useState<EthicalLead[]>([]);
    const [earnings, setEarnings] = useState<UnifiedEarnings | null>(null);
    const [activeTab, setActiveTab] = useState<'IP' | 'GMAIL' | 'CLIENTS' | 'EARNINGS' | 'AUDIT' | 'SOVEREIGNTY' | 'WALLET'>('IP');
    const [frequency, setFrequency] = useState(75);
    const [showAssetModal, setShowAssetModal] = useState(false);
    const [editingAsset, setEditingAsset] = useState<IPAsset | null>(null);

    // Sovereignty simulation states for absolute dynamic engagement
    const [zkpTransferActive, setZkpTransferActive] = useState(false);
    const [cloudflareMaskActive, setCloudflareMaskActive] = useState(true);
    const [regionalFailoverActive, setRegionalFailoverActive] = useState(false);
    const [selectedShieldSection, setSelectedShieldSection] = useState<'assets' | 'neutrality' | 'mitigation' | 'infiltration' | 'gaps'>('assets');
    const [simulatedLog, setSimulatedLog] = useState<string[]>(['[SYSTEM]: Nivel de inmunidad operativa calibrado.']);
    
    // Gaps and Brechas Internas customization states
    const [driveAccessRemoved, setDriveAccessRemoved] = useState(false);
    const [driveDownloadsBlocked, setDriveDownloadsBlocked] = useState(false);
    const [googleHistoryDeleted, setGoogleHistoryDeleted] = useState(false);
    
    // NDA Generator state
    const [ndaPartner, setNdaPartner] = useState('Inversionista Global S.A.');
    const [ndaMineralType, setNdaMineralType] = useState('Yacimiento Aurífero Ancestral');
    const [ndaPenalty, setNdaPenalty] = useState(2500000); // 2.5M USD
    const [generatedNda, setGeneratedNda] = useState('');

    // Geosecurity state
    const [geoCoord, setGeoCoord] = useState('11.0374, -73.9254');
    const [maskedGeoCode, setMaskedGeoCode] = useState('GEO-TYN-8.42Hz-ENCL');

    // Hybrid Protection Model & Legal-Digital Shield Strategy
    const [ndaUmbral, setNdaUmbral] = useState<'subscription' | 'royalty' | 'fixed'>('royalty');
    const [ndaJurisdiction, setNdaJurisdiction] = useState<'delaware' | 'colombia' | 'hybrid'>('hybrid');
    const [ndaIpStrategy, setNdaIpStrategy] = useState<'exploit' | 'absolute'>('absolute');
    const [signedNda, setSignedNda] = useState(false);
    const [esignIp, setEsignIp] = useState('');
    const [esignTime, setEsignTime] = useState('');
    const [isNdaCompiling, setIsNdaCompiling] = useState(false);
    const [forensicLogs, setForensicLogs] = useState<string[]>([]);
    
    // Caribe 2.0 Infiltration Strategy states
    const [selectedCaribeVector, setSelectedCaribeVector] = useState<'A' | 'B' | 'C'>('A');
    const [isCampaignRunning, setIsCampaignRunning] = useState(false);
    const [campaignProgress, setCampaignProgress] = useState(0);
    const [leadsCaptured, setLeadsCaptured] = useState<number>(14);
    const [activeNolls, setActiveNolls] = useState<any[]>([
        { id: 1, name: "Clínica de Especialidades del Caribe", type: "Salud (HealthShield)", status: "Active Node", responseRate: "94%" },
        { id: 2, name: "Transportadora Terrestre de Carga Atlántico S.A.S.", type: "Logística (Asset Nexus)", status: "Pending Verification", responseRate: "81%" }
    ]);
    
    const triggerLog = (msg: string) => {
        setSimulatedLog(prev => [`[${new Date().toLocaleTimeString()}]: ${msg}`, ...prev].slice(0, 10));
    };

    // Ancestral Ritual States
    const [ritualOpen, setRitualOpen] = useState(false);
    const [ritualTarget, setRitualTarget] = useState<IPAsset | null>(null);

    const loadData = async () => {
        setAssets(await getIPAssets());
        setTasks(await getGmailTasks());
        setLeads(await getEthicalLeads());
        setEarnings(await getUnifiedEarnings());
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSaveAsset = async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);
        const assetData = {
            name: formData.get('name') as string,
            type: formData.get('type') as 'Invention' | 'License' | 'Patent',
            status: formData.get('status') as 'Draft' | 'Filed' | 'Granted' | 'Monetizing',
            filingDate: formData.get('filingDate') as string,
            valuation: parseFloat(formData.get('valuation') as string),
            description: formData.get('description') as string,
            originJustification: formData.get('originJustification') as string || 'Verified by LuminaX Regulatory Node.',
        };

        if (editingAsset) {
            await updateIPAsset(editingAsset.id, assetData);
        } else {
            await addIPAsset({ ...assetData, ancestralPermission: 'Pending' });
        }
        setShowAssetModal(false);
        setEditingAsset(null);
        await loadData();
    };

    const handleDeleteAsset = async (id: string) => {
        await deleteIPAsset(id);
        await loadData();
    };

    const handleAction = (asset: IPAsset) => {
        if (asset.ancestralPermission !== 'Granted' && asset.ancestralPermission !== 'Not-Required') {
            setRitualTarget(asset);
            setRitualOpen(true);
        } else {
            alert(`Monetizing ${asset.name}... Connection established with ethical markets.`);
        }
    };

    const confirmRitual = async () => {
        if (ritualTarget) {
            await updateIPAsset(ritualTarget.id, { ancestralPermission: 'Granted' });
            await loadData();
            setRitualOpen(false);
            setRitualTarget(null);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.5, staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
            className="p-1 px-2 mb-8 bg-black/20 backdrop-blur-xl rounded-3xl border border-white/5 overflow-hidden shadow-2xl"
        >
            {/* Header / Nav */}
            <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-white/5 gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        >
                            <Icon name="sparkles" className="w-6 h-6 text-blue-400" />
                        </motion.div>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            AIM Matrix: El Legado
                        </h2>
                        <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase italic">Resultados Reales • Frecuencia del Corazón</p>
                    </div>
                </div>

                <div className="flex flex-wrap bg-white/5 p-1 rounded-2xl border border-white/5 gap-0.5">
                    {(['IP', 'GMAIL', 'CLIENTS', 'EARNINGS', 'AUDIT', 'SOVEREIGNTY', 'WALLET'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                                activeTab === tab 
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                                : 'text-gray-500 hover:text-gray-300'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="hidden lg:flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                    <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-black flex items-center justify-center text-[8px] font-bold">JC</div>
                        <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-black flex items-center justify-center text-[8px] font-bold">CH</div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[8px] font-mono text-gray-400">jhoanacabana16@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-[8px] font-mono text-gray-400">jcabanaherrera@gmail.com</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                        <span className="text-[9px] font-mono text-green-400 uppercase tracking-tighter">GPS: Active Node</span>
                    </div>
                    <QuantumShieldDashboard />
                    <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-mono text-gray-400">FREQUENCY: {frequency}Hz</span>
                        <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={frequency} 
                            onChange={(e) => setFrequency(parseInt(e.target.value))}
                            className="w-24 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[400px] p-6">
                <AnimatePresence mode="wait">
                    {activeTab === 'IP' && (
                        <motion.div 
                            key="ip"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-white font-bold tracking-widest text-sm uppercase">IP Inventory</h3>
                                <button 
                                    onClick={() => { setEditingAsset(null); setShowAssetModal(true); }}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase"
                                >
                                    + Add Asset
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {assets.map(asset => (
                                    <motion.div 
                                        variants={itemVariants}
                                        key={asset.id}
                                        className="p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-mono rounded uppercase">
                                                {asset.type}
                                            </span>
                                            <div className="flex gap-2">
                                                <button onClick={() => { setEditingAsset(asset); setShowAssetModal(true); }} className="text-gray-500 hover:text-white">
                                                    <Icon name="edit" className="w-3 h-3" />
                                                </button>
                                                <button onClick={() => handleDeleteAsset(asset.id)} className="text-gray-500 hover:text-red-400">
                                                    <Icon name="close" className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                                            {asset.name}
                                        </h3>
                                        <p className="text-sm text-gray-400 line-clamp-2 mb-2">{asset.description}</p>
                                        <div className="bg-indigo-500/10 border border-indigo-500/20 p-2 rounded-lg mb-4">
                                            <span className="text-[8px] text-indigo-400 font-bold uppercase tracking-widest block mb-1">Origin Justification</span>
                                            <p className="text-[9px] text-gray-400 line-clamp-2">{asset.originJustification}</p>
                                        </div>
                                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                            <span className="text-xs font-mono font-bold text-green-400">${asset.valuation.toLocaleString()}</span>
                                            <div className="flex items-center gap-2">
                                                {asset.ancestralPermission === 'Granted' ? (
                                                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20">
                                                        <Icon name="sparkles" className="w-2.5 h-2.5 text-emerald-400" />
                                                        <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Ritual OK</span>
                                                    </div>
                                                ) : asset.ancestralPermission === 'Pending' ? (
                                                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-amber-500/10 rounded border border-amber-500/20">
                                                        <Icon name="alert" className="w-2.5 h-2.5 text-amber-400" />
                                                        <span className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Permiso Requerido</span>
                                                    </div>
                                                ) : null}
                                                <span className="text-[10px] uppercase font-bold text-gray-600">{asset.status}</span>
                                            </div>
                                        </div>
                                        
                                        {/* Action Button */}
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleAction(asset);
                                            }}
                                            className={`mt-4 w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                                                asset.ancestralPermission === 'Granted' || asset.ancestralPermission === 'Not-Required'
                                                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white'
                                                : 'bg-amber-600/20 text-amber-500 border border-amber-500/30 hover:bg-amber-600 hover:text-white'
                                            }`}
                                        >
                                            <Icon name={asset.ancestralPermission === 'Granted' || asset.ancestralPermission === 'Not-Required' ? 'zap' : 'link'} className="w-3 h-3" />
                                            {asset.ancestralPermission === 'Granted' || asset.ancestralPermission === 'Not-Required' ? 'Monetizar' : 'Solicitar Permiso'}
                                        </button>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Correlation Summary */}
                            <div className="mt-8 p-6 bg-gradient-to-br from-blue-900/30 via-black to-purple-900/30 rounded-3xl border border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-500/20 rounded-full">
                                            <Icon name="brain" className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Neural Correlation Hub</h4>
                                            <p className="text-[9px] text-gray-500 font-mono">Real-time Account Convergence</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                                            <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
                                            <span className="text-[8px] font-mono text-blue-400 uppercase">Resonant: jhoanacabana16</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
                                            <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
                                            <span className="text-[8px] font-mono text-purple-400 uppercase">Synchronized: jcabanaherrera</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-px bg-blue-500/50" />
                                            <p className="text-blue-300 font-bold uppercase tracking-tight text-[10px]">Cloud Software Core (Matrix OS)</p>
                                        </div>
                                        <p className="text-gray-400">
                                            El ecosistema de software central, incluyendo el <span className="text-blue-400">Matrix OS v14.2</span> y el <span className="text-blue-400">Distributed IP Repository</span>, está actualmente vinculado a la cuenta primaria <span className="text-white italic">jhoanacabana16@gmail.com</span>. 
                                            Se detecta una integridad de datos del 99.8% con orquestación automática de activos digitales en la región de Colombia.
                                        </p>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-px bg-purple-500/50" />
                                            <p className="text-purple-300 font-bold uppercase tracking-tight text-[10px]">Cloud Hardware Substrate (Neural Nodes)</p>
                                        </div>
                                        <p className="text-gray-400">
                                            Los activos físicos como los <span className="text-purple-400">LuminaX Cloud Neural Nodes</span> y las <span className="text-purple-400">Quantum Bio-Hybrid Units</span> reportan telemetría directa hacia <span className="text-white italic">jcabanaherrera@gmail.com</span>. 
                                            La correlación entre el consumo de energía renovable 2023 y el procesamiento neuronal es óptima, con nodos activos detectados en Guajira y centros regionales.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap items-center gap-8">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[8px] text-gray-500 uppercase font-mono">Convergence Index</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div animate={{ width: '92%' }} className="h-full bg-gradient-to-r from-blue-500 to-purple-500" />
                                            </div>
                                            <span className="text-[10px] font-bold text-white">92%</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[8px] text-gray-500 uppercase font-mono">Sync Latency</span>
                                        <span className="text-[10px] font-bold text-blue-400">1.4ms <span className="text-gray-500 font-normal underline decoration-blue-500/30">Ultra-Fast</span></span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[8px] text-gray-500 uppercase font-mono">Active Projects</span>
                                        <span className="text-[10px] font-bold text-purple-400">5 High-Impact</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'GMAIL' && (
                        <motion.div 
                            key="gmail"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                                        <span className="text-xs font-bold text-blue-400">JC</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-mono uppercase">Primary Node</p>
                                        <p className="text-xs font-bold text-white">jhoanacabana16@gmail.com</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                                            <span className="text-[8px] text-green-400 font-mono uppercase">Software Sync Active</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                                    <div className="w-10 h-10 bg-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                                        <span className="text-xs font-bold text-purple-400">CH</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-mono uppercase">Secondary Node</p>
                                        <p className="text-xs font-bold text-white">jcabanaherrera@gmail.com</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
                                            <span className="text-[8px] text-blue-400 font-mono uppercase">Hardware Telemetry Online</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {tasks.map(task => (
                                <motion.div 
                                    variants={itemVariants}
                                    key={task.id}
                                    className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all"
                                >
                                    <div className={`w-2 h-10 rounded-full ${task.priority === 'high' ? 'bg-red-500/50' : task.priority === 'medium' ? 'bg-orange-500/50' : 'bg-gray-500/50'}`} />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-xs font-bold text-gray-300">{task.sender}</span>
                                            <span className="text-[10px] text-gray-500">{task.receivedAt}</span>
                                        </div>
                                        <h4 className="text-sm font-semibold text-white">{task.subject}</h4>
                                        <p className="text-xs text-blue-400/70 italic mt-1 font-mono">AI: {task.aiSummary}</p>
                                    </div>
                                    <button className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase transition-all ${task.resolved ? 'bg-green-500/20 text-green-400' : 'bg-blue-600 text-white hover:bg-blue-500'}`}>
                                        {task.resolved ? 'Resolved' : 'Resolve'}
                                    </button>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'CLIENTS' && (
                        <motion.div 
                            key="clients"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                            {leads.map(lead => (
                                <motion.div 
                                    variants={itemVariants}
                                    key={lead.id}
                                    className="p-6 bg-white/5 rounded-3xl border border-white/5 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-4">
                                        <div className="text-[40px] font-black text-white/5 select-none">{lead.potential}%</div>
                                    </div>
                                    <h4 className="text-lg font-bold text-white mb-1 uppercase italic tracking-tighter">{lead.name}</h4>
                                    <p className="text-[10px] text-gray-500 mb-4">{lead.industry}</p>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-[10px] font-mono">
                                            <span className="text-gray-400">ECHO MATCHING</span>
                                            <span className="text-blue-400">{lead.echoMatching}%</span>
                                        </div>
                                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${lead.echoMatching}%` }}
                                                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-between items-center">
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${lead.status === 'Aligned' ? 'bg-green-500/20 text-green-400' : lead.status === 'Echoing' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-500'}`}>
                                            {lead.status}
                                        </span>
                                        <button className="text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-widest">Connect →</button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'EARNINGS' && earnings && (
                        <motion.div 
                            key="earnings"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                                    <p className="text-[10px] text-gray-500 mb-1">SOFTWARE</p>
                                    <p className="text-xl font-bold text-white">${earnings.software.toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                                    <p className="text-[10px] text-gray-500 mb-1">HARDWARE</p>
                                    <p className="text-xl font-bold text-white">${earnings.hardware.toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                                    <p className="text-[10px] text-gray-500 mb-1">AI TRADING</p>
                                    <p className="text-xl font-bold text-white">${earnings.trading.toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-blue-600/20 rounded-2xl border border-blue-500/30 text-center">
                                    <p className="text-[10px] text-blue-400 mb-1">TOTAL CONSOLIDADO</p>
                                    <p className="text-xl font-bold text-white">${earnings.total.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="h-[200px] w-full flex items-end justify-between gap-1 px-4">
                                {earnings.history.map((h) => (
                                    <div key={h.date} className="flex-1 flex flex-col items-center gap-2 group">
                                        <motion.div 
                                            initial={{ height: 0 }}
                                            animate={{ height: `${(h.amount / 7000) * 100}%` }}
                                            className="w-full bg-white/10 rounded-t-lg group-hover:bg-blue-500/50 transition-colors relative"
                                        >
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-white whitespace-nowrap">
                                                ${Math.round(h.amount)}
                                            </div>
                                        </motion.div>
                                        <span className="text-[8px] text-gray-600 font-mono -rotate-45">{h.date.split('-').slice(1).join('/')}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'WALLET' && (
                        <motion.div
                            key="wallet"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <WalletPanel />
                        </motion.div>
                    )}
                    
                    {activeTab === 'SOVEREIGNTY' && (
                        <motion.div 
                            key="sovereignty"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-6"
                        >
                            {/* Top Hero Banner */}
                            <div className="p-8 bg-gradient-to-r from-purple-950/40 via-black to-blue-950/40 border border-purple-500/20 rounded-3xl relative overflow-hidden backdrop-blur-md">
                                <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.3),transparent_70%)]"></div>
                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <span className="px-2.5 py-1 bg-purple-500/10 text-purple-400 text-[9px] font-mono rounded-full uppercase tracking-widest border border-purple-500/20">
                                                LuminaX Aethelgard Nexus
                                            </span>
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Inmunidad Activa</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-white tracking-tight">Soberanía Geofísica Cuántica y Resonancia Ancestral</h3>
                                        <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
                                            Protocolo de Inmunidad Operativa diseñado bajo absoluta confidencialidad para <span className="text-white font-bold">LuminaOfSol S.A.S.</span> y la estructura corporativa offshore. Filtrando interferencias del espectro electromagnético e inestabilidad del entorno local.
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 p-3 bg-white/5 rounded-2xl border border-white/5 font-mono text-center">
                                        <div>
                                            <span className="text-[8px] text-gray-500 block">ENCLAVE SECURE SHIELD</span>
                                            <span className="text-xs font-black text-purple-400">STATUS: INVISIBLE</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sub-panel Navigation Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                                {/* Side Selector Menu */}
                                <div className="lg:col-span-1 space-y-2">
                                    <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest pl-2 mb-2">Pilares de Inmunidad</p>
                                    {[
                                        { id: 'assets', label: '1. Desacoplamiento de Activos', desc: 'USA LLC & Cripto-Tesorería', color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/20' },
                                        { id: 'neutrality', label: '2. Neutralidad Operativa', desc: 'Enmascaramiento Cloudflare DDoS', color: 'from-purple-500/20 to-fuchsia-500/10 border-purple-500/20' },
                                        { id: 'mitigation', label: '3. Mitigación de Riesgos', desc: 'Continuidad de Nodos AWS/Frankfurt', color: 'from-indigo-500/20 to-pink-500/10 border-indigo-500/20' },
                                        { id: 'infiltration', label: '4. Infiltración y Dominio', desc: 'HealthShield HL7 FHIR Costa', color: 'from-pink-500/20 to-orange-500/10 border-pink-500/20' },
                                        { id: 'gaps', label: '5. Blindaje de Brechas Internas', desc: 'Google Drive, NDAs y Minerales', color: 'from-amber-600/30 to-yellow-600/10 border-amber-500/30' }
                                    ].map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => setSelectedShieldSection(item.id as any)}
                                            className={`w-full p-4 rounded-2xl text-left border transition-all duration-300 relative group flex flex-col gap-1 ${
                                                selectedShieldSection === item.id 
                                                ? `bg-gradient-to-br ${item.color} text-white shadow-lg shadow-purple-950/20 scale-[1.02]`
                                                : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:border-white/10'
                                            }`}
                                        >
                                            <span className="text-[11px] font-black uppercase tracking-wider">{item.label}</span>
                                            <span className="text-[9px] text-gray-500 group-hover:text-gray-400">{item.desc}</span>
                                            {selectedShieldSection === item.id && (
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-400" />
                                            )}
                                        </button>
                                    ))}

                                    {/* Action Logs Box */}
                                    <div className="p-4 bg-black/60 rounded-2xl border border-white/5 font-mono text-[9px] space-y-2 select-none">
                                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                            <span className="text-gray-500 lowercase">nexus@terminal_logs</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                                        </div>
                                        <div className="space-y-1 max-h-[140px] overflow-y-auto custom-scrollbar text-gray-400">
                                            {simulatedLog.map((log, i) => (
                                                <p key={i} className={i === 0 ? "text-purple-300 font-bold" : ""}>{log}</p>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Dynamic Pillar content */}
                                <div className="lg:col-span-3 space-y-6">
                                    <AnimatePresence mode="wait">
                                        {selectedShieldSection === 'assets' && (
                                            <motion.div 
                                                key="assets-view"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-6"
                                            >
                                                <div className="flex justify-between items-start gap-4 flex-wrap">
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white uppercase tracking-tight">Desacoplamiento de Activos (Asset Protection)</h4>
                                                        <p className="text-xs text-gray-400">Aislamiento técnico del flujo de caja corporativo de LuminaOfSol S.A.S.</p>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[9px] font-mono rounded">LLC Delaware: ACTIVE</span>
                                                        <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[9px] font-mono rounded">Stripe: LIVE</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                                                        <span className="text-[9px] text-gray-500 block uppercase font-mono">Reserva Cripto-Tesorería (ZKP)</span>
                                                        <span className="text-xl font-black text-white">$128,450.00 <span className="text-xs text-green-400">USDC</span></span>
                                                        <span className="text-[8px] text-gray-500 block mt-1">Cero exposición a la volatilidad local.</span>
                                                    </div>
                                                    <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                                                        <span className="text-[9px] text-gray-500 block uppercase font-mono">Gastos Operativos Locales (S.A.S)</span>
                                                        <span className="text-xl font-black text-white">$8,500,000 COP</span>
                                                        <span className="text-[8px] text-gray-500 block mt-1">Mínimo viable requerido para soporte técnico.</span>
                                                    </div>
                                                    <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                                                        <span className="text-[9px] text-gray-500 block uppercase font-mono">Jurisdicción de Ingresos</span>
                                                        <span className="text-xl font-black text-purple-400">Delaware / US Treasury</span>
                                                        <span className="text-[8px] text-gray-500 block mt-1">Ingresos de Lead Gen captados offshore.</span>
                                                    </div>
                                                </div>

                                                <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-xs text-gray-300 leading-relaxed space-y-2">
                                                    <p className="font-bold text-white uppercase tracking-wider text-[10px]">Mapeo del Blindaje Técnico:</p>
                                                    <p>
                                                        La S.A.S. local actúa única y exclusivamente como un centro de servicios administrativos. Los ingresos por suscripciones SaaS y Lead Gen son administrados e ingresados en la LLC de USA. Esto mitiga cualquier riesgo de contingencia regulatoria de ámbito local (Costa Atlántica/Colombia) y protege la lógica base del sistema.
                                                    </p>
                                                </div>

                                                <div className="flex gap-4">
                                                    <button 
                                                        onClick={() => {
                                                            setZkpTransferActive(true);
                                                            triggerLog("Traspasando $12,500 USDC hacia bóveda offshore Delaware...");
                                                            setTimeout(() => {
                                                                setZkpTransferActive(false);
                                                                triggerLog("Sincronización inmutable exitosa. Bóveda balance: $140,950 USDC.");
                                                            }, 2500);
                                                        }}
                                                        disabled={zkpTransferActive}
                                                        className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 flex items-center gap-2"
                                                    >
                                                        {zkpTransferActive ? (
                                                            <>
                                                                <span className="animate-spin text-xs">⚡</span> Procesando ZKP transfer...
                                                            </>
                                                        ) : (
                                                            'Simular Repatriación de Fondos a la LLC 🔒'
                                                        )}
                                                    </button>
                                                    <button 
                                                        onClick={() => triggerLog("Auditoría tributaria espejo DIAN generada. Exposición del 12%.")}
                                                        className="px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all bg-white/5 hover:bg-white/10 text-white border border-white/5"
                                                    >
                                                        Generar Espejo DIAN Tributario
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}

                                        {selectedShieldSection === 'neutrality' && (
                                            <motion.div 
                                                key="neutrality-view"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-6"
                                            >
                                                <div className="flex justify-between items-start gap-4 flex-wrap">
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white uppercase tracking-tight">Neutrilidad Operativa (Black-Box Presence)</h4>
                                                        <p className="text-xs text-gray-400">Virtualización del nodo administrativo con enmascaramiento estricto.</p>
                                                    </div>
                                                    <button 
                                                        onClick={() => {
                                                            setCloudflareMaskActive(!cloudflareMaskActive);
                                                            triggerLog(`Cloudflare Magic Transit ${!cloudflareMaskActive ? 'Activado' : 'Desactivado'}`);
                                                        }}
                                                        className={`px-3 py-1 bg-white/5 hover:bg-white/10 text-[10px] font-mono rounded ${cloudflareMaskActive ? 'text-green-400 border border-green-500/20' : 'text-orange-400 border border-orange-500/20'}`}
                                                    >
                                                        {cloudflareMaskActive ? '● MASKED / ON' : '○ EXPOSED / OFF'}
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="p-4 bg-black/20 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="text-xs font-bold text-purple-400 uppercase tracking-widest font-mono">Infraestructura de Inmunidad</h5>
                                                        <p className="text-xs text-gray-400 leading-relaxed">
                                                            Nodos de IP filtrados a través de <span className="text-white">Cloudflare Enterprise Magic Transit</span>. El sistema oculta cualquier origen geográfico físico de la costa para presentarse como una firma internacional global.
                                                        </p>
                                                    </div>
                                                    <div className="p-4 bg-black/20 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="text-xs font-bold text-purple-400 uppercase tracking-widest font-mono">Jurisdicción Nomádica</h5>
                                                        <p className="text-xs text-gray-400 leading-relaxed">
                                                            El AI Orchestrator opera bajo estricto cumplimiento GDPR europeo (Frankfurt Host). Ante escrutinios externos, la marca actúa bajo el marco ético del Derecho Tecnológico Transnacional. Soluciones inexpugnables.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="p-4 bg-[#8b5cf6]/5 rounded-2xl border border-[#8b5cf6]/20 flex items-center justify-between gap-4">
                                                    <div className="space-y-1">
                                                        <span className="text-[10px] font-mono text-gray-400 uppercase block">Anclaje DDoS Shield</span>
                                                        <span className="text-xs font-bold text-white">Ancho de banda Mitigado: 3.5 Tbps</span>
                                                    </div>
                                                    <div className="w-12 h-12 rounded-full border border-purple-400/20 flex items-center justify-center text-purple-400">
                                                        🛡️
                                                    </div>
                                                </div>

                                                <div className="flex gap-3">
                                                    <button 
                                                        onClick={() => {
                                                            triggerLog("Recalibrando pasarela de enrutamiento proxy Cloudflare... Cambiando a túneles virtuales encapsulados.");
                                                            setTimeout(() => { triggerLog("Túnel encapsulado activo. IP virtualizada: 104.21.32.115 (Frankfurt Node)."); }, 1500);
                                                        }}
                                                        className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                                                    >
                                                        Recalibrar Enmascaramiento IP
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}

                                        {selectedShieldSection === 'mitigation' && (
                                            <motion.div 
                                                key="mitigation-view"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-6"
                                            >
                                                <div className="flex justify-between items-start gap-4 flex-wrap">
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white uppercase tracking-tight">Mitigación Regional & Failover Activo</h4>
                                                        <p className="text-xs text-gray-400">Plan de Continuidad de Negocio robusto del sistema HealthShield.</p>
                                                    </div>
                                                    <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[9px] font-mono rounded">TEE ENCVLAVE: ON</span>
                                                </div>

                                                <div className="p-4 bg-black/20 rounded-2xl border border-white/5 space-y-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                                        <span className="text-xs font-bold text-white font-mono uppercase">AWS Frankfurt Node Core (Principal)</span>
                                                    </div>
                                                    <p className="text-xs text-gray-400 leading-relaxed">
                                                        Si el nodo regional detecta inestabilidad o fluctuación de fluido eléctrico/conectividad a internet en la Costa Dominicana/Guajira, el sistema automáticamente conmuta a los sub-nodos en centros neutros protegidos por hardware de computación confidencial (Trusted Execution Environments - TEE). 
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="p-4 bg-[#6366f1]/5 rounded-2xl border border-[#6366f1]/20">
                                                        <h6 className="text-xs font-bold text-indigo-400 font-mono uppercase mb-2">Comunicaciones Bifásicas</h6>
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            Cifrado extremo a extremo de alta fidelidad entre el Yo Soy de la directiva y los ingenieros. Ningún dato sensible reside en dispositivos locales vulnerables.
                                                        </p>
                                                    </div>
                                                    <div className="p-4 bg-[#6366f1]/5 rounded-2xl border border-[#6366f1]/20">
                                                        <h6 className="text-xs font-bold text-indigo-400 font-mono uppercase mb-2">Failover Shield Instantáneo</h6>
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            Respaldado con redundancia geofísica. En caso de corte local, conmutación automática menor a 120ms sin interrupción visible al cliente SaaS.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div>
                                                    <button 
                                                        onClick={() => {
                                                            setRegionalFailoverActive(true);
                                                            triggerLog("[ALERTA SIMULADA]: Iniciando auto-conmutación de nodos...");
                                                            setTimeout(() => {
                                                                triggerLog("[OK]: Redireccionamiento completado. Todos los servicios transferidos a enclaves TEE neutros.");
                                                                setRegionalFailoverActive(false);
                                                            }, 2000);
                                                        }}
                                                        disabled={regionalFailoverActive}
                                                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50"
                                                    >
                                                        {regionalFailoverActive ? 'Testing Failover Link...' : 'Simular Corte Regional y Auto-Failover'}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}

                                        {selectedShieldSection === 'infiltration' && (
                                            <motion.div 
                                                key="infiltration-view"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-6"
                                            >
                                                <div>
                                                    <h4 className="text-lg font-bold text-white uppercase tracking-tight">Manual de Infiltración & Dominio Tecnológico</h4>
                                                    <p className="text-xs text-gray-400">Estrategia de liderazgo para la Costa Atlántica mediante sustitución y dependencia funcional.</p>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/20 space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[10px] font-mono text-orange-400 font-bold uppercase">1. HealthShield local Node (Clínicas & Gremios)</span>
                                                            <span className="px-1.5 py-0.5 bg-orange-500/10 text-orange-300 text-[8px] font-mono rounded">Freemium 7 d</span>
                                                        </div>
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            Suministramos el ecosistema HealthShield (HL7 FHIR de biometría e IoT) a los círculos decisorios y médicos de la costa. El control estratégico de la data biométrica te consolida como la arquitecta de la información de la región.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/20 space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[10px] font-mono text-orange-400 font-bold uppercase">2. Asset Nexus (Comercio CIIU 4791)</span>
                                                            <span className="px-1.5 py-0.5 bg-orange-500/10 text-orange-300 text-[8px] font-mono rounded">CIIU 4791</span>
                                                        </div>
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            Digitalización de inventarios y sistema de pagos conectado a la LLC corporativa. Cuando los comercios locales procesas sus transacciones a través de LuminaOfSol, el poder fáctico de grupos locales desaparece.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Interactive Sliders for regional penetration */}
                                                <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-4">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Índice Estimado de Penetración Regional</span>
                                                        <span className="text-xs font-mono text-orange-400 font-black">60% Mínimo Objetivo</span>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="space-y-1">
                                                            <div className="flex justify-between text-[10px] text-gray-500">
                                                                <span>Nodos de Poder Cooptados (Monitoreo Médico)</span>
                                                                <span className="text-white font-mono">45 Nodos Activos</span>
                                                            </div>
                                                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                                <div className="w-3/4 h-full bg-orange-500 rounded-full" />
                                                            </div>
                                                        </div>
                                                        <div className="space-y-1">
                                                            <div className="flex justify-between text-[10px] text-gray-500">
                                                                <span>Comercios Minoristas Dependientes (Asset Nexus CIIU 4791)</span>
                                                                <span className="text-white font-mono">180 Microempresarios</span>
                                                            </div>
                                                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                                <div className="w-1/2 h-full bg-orange-500 rounded-full" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex gap-3">
                                                    <button 
                                                        onClick={() => {
                                                            triggerLog("[INFILTRACIÓN]: Desplegando lotes de licencias Freemium 7 días para el sector salud Atlántico...");
                                                            setTimeout(() => { triggerLog("[PROCESO]: 12 clínicas registradas en el sistema de biometría HealthShield."); }, 1800);
                                                        }}
                                                        className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                                                    >
                                                        Desplegar Campaña Freemium 7 Días 🚀
                                                    </button>
                                                </div>

                                                <div className="border-t border-white/5 pt-6 space-y-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="p-1.5 bg-orange-500/10 text-orange-400 text-[10px] font-mono rounded">STRATEGY MATRIX</span>
                                                        <h5 className="text-sm font-black text-white uppercase tracking-wider">Caribe 2.0 — Soberanía y Escala (Eje de Penetración Activa)</h5>
                                                    </div>
                                                    <p className="text-xs text-gray-400 leading-relaxed">
                                                        Soberana Jhoana Paola, selecciona el vector estratégico primordial para que el <strong className="text-white">AI Orchestrator</strong> inicie la campaña de adquisición de leads de forma totalmente automatizada ("No Manualidades").
                                                    </p>

                                                    {/* Tabs for Vectors */}
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                        {[
                                                            {
                                                                id: 'A',
                                                                title: 'Vector A: Empresarios Medianos',
                                                                sub: 'Blindaje Contable + Stripe',
                                                                desc: 'Saturados de la asfixia fiscal y extorsiones locales.',
                                                                metric: 'Target: 140+ Pymes'
                                                            },
                                                            {
                                                                id: 'B',
                                                                title: 'Vector B: Líderes de Salud',
                                                                sub: 'HealthShield AI + TEE',
                                                                desc: 'Entornos médicos con datos sensibles desprotegidos.',
                                                                metric: 'Target: 38+ Clínicas'
                                                            },
                                                            {
                                                                id: 'C',
                                                                title: 'Vector C: Logística e Inversores',
                                                                sub: 'Asset Nexus + ZKP',
                                                                desc: 'Trazabilidad física de carga y seguridad jurídica.',
                                                                metric: 'Target: 65+ Empresas'
                                                            }
                                                        ].map((vec) => (
                                                            <button
                                                                key={vec.id}
                                                                onClick={() => {
                                                                    setSelectedCaribeVector(vec.id as any);
                                                                    triggerLog(`Cambiando foco táctico a: ${vec.title}`);
                                                                }}
                                                                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between gap-3 ${
                                                                    selectedCaribeVector === vec.id
                                                                    ? 'bg-orange-500/10 border-orange-500/40 text-white shadow-md shadow-orange-950/20'
                                                                    : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/10'
                                                                }`}
                                                            >
                                                                <div className="space-y-1">
                                                                    <div className="flex justify-between items-center">
                                                                        <span className="text-[10px] font-black uppercase tracking-wider font-mono text-orange-400">{vec.id}</span>
                                                                        <span className="text-[8px] font-mono text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">{vec.metric}</span>
                                                                    </div>
                                                                    <h6 className="text-[11px] font-extrabold uppercase text-white tracking-tight">{vec.title}</h6>
                                                                    <p className="text-[9px] text-gray-500 leading-snug">{vec.desc}</p>
                                                                </div>
                                                                <span className="text-[9px] font-bold text-orange-300/80 uppercase tracking-widest block border-t border-white/5 pt-2">{vec.sub}</span>
                                                            </button>
                                                        ))}
                                                    </div>

                                                    {/* Selected Vector Details & Preview Pitch */}
                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-4">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">OUTREACH PITCH GENERADO (AI ORCHESTRATOR)</span>
                                                            <span className="text-[8px] text-gray-500 font-mono">ENVIADO EN TU NOMBRE</span>
                                                        </div>

                                                        {selectedCaribeVector === 'A' && (
                                                            <div className="space-y-3">
                                                                <p className="text-[11px] text-gray-300 italic bg-white/5 p-3 rounded-xl border border-white/5 font-serif leading-relaxed">
                                                                    "¿Estás cansado de la extorsión silenciosa y la asfixia fiscal en el Caribe? Integra hoy tu operación comercial a la economía digital global bajo el blindaje directo de nuestra LLC en Delaware. Cobra de forma descentralizada en USD vía Stripe, procesa sin fricciones y reduce tu exposición tributaria real a niveles mínimos viables. Mantén el cumplimiento con la DIAN estrictamente automatizado como un mero espejo. LuminaOfSol te otorga inmunidad operativa absoluta."
                                                                </p>
                                                                <div className="text-[10px] text-gray-400 flex flex-wrap gap-4">
                                                                    <span>🔑 <strong className="text-white">Solución:</strong> Stripe Global + LLC Delaware</span>
                                                                    <span>🛡️ <strong className="text-white">Urgencia:</strong> Alta (Asfixia Fiscal local)</span>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {selectedCaribeVector === 'B' && (
                                                            <div className="space-y-3">
                                                                <p className="text-[11px] text-gray-300 italic bg-white/5 p-3 rounded-xl border border-white/5 font-serif leading-relaxed">
                                                                    "Protege la información confidencial de tus pacientes y la autonomía de tu centro médico ante el escrutinio o la inestabilidad. Con nuestra tecnología de encriptación de grado militar en chips enclaves TEE y el protocolo de biometría HealthShield AI, adquieres control absoluto de tus leads y registros médicos. LuminaOfSol: Neutralidad garantizada bajo la ley internacional de datos GDPR."
                                                                </p>
                                                                <div className="text-[10px] text-gray-400 flex flex-wrap gap-4">
                                                                    <span>🔑 <strong className="text-white">Solución:</strong> HealthShield AI + Confidential TEE</span>
                                                                    <span>🛡️ <strong className="text-white">Urgencia:</strong> Crítica (Habeas Data & Fugas)</span>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {selectedCaribeVector === 'C' && (
                                                            <div className="space-y-3">
                                                                <p className="text-[11px] text-gray-300 italic bg-white/5 p-3 rounded-xl border border-white/5 font-serif leading-relaxed">
                                                                    "El capital requiere certidumbre inexpugnable. Registra y audita tus activos logísticos, mercaderías o títulos de propiedad rural de la costa mediante el motor descentralizado Sovereign Asset Nexus con pruebas de conocimiento cero (ZKP). Enmascara tu geolocalización física y opera sin fricciones, respaldado por la inmutabilidad de la estructura global de LuminaOfSol. Domina el territorio mediante el algoritmo."
                                                                </p>
                                                                <div className="text-[10px] text-gray-400 flex flex-wrap gap-4">
                                                                    <span>🔑 <strong className="text-white">Solución:</strong> Sovereign Asset Nexus (ZKP) + Tracking</span>
                                                                    <span>🛡️ <strong className="text-white">Urgencia:</strong> Media-Alta (Seguridad Jurídica)</span>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* Live Campaign Execution Button & Simulation Progress */}
                                                        <div className="space-y-3 pt-2">
                                                            {isCampaignRunning && (
                                                                <div className="space-y-1">
                                                                    <div className="flex justify-between text-[9px] font-mono text-orange-400">
                                                                        <span>PROCESANDO INFILTRACIÓN VÍA AI ORCHESTRATOR...</span>
                                                                        <span>{campaignProgress}%</span>
                                                                    </div>
                                                                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                                                        <div 
                                                                            className="h-full bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-300"
                                                                            style={{ width: `${campaignProgress}%` }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            )}

                                                            <div className="flex flex-wrap gap-2">
                                                                <button
                                                                    onClick={() => {
                                                                        if (isCampaignRunning) return;
                                                                        setIsCampaignRunning(true);
                                                                        setCampaignProgress(0);
                                                                        triggerLog(`[CAMPANA]: Iniciando secuencia del vector ${selectedCaribeVector} en el Caribe...`);
                                                                        
                                                                        const interval = setInterval(() => {
                                                                            setCampaignProgress(p => {
                                                                                if (p >= 100) {
                                                                                    clearInterval(interval);
                                                                                    setIsCampaignRunning(false);
                                                                                    setLeadsCaptured(prev => prev + Math.floor(Math.random() * 5) + 2);
                                                                                    
                                                                                    // Add dynamic new client node
                                                                                    const namesMap = {
                                                                                        A: ["Inversiones Turísticas del Atlántico", "Comercializadora Frutas del Caribe S.A."],
                                                                                        B: ["Clínica Pediátrica Metropolitana B/quilla", "Centro de Diagnóstico San Jhoana"],
                                                                                        C: ["Operadora Portuaria Santa Marta", "Logística Marítima de Cartagena"]
                                                                                    };
                                                                                    const nameSelector = namesMap[selectedCaribeVector as 'A' | 'B' | 'C'];
                                                                                    const chosenName = nameSelector[Math.floor(Math.random() * nameSelector.length)];
                                                                                    
                                                                                    setActiveNolls(ns => [
                                                                                        { 
                                                                                            id: Date.now(), 
                                                                                            name: chosenName, 
                                                                                            type: selectedCaribeVector === 'A' ? "Comercio (Stripe / LLC)" : selectedCaribeVector === 'B' ? "Salud (HealthShield)" : "Logística (Asset Nexus)",
                                                                                            status: "Captured / Onboarded", 
                                                                                            responseRate: "100%" 
                                                                                        },
                                                                                        ...ns
                                                                                    ]);
                                                                                    
                                                                                    triggerLog(`[EXITO]: Campaña ${selectedCaribeVector} finalizada. Nodo "${chosenName}" cooptado con éxito.`);
                                                                                    return 100;
                                                                                }
                                                                                
                                                                                // Log random progression alerts
                                                                                if (p === 20) triggerLog(`[AI]: Extrayendo correos institucionales de líderes gremiales del Caribe...`);
                                                                                if (p === 50) triggerLog(`[AI]: Despachando invitaciones encriptadas a Masterclass de Soberanía Financiera...`);
                                                                                if (p === 80) triggerLog(`[AI]: Enmascarando respuesta en servidores alemanes Frankfurt...`);
                                                                                
                                                                                return p + 10;
                                                                            });
                                                                        }, 300);
                                                                    }}
                                                                    disabled={isCampaignRunning}
                                                                    className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-widest disabled:opacity-50 transition-all shadow-lg shadow-orange-950/20"
                                                                >
                                                                    {isCampaignRunning ? 'EN RUTADO...' : `Simular Infiltración Vector ${selectedCaribeVector} 📡`}
                                                                </button>
                                                                
                                                                <div className="flex items-center gap-1.5 px-3 py-2 bg-white/5 rounded-xl border border-white/5 text-[10px] font-mono">
                                                                    <span className="text-gray-500">Leads Cooptados:</span>
                                                                    <span className="text-orange-400 font-extrabold">{leadsCaptured}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Active / Captured Nodes table */}
                                                    <div className="bg-black/20 rounded-2xl border border-white/5 p-4 space-y-3">
                                                        <div className="flex justify-between items-center">
                                                            <h6 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Nodos Cooptados del Ecosistema Caribe (LuminaOfSol Network)</h6>
                                                            <span className="px-1.5 py-0.5 bg-green-500/10 text-green-400 text-[8px] font-mono rounded-full">AUTOMATED CONTROLS</span>
                                                        </div>
                                                        <div className="space-y-2 max-h-[180px] overflow-y-auto custom-scrollbar">
                                                            {activeNolls.map((node: any) => (
                                                                <div key={node.id} className="p-2.5 bg-white/[0.02] rounded-xl border border-white/5 flex items-center justify-between text-xs gap-4 hover:bg-white/5 transition-all">
                                                                    <div className="space-y-0.5">
                                                                        <p className="font-bold text-white tracking-tight">{node.name}</p>
                                                                        <p className="text-[9px] text-gray-500">{node.type}</p>
                                                                    </div>
                                                                    <div className="text-right">
                                                                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono ${node.status.includes('Captured') ? 'bg-orange-500/10 text-orange-400' : node.status.includes('Active') ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                                                            {node.status}
                                                                        </span>
                                                                        <p className="text-[8px] text-gray-600 mt-0.5 font-mono">Respuesta: {node.responseRate}</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {selectedShieldSection === 'gaps' && (
                                            <motion.div 
                                                key="gaps-view"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-6"
                                            >
                                                <div className="flex justify-between items-start gap-4 flex-wrap">
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white uppercase tracking-tight">Cierre de Brechas Internas & Geoseguridad</h4>
                                                        <p className="text-xs text-gray-400">Panel de protección corporativa y mitigación contra filtraciones de yacimientos minerales.</p>
                                                    </div>
                                                    <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 text-[9px] font-mono rounded-full uppercase tracking-widest border border-amber-500/20 animate-pulse">
                                                        Enclave Blindado Activo
                                                    </span>
                                                </div>

                                                {/* Gap Grid */}
                                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                                                    
                                                    {/* Row 1, Left: Google Drive Access Control & Auditing Tool */}
                                                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5 space-y-4">
                                                        <div className="flex items-center gap-2">
                                                            <span className="p-1 px-2 bg-blue-500/10 text-blue-400 text-[10px] font-mono rounded">AUDITORÍA G-CLOUD</span>
                                                            <h5 className="text-xs font-black text-white uppercase font-mono">1. Privacidad de Nube y Drive</h5>
                                                        </div>
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            Audita y revoca los vectores de acceso obsoletos en tus reportes mineros y carpetas gubernamentales de forma inmediata.
                                                        </p>

                                                        <div className="space-y-3 pt-2">
                                                            {/* Control 1: Cut Excess Accesses */}
                                                            <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs">
                                                                <div className="space-y-0.5">
                                                                    <p className="font-bold text-gray-300">Quitar Accesos Antiguos</p>
                                                                    <p className="text-[10px] text-gray-500">Cortar privilegios a excolaboradores y cuentas viejas en Drive</p>
                                                                </div>
                                                                <button
                                                                    onClick={() => {
                                                                        setDriveAccessRemoved(true);
                                                                        triggerLog("[DRIVE]: Acceso general configurado como RESTRINGIDO. Se removieron correos obsoletos.");
                                                                    }}
                                                                    className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-black tracking-wider transition-all ${
                                                                        driveAccessRemoved 
                                                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                                                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                                                                    }`}
                                                                >
                                                                    {driveAccessRemoved ? 'RESTRINGIDO ✓' : 'Aislar Carpetas'}
                                                                </button>
                                                            </div>

                                                            {/* Control 2: Disable Downloads/Prints */}
                                                            <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs">
                                                                <div className="space-y-0.5">
                                                                    <p className="font-bold text-gray-300">Bloquear Descargas y Copias</p>
                                                                    <p className="text-[10px] text-gray-500">Desmarcar descargas/impresión para visores externos</p>
                                                                </div>
                                                                <button
                                                                    onClick={() => {
                                                                        setDriveDownloadsBlocked(true);
                                                                        triggerLog("[DRIVE]: Bloqueadas descargas, copias e impresiones para todos los roles de espectador.");
                                                                    }}
                                                                    className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-black tracking-wider transition-all ${
                                                                        driveDownloadsBlocked 
                                                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                                                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                                                                    }`}
                                                                >
                                                                    {driveDownloadsBlocked ? 'BLOQUEADO ✓' : 'Desactivar Copias'}
                                                                </button>
                                                            </div>

                                                            {/* Control 3: Auto-Delete Browser History */}
                                                            <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs">
                                                                <div className="space-y-0.5">
                                                                    <p className="font-bold text-gray-300">Borrado de Historial Google</p>
                                                                    <p className="text-[10px] text-gray-500">Eliminación automática programada cada 3 meses</p>
                                                                </div>
                                                                <button
                                                                    onClick={() => {
                                                                        setGoogleHistoryDeleted(true);
                                                                        triggerLog("[GOOGLE]: Configurado el intervalo de autopurga de historial de búsqueda a 3 meses.");
                                                                    }}
                                                                    className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-black tracking-wider transition-all ${
                                                                        googleHistoryDeleted 
                                                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                                                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                                                                    }`}
                                                                >
                                                                    {googleHistoryDeleted ? 'PROGRAMADO ✓' : 'Activar Autopurga'}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Row 1, Right: Code-Masking for Physical Mineral Samples */}
                                                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
                                                        <div className="space-y-4">
                                                            <div className="flex items-center gap-2">
                                                                <span className="p-1 px-2 bg-amber-500/10 text-amber-400 text-[10px] font-mono rounded">MINING PROTECTION</span>
                                                                <h5 className="text-xs font-black text-white uppercase font-mono">2. Cifrado de Coordenadas de Yacimientos</h5>
                                                            </div>
                                                            <p className="text-[11px] text-gray-400 leading-relaxed">
                                                                Nunca envíes coordenadas exactas en claro a laboratorios de muestras o chats abiertos. Genera un código de enclave para enmascarar su ubicación bajo el <strong className="text-white">Principio de Mínimo Privilegio</strong>.
                                                            </p>

                                                            <div className="space-y-2">
                                                                <label className="text-[10px] text-gray-500 font-mono block">COORDENADAS GEOPOLÍTICAS EN CLARO (SENSIVEL)</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={geoCoord}
                                                                    onChange={(e) => setGeoCoord(e.target.value)}
                                                                    className="w-full bg-white/5 p-2.5 rounded-xl border border-white/5 text-xs text-white font-mono"
                                                                    placeholder="Ej: 11.0374, -73.9254"
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="space-y-3 pt-2">
                                                            <button
                                                                onClick={() => {
                                                                    const hash = btoa(geoCoord).slice(0, 10).toUpperCase();
                                                                    const generated = `GEO-${hash}-${ndaMineralType.slice(0,3).toUpperCase()}-ENCL-LMX`;
                                                                    setMaskedGeoCode(generated);
                                                                    triggerLog(`[GEOFÍSICA]: Coordenadas enmascaradas con éxito. Código de laboratorio: ${generated}`);
                                                                }}
                                                                className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-black text-xs uppercase rounded-xl transition-all tracking-wider"
                                                            >
                                                                Generar Código Geo-Enclave 📡
                                                            </button>

                                                            {maskedGeoCode && (
                                                                <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 space-y-1.5 font-mono">
                                                                    <div className="flex justify-between items-center text-[8px] text-gray-500">
                                                                        <span>CÓDIGO DE LABORATORIO ANÓNIMIZADO</span>
                                                                        <span className="text-emerald-400 font-bold">SEGURIDAD GEOFÍSICA</span>
                                                                    </div>
                                                                    <div className="text-xs font-bold text-amber-400 tracking-widest text-center py-1 border-y border-amber-500/10">
                                                                        {maskedGeoCode}
                                                                    </div>
                                                                    <p className="text-[9px] text-gray-500 text-center leading-tight">
                                                                        Usa este código en las etiquetas de muestras enviadas a análisis de laboratorio. Nadie sabrá el origen verídico del mineral.
                                                                    </p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Row 2, Span 2: Strict Legal NDA Generator (Contracts Base) */}
                                                    <div className="xl:col-span-2 bg-black/30 p-6 rounded-2xl border border-white/5 space-y-6">
                                                        <div className="flex justify-between items-start gap-4 flex-wrap pb-2 border-b border-white/5">
                                                            <div className="flex items-center gap-2">
                                                                <span className="p-1 px-2 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-400 text-[10px] font-mono rounded border border-purple-500/25">NEXUS CONTRACTS</span>
                                                                <h5 className="text-sm font-black text-white uppercase font-mono tracking-tight">3. Modelo de Blindaje Híbrido Jurídico-Digital</h5>
                                                            </div>
                                                            <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[9px] font-mono rounded uppercase">
                                                                Asset Access Agreement (AAA) Engine
                                                            </span>
                                                        </div>
                                                        
                                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                                            El <strong className="text-white">Contrato de Acceso a Activos (Asset Access Agreement)</strong> vincula cláusulas legales inalienables con control de acceso tecnológico inmediato. Define tu estrategia óptima hoy para blindar las reservas de <strong className="text-white">LuminaOnSol</strong>.
                                                        </p>

                                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                                            
                                                            {/* Input 1 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">SOCIO / ENTIDAD CONTRAYENTE</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={ndaPartner}
                                                                    onChange={(e) => setNdaPartner(e.target.value)}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white"
                                                                    placeholder="Nombre del socio o geólogo"
                                                                />
                                                            </div>

                                                            {/* Input 2 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">TIPO DE ACTIVO NATURAL / MINERAL</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={ndaMineralType}
                                                                    onChange={(e) => setNdaMineralType(e.target.value)}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white"
                                                                    placeholder="Ej: Reservas de Litio Costero"
                                                                />
                                                            </div>

                                                            {/* Input 3 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">PENALIZACIÓN MÁXIMA (USD)</label>
                                                                <input 
                                                                    type="number" 
                                                                    value={ndaPenalty}
                                                                    onChange={(e) => setNdaPenalty(Number(e.target.value))}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white font-mono"
                                                                />
                                                            </div>

                                                            {/* Select 1 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">UMBRAL DE ENTRADA (NEGOCIO)</label>
                                                                <select
                                                                    value={ndaUmbral}
                                                                    onChange={(e: any) => setNdaUmbral(e.target.value)}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white"
                                                                >
                                                                    <option value="subscription" className="bg-neutral-900 text-white">Suscripción Mensual Recurrente (SaaS)</option>
                                                                    <option value="royalty" className="bg-neutral-900 text-white">Porcentaje de Regalías Mineras (%)</option>
                                                                    <option value="fixed" className="bg-neutral-900 text-white">Pago Fijo de Licencia Corporativa</option>
                                                                </select>
                                                            </div>

                                                            {/* Select 2 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">JURISDICCIÓN DE AMPARO (CROSS-BORD)</label>
                                                                <select
                                                                    value={ndaJurisdiction}
                                                                    onChange={(e: any) => setNdaJurisdiction(e.target.value)}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white"
                                                                >
                                                                    <option value="delaware" className="bg-neutral-900 text-white">Delaware LLC (Tribunales EE.UU.)</option>
                                                                    <option value="colombia" className="bg-neutral-900 text-white">República de Colombia (Soberanía Física)</option>
                                                                    <option value="hybrid" className="bg-neutral-900 text-white">Híbrida Cruzada (Delaware IP + Col Territorio)</option>
                                                                </select>
                                                            </div>

                                                            {/* Select 3 */}
                                                            <div className="space-y-1.5 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                                                <label className="text-[10px] text-gray-400 font-mono block">MODELO DERECHO PROP. INTELECTUUAL</label>
                                                                <select
                                                                    value={ndaIpStrategy}
                                                                    onChange={(e: any) => setNdaIpStrategy(e.target.value)}
                                                                    className="w-full bg-white/5 p-2 rounded-lg border border-white/5 text-xs text-white"
                                                                >
                                                                    <option value="absolute" className="bg-neutral-900 text-white">Inalienabilidad Absoluta IP (Terra Preta)</option>
                                                                    <option value="exploit" className="bg-neutral-900 text-white">Explotación Limitada de Datos (Permiso)</option>
                                                                </select>
                                                            </div>

                                                        </div>

                                                        <div className="pt-2 flex flex-wrap gap-3">
                                                            <button
                                                                onClick={() => {
                                                                    setIsNdaCompiling(true);
                                                                    setTimeout(() => {
                                                                        const dateStr = new Date().toLocaleDateString();
                                                                        const jurText = ndaJurisdiction === 'delaware' 
                                                                            ? 'bajo las leyes federales del Estado de Delaware, Estados Unidos de América, sujetándose expresamente a la Corte de Wilmington.' 
                                                                            : ndaJurisdiction === 'colombia' 
                                                                            ? 'bajo el amparo legal y de justicia ordinaria o de arbitraje de la República de Colombia.'
                                                                            : 'mediante Jurisdicción Cruzada (Cross-Jurisdiction) que confiere potestad y amparo a los Tribunales de Delaware, EE. UU. en lo concerniente a la Propiedad Intelectual y a la legislación colombiana en lo atingente a la posesión del yacimiento.';
                                                                        
                                                                        const ipText = ndaIpStrategy === 'absolute'
                                                                            ? 'GEOMETRÍA DE PROPIEDAD INTELECTUAL INALIENABLE: Se consagra expresamente que la tecnología de Terra Preta, metodologías de acoplamiento ionosférico y flujos espectrales de LuminaOfSol son Propiedad Intelectual Absoluta e Inalienable del emisor. El receptor únicamente adquiere un permiso de consulta digital restrictivo.'
                                                                            : 'DERECHOS LIMITADOS DE EXPLOTACIÓN: Se faculta temporalmente el análisis comercial e industrial de la información analizada, reteniendo LuminaOfSol toda prerrogativa de patente y secreto industrial.';

                                                                        const umbText = ndaUmbral === 'subscription'
                                                                            ? 'ESQUEMA DE COBRO: El acceso a los sitemas se consolida sobre un arrendamiento recurrente de software (SaaS) mediante suscripción periódica.'
                                                                            : ndaUmbral === 'royalty'
                                                                            ? 'ESQUEMA DE COBRO: El receptor cede en favor del emisor un porcentaje directo de regalías relativas al mineral cubicado e identificado.'
                                                                            : 'ESQUEMA DE COBRO: Compensación garantizada mediante suma única y de curso cerrado por concepto de licenciamiento tecnológico.';

                                                                        const text = `================================================================================
CONTRATO MAESTRO DE ACCESO A ACTIVOS Y ACUERDO DE CONFIDENCIALIDAD (NCNDA-SAA)
================================================================================
Parte Emisora: LUMINAOFSOL S.A.S. (afiliada estratégica de Delaware LLC)
Parte Receptora: ${ndaPartner}
Activo Salvaguardado: ${ndaMineralType}
Fecha de Emisión: ${dateStr}

PILARES CORE DE BLINDAJE JURÍDICO-DIGITAL:

1. DEFINICIÓN DE GEOMETRÍA DE PROPIEDAD:
${ipText}

2. JURISDICCIÓN CRUZADA INTERNACIONAL (CROSS-JURISDICTION):
El presente acuerdo se ampara e interpreta ${jurText}

3. VALORACIÓN DE DAÑOS PREFIJADA (LIQUIDATED DAMAGES DE DISUACIÓN):
En caso de que el receptor circunnavegue el hallazgo, explote de manera unilateral el yacimiento demarcado, o extraiga recursos sin el concurso formal del socio (LUMINAOFSOL), se fija una Cláusula Penal Compandada de indemnización en favor del emisor equivalente al 100% del valor estimado de las reservas del yacimiento de "${ndaMineralType}" más costas procesales totales, estimada formalmente en un piso de $${ndaPenalty.toLocaleString()} USD.

4. PROTOCOLO DE DESTRUCCIÓN Y DEVOLUCIÓN DE DATOS FORENSES:
A la terminación de este acuerdo, el receptor está obligado bajo apremio a certificar por escrito la destrucción, remoción y purga electrónica absoluta de todo mapa topográfico, coordenada geopolítica y etiqueta de muestras analizadas, so pena de activación unilateral de indemnidad.

INTEGRACIÓN TECNOLÓGICA ACTIVA:
${umbText}
El receptor reconoce que el acceso a datos sólo se consolidará mediante una LLAVE DE ACCESO TEMPORAL (TOKEN EN SANDBOX), cuyas descargas y copias físicas quedan inhabilitadas. El sistema de telemetría IoT monitoriza en tiempo real las coordenadas resguardadas.`;
                                                                        
                                                                        setGeneratedNda(text);
                                                                        setIsNdaCompiling(false);
                                                                        triggerLog(`[CONTRATOS]: Compilado exitosamente el Protocolo contra Brechas para ${ndaPartner}.`);
                                                                    }, 800);
                                                                }}
                                                                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                                                            >
                                                                {isNdaCompiling ? (
                                                                    <>
                                                                        <div className="w-3 animate-spin h-3 border-2 border-white border-t-transparent rounded-full" />
                                                                        Compilando Cláusulas...
                                                                    </>
                                                                ) : "Compilar Protocolo Híbrido ⚙️"}
                                                            </button>
                                                        </div>

                                                        {generatedNda && (
                                                            <div className="space-y-4 pt-3 border-t border-white/5">
                                                                
                                                                {/* Contract Pillars Visually Splitted */}
                                                                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                                                    <div className="p-3 bg-purple-500/5 rounded-xl border border-purple-500/10 space-y-1">
                                                                        <span className="text-[8px] font-mono text-purple-400 font-bold uppercase">PILAR 1: GEOMETRÍA IP</span>
                                                                        <p className="text-[10px] text-gray-300 font-medium leading-normal">Propiedad Inalienable de Terra Preta & acoplamiento cuántico.</p>
                                                                    </div>
                                                                    <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 space-y-1">
                                                                        <span className="text-[8px] font-mono text-blue-400 font-bold uppercase">PILAR 2: JURISDICCIÓN</span>
                                                                        <p className="text-[10px] text-gray-300 font-medium leading-normal">Cross-Jurisdiction adaptada (Tribunales Delaware / Colombia).</p>
                                                                    </div>
                                                                    <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10 space-y-1">
                                                                        <span className="text-[8px] font-mono text-red-400 font-bold uppercase">PILAR 3: DAÑOS DISUASIVOS</span>
                                                                        <p className="text-[10px] text-gray-300 font-medium leading-normal">Indemnización pre-pactada del 100% del valor del yacimiento.</p>
                                                                    </div>
                                                                    <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 space-y-1">
                                                                        <span className="text-[8px] font-mono text-amber-400 font-bold uppercase">PILAR 4: AUTOPURGA</span>
                                                                        <p className="text-[10px] text-gray-300 font-medium leading-normal">Destrucción certificada de coordenadas y geodata.</p>
                                                                    </div>
                                                                </div>

                                                                {/* Document Editor / View */}
                                                                <div className="space-y-2">
                                                                    <div className="flex justify-between items-center text-xs">
                                                                        <span className="text-[9px] text-gray-500 font-mono font-bold uppercase">CONTRATO MAESTRO AUTO-COMPILADO</span>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                navigator.clipboard.writeText(generatedNda);
                                                                                triggerLog("[NDA]: Copiado en el portapapeles.");
                                                                            }}
                                                                            className="text-[9px] text-purple-400 hover:text-purple-300 font-bold uppercase transition-all bg-white/5 px-2.5 py-1 rounded border border-white/5"
                                                                        >
                                                                            Copiar Documento 📋
                                                                        </button>
                                                                    </div>
                                                                    <textarea
                                                                        readOnly
                                                                        value={generatedNda}
                                                                        className="w-full text-[10px] bg-black/60 p-4 rounded-xl border border-white/5 text-gray-300 h-52 font-mono leading-relaxed resize-none custom-scrollbar"
                                                                    />
                                                                </div>

                                                                {/* eSign Control Box */}
                                                                <div className="p-5 bg-gradient-to-r from-purple-900/10 to-indigo-900/10 rounded-xl border border-purple-500/10 space-y-4 font-sans">
                                                                    <div className="flex items-center justify-between gap-4 flex-wrap animate-fadeIn">
                                                                        <div className="space-y-0.5">
                                                                            <div className="flex items-center gap-2">
                                                                                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
                                                                                <h6 className="text-xs font-black text-white uppercase font-mono tracking-tight">Pasarela de Firma Digital eSign & Enlace a Asset Nexus</h6>
                                                                            </div>
                                                                            <p className="text-[10px] text-gray-400">Archiva de forma indisputable y aprovisiona el entorno del inversionista.</p>
                                                                        </div>
                                                                        
                                                                        {!signedNda ? (
                                                                            <button
                                                                                onClick={() => {
                                                                                    const mockIp = `181.143.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
                                                                                    setEsignIp(mockIp);
                                                                                    setEsignTime(new Date().toLocaleString());
                                                                                    setSignedNda(true);
                                                                                    triggerLog(`[REGISTRO]: Firmante ${ndaPartner} autorizó el eSign con IP ${mockIp}.`);
                                                                                    setForensicLogs([
                                                                                        `[${new Date().toLocaleTimeString()}] [CONTRATOS]: Firma holística eSign registrada bajo estricta auditoría.`,
                                                                                        `[${new Date().toLocaleTimeString()}] [CRM-NEXUS]: Generada Credencial de Lectura Temporal: 'SANDBOX-TOKEN-LMX-${Math.floor(Math.random() * 90000 + 10000)}'`,
                                                                                        `[${new Date().toLocaleTimeString()}] [CLOUD-DRIVE]: Aprovisionadas carpetas sandbox con restricción de impresión.`,
                                                                                        `[${new Date().toLocaleTimeString()}] [HEALTHSHIELD]: Enlace de telemetría IoT activo para geolocalización de coordenadas: ${maskedGeoCode}`,
                                                                                        `[${new Date().toLocaleTimeString()}] [FINANCIERO]: Aumento de evaluación comercial de LuminaOfSol por consolidación de IP (+24.5%).`
                                                                                    ]);
                                                                                }}
                                                                                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-[10px] uppercase rounded-lg shadow-lg shadow-purple-500/10 transition-all tracking-wider"
                                                                            >
                                                                                Firmar y Enlazar Asset Nexus 🖋️
                                                                            </button>
                                                                        ) : (
                                                                            <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 font-mono text-[9px] uppercase font-black tracking-widest rounded border border-emerald-500/20">
                                                                                CONTRATO VINCULANTE COMPLETO ✓
                                                                            </span>
                                                                        )}
                                                                    </div>

                                                                    {signedNda && (
                                                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
                                                                            
                                                                            {/* Audit Certificate details */}
                                                                            <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-2 font-mono">
                                                                                <span className="text-[9px] text-purple-400 font-bold uppercase tracking-widest block">CERTIFICADO CERT-LAW DIGITAL</span>
                                                                                <div className="space-y-1 text-[10px] text-gray-400">
                                                                                    <p><strong className="text-white">Firmante legítimo:</strong> {ndaPartner}</p>
                                                                                    <p><strong className="text-white">Timestamp:</strong> {esignTime}</p>
                                                                                    <p><strong className="text-white">Auditoría IP:</strong> {esignIp} <span className="text-[8px] bg-emerald-500/15 text-emerald-400 rounded px-1 ml-1 scale-90">VERIFICADO</span></p>
                                                                                    <p className="truncate"><strong className="text-white">Hash SHA-256:</strong> SHA_ESIGN_SECURE_LMX_77182AB94A02B1F08EC</p>
                                                                                    <p className="text-[9px] text-emerald-400 font-semibold pt-1 border-t border-white/5">✓ Estatus: Documentación registrada en Ledger de Delaware LLC</p>
                                                                                </div>
                                                                            </div>

                                                                            {/* Access Controls Logs / Sandbox Metrics */}
                                                                            <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                                                <span className="text-[9px] text-blue-400 font-bold uppercase tracking-widest block font-mono">TELEMETRÍA FORENSE (MONITOREO DE ACTIVIDAD)</span>
                                                                                
                                                                                <div className="space-y-1.5 max-h-[105px] overflow-y-auto custom-scrollbar font-mono text-[9px]">
                                                                                    {forensicLogs.map((log: string, idx: number) => (
                                                                                        <div key={idx} className="text-gray-400 border-b border-white/[0.03] pb-1 leading-normal">
                                                                                            {log}
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                                
                                                                                <div className="pt-1.5 flex justify-between items-center text-[8px] border-t border-white/5 font-mono">
                                                                                    <span className="text-[8px] text-gray-500 uppercase">PERÍMETRO DE SEGURIDAD GEOFÍSICA:</span>
                                                                                    <span className="text-emerald-400 font-extrabold uppercase animate-pulse">MONITOREANDO SINOPSIS</span>
                                                                                </div>
                                                                            </div>

                                                                        </div>
                                                                    )}
                                                                </div>

                                                            </div>
                                                        )}
                                                    </div>

                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'AUDIT' && (
                        <motion.div 
                            key="audit"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <SoftwareAuditDashboard />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Ritual Modal */}
                <AncestralRitual 
                    isOpen={ritualOpen}
                    onClose={() => setRitualOpen(false)}
                    onPermissionGranted={confirmRitual}
                    assetName={ritualTarget?.name || ''}
                />
            </div>
            
            {/* IP Asset Modal */}
            <AnimatePresence>
                {showAssetModal && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div 
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="w-full max-w-lg bg-[#111] p-8 rounded-3xl border border-white/10"
                        >
                            <h3 className="text-xl font-bold text-white mb-6">
                                {editingAsset ? 'Edit Asset' : 'Add IP Asset'}
                            </h3>
                            <form onSubmit={handleSaveAsset} className="space-y-4">
                                <input type="text" name="name" placeholder="Name" defaultValue={editingAsset?.name} required className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white" />
                                <select name="type" defaultValue={editingAsset?.type} className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white">
                                    <option>Invention</option> <option>License</option> <option>Patent</option>
                                </select>
                                <select name="status" defaultValue={editingAsset?.status} className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white">
                                    <option>Draft</option> <option>Filed</option> <option>Granted</option> <option>Monetizing</option>
                                </select>
                                <input type="date" name="filingDate" defaultValue={editingAsset?.filingDate} required className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white" />
                                <input type="number" name="valuation" placeholder="Valuation" defaultValue={editingAsset?.valuation} required className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white" />
                                <textarea name="description" placeholder="Description" defaultValue={editingAsset?.description} required className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white h-20" />
                                <textarea name="originJustification" placeholder="Origin Justification" defaultValue={editingAsset?.originJustification} required className="w-full bg-white/5 p-3 rounded-xl border border-white/5 text-white h-20" />
                                <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 mb-4">
                                    <p className="text-[9px] text-amber-500/80 font-bold leading-tight uppercase tracking-tighter">
                                        Nota: Nuevos activos se registran con estado 'Pending Ancestral Permission' por defecto.
                                    </p>
                                </div>
                                <div className="flex gap-4 mt-6">
                                    <button type="button" onClick={() => setShowAssetModal(false)} className="flex-1 p-3 rounded-xl bg-white/5 text-white">Cancel</button>
                                    <button type="submit" className="flex-1 p-3 rounded-xl bg-blue-600 text-white font-bold">Save</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default AIMDashboard;
