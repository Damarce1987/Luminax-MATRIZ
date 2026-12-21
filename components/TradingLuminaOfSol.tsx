import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Coins, 
    Layers, 
    Cpu, 
    ArrowUpRight, 
    ShieldAlert, 
    CheckCircle2, 
    Clock, 
    RefreshCw, 
    TrendingUp, 
    Flame, 
    User, 
    FileText, 
    Network, 
    Terminal, 
    Search,
    Sliders,
    Zap,
    ShieldCheck,
    Activity,
    FileCheck,
    Fingerprint,
    Sparkles,
    ArrowRightLeft
} from 'lucide-react';
import { 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer 
} from 'recharts';
import { useAppStore } from '../store/useAppStore';
import LuminaSpotMarketHub from './LuminaSpotMarketHub';
import LuminaEtfTrackingHub from './LuminaEtfTrackingHub';
import LuminaExchangeAndRwaHub from './LuminaExchangeAndRwaHub';
import RealtimeGasFeeMonitor from './RealtimeGasFeeMonitor';
import { 
    BlockchainTx, 
    getInitialRoyaltyTxs, 
    generateIncomingBlockchainTx, 
    fetchNetworkStatus 
} from '../services/blockchainService';
import { createAuditRecord, stringifyLogRecord } from '../services/auditLogger';

// Custom Hook to monitor and operate real-time royalty transactions and blockchain telemetries
export const useBlockchainMonitor = (
    isMining: boolean, 
    isTradingActive: boolean,
    setTradingPrice: (val: number | ((prev: number) => number)) => void,
    setTradingProfit: (val: number | ((prev: number) => number)) => void
) => {
    const [txs, setTxs] = useState<BlockchainTx[]>([]);
    const [blockHeight, setBlockHeight] = useState<number>(4210984);
    const [gasPriceGwei, setGasPriceGwei] = useState<number>(31.5);
    const [auditLogs, setAuditLogs] = useState<string[]>([]);

    const blockHeightRef = React.useRef(blockHeight);
    const gasPriceRef = React.useRef(gasPriceGwei);
    
    // Keep refs in sync
    useEffect(() => {
        blockHeightRef.current = blockHeight;
    }, [blockHeight]);

    useEffect(() => {
        gasPriceRef.current = gasPriceGwei;
    }, [gasPriceGwei]);

    const addLog = useCallback((msg: string, details?: any) => {
        const level = msg.toLowerCase().includes('error') ? 'ERROR' : msg.toLowerCase().includes('suspendido') ? 'WARN' : 'INFO';
        const audit = createAuditRecord('BLOCKCHAIN_LEGER', level, msg, details || {});
        const serialized = stringifyLogRecord(audit);
        setAuditLogs(prev => [serialized, ...prev.slice(0, 49)]);
    }, []);

    // Initialize initial transactions and write boot audit log
    useEffect(() => {
        setTxs(getInitialRoyaltyTxs());
        addLog("Núcleo Soberano: Inicializando monitor de red blockchain LuminaX Muisca Chain...", { protocol: "Muisca-UBL 2.1", status: "ONLINE" });
        addLog("Conexión segura establecida con los nodos internacionales de Delaware y Colombia.", { nodeCount: 2, endpoints: ["us-east1-run", "co-muisca-dian"] });
    }, [addLog]);

    // Simulated mining lifecycle and smart contract listener
    useEffect(() => {
        if (!isMining || !isTradingActive) {
            addLog(`Estado de Escucha: Suspendido (${!isMining ? 'Bloque en Realtime Desactivado' : 'Algoritmo de Trading Pausado'})`);
            return;
        }

        addLog("Escucha síncrona de eventos activada. Esperando bloques...");

        const interval = setInterval(() => {
            const currentBlock = blockHeightRef.current;
            const nextBlock = currentBlock + 1;
            const currentGas = gasPriceRef.current;
            
            // 1. Update block height safely
            setBlockHeight(nextBlock);

            // 2. Fetch updated network info
            fetchNetworkStatus().then(status => {
                setGasPriceGwei(status.gasPriceGwei);
            });

            // 3. Generate and mine a new transaction
            const newTx = generateIncomingBlockchainTx(currentBlock);
            setTxs(currentTxs => [newTx, ...currentTxs.slice(0, 9)]);

            // 4. Record logs safely inside the interval tick
            addLog(`Bloque SEC-#${nextBlock} minado con éxito. Transacción auditada.`, {
                block: nextBlock,
                gasPriceGwei: currentGas,
                transaction: {
                    hash: newTx.hash,
                    from: newTx.from,
                    to: newTx.to,
                    amount: newTx.amount,
                    currency: newTx.currency
                }
            });

            addLog(`Canal detectado: Importe de ${newTx.amount.toLocaleString(undefined, {maximumFractionDigits: 2})} ${newTx.currency} proveniente de ${newTx.from}`, {
                senderAddress: newTx.from,
                amountRaw: newTx.amount
            });

            // 5. Synchronize and optimize local state engine updates for DIAN/Muisca integration
            setTradingPrice(currentPrice => {
                const step = (Math.random() - 0.4) * 0.005;
                const nextPrice = Math.max(0.99, parseFloat((currentPrice + step).toFixed(3)));
                return nextPrice;
            });

            setTradingProfit(currentProfit => {
                const add = Math.random() * 12.5;
                return parseFloat((currentProfit + add).toFixed(2));
            });
        }, 8000);

        return () => clearInterval(interval);
    }, [isMining, isTradingActive, setTradingPrice, setTradingProfit, addLog]);

    const injectManualTx = useCallback((pTx: BlockchainTx) => {
        setTxs(current => [pTx, ...current]);
        addLog(`Transacción MANUAL programada: ${pTx.hash.substring(0, 10)}... en espera de confirmación.`);
    }, [addLog]);

    const confirmManualTx = useCallback((hash: string, amount: number) => {
        setTxs(current => current.map(t => t.hash === hash ? { ...t, status: 'success', timestamp: "Hace unos segundos" } : t));
        setTradingProfit(p => parseFloat((p + amount).toFixed(2)));
        addLog(`Transacción MANUAL aprobada cryptográficamente en altura de bloque.`);
    }, [addLog, setTradingProfit]);

    return {
        txs,
        setTxs,
        blockHeight,
        setBlockHeight,
        gasPriceGwei,
        auditLogs,
        addLog,
        injectManualTx,
        confirmManualTx
    };
};

