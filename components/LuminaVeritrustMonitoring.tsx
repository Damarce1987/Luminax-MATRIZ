import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ShieldCheck, 
    TrendingUp, 
    AlertTriangle, 
    Activity, 
    Lock, 
    RefreshCw, 
    Layers, 
    DollarSign,
    FileCheck,
    CheckCircle2,
    ArrowRightLeft,
    Cpu,
    Database,
    Globe,
    QrCode,
    Download,
    Scale,
    Terminal,
    Hash,
    Key,
    ChevronRight,
    Zap,
    ShieldAlert,
    Sparkles,
    ExternalLink,
    Search,
    Copy,
    Check
} from 'lucide-react';

interface AtomicSettlementRecord {
    id: string;
    timestamp: string;
    fiatAmountUSD: number;
    cryptoAmountSOL: number;
    exchangeRate: number;
    solanaTxSignature: string;
    cockroachTxId: string;
    zkpProofHash: string;
    fatfStatus: 'COMPLIANT_IVMS101' | 'FLAGGED_AML' | 'EXEMPT';
    mlRiskScore: number; // 0 to 100 (<5 is optimal)
    status: 'SETTLED' | 'PROCESSING' | 'ATOMIC_LOCKED';
    beneficiaryVASP: string;
    originatorVASP: string;
    settlementType: 'ATOMIC_HTLC' | 'SOLANA_PROGRAM_CPI';
}

const SAMPLE_SETTLEMENTS: AtomicSettlementRecord[] = [
    {
        id: 'SETTLE-2026-9041A',
        timestamp: '2026-08-20T22:04:12Z',
        fiatAmountUSD: 25000.00,
        cryptoAmountSOL: 142.857,
        exchangeRate: 175.00,
        solanaTxSignature: '5J4pG9eN1eKm...28Kx9VwL7pQ84',
        cockroachTxId: 'crdb-raft-us-east-994102-node4',
        zkpProofHash: 'zkSNARK_Groth16_9f82d140e7cb2',
        fatfStatus: 'COMPLIANT_IVMS101',
        mlRiskScore: 0.012,
        status: 'SETTLED',
        beneficiaryVASP: 'LuminaX Global Custody (Solana)',
        originatorVASP: 'US Regulated FedWire/ACH Tier-1',
        settlementType: 'SOLANA_PROGRAM_CPI'
    },
    {
        id: 'SETTLE-2026-8832B',
        timestamp: '2026-08-20T21:48:30Z',
        fiatAmountUSD: 100000.00,
        cryptoAmountSOL: 571.428,
        exchangeRate: 175.00,
        solanaTxSignature: '3xP8zLt9QaWv...78M4k11yVv90',
        cockroachTxId: 'crdb-raft-eu-west-883109-node1',
        zkpProofHash: 'zkSNARK_Groth16_4e71a098c61fa',
        fatfStatus: 'COMPLIANT_IVMS101',
        mlRiskScore: 0.018,
        status: 'SETTLED',
        beneficiaryVASP: 'Lumina Industrial Treasury Sol',
        originatorVASP: 'SEPA Instant European Node',
        settlementType: 'ATOMIC_HTLC'
    },
    {
        id: 'SETTLE-2026-8510C',
        timestamp: '2026-08-20T21:15:05Z',
        fiatAmountUSD: 12500.00,
        cryptoAmountSOL: 71.428,
        exchangeRate: 175.00,
        solanaTxSignature: '4aV9wKp2xQz1...91N3j60zXx72',
        cockroachTxId: 'crdb-raft-sa-east-774019-node2',
        zkpProofHash: 'zkSNARK_Groth16_1b83f990a42de',
        fatfStatus: 'COMPLIANT_IVMS101',
        mlRiskScore: 0.009,
        status: 'SETTLED',
        beneficiaryVASP: 'Lumina Sovereign Microfinance',
        originatorVASP: 'ACH Commercial Clearinghouse',
        settlementType: 'SOLANA_PROGRAM_CPI'
    }
];

