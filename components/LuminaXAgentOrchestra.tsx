import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    BrainCircuit, Map, ShieldCheck, Waves, Lock, Cpu, Globe, 
    Scale, Terminal, Play, RefreshCw, Send, Plus, CheckCircle2, 
    AlertTriangle, FileText, Activity, Key, Sliders, Zap, 
    Database, Network, TrendingUp, ShieldAlert, ArrowUpRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

interface Agent {
    id: string;
    name: string;
    tag: string;
    role: string;
    status: 'Operational' | 'Optimizing' | 'Calibrating' | 'Secured';
    cpu: number;
    memory: string;
    latency: string;
    coherence: number;
    inputTemplate: string;
    outputTemplate: string;
    color: string;
    icon: React.ComponentType<any>;
}

interface AgentGoal {
    id: string;
    agentId: string;
    goal: string;
    progress: number;
    status: 'Pending' | 'Completed' | 'In Progress';
    traceabilityHash: string;
}

interface LedgerBlock {
    id: string;
    timestamp: string;
    agentName: string;
    action: string;
    zkpHash: string;
    status: 'Valid' | 'Secured' | 'Verified';
}

const LuminaXAgentOrchestra: React.FC = () => {
    const { user, luminaTradingPrice } = useAppStore();

    // 1. Controls States
    const [frequency, setFrequency] = useState(432); // Solfeggio healing/balancing freq
    const [isEthicalMirrorActive, setIsEthicalMirrorActive] = useState(true);
    const [isYoPrivacyActive, setIsYoPrivacyActive] = useState(true);
    const [optimizationLevel, setOptimizationLevel] = useState('High-Efficiency');

    // 2. Active Tab
    const [activeSection, setActiveSection] = useState<'orchestra' | 'io-templates' | 'goals' | 'ledger'>('orchestra');

    // 3. Simulated Terminal & Optimization State
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optimStep, setOptimStep] = useState(0);
    const [terminalLogs, setTerminalLogs] = useState<string[]>([
        '[08:32:00] [LuminaX Nexus Core] Sistema iniciado en modo de Confianza Cero.',
        '[08:32:04] [AEGIS Matrix] Criptografía post-cuántica activa y operando al 100%.',
        '[08:32:12] [Filtro de Frecuencia] Calibrado exitosamente en resonancia de 432 Hz.'
    ]);

    // 4. Sandbox Playground State
    const [selectedSandboxAgent, setSelectedSandboxAgent] = useState<string>('biollm');
    const [sandboxInput, setSandboxInput] = useState<string>('{"BioSignature_RAW": "DNA_NEXUS_7756_YVUM", "frequency_Hz": 432}');
    const [sandboxOutput, setSandboxOutput] = useState<string>('');
    const [isSandboxProcessing, setIsSandboxProcessing] = useState(false);

    // 5. Dynamic Ledger State
    const [ledgerFeed, setLedgerFeed] = useState<LedgerBlock[]>([
        { id: 'LGR-00921', timestamp: '2026-06-26 14:02:12', agentName: 'Sentinel ADN', action: 'Validation ZKP verified', zkpHash: 'ZKP-a1f9e2b83d8100ffea', status: 'Secured' },
        { id: 'LGR-00920', timestamp: '2026-06-26 13:58:45', agentName: 'Lee AI Agent', action: 'Sovereign compliance forecast generated', zkpHash: 'ZKP-d92211fca389812dd9', status: 'Verified' },
        { id: 'LGR-00919', timestamp: '2026-06-26 13:42:01', agentName: 'BioLLM Core', action: 'Neuromorphic coherence mapping executed', zkpHash: 'ZKP-bc8992e10a234fd912', status: 'Valid' },
        { id: 'LGR-00918', timestamp: '2026-06-26 13:20:10', agentName: 'Veritrust', action: 'NDA Digital Signature registered in IPFS', zkpHash: 'ZKP-fe23a9b93e82d83771', status: 'Verified' }
    ]);

    // 6. Agent Goals & Results Traceability State
    const [agentGoals, setAgentGoals] = useState<AgentGoal[]>([
        { id: 'GL-101', agentId: 'biollm', goal: 'Optimizar las capas de adaptación LoRA localizadas', progress: 85, status: 'In Progress', traceabilityHash: 'TRC-BIO-0092' },
        { id: 'GL-102', agentId: 'geoia', goal: 'Reducir el margen de estimación de profundidad de vetas a < 5cm', progress: 60, status: 'In Progress', traceabilityHash: 'TRC-GEO-1142' },
        { id: 'GL-103', agentId: 'lee', goal: 'Indexar matriz legal regulatoria DIAN 2026 (España/Colombia)', progress: 100, status: 'Completed', traceabilityHash: 'TRC-LEE-2901' },
        { id: 'GL-104', agentId: 'luminabot', goal: 'Establecer latencia de orden DeFi por debajo de 0.2ms', progress: 95, status: 'In Progress', traceabilityHash: 'TRC-BOT-7721' },
        { id: 'GL-105', agentId: 'sentinel', goal: 'Implementar simulación de ataque cripto post-cuántico', progress: 100, status: 'Completed', traceabilityHash: 'TRC-SEN-9908' },
        { id: 'GL-106', agentId: 'veritrust', goal: 'Integración fluida de credenciales verificables con IPFS', progress: 70, status: 'In Progress', traceabilityHash: 'TRC-VRT-5512' }
    ]);

    // Goal creation inputs
    const [newGoalText, setNewGoalText] = useState('');
    const [newGoalAgentId, setNewGoalAgentId] = useState('biollm');

    // 7. Trading Integration Action State
    const [tradeQty, setTradeQty] = useState('150');
    const [tradeLogs, setTradeLogs] = useState<string[]>([]);
    const [isTrading, setIsTrading] = useState(false);

    // AI Agents Specifications Metadata mapping
    const [agents, setAgents] = useState<Agent[]>([
        {
            id: 'biollm',
            name: 'BioLLM Hybrid Core',
            tag: 'BIO_CORE_01',
            role: 'Cómputo neuromórfico, bio-retroalimentación y telemetría de salud sin persistencia.',
            status: 'Operational',
            cpu: 34,
            memory: '1.2 GB',
            latency: '0.12ms',
            coherence: 99.92,
            inputTemplate: '{\n  "BioSignature_RAW": "string",\n  "frequency_Hz": number\n}',
            outputTemplate: '{\n  "Neuromorphic_Adaptation_Coherence": "percentage",\n  "bio_ZKP_hash": "hex_string",\n  "ephemeral_status": "active_mirror"\n}',
            color: 'from-emerald-500 to-teal-400',
            icon: BrainCircuit
        },
        {
            id: 'geoia',
            name: 'GEO IA Agent',
            tag: 'GEO_SPATIAL_02',
            role: 'Teledetección de alta fidelidad, mapeo de vetas de oro/bauxita e integración PostGIS.',
            status: 'Operational',
            cpu: 58,
            memory: '2.4 GB',
            latency: '0.35ms',
            coherence: 99.84,
            inputTemplate: '{\n  "Geospatial_Coords_WGS84": [lat, lng],\n  "sensor_resolution": "10cm_multispectral"\n}',
            outputTemplate: '{\n  "Mineral_Vein_Prediction_Probability": "percentage",\n  "depth_estimation_meters": "float",\n  "postgis_geom_geojson": "polygon"\n}',
            color: 'from-blue-500 to-sky-400',
            icon: Map
        },
        {
            id: 'lee',
            name: 'Lee AI Agent',
            tag: 'PREDICTIVE_LEE_03',
            role: 'Inteligencia de mercado, optimización de activos y cumplimiento fiscal tributario DIAN.',
            status: 'Operational',
            cpu: 42,
            memory: '1.8 GB',
            latency: '0.18ms',
            coherence: 99.89,
            inputTemplate: '{\n  "Financial_Ticker_LMNX": number,\n  "global_trade_news": "string"\n}',
            outputTemplate: '{\n  "Market_Movement_Probability": "percentage",\n  "sovereign_compliance_pass_status": boolean,\n  "dian_sync_status": "aligned"\n}',
            color: 'from-indigo-500 to-purple-400',
            icon: Scale
        },
        {
            id: 'luminabot',
            name: 'LuminaBot Trading',
            tag: 'DEFI_FAST_BOT_04',
            role: 'Ejecución DeFi ultrarrápida, sniping de memecoins y arbitraje de alta frecuencia.',
            status: 'Operational',
            cpu: 74,
            memory: '950 MB',
            latency: '0.04ms',
            coherence: 99.98,
            inputTemplate: '{\n  "Token_Contract_Address": "string",\n  "trade_quantity_USD": number,\n  "slippage_tolerance": number\n}',
            outputTemplate: '{\n  "Transaction_Slashed_DeFi_Receipt": "string",\n  "gas_gwei_saved": number,\n  "trade_execution_latency_ms": number\n}',
            color: 'from-amber-500 to-rose-400',
            icon: Cpu
        },
        {
            id: 'sentinel',
            name: 'Sentinel ADN',
            tag: 'AEGIS_GUARDIAN_05',
            role: 'Hacking ético, mitigación de conspiraciones, ZKP y defensa del "Yo" consciente.',
            status: 'Secured',
            cpu: 28,
            memory: '1.1 GB',
            latency: '0.08ms',
            coherence: 100.00,
            inputTemplate: '{\n  "Network_Traffic_Logs": "string",\n  "zkp_auth_state": "verified_token"\n}',
            outputTemplate: '{\n  "Threat_Anomalous_Probability": "percentage",\n  "security_AEGIS_matrix_coherence": "percentage",\n  "zero_trust_status": "enforced"\n}',
            color: 'from-emerald-600 to-emerald-400',
            icon: ShieldCheck
        },
        {
            id: 'veritrust',
            name: 'Veritrust Agent',
            tag: 'DID_GOVERNANCE_06',
            role: 'Gestión de acuerdos (NDA), credenciales verificables e inmutabilidad con IPFS.',
            status: 'Operational',
            cpu: 31,
            memory: '1.4 GB',
            latency: '0.22ms',
            coherence: 99.91,
            inputTemplate: '{\n  "Agreement_Text_UTF8": "string",\n  "client_identity_DID": "string"\n}',
            outputTemplate: '{\n  "Signed_NDA_CID_IPFS": "string",\n  "quantum_resistant_signature": "hex_string",\n  "sovereignty_veritrust_rating": "AAA"\n}',
            color: 'from-violet-500 to-indigo-400',
            icon: Lock
        }
    ]);

    // Live fluctuate agent metrics simulation
    useEffect(() => {
        const interval = setInterval(() => {
            setAgents(prev => prev.map(a => {
                if (a.status === 'Optimizing') return a;
                const cpuChange = (Math.random() - 0.5) * 6;
                const newCpu = Math.min(95, Math.max(10, Math.round(a.cpu + cpuChange)));
                const newCoherence = parseFloat(Math.min(100, Math.max(98.5, a.coherence + (Math.random() - 0.5) * 0.05)).toFixed(2));
                return {
                    ...a,
                    cpu: newCpu,
                    coherence: newCoherence
                };
            }));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    // 8. Run Orchestrator Optimization Routine
    const handleTriggerOptimization = () => {
        if (isOptimizing) return;
        setIsOptimizing(true);
        setOptimStep(1);
        
        setTerminalLogs(prev => [
            `[${new Date().toLocaleTimeString()}] [General Sync] Iniciando optimización de la orquesta de agentes...`,
            ...prev
        ]);

        setTimeout(() => {
            setOptimStep(2);
            // Fluctuating status simulation
            setAgents(prev => prev.map(a => ({ ...a, status: 'Optimizing' })));
            setTerminalLogs(prev => [
                `[${new Date().toLocaleTimeString()}] [LuminaX Nexus Core] Sincronizando capas gRPC e hilos concurrentes de Apache Kafka...`,
                `[${new Date().toLocaleTimeString()}] [Filtro de Frecuencia] Estabilizando resonancia para evitar cuellos de botella...`,
                ...prev
            ]);
        }, 1200);

        setTimeout(() => {
            setOptimStep(3);
            setTerminalLogs(prev => [
                `[${new Date().toLocaleTimeString()}] [Bio Core] Limpiando memorias intermedias y datos volátiles transitorios de usuarios...`,
                `[${new Date().toLocaleTimeString()}] [Ethical Mirror] Procesamiento efímero re-calibrado exitosamente para la Privacidad del Yo.`,
                ...prev
            ]);
        }, 2400);

        setTimeout(() => {
            setOptimStep(4);
            setAgents(prev => prev.map(a => ({ 
                ...a, 
                status: a.id === 'sentinel' ? 'Secured' : 'Operational',
                latency: (parseFloat(a.latency) * 0.85).toFixed(2) + 'ms' 
            })));
            setTerminalLogs(prev => [
                `[${new Date().toLocaleTimeString()}] [LuminaX Oracle Sentinel] Latencia global reducida en un 15%.`,
                `[${new Date().toLocaleTimeString()}] [AEGIS Matrix] Sincronía del Ledger Cuántico restablecida. Optimización Exitosa.`,
                ...prev
            ]);
            
            // Add block to Ledger
            const newBlock: LedgerBlock = {
                id: `LGR-00${ledgerFeed.length + 919}`,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                agentName: 'LuminaX Core',
                action: 'System orchestra optimized & bottleneck cleared',
                zkpHash: 'ZKP-opt' + Math.random().toString(16).substring(2, 12),
                status: 'Secured'
            };
            setLedgerFeed(prev => [newBlock, ...prev]);
            
            setIsOptimizing(false);
            setOptimStep(0);
        }, 3800);
    };

    // 9. Sandbox Input/Output processing simulation
    const handleRunSandbox = () => {
        if (!sandboxInput.trim()) return;
        setIsSandboxProcessing(true);
        setSandboxOutput('');

        setTimeout(() => {
            const selectedAgent = agents.find(a => a.id === selectedSandboxAgent);
            if (!selectedAgent) return;

            try {
                // Generate simulated output based on agent templates
                const parsedInput = JSON.parse(sandboxInput);
                const outputObj = JSON.parse(selectedAgent.outputTemplate);
                
                // Add real variable calculations
                if (outputObj.bio_ZKP_hash) outputObj.bio_ZKP_hash = 'ZKP-' + Math.random().toString(16).substring(2, 18);
                if (outputObj.Signed_NDA_CID_IPFS) outputObj.Signed_NDA_CID_IPFS = 'ipfs://Qm' + Math.random().toString(36).substring(2, 16).toUpperCase();
                if (outputObj.quantum_resistant_signature) outputObj.quantum_resistant_signature = 'SIG-' + Math.random().toString(16).substring(2, 14).toUpperCase();
                if (outputObj.depth_estimation_meters) outputObj.depth_estimation_meters = parseFloat((Math.random() * 45 + 5).toFixed(3));
                if (outputObj.trade_execution_latency_ms) outputObj.trade_execution_latency_ms = parseFloat((Math.random() * 0.1 + 0.02).toFixed(4));
                
                setSandboxOutput(JSON.stringify({
                    metadata: {
                        processed_by: selectedAgent.name,
                        orchestrator_version: "v3.1-Stable",
                        coherence_level: `${selectedAgent.coherence}%`,
                        frequency_filter: `${frequency}Hz`,
                        privacy_ethic_acting_as_mirror: isEthicalMirrorActive ? "Active" : "Bypassed"
                    },
                    input_validated: parsedInput,
                    output: outputObj
                }, null, 2));

                // Log trace to Ledger
                const newBlock: LedgerBlock = {
                    id: `LGR-00${ledgerFeed.length + 919}`,
                    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                    agentName: selectedAgent.name,
                    action: 'Sandbox simulation processed via ZKP Enclave',
                    zkpHash: 'ZKP-' + Math.random().toString(16).substring(2, 14),
                    status: 'Valid'
                };
                setLedgerFeed(prev => [newBlock, ...prev]);

            } catch (e: any) {
                setSandboxOutput(JSON.stringify({
                    error: "Input format parsing failed. Please verify raw JSON syntax.",
                    details: e.message
                }, null, 2));
            }
            setIsSandboxProcessing(false);
        }, 1200);
    };

    // Update sandbox input when selected agent changes
    const handleSandboxAgentChange = (id: string) => {
        setSelectedSandboxAgent(id);
        const selected = agents.find(a => a.id === id);
        if (selected) {
            setSandboxInput(selected.inputTemplate);
            setSandboxOutput('');
        }
    };

    // 10. Direct Trading Action Integration
    const handleTradeBuy = (e: React.FormEvent) => {
        e.preventDefault();
        const qty = parseFloat(tradeQty);
        if (isNaN(qty) || qty <= 0) {
            alert('Ingrese una cantidad válida.');
            return;
        }

        setIsTrading(true);
        setTradeLogs(prev => [
            `[${new Date().toLocaleTimeString()}] Sincronizando orden con Lee AI Agent...`,
            ...prev
        ]);

        setTimeout(() => {
            const currentPrice = luminaTradingPrice || 2.34;
            const totalCost = qty * currentPrice;

            setTradeLogs(prev => [
                `[${new Date().toLocaleTimeString()}] Verificando resiliencia en Quantum Ledger...`,
                `[${new Date().toLocaleTimeString()}] Transacción aprobada por Dra. Jhoana: Compra ${qty} LMNX a $${currentPrice.toFixed(4)} por token. Costo total: $${totalCost.toFixed(2)} USD.`,
                ...prev
            ]);

            // Add block to Ledger
            const newBlock: LedgerBlock = {
                id: `LGR-00${ledgerFeed.length + 919}`,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                agentName: 'LuminaBot Trading',
                action: `DeFi Trade Completed: BUY ${qty} LMNX at $${currentPrice.toFixed(4)}`,
                zkpHash: 'ZKP-tx' + Math.random().toString(16).substring(2, 12),
                status: 'Verified'
            };
            setLedgerFeed(prev => [newBlock, ...prev]);

            setIsTrading(false);
        }, 1000);
    };

    // 11. Add Agent Goal
    const handleAddGoal = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newGoalText.trim()) return;

        const selectedAgent = agents.find(a => a.id === newGoalAgentId);
        const newGoal: AgentGoal = {
            id: `GL-${agentGoals.length + 101}`,
            agentId: newGoalAgentId,
            goal: newGoalText,
            progress: 0,
            status: 'Pending',
            traceabilityHash: `TRC-${newGoalAgentId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`
        };

        setAgentGoals(prev => [...prev, newGoal]);
        
        // Add log block to Ledger
        const newBlock: LedgerBlock = {
            id: `LGR-00${ledgerFeed.length + 919}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            agentName: selectedAgent ? selectedAgent.name : 'Orchestrator',
            action: `Nuevo objetivo registrado: "${newGoalText}"`,
            zkpHash: 'ZKP-' + Math.random().toString(16).substring(2, 14),
            status: 'Valid'
        };
        setLedgerFeed(prev => [newBlock, ...prev]);

        setNewGoalText('');
    };

    // 12. Complete Goal Action
    const handleCompleteGoal = (id: string) => {
        setAgentGoals(prev => prev.map(g => {
            if (g.id === id) {
                const targetAgent = agents.find(a => a.id === g.agentId);
                // Log to ledger
                const newBlock: LedgerBlock = {
                    id: `LGR-00${ledgerFeed.length + 919}`,
                    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                    agentName: targetAgent ? targetAgent.name : 'Orchestrator',
                    action: `Objetivo "${g.goal}" Completado exitosamente y registrado en Ledger`,
                    zkpHash: 'ZKP-' + Math.random().toString(16).substring(2, 14),
                    status: 'Secured'
                };
                setLedgerFeed(prevFeed => [newBlock, ...prevFeed]);

                return { ...g, progress: 100, status: 'Completed' };
            }
            return g;
        }));
    };

    return (
        <div className="bg-[#05070e] border border-emerald-500/30 rounded-[2.5rem] p-6 lg:p-10 shadow-[0_0_80px_rgba(16,185,129,0.05)] relative overflow-hidden">
            {/* Ambient Background Lights */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.04),transparent_60%)] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.04),transparent_60%)] pointer-events-none" />

            {/* Platform Branding Header */}
            <div className="relative z-10 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 pb-8 border-b border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-2.5">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-emerald-400 font-black">
                            LuminaX Quantum Agent Orchestration Platform
                        </span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mt-2 leading-[1.1]">
                        Orquestador de Agentes Inteligentes
                    </h2>
                    <p className="text-[10px] text-slate-400 uppercase tracking-[0.35em] font-mono mt-1 italic">
                        Privacidad Ética • Eficiencia Ultrarrápida • Synapse Infinix Quantum AEGIS Matrix
                    </p>
                </div>

                {/* Platform Sincronización Manual trigger */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleTriggerOptimization}
                        disabled={isOptimizing}
                        className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-40 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${isOptimizing ? 'animate-spin' : ''}`} />
                        {isOptimizing ? 'Sincronizando...' : 'Optimizar la Orquesta'}
                    </button>
                </div>
            </div>

            {/* Quick Summary Oracle Sentinel Telemetry */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 border border-white/5 p-4 rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Latencia de Sincronía</p>
                    <p className="text-2xl font-black text-white tracking-tighter mt-1">0.15 ms</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[9px] text-emerald-400 font-mono">
                        <Activity className="w-3 h-3 animate-pulse" /> Ultrarrápida OK
                    </div>
                </div>
                <div className="bg-white/5 border border-white/5 p-4 rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Coherencia Promedio</p>
                    <p className="text-2xl font-black text-emerald-400 tracking-tighter mt-1">99.92 %</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[9px] text-emerald-400 font-mono">
                        <CheckCircle2 className="w-3 h-3" /> Máxima Alineación
                    </div>
                </div>
                <div className="bg-white/5 border border-white/5 p-4 rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Seguridad AEGIS</p>
                    <p className="text-2xl font-black text-white tracking-tighter mt-1">Habilitada</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[9px] text-emerald-400 font-mono">
                        <ShieldCheck className="w-3 h-3" /> Post-Quantum Active
                    </div>
                </div>
                <div className="bg-white/5 border border-white/5 p-4 rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Datos Procesados</p>
                    <p className="text-2xl font-black text-white tracking-tighter mt-1">Efímeros</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[9px] text-purple-400 font-mono">
                        <Waves className="w-3 h-3" /> Acting as a Mirror
                    </div>
                </div>
            </div>

            {/* Ethic Privacy & Frequency Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 bg-white/5 border border-white/5 p-6 rounded-[2rem]">
                {/* Solfeggio Filter */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5">
                            <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Filtro de Frecuencia
                        </span>
                        <span className="text-emerald-400 font-mono">{frequency} Hz</span>
                    </div>
                    <input 
                        type="range" 
                        min="396" 
                        max="963" 
                        value={frequency}
                        onChange={(e) => setFrequency(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-emerald-500"
                    />
                    <p className="text-[8.5px] text-slate-500 leading-normal">
                        Control granular del flujo de metadatos técnicos. Permite limpiar y calibrar el canal cuántico.
                    </p>
                </div>

                {/* Mirror Toggles */}
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-white/5 h-full">
                    <div>
                        <p className="text-[10px] font-black text-white uppercase flex items-center gap-1.5">
                            <Scale className="w-3.5 h-3.5 text-indigo-400" /> Espejo Ético
                        </p>
                        <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-1">Datos temporales sin persistencia</p>
                    </div>
                    <button 
                        onClick={() => setIsEthicalMirrorActive(!isEthicalMirrorActive)}
                        className={`w-11 h-6 rounded-full transition-all flex items-center px-1 shrink-0 ${isEthicalMirrorActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-sm ${isEthicalMirrorActive ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-white/5 h-full">
                    <div>
                        <p className="text-[10px] font-black text-white uppercase flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-emerald-400" /> Privacidad del Yo
                        </p>
                        <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-1">Ecos de pensamiento transitorios</p>
                    </div>
                    <button 
                        onClick={() => setIsYoPrivacyActive(!isYoPrivacyActive)}
                        className={`w-11 h-6 rounded-full transition-all flex items-center px-1 shrink-0 ${isYoPrivacyActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-sm ${isYoPrivacyActive ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-4">
                <button
                    onClick={() => setActiveSection('orchestra')}
                    className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        activeSection === 'orchestra'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                >
                    <Network className="w-3.5 h-3.5" />
                    Orquesta de Agentes
                </button>
                <button
                    onClick={() => setActiveSection('io-templates')}
                    className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        activeSection === 'io-templates'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                >
                    <FileText className="w-3.5 h-3.5" />
                    Plantillas I/O
                </button>
                <button
                    onClick={() => setActiveSection('goals')}
                    className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        activeSection === 'goals'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Objetivos & Resultados
                </button>
                <button
                    onClick={() => setActiveSection('ledger')}
                    className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        activeSection === 'ledger'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                >
                    <Database className="w-3.5 h-3.5" />
                    Ledger & Auditoría
                </button>
            </div>

            {/* TAB CONTENTS */}
            <AnimatePresence mode="wait">
                {/* --- TAB 1: ORCHESTRA VIEW --- */}
                {activeSection === 'orchestra' && (
                    <motion.div 
                        key="orchestra-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        {/* Live Optimization Progress Overlay */}
                        {isOptimizing && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-emerald-950/20 border border-emerald-500/30 p-6 rounded-3xl"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 animate-pulse">
                                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Optimizando Hilos de Ejecución Concurrente...
                                    </span>
                                    <span className="text-[10px] font-mono text-emerald-400 font-bold">{optimStep * 25}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                                    <motion.div 
                                        className="h-full bg-emerald-500" 
                                        animate={{ width: `${optimStep * 25}%` }}
                                        transition={{ duration: 0.6 }}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* Agents Grid List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {agents.map((agent) => {
                                const AgentIcon = agent.icon;
                                return (
                                    <div 
                                        key={agent.id}
                                        className="bg-white/5 border border-white/5 p-6 rounded-[2rem] relative overflow-hidden group hover:border-emerald-500/20 transition-all duration-300"
                                    >
                                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${agent.color} opacity-0.03 blur-[50px] group-hover:opacity-10 transition-opacity`} />
                                        
                                        <div className="flex items-center justify-between mb-4 relative z-10">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 bg-gradient-to-br ${agent.color} bg-opacity-10 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform`}>
                                                    <AgentIcon className="w-5 h-5 text-white" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-white group-hover:text-emerald-400 transition-colors uppercase leading-tight">
                                                        {agent.name}
                                                    </h4>
                                                    <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">{agent.tag}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <span className={`w-1.5 h-1.5 rounded-full ${agent.status === 'Secured' ? 'bg-emerald-400' : 'bg-emerald-500'} animate-pulse`} />
                                                <span className="text-[8px] font-mono uppercase tracking-widest text-emerald-400 font-bold">{agent.status}</span>
                                            </div>
                                        </div>

                                        <p className="text-xs text-slate-400 leading-normal mb-6 min-h-[48px]">
                                            {agent.role}
                                        </p>

                                        {/* Telemetry sub-metrics */}
                                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 text-[9px] font-mono">
                                            <div>
                                                <span className="text-slate-500 block uppercase tracking-wider">Carga CPU</span>
                                                <span className="text-white font-bold block mt-0.5">{agent.cpu}%</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-500 block uppercase tracking-wider">Memoria</span>
                                                <span className="text-white font-bold block mt-0.5">{agent.memory}</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-500 block uppercase tracking-wider">Latencia</span>
                                                <span className="text-emerald-400 font-bold block mt-0.5">{agent.latency}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Interactive Section Panel: Live Terminal Logs */}
                        <div className="bg-black/40 border border-white/5 p-6 rounded-[2rem] font-mono relative overflow-hidden">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <Terminal className="w-4 h-4 text-emerald-400" /> Registro de Procesamiento Concurrente
                                </span>
                                <span className="text-[8px] text-emerald-500 animate-pulse">LuminaX Sentinel Active</span>
                            </div>
                            <div className="space-y-2 text-[10.5px] leading-relaxed max-h-[150px] overflow-y-auto text-emerald-400/90 custom-scrollbar">
                                {terminalLogs.map((log, i) => (
                                    <div key={i} className="flex gap-2 border-l border-emerald-500/10 pl-3">
                                        <span className="text-emerald-500/40 select-none">❯</span>
                                        <span>{log}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interactive Integration: Live Luminaofsol Trading */}
                        <div className="bg-gradient-to-r from-emerald-950/10 to-indigo-950/10 border border-emerald-500/20 p-6 lg:p-8 rounded-[2rem] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-8 space-y-4">
                                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                                    <span className="text-[8.5px] font-black text-emerald-400 uppercase tracking-widest">Trading Integrado en Tiempo Real</span>
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">
                                    Inyección de Ordenes desde la Orquesta de Agentes
                                </h3>
                                <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
                                    El agente **LuminaBot** ejecuta micro-operaciones automatizadas coordinadas con la telemetría de **GEO IA** y las sugerencias regulatorias de **Lee AI**. El capital inyectado y los retornos se registran de forma inmutable.
                                </p>
                                <div className="flex flex-wrap gap-6 text-[10px] font-mono uppercase">
                                    <div>
                                        <span className="text-slate-500">Precio LMNX</span>
                                        <p className="text-lg font-black text-white mt-1">${(luminaTradingPrice || 2.34).toFixed(4)} USD</p>
                                    </div>
                                    <div>
                                        <span className="text-slate-500">Liquidez de Red</span>
                                        <p className="text-lg font-black text-emerald-400 mt-1">Soberana (ZKP)</p>
                                    </div>
                                    <div>
                                        <span className="text-slate-500">Gas en Ethereum</span>
                                        <p className="text-lg font-black text-white mt-1">14 Gwei (Mitigado)</p>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-4 bg-black/40 border border-white/5 p-6 rounded-3xl space-y-4">
                                <form onSubmit={handleTradeBuy} className="space-y-4">
                                    <div>
                                        <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">Cantidad LMNX a Adquirir</label>
                                        <div className="relative">
                                            <input 
                                                type="number" 
                                                value={tradeQty}
                                                onChange={(e) => setTradeQty(e.target.value)}
                                                className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                                                placeholder="100"
                                            />
                                            <span className="absolute right-3 top-2.5 text-[9px] font-mono text-slate-500 uppercase">LMNX</span>
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isTrading}
                                        className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)] flex items-center justify-center gap-2"
                                    >
                                        {isTrading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                                        Ejecutar Orden Sincronizada
                                    </button>
                                </form>
                                <AnimatePresence>
                                    {tradeLogs.length > 0 && (
                                        <motion.div 
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="pt-4 border-t border-white/5 space-y-1.5 max-h-[100px] overflow-y-auto text-[8.5px] font-mono text-emerald-300 custom-scrollbar"
                                        >
                                            {tradeLogs.map((log, index) => (
                                                <p key={index} className="leading-normal">{log}</p>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* --- TAB 2: STANDARDIZED INPUT/OUTPUT TEMPLATES PLAYGROUND --- */}
                {activeSection === 'io-templates' && (
                    <motion.div 
                        key="io-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        <div className="bg-white/5 border border-white/5 p-6 rounded-[2rem]">
                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                                Arena de Prueba de Mensajería gRPC / Kafka
                            </h3>
                            <p className="text-xs text-slate-400 mb-6 max-w-2xl leading-relaxed">
                                Cada agente de IA en la orquesta opera bajo contratos de entrada/salida estables y estrictos, garantizando la eliminación de ambigüedades en la comunicación inter-servicios.
                            </p>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Selector & Inputs */}
                                <div className="lg:col-span-4 space-y-6">
                                    <div>
                                        <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2">Seleccionar Agente de IA</label>
                                        <div className="flex flex-col gap-2">
                                            {agents.map((a) => (
                                                <button
                                                    key={a.id}
                                                    onClick={() => handleSandboxAgentChange(a.id)}
                                                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                                                        selectedSandboxAgent === a.id
                                                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                                            : 'bg-[#090b14] text-slate-400 border-white/5 hover:bg-white/5 hover:text-white'
                                                    }`}
                                                >
                                                    <p className="text-xs font-black uppercase tracking-tight">{a.name}</p>
                                                    <span className="text-[8px] font-mono text-slate-500 uppercase block tracking-wider mt-0.5">{a.tag}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Interactive Editor and Sandbox Result */}
                                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Input JSON Template Editor */}
                                    <div className="flex flex-col h-full">
                                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 flex items-center justify-between">
                                            <span>Contrato de Entrada (Input JSON)</span>
                                            <span className="text-emerald-500 text-[8px] font-black uppercase">Esquema Requerido</span>
                                        </span>
                                        <div className="flex-1 min-h-[220px] bg-slate-950 border border-white/10 rounded-2xl p-4 font-mono text-xs text-emerald-400 focus-within:border-emerald-500/50 flex flex-col justify-between">
                                            <textarea 
                                                value={sandboxInput}
                                                onChange={(e) => setSandboxInput(e.target.value)}
                                                className="w-full bg-transparent border-none outline-none resize-none h-full focus:ring-0 custom-scrollbar"
                                                spellCheck="false"
                                            />
                                            <button
                                                onClick={handleRunSandbox}
                                                disabled={isSandboxProcessing}
                                                className="mt-4 py-2 bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-slate-900 hover:border-emerald-500 text-slate-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 self-end shrink-0"
                                            >
                                                {isSandboxProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                                                Procesar Sandbox (ZKP)
                                            </button>
                                        </div>
                                    </div>

                                    {/* Output JSON Response */}
                                    <div className="flex flex-col h-full">
                                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 flex items-center justify-between">
                                            <span>Eco Procesado (Output Result)</span>
                                            <span className="text-indigo-400 text-[8px] font-black uppercase">Efímero s/ Guardado</span>
                                        </span>
                                        <div className="flex-1 min-h-[220px] bg-slate-950 border border-white/10 rounded-2xl p-4 font-mono text-xs text-slate-400 overflow-auto custom-scrollbar">
                                            {sandboxOutput ? (
                                                <pre className="text-[10px] leading-relaxed text-indigo-300 whitespace-pre-wrap">{sandboxOutput}</pre>
                                            ) : (
                                                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                                                    <BracesFallback />
                                                    <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest">Esperando ejecución del sandbox...</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* --- TAB 3: DEVELOPMENT GOALS & RESULTS TRACEABILITY --- */}
                {activeSection === 'goals' && (
                    <motion.div 
                        key="goals-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        {/* Goals Progress Grid */}
                        <div className="bg-white/5 border border-white/5 p-6 lg:p-8 rounded-[2rem]">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">
                                        Gestión de Objetivos & Trazabilidad Completa
                                    </h3>
                                    <p className="text-xs text-slate-400 mt-1 max-w-xl">
                                        Asigne, supervise y certifique los objetivos de desarrollo de cada componente inteligente del ecosistema con hash de inmutabilidad en el Quantum Ledger.
                                    </p>
                                </div>
                                
                                {/* Add Goal Quick Form */}
                                <form onSubmit={handleAddGoal} className="flex flex-wrap items-center gap-3 bg-black/40 border border-white/5 p-3 rounded-2xl w-full md:w-auto">
                                    <select 
                                        value={newGoalAgentId}
                                        onChange={(e) => setNewGoalAgentId(e.target.value)}
                                        className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-[10px] text-white focus:outline-none uppercase font-mono"
                                    >
                                        {agents.map(a => (
                                            <option key={a.id} value={a.id}>{a.name}</option>
                                        ))}
                                    </select>
                                    <input 
                                        type="text" 
                                        value={newGoalText}
                                        onChange={(e) => setNewGoalText(e.target.value)}
                                        className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-[10px] text-white focus:outline-none placeholder:text-slate-600 font-mono w-48"
                                        placeholder="Nuevo objetivo técnico..."
                                    />
                                    <button 
                                        type="submit"
                                        className="p-2 bg-emerald-500 text-slate-900 rounded-xl hover:bg-emerald-400 transition-colors"
                                        title="Registrar Objetivo"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>

                            {/* Goals Table */}
                            <div className="overflow-x-auto rounded-2xl border border-white/5">
                                <table className="w-full text-left text-xs text-slate-300">
                                    <thead className="bg-[#090b14] text-[9px] font-mono uppercase text-slate-500 tracking-wider">
                                        <tr>
                                            <th className="p-4">ID Objetivo</th>
                                            <th className="p-4">Agente Responsable</th>
                                            <th className="p-4">Objetivo Técnico de Desarrollo</th>
                                            <th className="p-4">Progreso / Estado</th>
                                            <th className="p-4">Hash Trazabilidad</th>
                                            <th className="p-4 text-right">Acción</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 bg-[#05070e]/50">
                                        {agentGoals.map((goal) => {
                                            const agentObj = agents.find(a => a.id === goal.agentId);
                                            return (
                                                <tr key={goal.id} className="hover:bg-white/[0.02] transition-colors">
                                                    <td className="p-4 font-mono text-[10px] text-slate-500 font-bold">{goal.id}</td>
                                                    <td className="p-4 uppercase font-bold text-white">
                                                        {agentObj ? agentObj.name : 'Unknown Agent'}
                                                    </td>
                                                    <td className="p-4 text-slate-300 font-medium">
                                                        {goal.goal}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden shrink-0">
                                                                <div 
                                                                    className="h-full bg-emerald-500" 
                                                                    style={{ width: `${goal.progress}%` }}
                                                                />
                                                            </div>
                                                            <span className="font-mono text-[9px] font-bold text-white">{goal.progress}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 font-mono text-[9px] text-emerald-500/80 italic">{goal.traceabilityHash}</td>
                                                    <td className="p-4 text-right">
                                                        {goal.status !== 'Completed' ? (
                                                            <button
                                                                onClick={() => handleCompleteGoal(goal.id)}
                                                                className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-900 border border-emerald-500/20 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all"
                                                            >
                                                                Certificar
                                                            </button>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 text-[8.5px] text-emerald-400 font-mono font-black uppercase tracking-widest bg-emerald-500/5 px-2.5 py-1 rounded-full border border-emerald-500/20">
                                                                <CheckCircle2 className="w-3 h-3" /> Aprobado
                                                            </span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* --- TAB 4: IMMUTABLE QUANTUM LEDGER & ZKP AUDIT --- */}
                {activeSection === 'ledger' && (
                    <motion.div 
                        key="ledger-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        <div className="bg-white/5 border border-white/5 p-6 lg:p-8 rounded-[2rem]">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">
                                        Ledger de Orquestación Cuántica
                                    </h3>
                                    <p className="text-xs text-slate-400 mt-1 max-w-xl">
                                        Registro criptográfico post-cuántico inmutable de auditoría para todas las acciones y validaciones de la orquesta de agentes inteligentes en tiempo real.
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 text-[9px] font-mono uppercase bg-emerald-500/5 border border-emerald-500/20 px-3.5 py-2 rounded-2xl text-emerald-400 font-bold tracking-widest">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Resistencia Cuántica Activa
                                </div>
                            </div>

                            {/* Blocks Log Feed */}
                            <div className="space-y-4">
                                {ledgerFeed.map((block) => (
                                    <div 
                                        key={block.id}
                                        className="bg-[#090b14] border border-white/5 p-5 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-[#0c0e1a] transition-all"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[9px] font-mono text-slate-500">{block.timestamp}</span>
                                                    <span className="text-[10px] font-bold text-white uppercase">{block.agentName}</span>
                                                </div>
                                                <p className="text-xs text-slate-300 font-medium mt-1 uppercase tracking-tight">
                                                    {block.action}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-4 text-right md:justify-end">
                                            <div>
                                                <span className="text-[9px] font-mono text-emerald-500 block">{block.zkpHash}</span>
                                                <span className="text-[8px] text-slate-500 font-mono uppercase tracking-widest block mt-0.5">ZKP VALIDATED</span>
                                            </div>
                                            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8.5px] font-black uppercase tracking-widest rounded-full">
                                                {block.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Subtle vector design helper
const BracesFallback = () => (
    <svg className="w-12 h-12 text-slate-700 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

export default LuminaXAgentOrchestra;