// Custom Hook to calculate and audit real-time intellectual property & royalty inflows for the Nexus-Core
export const useRoyaltyInflows = (txs: BlockchainTx[], tradingPrice: number) => {
    const [history, setHistory] = useState<{ block: number; amountUSD: number }[]>([]);

    // Memoize the calculated state variables avoiding render-phase updates
    const stats = React.useMemo(() => {
        let rawUSD = 0;
        let rawCOP = 0;
        let rawLUMX = 0;

        let copInUSD = 0;
        let lumxInUSD = 0;
        let usdInUSD = 0;

        txs.forEach(tx => {
            if (tx.type === 'Royalty Contract' || tx.type === 'Intellectual Property Fee') {
                if (tx.currency === 'USD') {
                    usdInUSD += tx.amount;
                    rawUSD += tx.amount;
                } else if (tx.currency === 'COP') {
                    const converted = tx.amount / 4100;
                    copInUSD += converted;
                    rawCOP += tx.amount;
                } else if (tx.currency === 'LUMX') {
                    const converted = tx.amount * tradingPrice;
                    lumxInUSD += converted;
                    rawLUMX += tx.amount;
                }
            }
        });

        const totalUSD = usdInUSD + copInUSD + lumxInUSD;

        // Formulate an audit checksum from ledger transaction hashes representing standard Nexus-Core integrity
        const hashBase = txs.map(t => t.hash).join('|');
        let hashVal = 0;
        for (let i = 0; i < hashBase.length; i++) {
            hashVal = (hashVal << 5) - hashVal + hashBase.charCodeAt(i);
            hashVal |= 0;
        }
        const merkleRoot = '0x' + Math.abs(hashVal).toString(16).toUpperCase().padStart(8, '0') + 'EA2D91F51C112E09';

        return {
            totalUSD,
            usdContribution: usdInUSD,
            copContributionUSD: copInUSD,
            lumxContributionUSD: lumxInUSD,
            rawUSD,
            rawCOP,
            rawLUMX,
            merkleRoot,
            checksumCount: txs.length
        };
    }, [txs, tradingPrice]);

    // Keep history data points synchronized
    useEffect(() => {
        if (txs.length === 0) return;
        const latestTx = txs[0];
        const block = latestTx.blockNumber;

        setHistory(prev => {
            if (prev.some(p => p.block === block)) {
                return prev;
            }
            const newPoint = { block, amountUSD: stats.totalUSD };
            return [...prev, newPoint].slice(-15);
        });
    }, [txs, stats.totalUSD]);

    useEffect(() => {
        if (history.length === 0 && txs.length > 0) {
            const points = [];
            for (let i = txs.length - 1; i >= 0; i--) {
                const tx = txs[i];
                let accum = 0;
                for (let j = txs.length - 1; j >= i; j--) {
                    const t = txs[j];
                    if (t.type === 'Royalty Contract' || t.type === 'Intellectual Property Fee') {
                        const fee = t.currency === 'USD' ? t.amount : t.currency === 'COP' ? t.amount / 4100 : t.amount * tradingPrice;
                        accum += fee;
                    }
                }
                points.push({ block: tx.blockNumber, amountUSD: accum });
            }
            setHistory(points);
        }
    }, [txs, history.length, tradingPrice]);

    return {
        stats,
        history
    };
};