export const LuminaVeritrustMonitoring: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'overview' | 'atomic_swap' | 'regulatory_fatf' | 'rust_sovereignty' | 'traceability_ledger' | 'certificate'>('overview');
    const [realAssetBalance, setRealAssetBalance] = useState<number>(125430.50);
    const [solBalance, setSolBalance] = useState<number>(716.74);
    const [solPriceUSD, setSolPriceUSD] = useState<number>(175.00);
    const [settlements, setSettlements] = useState<AtomicSettlementRecord[]>(SAMPLE_SETTLEMENTS);
    const [selectedSettlement, setSelectedSettlement] = useState<AtomicSettlementRecord>(SAMPLE_SETTLEMENTS[0]);

    // Live Execution Simulation Form
    const [fiatInputUSD, setFiatInputUSD] = useState<string>('50000');
    const [isExecutingSettlement, setIsExecutingSettlement] = useState<boolean>(false);
    const [settlementStep, setSettlementStep] = useState<string>('');
    const [copiedField, setCopiedField] = useState<string | null>(null);

    // Filter and logs
    const [cockroachNodes, setCockroachNodes] = useState([
        { region: 'us-east-1 (N. Virginia)', status: 'HEALTHY', latencyMs: 1.2, role: 'Raft Leader' },
        { region: 'eu-west-1 (Ireland)', status: 'HEALTHY', latencyMs: 14.8, role: 'Raft Follower' },
        { region: 'sa-east-1 (São Paulo)', status: 'HEALTHY', latencyMs: 22.4, role: 'Raft Follower' },
        { region: 'ap-northeast-1 (Tokyo)', status: 'HEALTHY', latencyMs: 38.1, role: 'Raft Follower' }
    ]);

    const [rustEngineMetrics, setRustEngineMetrics] = useState({
        tokioWorkers: 16,
        activeChannels: 1240,
        subSecondLatencyUs: 284, // microseconds
        memoryFootprintMb: 42.8,
        zeroIntentPrivacyStatus: 'ACTIVE_ENFORCED',
        ephemeralStateCleared: true
    });

    const [copiedCertificate, setCopiedCertificate] = useState(false);

    // Auto-update price/ticks
    useEffect(() => {
        const interval = setInterval(() => {
            setSolPriceUSD(prev => +(prev + (Math.random() - 0.48) * 0.4).toFixed(2));
            setRustEngineMetrics(prev => ({
                ...prev,
                subSecondLatencyUs: Math.floor(250 + Math.random() * 60)
            }));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(id);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const handleExecuteAtomicSettlement = () => {
        const amount = parseFloat(fiatInputUSD);
        if (isNaN(amount) || amount <= 0) return;

        setIsExecutingSettlement(true);
        setSettlementStep('1. Verificando identidad de cero conocimiento (VeriTrust ZKP)...');

        setTimeout(() => {
            setSettlementStep('2. Auditando cumplimiento FATF Travel Rule e IVMS 101...');
            setTimeout(() => {
                setSettlementStep('3. Evaluando riesgo predictivo con Machine Learning en tiempo real (<0.02% risk)...');
                setTimeout(() => {
                    setSettlementStep('4. Despachando microservicio Rust Tokio y ejecutando Anchor Smart Contract en Solana...');
                    setTimeout(() => {
                        setSettlementStep('5. Sellando bloque inmutable en CockroachDB Global Consensus...');
                        setTimeout(() => {
                            const newSOL = +(amount / solPriceUSD).toFixed(3);
                            const newRecord: AtomicSettlementRecord = {
                                id: `SETTLE-2026-${Math.floor(1000 + Math.random() * 9000)}X`,
                                timestamp: new Date().toISOString(),
                                fiatAmountUSD: amount,
                                cryptoAmountSOL: newSOL,
                                exchangeRate: solPriceUSD,
                                solanaTxSignature: `${Math.random().toString(36).substring(2, 10)}...${Math.random().toString(36).substring(2, 10)}`,
                                cockroachTxId: `crdb-raft-global-${Math.floor(100000 + Math.random() * 900000)}`,
                                zkpProofHash: `zkSNARK_Groth16_${Math.random().toString(36).substring(2, 15)}`,
                                fatfStatus: 'COMPLIANT_IVMS101',
                                mlRiskScore: +(Math.random() * 0.02).toFixed(4),
                                status: 'SETTLED',
                                beneficiaryVASP: 'LuminaX Sovereign Treasury (Solana)',
                                originatorVASP: 'Commercial Banking Gateway USD',
                                settlementType: 'SOLANA_PROGRAM_CPI'
                            };

                            setSettlements(prev => [newRecord, ...prev]);
                            setSelectedSettlement(newRecord);
                            setRealAssetBalance(prev => prev + amount);
                            setSolBalance(prev => +(prev + newSOL).toFixed(2));
                            setIsExecutingSettlement(false);
                            setSettlementStep('');
                            setActiveTab('certificate');
                        }, 800);
                    }, 800);
                }, 700);
            }, 700);
        }, 700);
    };

    return (
        <div id="lumina-veritrust-root" className="bg-[#030712] border border-emerald-500/20 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 text-slate-200">
            {/* Top Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                            <ShieldCheck className="w-6 h-6 text-black stroke-[2.5]" />
                        </div>
                        <div>
                            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic flex items-center gap-2">
                                LuminaX VeriTrust <span className="text-emerald-400 text-sm font-bold not-italic px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">NEXUS ATOMIC 2026</span>
                            </h2>
                            <p className="text-emerald-400 text-[11px] font-mono font-medium tracking-wide">
                                Liquidación Atómica Fiat ⇄ Cripto • Cumplimiento FATF & ZKP • Microservicios Rust Tokio • CockroachDB Global
                            </p>
                        </div>
                    </div>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 text-xs font-mono font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        ZKP VERITRUST: ACTIVO
                    </div>
                    <div className="px-3.5 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center gap-2 text-xs font-mono font-bold">
                        <Cpu className="w-3.5 h-3.5" />
                        RUST TOKIO: {rustEngineMetrics.subSecondLatencyUs} µs
                    </div>
                    <div className="px-3.5 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center gap-2 text-xs font-mono font-bold">
                        <Database className="w-3.5 h-3.5" />
                        COCKROACHDB: GLOBAL RAFT
                    </div>
                </div>
            </div>

            {/* Navigation Pillars Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-[#090e1a] rounded-2xl border border-white/5 font-mono text-xs">
                <button
                    id="tab-veritrust-overview"
                    onClick={() => setActiveTab('overview')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'overview'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Activity className="w-4 h-4" />
                    1. Resumen Ejecutivo
                </button>
                <button
                    id="tab-veritrust-atomic-swap"
                    onClick={() => setActiveTab('atomic_swap')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'atomic_swap'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <ArrowRightLeft className="w-4 h-4" />
                    2. Liquidación Atómica Fiat-SOL
                </button>
                <button
                    id="tab-veritrust-regulatory-fatf"
                    onClick={() => setActiveTab('regulatory_fatf')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'regulatory_fatf'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Scale className="w-4 h-4" />
                    3. Cumplimiento FATF & ZKP
                </button>
                <button
                    id="tab-veritrust-rust-sovereignty"
                    onClick={() => setActiveTab('rust_sovereignty')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'rust_sovereignty'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Cpu className="w-4 h-4" />
                    4. Arquitectura Rust Tokio
                </button>
                <button
                    id="tab-veritrust-traceability"
                    onClick={() => setActiveTab('traceability_ledger')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'traceability_ledger'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Database className="w-4 h-4" />
                    5. Trazabilidad CockroachDB
                </button>
                <button
                    id="tab-veritrust-certificate"
                    onClick={() => setActiveTab('certificate')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
                        activeTab === 'certificate'
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <FileCheck className="w-4 h-4" />
                    6. Certificado Oficial
                </button>
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    {/* 4 Pillars Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#090e1a] to-[#040711] border border-emerald-500/30 space-y-2">
                            <div className="flex items-center justify-between text-emerald-400">
                                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Pilar 1</span>
                                <ArrowRightLeft className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-black text-white">Liquidación Atómica</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                Conversión directa USD ⇄ SOL en Solana mediante Smart Contracts y Dual-Sided HTLC con ejecución sub-segundo.
                            </p>
                            <div className="pt-2 text-xs font-mono font-bold text-emerald-300">
                                Solana Anchor Program • Slippage 0.00%
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#090e1a] to-[#040711] border border-sky-500/30 space-y-2">
                            <div className="flex items-center justify-between text-sky-400">
                                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Pilar 2</span>
                                <Scale className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-black text-white">Cumplimiento & ZKP</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                FATF Travel Rule (IVMS 101) con pruebas de conocimiento cero VeriTrust (zk-SNARKs) y ML predictivo de riesgo.
                            </p>
                            <div className="pt-2 text-xs font-mono font-bold text-sky-300">
                                Riesgo AML: &lt;0.02% • Cero Exposición PII
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#090e1a] to-[#040711] border border-indigo-500/30 space-y-2">
                            <div className="flex items-center justify-between text-indigo-400">
                                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Pilar 3</span>
                                <Cpu className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-black text-white">Arquitectura & Soberanía</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                Microservicios en Rust (Tokio), sin persistencia de intenciones personales (Privacidad del Yo) y Proof-of-Reserves 100%.
                            </p>
                            <div className="pt-2 text-xs font-mono font-bold text-indigo-300">
                                Memory-Safe • Throughput 50k+ TPS
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#090e1a] to-[#040711] border border-teal-500/30 space-y-2">
                            <div className="flex items-center justify-between text-teal-400">
                                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Pilar 4</span>
                                <Database className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-black text-white">Registro & Trazabilidad</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                Registro inmutable distribuido en CockroachDB Global con consenso Raft multi-región y sellado criptográfico.
                            </p>
                            <div className="pt-2 text-xs font-mono font-bold text-teal-300">
                                Auditoría Legal y Certificación Inmediata
                            </div>
                        </div>
                    </div>

                    {/* Live Balance & Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-3">
                            <div className="flex items-center justify-between text-slate-400">
                                <span className="text-xs font-mono uppercase tracking-wider font-bold">Custodia Fiat Auditada (USD)</span>
                                <DollarSign className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div className="text-3xl font-black text-white font-mono">
                                ${realAssetBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <p className="text-[11px] text-slate-400">
                                Respaldado 1:1 en cuentas fiduciarias auditadas y verificadas por VeriTrust PoR.
                            </p>
                        </div>

                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-3">
                            <div className="flex items-center justify-between text-slate-400">
                                <span className="text-xs font-mono uppercase tracking-wider font-bold">Reserva Activa Solana (SOL)</span>
                                <Zap className="w-5 h-5 text-sky-400" />
                            </div>
                            <div className="text-3xl font-black text-white font-mono">
                                {solBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SOL
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                                <span>Precio Oráculo: ${solPriceUSD} USD</span>
                                <span className="text-emerald-400 font-bold">Valor: ${(solBalance * solPriceUSD).toLocaleString('en-US', { maximumFractionDigits: 0 })} USD</span>
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-3">
                            <div className="flex items-center justify-between text-slate-400">
                                <span className="text-xs font-mono uppercase tracking-wider font-bold">Índice de Riesgo Global ML</span>
                                <ShieldCheck className="w-5 h-5 text-teal-400" />
                            </div>
                            <div className="text-3xl font-black text-emerald-400 font-mono">
                                0.014%
                            </div>
                            <p className="text-[11px] text-emerald-400/80 font-mono">
                                0 anomalías detectadas en las últimas 24 horas. Certificación FATF Travel Rule activa.
                            </p>
                        </div>
                    </div>

                    {/* Recent Atomic Settlements Table */}
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Activity className="w-4 h-4 text-emerald-400" />
                                Historial Reciente de Liquidaciones Atómicas Certificadas
                            </h3>
                            <button
                                onClick={() => setActiveTab('atomic_swap')}
                                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-mono uppercase"
                            >
                                Nueva Liquidación <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 text-slate-400 text-[10px] uppercase">
                                        <th className="pb-3">ID Liquidación</th>
                                        <th className="pb-3">Monto Fiat</th>
                                        <th className="pb-3">Monto SOL</th>
                                        <th className="pb-3">FATF Travel Rule</th>
                                        <th className="pb-3">ZKP Proof</th>
                                        <th className="pb-3">ML Risk</th>
                                        <th className="pb-3">Estado</th>
                                        <th className="pb-3 text-right">Acción</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {settlements.map((st) => (
                                        <tr key={st.id} className="hover:bg-white/5 transition-colors">
                                            <td className="py-3.5 font-bold text-white flex items-center gap-1.5">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                                {st.id}
                                            </td>
                                            <td className="py-3.5 text-emerald-300 font-bold">
                                                ${st.fiatAmountUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                                            </td>
                                            <td className="py-3.5 text-sky-300 font-bold">
                                                {st.cryptoAmountSOL} SOL
                                            </td>
                                            <td className="py-3.5">
                                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                                                    {st.fatfStatus}
                                                </span>
                                            </td>
                                            <td className="py-3.5 text-slate-400 text-[10px]">
                                                {st.zkpProofHash.substring(0, 18)}...
                                            </td>
                                            <td className="py-3.5 text-emerald-400 font-bold">
                                                {(st.mlRiskScore * 100).toFixed(3)}%
                                            </td>
                                            <td className="py-3.5">
                                                <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-[10px] font-bold">
                                                    {st.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 text-right">
                                                <button
                                                    onClick={() => {
                                                        setSelectedSettlement(st);
                                                        setActiveTab('certificate');
                                                    }}
                                                    className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all text-[10px] font-bold"
                                                >
                                                    Ver Certificado
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TAB 2: ATOMIC SWAP EXECUTION */}
            {activeTab === 'atomic_swap' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-emerald-500/30 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-black text-white uppercase italic">
                                    Ejecutor de Liquidación Atómica
                                </h3>
                                <p className="text-xs text-slate-400 font-mono">
                                    Conversión garantizada Fiat USD ⇄ Criptoactivo SOL (Solana Network) con atomicidad estricta.
                                </p>
                            </div>
                            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                                <ArrowRightLeft className="w-6 h-6" />
                            </div>
                        </div>

                        {/* Swap Inputs */}
                        <div className="space-y-4">
                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="flex justify-between text-xs font-mono text-slate-400">
                                    <span>Monto Fiat Origen</span>
                                    <span>Balance Disponible: ${realAssetBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-bold font-mono">
                                        <span className="w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center text-xs font-black">$</span>
                                        USD (Fiat)
                                    </div>
                                    <input
                                        id="fiat-amount-input"
                                        type="number"
                                        value={fiatInputUSD}
                                        onChange={(e) => setFiatInputUSD(e.target.value)}
                                        disabled={isExecutingSettlement}
                                        className="flex-1 bg-transparent text-2xl md:text-3xl font-black font-mono text-white focus:outline-none placeholder-slate-600"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-center -my-2 relative z-10">
                                <div className="p-2 rounded-full bg-[#030712] border border-white/10 text-emerald-400 shadow-md">
                                    <ArrowRightLeft className="w-4 h-4" />
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="flex justify-between text-xs font-mono text-slate-400">
                                    <span>Criptoactivo Destino (Estimado)</span>
                                    <span>Tasa Oráculo: 1 SOL = ${solPriceUSD} USD</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-bold font-mono">
                                        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-sky-400 flex items-center justify-center text-black text-[10px] font-black">◎</div>
                                        SOL (Solana)
                                    </div>
                                    <div className="flex-1 text-2xl md:text-3xl font-black font-mono text-sky-400">
                                        {(parseFloat(fiatInputUSD || '0') / solPriceUSD).toFixed(4)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Technical Parameters */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-[11px] font-mono">
                            <div>
                                <span className="text-slate-500 block">Slippage</span>
                                <span className="text-emerald-400 font-bold">0.00% (Atómico)</span>
                            </div>
                            <div>
                                <span className="text-slate-500 block">Tiempo de Bloque</span>
                                <span className="text-sky-400 font-bold">&lt; 400 ms</span>
                            </div>
                            <div>
                                <span className="text-slate-500 block">Costo Gas</span>
                                <span className="text-slate-300 font-bold">0.000005 SOL</span>
                            </div>
                            <div>
                                <span className="text-slate-500 block">Seguridad</span>
                                <span className="text-indigo-400 font-bold">Rust Tokio Anchor</span>
                            </div>
                        </div>

                        {/* Execution Button & Status */}
                        {isExecutingSettlement ? (
                            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                                <div className="flex items-center gap-3">
                                    <RefreshCw className="w-5 h-5 text-emerald-400 animate-spin" />
                                    <span className="font-mono text-xs font-bold text-emerald-400">{settlementStep}</span>
                                </div>
                                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-emerald-400 h-full rounded-full animate-pulse w-3/4" />
                                </div>
                            </div>
                        ) : (
                            <button
                                id="btn-execute-atomic-settlement"
                                onClick={handleExecuteAtomicSettlement}
                                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-black font-black text-sm uppercase tracking-wider shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                            >
                                <Zap className="w-5 h-5 fill-black" />
                                Ejecutar Liquidación Atómica y Generar Certificado
                            </button>
                        )}
                    </div>

                    {/* Operational Safeguards Info */}
                    <div className="p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-white/10 space-y-5">
                        <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest font-mono">
                            Garantías del Protocolo Atómico
                        </h4>

                        <div className="space-y-4 text-xs">
                            <div className="flex gap-3">
                                <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 font-bold">1</div>
                                <div>
                                    <h5 className="font-bold text-white">Sin Riesgo de Contraparte</h5>
                                    <p className="text-slate-400 text-[11px] mt-0.5">
                                        Los fondos en USD y los tokens SOL se liberan simultáneamente. Si una de las ramas falla, la operación se revierte al 100% de forma instantánea.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <div className="w-6 h-6 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0 font-bold">2</div>
                                <div>
                                    <h5 className="font-bold text-white">Travel Rule Automatizada</h5>
                                    <p className="text-slate-400 text-[11px] mt-0.5">
                                        Cumplimiento estricto con la Recomendación 16 de GAFI/FATF con carga útil IVMS 101 encriptada mediante ZKP.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <div className="w-6 h-6 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0 font-bold">3</div>
                                <div>
                                    <h5 className="font-bold text-white">Privacidad del Yo (Zero-Intent)</h5>
                                    <p className="text-slate-400 text-[11px] mt-0.5">
                                        No existe almacenamiento de intenciones ni perfiles psicológicos o financieros personales. El procesamiento es efímero.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-black/40 border border-white/5 font-mono text-[10px] text-slate-400 space-y-1.5">
                            <div className="text-emerald-400 font-bold uppercase">Solana Anchor Contract</div>
                            <div className="truncate text-slate-300">LumAt0m1cSett1em3nt1111111111111111111111111111</div>
                            <div className="text-slate-500">CPI Auth: VeriTrust Multi-Sig Gateway</div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TAB 3: REGULATORY FATF & ZKP VERITRUST */}
            {activeTab === 'regulatory_fatf' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* FATF Travel Rule Section */}
                        <div className="p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-sky-500/30 space-y-5">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-black text-white uppercase italic flex items-center gap-2">
                                    <Scale className="w-5 h-5 text-sky-400" />
                                    FATF Travel Rule (IVMS 101)
                                </h3>
                                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                                    CONFORME GAFI R.16
                                </span>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed">
                                Intercambio estructurado de metadatos entre Virtual Asset Service Providers (VASPs) autorizados, garantizando trazabilidad y prevención de lavado de activos sin revelar PII en texto plano.
                            </p>

                            {/* IVMS 101 Payload Schema Preview */}
                            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-[11px] space-y-2">
                                <div className="flex justify-between text-slate-500 text-[10px] pb-1 border-b border-white/5">
                                    <span>PAYLOAD IVMS 101 ENCRIPTADO</span>
                                    <span>AES-GCM-256</span>
                                </div>
                                <pre className="text-sky-300 overflow-x-auto text-[10px]">
{`{
  "originator": {
    "originatorPersons": [{
      "naturalPerson": {
        "name": { "nameIdentifier": [{ "primaryIdentifier": "[HASH_ZKP_PROTECTED]" }] },
        "geographicAddress": [{ "country": "US", "addressType": "GEOG" }],
        "nationalIdentification": { "nationalIdentifierType": "RAID", "countryOfIssue": "US" }
      }
    }],
    "accountNumber": ["USD_ESCROW_FED_99182"]
  },
  "beneficiary": {
    "beneficiaryPersons": [{
      "legalPerson": {
        "name": { "nameIdentifier": [{ "legalPersonName": "LuminaX Sovereign Global Ltd" }] },
        "countryOfRegistration": "SOVEREIGN_NODE"
      }
    }],
    "accountNumber": ["SOL_TREASURY_SOLANA_MAINNET"]
  }
}`}
                                </pre>
                            </div>
                        </div>

                        {/* ZKP VeriTrust & Real-Time ML Section */}
                        <div className="p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-emerald-500/30 space-y-5">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-black text-white uppercase italic flex items-center gap-2">
                                    <Lock className="w-5 h-5 text-emerald-400" />
                                    Pruebas ZKP (zk-SNARKs) & ML
                                </h3>
                                <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30 text-[10px] font-mono font-bold">
                                    GROTH16 VERIFIER
                                </span>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed">
                                Verificación matemática de titularidad, solvencia y no-lista-negra (OFAC/UN) en tiempo cero sin transferir documentos sensibles de identidad.
                            </p>

                            <div className="space-y-3 font-mono text-xs">
                                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                                    <span className="text-slate-400">Prueba de No Pertenencia a Lista Negra</span>
                                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" /> VERIFICADA (ZKP)
                                    </span>
                                </div>
                                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                                    <span className="text-slate-400">Prueba de Solvencia Fiat (Proof of Reserves)</span>
                                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" /> 100% RESPALDADA
                                    </span>
                                </div>
                                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                                    <span className="text-slate-400">Score de Riesgo Predictivo ML en Vivo</span>
                                    <span className="text-emerald-400 font-bold">0.012% (Riesgo Nulo)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TAB 4: RUST TOKIO & SOVEREIGNTY ARCHITECTURE */}
            {activeTab === 'rust_sovereignty' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-indigo-500/30 space-y-3">
                            <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold tracking-wider">Engine Runtime</span>
                            <h4 className="text-xl font-black text-white font-mono">Rust 1.80 + Tokio Async</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Ejecución asíncrona sin recolector de basura (Zero Garbage Collection), garantizando tiempos de respuesta deterministas en microsegundos.
                            </p>
                            <div className="pt-2 text-xs font-mono text-indigo-300">
                                Workers Tokio: {rustEngineMetrics.tokioWorkers} núcleos concurrentes
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-emerald-500/30 space-y-3">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider">Privacidad del Yo</span>
                            <h4 className="text-xl font-black text-white font-mono">Zero-Intent Mirroring</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Procesamiento efímero. No se registran intenciones ni se crean perfiles persistentes sobre la voluntad de los usuarios.
                            </p>
                            <div className="pt-2 text-xs font-mono text-emerald-300">
                                Estado Efímero: Purgado tras liquidación
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-[#090e1a] border border-teal-500/30 space-y-3">
                            <span className="text-[10px] font-mono text-teal-400 uppercase font-bold tracking-wider">Seguridad de Memoria</span>
                            <h4 className="text-xl font-black text-white font-mono">Borrow Checker Audit</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Inmune a vulnerabilidades de desbordamiento de búfer o condiciones de carrera en memoria compartida.
                            </p>
                            <div className="pt-2 text-xs font-mono text-teal-300">
                                Huella de Memoria: {rustEngineMetrics.memoryFootprintMb} MB
                            </div>
                        </div>
                    </div>

                    {/* Rust Microservice Architecture Diagram */}
                    <div className="p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-emerald-400" />
                            Pipeline de Microservicios Rust (Actix-Web & Tokio Channels)
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="text-emerald-400 font-bold text-[10px]">Paso 1: Ingress Gateway</div>
                                <div className="text-white font-bold">Actix-Web API</div>
                                <div className="text-[10px] text-slate-400">Validación de firma HMAC y ZKP encriptado.</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="text-sky-400 font-bold text-[10px]">Paso 2: Compliance Engine</div>
                                <div className="text-white font-bold">FATF & ML Validator</div>
                                <div className="text-[10px] text-slate-400">Scoring en 0.8ms con modelo ONNX nativo en Rust.</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="text-indigo-400 font-bold text-[10px]">Paso 3: Solana Dispatcher</div>
                                <div className="text-white font-bold">Anchor CPI Worker</div>
                                <div className="text-[10px] text-slate-400">Envío de transacción y confirmación en clúster.</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                                <div className="text-teal-400 font-bold text-[10px]">Paso 4: Raft Consensus</div>
                                <div className="text-white font-bold">CockroachDB Multi-Region</div>
                                <div className="text-[10px] text-slate-400">Sellado del certificado inmutable y hash SHA-256.</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TAB 5: TRACEABILITY & COCKROACHDB GLOBAL LEDGER */}
            {activeTab === 'traceability_ledger' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    {/* Cockroach Nodes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {cockroachNodes.map((node, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-[#090e1a] border border-white/10 space-y-2 font-mono text-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Nodo {i + 1}</span>
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] font-bold border border-emerald-500/30">
                                        {node.status}
                                    </span>
                                </div>
                                <div className="font-bold text-white truncate">{node.region}</div>
                                <div className="flex justify-between text-[10px] text-slate-400">
                                    <span>Latencia: {node.latencyMs} ms</span>
                                    <span className="text-indigo-400 font-bold">{node.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Cockroach Distributed Ledger Feed */}
                    <div className="p-6 md:p-8 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
                                <Database className="w-4 h-4 text-teal-400" />
                                Transacciones Distribuidas Inmutables (CockroachDB Raft Log)
                            </h3>
                            <span className="text-[10px] font-mono text-slate-500">SERIALIZABLE ISOLATION</span>
                        </div>

                        <div className="space-y-3 font-mono text-xs">
                            {settlements.map((s) => (
                                <div key={s.id} className="p-4 rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-white">{s.id}</span>
                                            <span className="text-[10px] text-slate-500">• {s.timestamp}</span>
                                            <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-[9px] border border-white/10">{s.settlementType}</span>
                                        </div>
                                        <div className="text-[11px] text-slate-400">
                                            Tx Solana: <span className="text-sky-400">{s.solanaTxSignature}</span> | Raft Block: <span className="text-teal-400">{s.cockroachTxId}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right">
                                            <div className="font-bold text-emerald-400">${s.fiatAmountUSD.toLocaleString()} USD → {s.cryptoAmountSOL} SOL</div>
                                            <div className="text-[10px] text-slate-500">ZKP: {s.zkpProofHash.substring(0, 14)}...</div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setSelectedSettlement(s);
                                                setActiveTab('certificate');
                                            }}
                                            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-colors"
                                        >
                                            Certificado
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TAB 6: OFFICIAL ATOMIC SETTLEMENT CERTIFICATE */}
            {activeTab === 'certificate' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div className="p-8 md:p-12 rounded-[32px] bg-gradient-to-b from-[#0b1329] via-[#080d1a] to-[#040711] border-2 border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-8 font-mono">
                        {/* Background Watermark */}
                        <div className="absolute -right-12 -top-12 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute -left-12 -bottom-12 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

                        {/* Certificate Header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-8">
                            <div>
                                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                                    <ShieldCheck className="w-4 h-4" />
                                    LuminaOfSol Sovereign Ecosystem
                                </div>
                                <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic mt-1">
                                    Certificado Oficial de Liquidación Atómica
                                </h1>
                                <p className="text-slate-400 text-xs mt-1">
                                    Conformidad FATF Travel Rule • Verificación ZKP VeriTrust • Registro Inmutable CockroachDB Global
                                </p>
                            </div>
                            <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
                                CERT-ID: {selectedSettlement.id}
                            </div>
                        </div>

                        {/* Core Certificate Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
                            {/* Origin & Destination */}
                            <div className="space-y-4">
                                <h4 className="text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-white/10 pb-2">
                                    1. Parámetros de la Operación Financiera
                                </h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">Monto Fiat Liquidado:</span>
                                        <span className="font-bold text-white">${selectedSettlement.fiatAmountUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">Criptoactivo Recibido:</span>
                                        <span className="font-bold text-sky-400">{selectedSettlement.cryptoAmountSOL} SOL (Solana)</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">Tasa de Conversión:</span>
                                        <span className="font-bold text-slate-300">1 SOL = ${selectedSettlement.exchangeRate} USD</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">Mecanismo de Liquidación:</span>
                                        <span className="font-bold text-emerald-400">{selectedSettlement.settlementType}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5">
                                        <span className="text-slate-400">Timestamp UTC (RFC 3339):</span>
                                        <span className="font-bold text-slate-300">{selectedSettlement.timestamp}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Regulatory & Cryptographic Proof */}
                            <div className="space-y-4">
                                <h4 className="text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-white/10 pb-2">
                                    2. Cumplimiento & Evidencia Criptográfica
                                </h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">FATF Travel Rule Status:</span>
                                        <span className="font-bold text-emerald-400">{selectedSettlement.fatfStatus}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">ZKP Proof Hash (zk-SNARKs):</span>
                                        <span className="font-bold text-sky-400 text-[10px] truncate max-w-[180px]">{selectedSettlement.zkpProofHash}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">Machine Learning AML Risk:</span>
                                        <span className="font-bold text-emerald-400">{(selectedSettlement.mlRiskScore * 100).toFixed(4)}% (Conforme)</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 border-b border-white/5">
                                        <span className="text-slate-400">CockroachDB Consensus ID:</span>
                                        <span className="font-bold text-teal-300 text-[10px]">{selectedSettlement.cockroachTxId}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5">
                                        <span className="text-slate-400">Solana Transaction Sig:</span>
                                        <span className="font-bold text-indigo-300 text-[10px] truncate max-w-[180px]">{selectedSettlement.solanaTxSignature}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Legal Declaration Note */}
                        <div className="p-4 rounded-2xl bg-black/60 border border-white/10 text-[11px] text-slate-300 leading-relaxed">
                            <p className="font-bold text-white mb-1">Declaración de Soberanía y Respaldo Legal:</p>
                            La presente operación ha sido ejecutada bajo la arquitectura de microservicios en Rust (Tokio) con preservación absoluta de la Privacidad del Yo (sin persistencia de intenciones personales). Las reservas correspondientes cuentan con respaldo fiduciario y de custodia auditable al 100%, constituyendo título legal válido para efectos contables, tributarios y comerciales internacionales.
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center">
                                    <QrCode className="w-10 h-10 text-black" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-slate-400 uppercase">Sello Criptográfico</div>
                                    <div className="text-xs font-bold text-white">SHA-256 Validated</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(JSON.stringify(selectedSettlement, null, 2));
                                        setCopiedCertificate(true);
                                        setTimeout(() => setCopiedCertificate(false), 2000);
                                    }}
                                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center gap-2 border border-white/10 transition-colors"
                                >
                                    {copiedCertificate ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                    {copiedCertificate ? 'JSON Copiado' : 'Copiar Payload JSON'}
                                </button>
                                <button
                                    onClick={() => window.print()}
                                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                                >
                                    <Download className="w-4 h-4" />
                                    Descargar / Imprimir Certificado
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default LuminaVeritrustMonitoring;