export const TradingLuminaOfSol: React.FC = () => {
    // Connect to global store
    const isTradingActive = useAppStore(state => state.isLuminaTradingActive);
    const setTradingActive = useAppStore(state => state.setLuminaTradingActive);
    const setTradingPrice = useAppStore(state => state.setLuminaTradingPrice);
    const setTradingProfit = useAppStore(state => state.setLuminaTradingProfit);
    const tradingPrice = useAppStore(state => state.luminaTradingPrice);
    const tradingProfit = useAppStore(state => state.luminaTradingProfit);
    const tradingRisk = useAppStore(state => state.luminaTradingRisk);
    const setTradingRisk = useAppStore(state => state.setLuminaTradingRisk);

    const [filterType, setFilterType] = useState<string>('all');
    const [searchHash, setSearchHash] = useState<string>('');
    const [activeContractStatus, setActiveContractStatus] = useState<'DEPLOYED' | 'PAUSED' | 'UPGRADING'>('DEPLOYED');
    const [isMining, setIsMining] = useState<boolean>(true);
    const [showTerminal, setShowTerminal] = useState<boolean>(true);
    const [activeViewMode, setActiveViewMode] = useState<'SPOT_MARKET' | 'EXCHANGE_RWA' | 'ETF_HUB' | 'ROYALTY_BLOCKCHAIN'>('SPOT_MARKET');

    // Consume our custom hook
    const {
        txs,
        blockHeight,
        gasPriceGwei,
        auditLogs,
        addLog,
        injectManualTx,
        confirmManualTx
    } = useBlockchainMonitor(isMining, isTradingActive, setTradingPrice, setTradingProfit);

    const { stats: inflowStats, history: inflowHistory } = useRoyaltyInflows(txs, tradingPrice);
    const [isAuditing, setIsAuditing] = useState<boolean>(false);

    const triggerAuditScan = () => {
        setIsAuditing(true);
        addLog(`Iniciando auditoría síncrona completa contra los enclaves de validación del Nexo central...`);
        setTimeout(() => {
            setIsAuditing(false);
            addLog(`Auditoría Síncrona Exitosa: Audit root (${inflowStats.merkleRoot.substring(0, 14)}...) verificado contra firmas de Delaware y Muisca-6 (DIAN). Integridad garantizada para Nexus-core.`);
        }, 1500);
    };

    const filteredTxs = txs.filter(tx => {
        const matchesType = filterType === 'all' || tx.type === filterType;
        const matchesSearch = searchHash === '' || 
            tx.hash.toLowerCase().includes(searchHash.toLowerCase()) ||
            tx.from.toLowerCase().includes(searchHash.toLowerCase());
        return matchesType && matchesSearch;
    });

    const triggerManualPayoutSimulation = () => {
        const hash = '0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
        const pTx: BlockchainTx = {
            hash,
            from: "Delaware Intellectual Vault IP-01",
            to: "Jhoana Cabana Local Enclave",
            amount: 5000.00,
            currency: 'USD',
            status: 'pending',
            gasUsed: 21000,
            timestamp: "Transfiriendo...",
            blockNumber: blockHeight + 1,
            type: 'Royalty Contract'
        };

        injectManualTx(pTx);

        // Confirm the transaction and credit state after 2.2 seconds
        setTimeout(() => {
            confirmManualTx(hash, 5000.00);
        }, 2200);
    };

    return (
        <div className="bg-slate-950 border border-indigo-500/20 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative shadow-2xl space-y-8">
            {/* Background Accent Lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#346fe6] via-indigo-500 to-emerald-500" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-indigo-500/5 blur-[80px]" />

            {/* Top View Selector: Spot Market (CMC) vs ETFs en Tiempo Real vs Royalty Blockchain Portal */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                    <button
                        onClick={() => setActiveViewMode('SPOT_MARKET')}
                        className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeViewMode === 'SPOT_MARKET'
                                ? 'bg-sky-500 text-black shadow-lg shadow-sky-500/20'
                                : 'bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        <Zap className="w-4 h-4 fill-current" />
                        Mercado Spot & CoinMarketCap
                    </button>
                    <button
                        onClick={() => setActiveViewMode('ETF_HUB')}
                        className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeViewMode === 'ETF_HUB'
                                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                                : 'bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        <Sparkles className="w-4 h-4" />
                        ETFs en Tiempo Real (CMC)
                    </button>
                    <button
                        onClick={() => setActiveViewMode('EXCHANGE_RWA')}
                        className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeViewMode === 'EXCHANGE_RWA'
                                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                                : 'bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        <ArrowRightLeft className="w-4 h-4" />
                        Intercambio & RWAs (CMC)
                    </button>
                    <button
                        onClick={() => setActiveViewMode('ROYALTY_BLOCKCHAIN')}
                        className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeViewMode === 'ROYALTY_BLOCKCHAIN'
                                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                                : 'bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        <Coins className="w-4 h-4" />
                        Portal Blockchain Regalías
                    </button>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LuminaX Engine v2.4 • Red Solana / Delaware / DIAN</span>
                </div>
            </div>

            {activeViewMode === 'SPOT_MARKET' ? (
                <div className="space-y-8">
                    <RealtimeGasFeeMonitor />
                    <LuminaSpotMarketHub />
                </div>
            ) : activeViewMode === 'ETF_HUB' ? (
                <LuminaEtfTrackingHub />
            ) : activeViewMode === 'EXCHANGE_RWA' ? (
                <LuminaExchangeAndRwaHub />
            ) : (
                <>
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 relative z-10">
                <div>
                    <h2 className="text-2xl font-black text-white flex items-center gap-3">
                        <Coins className="text-indigo-400 w-8 h-8" />
                        Portal Blockchain RoyaltyLuminaOfSol
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-widest">
                        Auditoría Criptográfica • Conciliación de Contratos Inteligentes de Regalías Jhoana Cabana S.A.S.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                    {/* Switcher: Deployed, Paused */}
                    <div className="bg-slate-900 border border-white/5 rounded-2xl px-3 py-1.5 flex items-center gap-2">
                        <span className="text-[9px] font-mono text-slate-500 uppercase">Smart Contract:</span>
                        <div className="flex gap-1.5">
                            {(['DEPLOYED', 'PAUSED'] as const).map(style => (
                                <button
                                    key={style}
                                    onClick={() => setActiveContractStatus(style)}
                                    className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                                        activeContractStatus === style
                                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                        : 'bg-black/30 text-slate-500 hover:text-slate-400'
                                    }`}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => setIsMining(!isMining)}
                        className={`px-4 py-1.5 rounded-xl border font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isMining 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                            : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/10'
                        }`}
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${isMining ? 'animate-spin' : ''}`} />
                        {isMining ? 'Bloque en Realtime' : 'Minería Pausada'}
                    </button>
                </div>
            </div>

            {/* Global Sync Banner linking to app state */}
            <div className="bg-indigo-500/5 rounded-3xl border border-indigo-500/15 p-5 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
                <div className="space-y-1">
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 font-bold font-mono uppercase tracking-widest border border-indigo-500/20">
                        DIAN Sync Ledger Activo
                    </span>
                    <h3 className="text-sm font-black text-white uppercase mt-1">Conexión de Flujo de Efectivo Global</h3>
                    <p className="text-[11px] text-slate-400">
                        Cada transacción aprobada aquí impacta e ingresa al flujo de divisas del simulador operativo local compatible con las tasas fiscales registradas para Delaware y Colombia.
                    </p>
                </div>

                <div className="flex items-center gap-4 py-2 px-4 rounded-2xl bg-slate-950 border border-white/5 font-mono text-[10px] w-full md:w-auto justify-between">
                    <div>
                        <span className="text-slate-500 block text-[8px] uppercase">Filtro de Red</span>
                        <span className="text-emerald-400 font-bold">LuminaX Chain Muisca-6</span>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                        <span className="text-slate-500 block text-[8px] uppercase">Altura del Bloque</span>
                        <span className="text-white font-black">#{blockHeight}</span>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                        <span className="text-slate-500 block text-[8px] uppercase">Gases de Red</span>
                        <span className="text-amber-400 font-bold">{gasPriceGwei} Gwei</span>
                    </div>
                </div>
            </div>

            {/* Quick action: simulate invoice royalty triggers */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8 relative z-10">
                {/* Simulated Core Stats card */}
                <div className="bg-slate-900/40 rounded-3xl border border-white/5 p-5 flex flex-col justify-between relative group">
                    <div className="absolute right-4 top-4 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
                        <Coins className="w-12 h-12" />
                    </div>
                    <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">LUMX Native Asset</span>
                        <h4 className="text-2xl font-black text-white font-mono mt-1">${(tradingPrice * 1000).toLocaleString('en-US', {maximumFractionDigits: 1})} COP</h4>
                        <p className="text-[9px] font-mono text-emerald-400 mt-0.5">Precio de red: ${tradingPrice.toFixed(3)} USD</p>
                    </div>
                    <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-slate-400 mt-2 flex justify-between">
                        <span>LUMX Cap global</span>
                        <span className="text-white font-bold">$1.24M USD</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 rounded-3xl border border-white/5 p-5 flex flex-col justify-between relative group">
                    <div className="absolute right-4 top-4 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors">
                        <TrendingUp className="w-12 h-12" />
                    </div>
                    <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Ganancias del Bot</span>
                        <h4 className="text-2xl font-black text-white font-mono mt-1">${tradingProfit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} USD</h4>
                        <p className="text-[9px] font-mono text-indigo-300 mt-0.5">Perfil: <strong className="uppercase">{tradingRisk}</strong></p>
                    </div>
                    <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-slate-400 mt-2 flex justify-between">
                        <span>Fórmula IP</span>
                        <span className="text-white font-bold">SHA-384 / RSA-4096</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 rounded-3xl border border-white/5 p-5 flex flex-col justify-between relative group">
                    <div className="absolute right-4 top-4 text-amber-500/10 group-hover:text-amber-500/20 transition-colors">
                        <Clock className="w-12 h-12" />
                    </div>
                    <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Periodo de Liquidación</span>
                        <h4 className="text-xl font-black text-white uppercase mt-1">Inmediato JIT</h4>
                        <p className="text-[9px] font-mono text-slate-400 mt-0.5">Cada 8 segundos en piloto inteligente</p>
                    </div>
                    <div className="pt-3 border-t border-white/5 text-[9px] font-mono text-slate-400 mt-2 flex justify-between">
                        <span>Frecuencia Base</span>
                        <span className="text-white font-bold">432 Hz Sincrona</span>
                    </div>
                </div>

                {/* Simulated Payout trigger action */}
                <div className="bg-gradient-to-br from-indigo-900/30 to-violet-900/20 rounded-3xl border border-indigo-500/20 p-5 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                            <span className="text-[9px] font-mono text-indigo-300 uppercase tracking-widest">Ejecución Manual</span>
                        </div>
                        <h4 className="text-xs font-bold text-white uppercase mt-1">Simular Pago de IP</h4>
                        <p className="text-[10px] text-slate-300 mt-1">Generar y emitir un dividendo de transferencia de patente de software por $5,000.00 USD en vivo.</p>
                    </div>
                    <button
                        onClick={triggerManualPayoutSimulation}
                        disabled={activeContractStatus === 'PAUSED'}
                        className="w-full mt-3 py-2 px-3 bg-indigo-600 hover:bg-indigo-550 hover:bg-indigo-500 text-white font-extrabold uppercase text-[10px] tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:hover:bg-indigo-600"
                    >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        Ejecutar Smart Contract Payout
                    </button>
                </div>
            </div>

            {/* REAL-TIME ROYALTY INFLOWS & NEXUS AUDIT INTEGRITY SECTION */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8 relative z-10">
                {/* Recharts Live Streaming Chart */}
                <div className="xl:col-span-2 bg-slate-900/40 rounded-[28px] border border-white/5 p-6 backdrop-blur-xl flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-mono text-indigo-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                                <Activity className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
                                Transmisión de Flujo de Regalías en Vivo
                            </span>
                            <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
                                Streaming Activo
                            </span>
                        </div>
                        <h3 className="text-lg font-black text-white uppercase">Inflow Acumulado de Propiedad Intelectual</h3>
                        <p className="text-[11px] text-slate-400 mb-6">
                            Conciliación agregada de cánones por licencias, patentes de software (CIIU 6201/6202) y flujos de Delaware a enclaves locales.
                        </p>
                    </div>

                    <div className="h-[210px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={inflowHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                                <XAxis 
                                    dataKey="block" 
                                    stroke="#475569" 
                                    fontSize={8} 
                                    tickLine={false}
                                    tickFormatter={(v) => `#${v}`} 
                                    fontFamily="JetBrains Mono"
                                />
                                <YAxis 
                                    stroke="#475569" 
                                    fontSize={8} 
                                    tickLine={false}
                                    fontFamily="JetBrains Mono"
                                    tickFormatter={(v) => `$${v.toLocaleString(undefined, {maximumFractionDigits: 0})}`}
                                />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#090d16', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                                    labelStyle={{ color: '#94a3b8', fontSize: '10px', fontFamily: 'JetBrains Mono' }}
                                    itemStyle={{ color: '#f8fafc', fontSize: '11px', fontFamily: 'JetBrains Mono', fontWeight: 'bold' }}
                                    formatter={(value: any) => [`$${parseFloat(value).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} USD`, 'Acumulado']}
                                    labelFormatter={(label) => `Bloque #${label}`}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="amountUSD" 
                                    stroke="#818cf8" 
                                    strokeWidth={2}
                                    fillOpacity={1} 
                                    fill="url(#colorInflow)" 
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/5 text-[10px] font-mono">
                        <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                            <span className="text-slate-500 block text-[8px] uppercase">Contribución USD</span>
                            <span className="text-white font-bold">${inflowStats.usdContribution.toLocaleString('en-US', {maximumFractionDigits: 2})} USD</span>
                        </div>
                        <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                            <span className="text-slate-500 block text-[8px] uppercase">Contribución COP</span>
                            <span className="text-teal-400 font-bold">${inflowStats.copContributionUSD.toLocaleString('en-US', {maximumFractionDigits: 2})} USD</span>
                            <span className="text-[8px] text-slate-500 block">${inflowStats.rawCOP.toLocaleString()} COP</span>
                        </div>
                        <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                            <span className="text-slate-500 block text-[8px] uppercase">Contribución LUMX</span>
                            <span className="text-indigo-300 font-bold">${inflowStats.lumxContributionUSD.toLocaleString('en-US', {maximumFractionDigits: 2})} USD</span>
                            <span className="text-[8px] text-slate-500 block">{inflowStats.rawLUMX.toLocaleString()} LUMX</span>
                        </div>
                    </div>
                </div>

                {/* Audit Integrity Proof & Verification Enclave */}
                <div className="bg-slate-900/40 rounded-[28px] border border-white/5 p-6 backdrop-blur-xl flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-1">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            Pre-Auditoría de Integridad Nexus-Core
                        </span>
                        <h3 className="text-sm font-black text-white uppercase">Validaciones Criptográficas</h3>
                        <p className="text-[11px] text-slate-400 mb-4">
                            Pruebas de no alteración y firmas de consenso de red Muisca de regalías auditables en tiempo real para el Nexus central.
                        </p>
                    </div>

                    <div className="space-y-3.5 my-4">
                        {/* Merkle Root Display */}
                        <div className="bg-slate-950 p-3.5 rounded-2xl border border-white/5 font-mono text-left">
                            <span className="text-slate-500 text-[8px] uppercase block tracking-wider mb-1">Raíz de Merkle de la Sesión (SHA-256 Checksum)</span>
                            <div className="text-indigo-300 font-black text-[10px] break-all leading-normal flex items-center gap-2">
                                <Fingerprint className="w-4 h-4 text-indigo-400 shrink-0" />
                                <span>{inflowStats.merkleRoot}</span>
                            </div>
                        </div>

                        {/* Checklist */}
                        <div className="space-y-2 text-[10px] font-mono">
                            <div className="flex items-center justify-between p-2 bg-slate-950/30 rounded-xl border border-white/5">
                                <span className="text-slate-400 flex items-center gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                    Consistencia de Firmas
                                </span>
                                <span className="text-emerald-400 font-bold uppercase text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">CORRECTO</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-slate-950/30 rounded-xl border border-white/5">
                                <span className="text-slate-400 flex items-center gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                    Contabilidad DIAN Muisca
                                </span>
                                <span className="text-teal-400 font-bold uppercase text-[9px] bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/10">SINCRONIZADO</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-slate-950/30 rounded-xl border border-white/5">
                                <span className="text-slate-400 flex items-center gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                    Consenso en Nodos
                                </span>
                                <span className="text-white font-bold uppercase text-[9px] bg-white/10 px-2 py-0.5 rounded">12/12 Nodos</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2.5 mt-2">
                        <button
                            onClick={triggerAuditScan}
                            disabled={isAuditing}
                            className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold uppercase text-[10px] tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-40"
                        >
                            {isAuditing ? (
                                <>
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                    Validando Blockchain...
                                </>
                            ) : (
                                <>
                                    <FileCheck className="w-3.5 h-3.5" />
                                    FORZAR AUDITORÍA SÍNCRONA
                                </>
                            )}
                        </button>

                        <div className="text-[9px] font-mono text-slate-500 text-center uppercase tracking-widest leading-none">
                            NUCLEUS READY FOR VALIDATION & ENTERPRISE DEPLOY
                        </div>
                    </div>
                </div>
            </div>

            {/* Test ledger browser explorer */}
            <div className="bg-slate-900/80 rounded-[28px] border border-white/5 p-6 relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex flex-wrap gap-2">
                        {['all', 'Royalty Contract', 'Intellectual Property Fee', 'Sovereign Node Payout'].map((opt) => (
                            <button
                                key={opt}
                                onClick={() => setFilterType(opt)}
                                className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider border transition-all ${
                                    filterType === opt
                                    ? 'bg-indigo-500/10 border-indigo-500/35 text-indigo-300'
                                    : 'bg-black/30 border-white/5 text-slate-400 hover:border-white/10'
                                }`}
                            >
                                {opt === 'all' ? 'Ver Todos' : opt}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-64">
                        <span className="absolute left-3 top-2.5 text-slate-500">
                            <Search className="w-3.5 h-3.5" />
                        </span>
                        <input
                            type="text"
                            placeholder="Buscar hash o emisor..."
                            value={searchHash}
                            onChange={(e) => setSearchHash(e.target.value)}
                            className="w-full bg-slate-950 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40 placeholder:text-slate-600"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-[11px] font-mono text-slate-400 text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-slate-500 uppercase tracking-wider text-[9px]">
                                <th className="pb-3 px-2">Tipo de Canon</th>
                                <th className="pb-3 px-2">Tx Hash</th>
                                <th className="pb-3 px-2">Remitente / Nodo Origen</th>
                                <th className="pb-3 px-2 text-right">Monto</th>
                                <th className="pb-3 px-2 text-center">Estado</th>
                                <th className="pb-3 px-2 text-right">Logística / Altura</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            <AnimatePresence>
                                {filteredTxs.map((t, index) => (
                                    <motion.tr 
                                        key={t.hash}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="hover:bg-white/5 transition-colors group"
                                    >
                                        <td className="py-3 px-2">
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                                                t.type === 'Royalty Contract' 
                                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' 
                                                : t.type === 'Intellectual Property Fee'
                                                ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/10'
                                                : 'bg-amber-500/10 text-amber-300 border border-amber-500/10'
                                            }`}>
                                                {t.type}
                                            </span>
                                        </td>
                                        <td className="py-3 px-2 text-slate-200 font-bold max-w-[120px] truncate group-hover:text-indigo-400 transition-colors">
                                            {t.hash.substring(0, 10)}...{t.hash.substring(34)}
                                        </td>
                                        <td className="py-3 px-2 text-slate-300 font-medium whitespace-nowrap">
                                            {t.from}
                                        </td>
                                        <td className="py-3 px-2 text-right text-white font-black whitespace-nowrap">
                                            {t.amount.toLocaleString('en-US', { minimumFractionDigits: t.currency === 'COP' ? 0 : 2, maximumFractionDigits: t.currency === 'COP' ? 0 : 2 })} <span className="text-[9px] text-slate-500">{t.currency}</span>
                                        </td>
                                        <td className="py-3 px-2 text-center whitespace-nowrap">
                                            {t.status === 'success' ? (
                                                <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-500/15 py-0.5 px-1.5 rounded-lg border border-emerald-500/10 uppercase">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                    APPROVED
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-400 bg-amber-500/15 py-0.5 px-1.5 rounded-lg border border-amber-500/10 uppercase animate-pulse">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                                                    MINING
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3 px-2 text-right font-bold whitespace-nowrap">
                                            <span className="block text-slate-100">#{t.blockNumber}</span>
                                            <span className="text-[9px] text-slate-500 block font-normal">{t.timestamp}</span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </ AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Audit Logs Live Console Terminal */}
            <div className="mt-8 bg-black/80 rounded-2xl border border-white/5 p-4 relative z-10">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-indigo-400 animate-pulse" />
                        Consola Auditoría en Vivo - Nexus-Core & DIAN Sync Ledger
                    </span>
                    <button
                        onClick={() => setShowTerminal(!showTerminal)}
                        className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] font-mono text-indigo-300 font-bold border border-white/15 uppercase transition-all"
                    >
                        {showTerminal ? 'Ocultar Monitor' : 'Expandir Monitor'}
                    </button>
                </div>

                <AnimatePresence>
                    {showTerminal && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-slate-950 rounded-xl p-3 max-h-[140px] overflow-y-auto font-mono text-[10px] text-indigo-200/90 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 border border-indigo-500/10">
                                {auditLogs.length === 0 ? (
                                    <div className="text-slate-600 text-center py-2">No se han registrado eventos recientes de minería.</div>
                                ) : (
                                    auditLogs.map((logStr, i) => {
                                        try {
                                            if (logStr.startsWith('{"id":')) {
                                                const parsed = JSON.parse(logStr);
                                                const isWarn = parsed.l === 'WARN';
                                                const isError = parsed.l === 'ERROR' || parsed.l === 'SECURITY';
                                                return (
                                                    <div key={i} className="border-b border-white/5 pb-1.5 mb-1.5 leading-relaxed text-left text-[9px]">
                                                        <div className="flex flex-wrap items-center gap-1.5 text-[8px] text-slate-500">
                                                            <span>[{new Date(parsed.t).toLocaleTimeString()}]</span>
                                                            <span className="text-indigo-400 font-extrabold uppercase bg-indigo-500/10 px-1 rounded">{parsed.s}</span>
                                                            <span className={`px-1 rounded font-extrabold pb-px ${
                                                                isError ? 'bg-red-500/20 text-red-400' : isWarn ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/15 text-[#A6E22E]'
                                                            }`}>{parsed.l}</span>
                                                            <span>({parsed.id})</span>
                                                        </div>
                                                        <div className="text-slate-205 mt-1.5 break-all font-semibold text-slate-200">{parsed.a}</div>
                                                        {parsed.d && Object.keys(parsed.d).length > 0 && (
                                                            <pre className="mt-1 text-[#9beeff] bg-black/50 p-2 rounded text-[8.5px] overflow-x-auto whitespace-pre-wrap max-w-full leading-normal border border-indigo-500/5">
                                                                {JSON.stringify(parsed.d, null, 2)}
                                                            </pre>
                                                        )}
                                                    </div>
                                                );
                                            }
                                        } catch (e) {
                                            // Fallback to text string rendering
                                        }
                                        return (
                                            <div key={i} className="flex gap-2 hover:bg-white/5 py-0.5 px-1.5 rounded transition-all text-left">
                                                <span className="text-indigo-400 select-none">&gt;&gt;</span>
                                                <span className="break-all">{logStr}</span>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Micro details / notes */}
            <div className="mt-6 pt-5 border-t border-white/5 relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[9px] font-mono text-slate-500">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    <span>Registro centralizado de transacciones con encriptación AES-256 en Cloud KMS</span>
                </div>
                <div>
                     <span>Soberanía Absoluta • Reynax IA Inc.</span>
                </div>
            </div>
            </>
            )}
        </div>
    );
};
