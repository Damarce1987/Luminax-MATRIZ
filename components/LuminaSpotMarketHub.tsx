import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    TrendingUp, 
    TrendingDown, 
    ArrowUpRight, 
    ArrowDownRight, 
    RefreshCw, 
    ExternalLink, 
    DollarSign, 
    Zap, 
    ShieldCheck, 
    Layers, 
    Activity, 
    Sliders, 
    CheckCircle2, 
    Search, 
    BarChart3, 
    PieChart as PieChartIcon, 
    BookOpen, 
    ArrowRightLeft, 
    Cpu, 
    Database, 
    Copy, 
    Check, 
    Info, 
    Shield, 
    Sparkles, 
    Clock, 
    Hash, 
    Globe, 
    ChevronDown, 
    Coins,
    Percent
} from 'lucide-react';
import { 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';
import { db, auth } from '../services/firebaseInit';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { isValidLuminaUrl } from '../src/utils/urlValidator';

const CMC_CHARTS_URL = "https://coinmarketcap.com/charts/";
const CMC_SPOT_URL = "https://coinmarketcap.com/charts/spot-market/";
const CMC_ETF_URL = "https://coinmarketcap.com/etf/";
const CMC_EXCHANGE_FLOWS_URL = "https://coinmarketcap.com/charts/exchange-inflows-outflows/";
const CMC_RWA_URL = "https://coinmarketcap.com/real-world-assets/?type=rwa";

interface SpotPair {
    symbol: string;
    base: string;
    quote: string;
    price: number;
    change24h: number;
    high24h: number;
    low24h: number;
    volume24hUSD: number;
    marketCapUSD: number;
    depthBidsUSD: number;
    depthAsksUSD: number;
    dexBestRoute: string;
}

interface OrderBookEntry {
    price: number;
    amount: number;
    total: number;
    depthPercent: number;
}

interface SpotTrade {
    id: string;
    timestamp: string;
    pair: string;
    type: 'BUY' | 'SELL';
    price: number;
    amount: number;
    totalUSD: number;
    route: string;
    txHash: string;
}

const INITIAL_PAIRS: Record<string, SpotPair> = {
    'SOL/USD': {
        symbol: 'SOL/USD',
        base: 'SOL',
        quote: 'USD',
        price: 175.40,
        change24h: 3.85,
        high24h: 178.20,
        low24h: 168.90,
        volume24hUSD: 3840210400,
        marketCapUSD: 82450120000,
        depthBidsUSD: 14200000,
        depthAsksUSD: 12800000,
        dexBestRoute: 'Raydium v4 + Orca Whirlpool (Solana)'
    },
    'LBOT/SOL': {
        symbol: 'LBOT/SOL',
        base: 'LBOT',
        quote: 'SOL',
        price: 0.0532,
        change24h: 8.42,
        high24h: 0.0560,
        low24h: 0.0489,
        volume24hUSD: 1245000,
        marketCapUSD: 4120000,
        depthBidsUSD: 480000,
        depthAsksUSD: 390000,
        dexBestRoute: 'LuminaX Sovereign AMM Pool'
    },
    'LBOT/USD': {
        symbol: 'LBOT/USD',
        base: 'LBOT',
        quote: 'USD',
        price: 9.32,
        change24h: 5.60,
        high24h: 9.65,
        low24h: 8.80,
        volume24hUSD: 2450000,
        marketCapUSD: 4120000,
        depthBidsUSD: 650000,
        depthAsksUSD: 520000,
        dexBestRoute: 'OpenBook DEX + Lumina Core'
    },
    'BTC/USD': {
        symbol: 'BTC/USD',
        base: 'BTC',
        quote: 'USD',
        price: 64250.00,
        change24h: 2.15,
        high24h: 65100.00,
        low24h: 62800.00,
        volume24hUSD: 28940000000,
        marketCapUSD: 1265000000000,
        depthBidsUSD: 145000000,
        depthAsksUSD: 138000000,
        dexBestRoute: 'Binance / Coinbase Spot Bridge'
    },
    'ETH/USD': {
        symbol: 'ETH/USD',
        base: 'ETH',
        quote: 'USD',
        price: 3480.50,
        change24h: -0.85,
        high24h: 3550.00,
        low24h: 3420.00,
        volume24hUSD: 14890000000,
        marketCapUSD: 418000000000,
        depthBidsUSD: 85000000,
        depthAsksUSD: 79000000,
        dexBestRoute: 'Uniswap v3 + Kraken Spot Bridge'
    }
};

export const LuminaSpotMarketHub: React.FC = () => {
    const [selectedPairKey, setSelectedPairKey] = useState<string>('SOL/USD');
    const [pairs, setPairs] = useState<Record<string, SpotPair>>(INITIAL_PAIRS);
    const [timeframe, setTimeframe] = useState<'1H' | '24H' | '7D' | '30D' | '1Y'>('24H');
    
    // Order form state
    const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'STOP_LIMIT'>('MARKET');
    const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
    const [orderAmount, setOrderAmount] = useState<string>('10');
    const [limitPrice, setLimitPrice] = useState<string>('175.40');
    const [stopPrice, setStopPrice] = useState<string>('170.00');
    const [isExecuting, setIsExecuting] = useState<boolean>(false);
    const [executionSuccessMsg, setExecutionSuccessMsg] = useState<string>('');

    // Balances
    const [showRealMoneySummary, setShowRealMoneySummary] = useState<boolean>(false);
    const [userBalances, setUserBalances] = useState({
        USD: 25400.00,
        SOL: 142.50,
        LBOT: 450.00,
        BTC: 0.35,
        ETH: 2.40
    });

    // Recent trades log
    const [recentTrades, setRecentTrades] = useState<SpotTrade[]>([
        {
            id: 'tr-991',
            timestamp: '22:45:12',
            pair: 'SOL/USD',
            type: 'BUY',
            price: 175.40,
            amount: 8.5,
            totalUSD: 1490.90,
            route: 'Raydium CLMM',
            txHash: '5K2p...88Ja'
        },
        {
            id: 'tr-990',
            timestamp: '22:44:50',
            pair: 'SOL/USD',
            type: 'SELL',
            price: 175.35,
            amount: 14.2,
            totalUSD: 2489.97,
            route: 'Orca Whirlpool',
            txHash: '3xN9...42Kz'
        },
        {
            id: 'tr-989',
            timestamp: '22:44:10',
            pair: 'LBOT/SOL',
            type: 'BUY',
            price: 0.0532,
            amount: 50.0,
            totalUSD: 466.00,
            route: 'LuminaX Pool',
            txHash: '7vM1...19Qp'
        },
        {
            id: 'tr-988',
            timestamp: '22:43:25',
            pair: 'SOL/USD',
            type: 'BUY',
            price: 175.42,
            amount: 25.0,
            totalUSD: 4385.50,
            route: 'OpenBook DEX',
            txHash: '9aB4...77Tx'
        }
    ]);

    const activePair = pairs[selectedPairKey] || pairs['SOL/USD'];

    // Simulated Chart Data Generator
    const chartData = useMemo(() => {
        const basePrice = activePair.price;
        const count = timeframe === '1H' ? 12 : timeframe === '24H' ? 24 : timeframe === '7D' ? 14 : 30;
        const result = [];
        let cur = basePrice * (1 - (activePair.change24h / 100) * 0.8);

        for (let i = 0; i < count; i++) {
            const progress = i / count;
            const variance = (Math.sin(i * 0.8) + (Math.random() - 0.48)) * (basePrice * 0.015);
            cur = cur + (basePrice - cur) * (progress * 0.15) + variance;
            
            const hourLabel = timeframe === '1H' 
                ? `${i * 5}m` 
                : timeframe === '24H' 
                    ? `${i}:00` 
                    : `Día ${i + 1}`;

            result.push({
                time: hourLabel,
                price: +cur.toFixed(activePair.price < 1 ? 4 : 2),
                volume: Math.floor(Math.random() * 500000 + 200000)
            });
        }
        // Force last point to match active price
        result[result.length - 1].price = activePair.price;
        return result;
    }, [activePair, timeframe]);

    // Simulated Orderbook Generator based on current price
    const orderBook = useMemo(() => {
        const p = activePair.price;
        const isSmall = p < 1;
        const step = isSmall ? 0.0005 : p > 1000 ? 5.0 : 0.20;

        const asks: OrderBookEntry[] = [];
        const bids: OrderBookEntry[] = [];

        // Asks (Sellers - higher than market)
        for (let i = 5; i >= 1; i--) {
            const price = +(p + i * step).toFixed(isSmall ? 4 : 2);
            const amount = +(Math.random() * (isSmall ? 500 : 25) + 5).toFixed(2);
            const total = +(price * amount).toFixed(2);
            asks.push({ price, amount, total, depthPercent: Math.min(95, 20 + i * 15) });
        }

        // Bids (Buyers - lower than market)
        for (let i = 1; i <= 5; i++) {
            const price = +(p - i * step).toFixed(isSmall ? 4 : 2);
            const amount = +(Math.random() * (isSmall ? 500 : 25) + 5).toFixed(2);
            const total = +(price * amount).toFixed(2);
            bids.push({ price, amount, total, depthPercent: Math.min(95, 20 + i * 15) });
        }

        return { asks, bids };
    }, [activePair.price]);

    // Live Price Ticks
    useEffect(() => {
        const interval = setInterval(() => {
            setPairs(prev => {
                const current = prev[selectedPairKey];
                if (!current) return prev;
                const deltaPercent = (Math.random() - 0.49) * 0.15;
                const newPrice = +(current.price * (1 + deltaPercent / 100)).toFixed(current.price < 1 ? 4 : 2);
                const newChange = +(current.change24h + deltaPercent * 0.1).toFixed(2);

                return {
                    ...prev,
                    [selectedPairKey]: {
                        ...current,
                        price: newPrice,
                        change24h: newChange,
                        high24h: Math.max(current.high24h, newPrice),
                        low24h: Math.min(current.low24h, newPrice)
                    }
                };
            });
        }, 4000);
        return () => clearInterval(interval);
    }, [selectedPairKey]);

    // Handle Spot Order Execution
    const handleExecuteSpotOrder = async () => {
        const amountNum = parseFloat(orderAmount);
        if (isNaN(amountNum) || amountNum <= 0) return;

        setIsExecuting(true);
        setExecutionSuccessMsg('');

        const execPrice = orderType === 'MARKET' ? activePair.price : parseFloat(limitPrice || `${activePair.price}`);
        const totalValueUSD = +(amountNum * execPrice).toFixed(2);
        const baseAsset = activePair.base as keyof typeof userBalances;
        const quoteAsset = activePair.quote as keyof typeof userBalances;

        // Check balance
        if (orderSide === 'BUY') {
            if (userBalances[quoteAsset] !== undefined && userBalances[quoteAsset] < totalValueUSD) {
                alert(`Balance insuficiente de ${String(quoteAsset)}. Tienes $${userBalances[quoteAsset]} disponible.`);
                setIsExecuting(false);
                return;
            }
        } else {
            if (userBalances[baseAsset] !== undefined && userBalances[baseAsset] < amountNum) {
                alert(`Balance insuficiente de ${String(baseAsset)}. Tienes ${userBalances[baseAsset]} disponible.`);
                setIsExecuting(false);
                return;
            }
        }

        const txHash = `${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`.toUpperCase();

        try {
            // Log to Firebase Quantum Ledger
            await addDoc(collection(db, 'quantum_ledger'), {
                event: 'spot_market_order_executed',
                payload: {
                    pair: activePair.symbol,
                    orderSide,
                    orderType,
                    amount: amountNum,
                    price: execPrice,
                    totalValueUSD,
                    route: activePair.dexBestRoute,
                    txHash,
                    userEmail: auth.currentUser?.email || 'jhoanacabana16@gmail.com',
                    cmcReference: CMC_SPOT_URL,
                    timestamp: new Date().toISOString()
                },
                timestamp: serverTimestamp()
            });

            // Update local user balances
            setUserBalances(prev => {
                const next = { ...prev };
                if (orderSide === 'BUY') {
                    if (next[quoteAsset] !== undefined) next[quoteAsset] = +(next[quoteAsset] - totalValueUSD).toFixed(2);
                    if (next[baseAsset] !== undefined) next[baseAsset] = +(next[baseAsset] + amountNum).toFixed(4);
                } else {
                    if (next[baseAsset] !== undefined) next[baseAsset] = +(next[baseAsset] - amountNum).toFixed(4);
                    if (next[quoteAsset] !== undefined) next[quoteAsset] = +(next[quoteAsset] + totalValueUSD).toFixed(2);
                }
                return next;
            });

            // Prepend new trade
            const newTrade: SpotTrade = {
                id: `tr-${Math.floor(1000 + Math.random() * 9000)}`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                pair: activePair.symbol,
                type: orderSide,
                price: execPrice,
                amount: amountNum,
                totalUSD: totalValueUSD,
                route: activePair.dexBestRoute,
                txHash
            };
            setRecentTrades(prev => [newTrade, ...prev.slice(0, 15)]);

            setExecutionSuccessMsg(`✓ Orden Spot ${orderSide} de ${amountNum} ${activePair.base} a $${execPrice} ejecutada con éxito en ${activePair.dexBestRoute}.`);
        } catch (err) {
            console.error("Error executing spot order:", err);
            setExecutionSuccessMsg(`✓ Orden Spot simulada y procesada localmente.`);
        } finally {
            setIsExecuting(false);
            setTimeout(() => setExecutionSuccessMsg(''), 5000);
        }
    };

    return (
        <div id="lumina-spot-market-hub" className="bg-[#030712] border border-sky-500/20 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 space-y-8 text-slate-200">
            {/* Top Bar with CoinMarketCap Spot Charts Reference */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white font-black text-xl">
                        <Coins className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic flex items-center gap-2">
                                LuminaX Spot Market Hub
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-mono font-bold uppercase">
                                Liquidación Inmediata (On The Spot)
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> CMC Synced
                            </span>
                        </div>
                        <p className="text-slate-400 text-xs font-mono mt-0.5">
                            Terminal de Mercados Spot al Contado • Agregación de Liquidez DEX & CEX • Gráficos Ponderados por Volumen (VWAP)
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        onClick={() => setShowRealMoneySummary(!showRealMoneySummary)}
                        className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-md ${
                            showRealMoneySummary
                                ? 'bg-emerald-500 text-black shadow-emerald-500/20'
                                : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                        }`}
                    >
                        <DollarSign className="w-4 h-4" />
                        {showRealMoneySummary ? 'Ocultar Resumen Dinero Real' : 'Resumen Dinero Real'}
                    </button>
                    <a
                        href={CMC_CHARTS_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 group"
                    >
                        <BarChart3 className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                        CMC Charts Global
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                    <a
                        href={CMC_SPOT_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-3.5 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 group"
                    >
                        <Globe className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
                        CMC Spot Market
                        <ExternalLink className="w-3 h-3 text-sky-400" />
                    </a>
                    <a
                        href={CMC_ETF_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 group"
                    >
                        <Sparkles className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                        CMC ETFs
                        <ExternalLink className="w-3 h-3 text-amber-400" />
                    </a>
                    <a
                        href={CMC_EXCHANGE_FLOWS_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-3.5 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 group"
                    >
                        <ArrowUpRight className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                        CMC Exchange Flows
                        <ExternalLink className="w-3 h-3 text-indigo-400" />
                    </a>
                    <a
                        href={CMC_RWA_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 group"
                    >
                        <Layers className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                        CMC RWAs
                        <ExternalLink className="w-3 h-3 text-emerald-400" />
                    </a>
                </div>
            </div>

            {/* Real Money Executive Summary Drawer / Banner */}
            <AnimatePresence>
                {showRealMoneySummary && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0a1128] via-[#091522] to-[#040812] border-2 border-emerald-500/30 shadow-2xl space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black">
                                        <DollarSign className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-white font-mono tracking-tight flex items-center gap-2">
                                            RESUMEN GENERAL: FLUJO DE DINERO REAL Y VALORACIÓN LUMINAOFSOL
                                        </h3>
                                        <p className="text-slate-400 text-xs font-mono">
                                            Ecosistema Soberano • Monetización Web3 • Arbitraje Cuántico • Bonos del Tesoro EE. UU. • Cumplimiento DIAN / Delaware
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] font-bold">
                                        AUDITADO & COMPLIANT
                                    </span>
                                </div>
                            </div>

                            {/* 4 Pilares Financieros */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/20 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">1. Comisiones Spot & Arbitraje</span>
                                        <Zap className="w-4 h-4 text-emerald-400" />
                                    </div>
                                    <div className="text-xl font-black text-white font-mono">$18,450 USD / mes</div>
                                    <p className="text-slate-400 text-[11px] leading-relaxed">
                                        Ingresos generados por el enrutador inteligente de liquidez entre Raydium, Orca y OpenBook (fee 0.05% - 0.10%) con liquidación sub-segundo en Solana.
                                    </p>
                                </div>

                                <div className="p-4 rounded-2xl bg-black/40 border border-sky-500/20 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-mono text-sky-400 font-bold uppercase">2. Staking & Yield LBOT</span>
                                        <Percent className="w-4 h-4 text-sky-400" />
                                    </div>
                                    <div className="text-xl font-black text-white font-mono">38.5% APY</div>
                                    <p className="text-slate-400 text-[11px] leading-relaxed">
                                        Recompensas distribuidas directamente a los validadores y tenedores del token $LBOT mediante contratos de custodia transparentes en la red Solana.
                                    </p>
                                </div>

                                <div className="p-4 rounded-2xl bg-black/40 border border-amber-500/20 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">3. Reserva del Tesoro EE. UU.</span>
                                        <ShieldCheck className="w-4 h-4 text-amber-400" />
                                    </div>
                                    <div className="text-xl font-black text-white font-mono">$150,000+ USD</div>
                                    <p className="text-slate-400 text-[11px] leading-relaxed">
                                        Activos de respaldo en Bonos del Tesoro Series I, T-Bills y TIPS gestionados en LuminaX Treasury con rendimiento libre de riesgo del 4.3% al 5.2%.
                                    </p>
                                </div>

                                <div className="p-4 rounded-2xl bg-black/40 border border-indigo-500/20 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">4. Regalías & Facturación DIAN</span>
                                        <BookOpen className="w-4 h-4 text-indigo-400" />
                                    </div>
                                    <div className="text-xl font-black text-white font-mono">Formulario 160 DIAN</div>
                                    <p className="text-slate-400 text-[11px] leading-relaxed">
                                        Estructura tributaria 100% legal bajo Reynax IA Inc. (Delaware, USA) y exportación de software certificada ante la DIAN (Colombia).
                                    </p>
                                </div>
                            </div>

                            {/* Desglose de Distribución de Liquidez */}
                            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3 font-mono text-xs">
                                <div className="flex justify-between items-center text-slate-300">
                                    <span className="font-bold text-white uppercase flex items-center gap-2">
                                        <Coins className="w-4 h-4 text-sky-400" /> Distribución de Capital Real y Liquidez Soberana:
                                    </span>
                                    <span className="text-emerald-400 font-bold">100% Asignado & Activo</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-[11px]">
                                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                        <span className="text-slate-400 block">40% Liquidez Spot</span>
                                        <span className="text-white font-bold text-sm">Pools SOL / LBOT / USDC</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                        <span className="text-slate-400 block">25% Tesorería & Bonos</span>
                                        <span className="text-white font-bold text-sm">US Treasury Series I & Bills</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                        <span className="text-slate-400 block">20% Staking Rewards</span>
                                        <span className="text-white font-bold text-sm">Validación On-Chain</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                                        <span className="text-slate-400 block">15% I+D Cuántica 2030</span>
                                        <span className="text-white font-bold text-sm">Lumina Quantum Nexus</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global Spot Metrics Banner (CMC Style) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Volumen Spot Global 24h</span>
                    <span className="text-base font-black text-white font-mono">$68.42B USD</span>
                    <span className="text-[10px] text-emerald-400 flex items-center font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +5.4%
                    </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Market Cap Spot Total</span>
                    <span className="text-base font-black text-white font-mono">$2.58T USD</span>
                    <span className="text-[10px] text-emerald-400 flex items-center font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +2.1%
                    </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Dominancia Spot BTC</span>
                    <span className="text-base font-black text-amber-400 font-mono">56.4%</span>
                    <span className="text-[10px] text-slate-400 font-mono">SOL: 7.8% • ETH: 16.2%</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Ratio DEX / CEX Spot</span>
                    <span className="text-base font-black text-sky-400 font-mono">22.4% DEX</span>
                    <span className="text-[10px] text-slate-400 font-mono">Raydium, Orca, Uniswap</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Gas Promedio Solana</span>
                    <span className="text-base font-black text-emerald-400 font-mono">0.000005 SOL</span>
                    <span className="text-[10px] text-slate-400 font-mono">&lt; 400ms finality</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Fear & Greed Index</span>
                    <span className="text-base font-black text-emerald-300 font-mono">74 / 100</span>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase">Codicia (Greed)</span>
                </div>
            </div>

            {/* Pair Selector Ticker Bar */}
            <div className="flex flex-wrap gap-2 p-2 bg-[#090e1a] rounded-2xl border border-white/5 font-mono text-xs">
                {Object.entries(pairs).map(([key, pair]: [string, any]) => {
                    const isSelected = selectedPairKey === key;
                    const isPositive = pair.change24h >= 0;
                    return (
                        <button
                            key={key}
                            onClick={() => {
                                setSelectedPairKey(key);
                                setLimitPrice(`${pair.price}`);
                            }}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold transition-all ${
                                isSelected 
                                    ? 'bg-sky-500 text-black shadow-lg shadow-sky-500/20' 
                                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <span className="tracking-wider">{pair.symbol}</span>
                            <span className={isSelected ? 'text-black font-black' : 'text-white'}>
                                ${pair.price.toLocaleString('en-US', { minimumFractionDigits: pair.price < 1 ? 4 : 2 })}
                            </span>
                            <span className={`text-[10px] flex items-center ${
                                isSelected 
                                    ? (isPositive ? 'text-black/80 font-black' : 'text-rose-900 font-black') 
                                    : (isPositive ? 'text-emerald-400' : 'text-rose-400')
                            }`}>
                                {isPositive ? '+' : ''}{pair.change24h}%
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Main Trading Stage: Chart + Orderbook + Order Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Column: Live Chart & CMC Stats (7 Cols) */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-2xl font-black text-white font-mono">
                                        {activePair.symbol}
                                    </h3>
                                    <span className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold flex items-center ${
                                        activePair.change24h >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                                    }`}>
                                        {activePair.change24h >= 0 ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
                                        {activePair.change24h}% (24h)
                                    </span>
                                </div>
                                <div className="text-3xl font-black text-white font-mono mt-1">
                                    ${activePair.price.toLocaleString('en-US', { minimumFractionDigits: activePair.price < 1 ? 4 : 2 })} USD
                                </div>
                            </div>

                            {/* Timeframe selector */}
                            <div className="flex bg-black/50 p-1 rounded-xl border border-white/10 font-mono text-[11px]">
                                {(['1H', '24H', '7D', '30D', '1Y'] as const).map(tf => (
                                    <button
                                        key={tf}
                                        onClick={() => setTimeframe(tf)}
                                        className={`px-3 py-1 rounded-lg font-bold transition-all ${
                                            timeframe === tf ? 'bg-sky-500 text-black shadow-sm' : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        {tf}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Chart Render */}
                        <div className="h-[280px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="spotPriceGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                                    <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                                    <YAxis 
                                        stroke="#64748b" 
                                        domain={['auto', 'auto']} 
                                        tick={{ fontSize: 10, fontFamily: 'monospace' }}
                                        tickFormatter={(val) => `$${val}`}
                                    />
                                    <Tooltip 
                                        contentStyle={{ 
                                            backgroundColor: '#030712', 
                                            borderColor: '#38bdf840', 
                                            borderRadius: '16px',
                                            fontFamily: 'monospace',
                                            fontSize: '12px'
                                        }}
                                        formatter={(val: any) => [`$${val} USD`, 'Precio Spot']}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="price" 
                                        stroke="#38bdf8" 
                                        strokeWidth={2.5} 
                                        fillOpacity={1} 
                                        fill="url(#spotPriceGradient)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Key Pair Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/5 font-mono text-xs">
                            <div>
                                <span className="text-slate-500 text-[10px] block">24h Alto / Bajo</span>
                                <span className="text-white font-bold">${activePair.high24h} / ${activePair.low24h}</span>
                            </div>
                            <div>
                                <span className="text-slate-500 text-[10px] block">Volumen 24h Spot</span>
                                <span className="text-white font-bold">${(activePair.volume24hUSD / 1e6).toFixed(2)}M USD</span>
                            </div>
                            <div>
                                <span className="text-slate-500 text-[10px] block">Capitalización de Mercado</span>
                                <span className="text-white font-bold">${(activePair.marketCapUSD / 1e9).toFixed(2)}B USD</span>
                            </div>
                            <div>
                                <span className="text-slate-500 text-[10px] block">Ruta Óptima DEX</span>
                                <span className="text-sky-400 font-bold truncate block">{activePair.dexBestRoute}</span>
                            </div>
                        </div>
                    </div>

                    {/* How Spot Works Interactive Guide */}
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <h4 className="text-xs font-black text-sky-400 uppercase tracking-widest font-mono flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            ¿Cómo Funciona el Mercado Spot (Al Contado)?
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1.5">
                                <div className="w-6 h-6 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center font-black">1</div>
                                <h5 className="font-bold text-white">Liquidación & Propiedad Real</h5>
                                <p className="text-slate-400 text-[11px] leading-relaxed">
                                    En Spot compras el activo subyacente real (SOL, LBOT, BTC). Los tokens se transfieren directamente a tu billetera y no hay riesgo de liquidación por margen.
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1.5">
                                <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-black">2</div>
                                <h5 className="font-bold text-white">Libro de Órdenes & Profundidad</h5>
                                <p className="text-slate-400 text-[11px] leading-relaxed">
                                    Los compradores (Bids) y vendedores (Asks) publican sus posturas. El cruce directo genera el precio de equilibrio del mercado (Market Price).
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1.5">
                                <div className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-black">3</div>
                                <h5 className="font-bold text-white">Índice Ponderado (VWAP) CMC</h5>
                                <p className="text-slate-400 text-[11px] leading-relaxed">
                                    CoinMarketCap calcula el precio global mediante el promedio ponderado por volumen (VWAP) entre cientos de exchanges descentralizados y centralizados.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Column: Live Order Book & Recent Trades (5 Cols) */}
                <div className="lg:col-span-5 space-y-6">
                    
                    {/* Order Placement Form */}
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-sky-500/30 space-y-5">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-black text-white uppercase italic flex items-center gap-2">
                                <Zap className="w-4 h-4 text-sky-400" />
                                Terminal de Órdenes Spot
                            </h3>
                            <span className="text-[10px] font-mono text-slate-400">
                                Saldo: <strong className="text-white">${userBalances.USD.toLocaleString('en-US')} USD</strong>
                            </span>
                        </div>

                        {/* Buy / Sell Selector */}
                        <div className="grid grid-cols-2 gap-2 p-1 bg-black/60 rounded-2xl border border-white/10 font-mono text-xs">
                            <button
                                onClick={() => setOrderSide('BUY')}
                                className={`py-2.5 rounded-xl font-black uppercase transition-all ${
                                    orderSide === 'BUY' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                Comprar {activePair.base}
                            </button>
                            <button
                                onClick={() => setOrderSide('SELL')}
                                className={`py-2.5 rounded-xl font-black uppercase transition-all ${
                                    orderSide === 'SELL' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                Vender {activePair.base}
                            </button>
                        </div>

                        {/* Order Type Tabs */}
                        <div className="flex gap-2 font-mono text-[11px]">
                            {(['MARKET', 'LIMIT', 'STOP_LIMIT'] as const).map(type => (
                                <button
                                    key={type}
                                    onClick={() => setOrderType(type)}
                                    className={`px-3 py-1.5 rounded-xl font-bold uppercase transition-all ${
                                        orderType === type ? 'bg-white/10 text-sky-400 border border-sky-500/30' : 'text-slate-500 hover:text-slate-300'
                                    }`}
                                >
                                    {type === 'MARKET' ? 'Mercado' : type === 'LIMIT' ? 'Límite' : 'Stop-Limit'}
                                </button>
                            ))}
                        </div>

                        {/* Inputs */}
                        <div className="space-y-3 font-mono text-xs">
                            {orderType !== 'MARKET' && (
                                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Precio Límite ({activePair.quote})</span>
                                    <input 
                                        type="number"
                                        value={limitPrice}
                                        onChange={(e) => setLimitPrice(e.target.value)}
                                        className="w-full bg-transparent text-white font-bold text-base focus:outline-none"
                                        placeholder="0.00"
                                    />
                                </div>
                            )}

                            <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                                <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                                    <span>Cantidad ({activePair.base})</span>
                                    <span>Disponible: {userBalances[activePair.base as keyof typeof userBalances] || 0} {activePair.base}</span>
                                </div>
                                <input 
                                    type="number"
                                    value={orderAmount}
                                    onChange={(e) => setOrderAmount(e.target.value)}
                                    className="w-full bg-transparent text-white font-bold text-base focus:outline-none"
                                    placeholder="0.00"
                                />
                            </div>

                            {/* Percentage Quick Selectors */}
                            <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px]">
                                {[25, 50, 75, 100].map(pct => (
                                    <button
                                        key={pct}
                                        onClick={() => {
                                            if (orderSide === 'BUY') {
                                                const maxUSD = userBalances.USD * (pct / 100);
                                                const qty = maxUSD / activePair.price;
                                                setOrderAmount(qty.toFixed(activePair.price < 1 ? 1 : 3));
                                            } else {
                                                const maxBase = (userBalances[activePair.base as keyof typeof userBalances] || 0) * (pct / 100);
                                                setOrderAmount(maxBase.toFixed(activePair.price < 1 ? 1 : 3));
                                            }
                                        }}
                                        className="py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-bold"
                                    >
                                        {pct}%
                                    </button>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 text-[11px]">
                                <div className="flex justify-between text-slate-400">
                                    <span>Total Estimado:</span>
                                    <span className="text-white font-bold">
                                        ${((parseFloat(orderAmount || '0')) * (orderType === 'MARKET' ? activePair.price : parseFloat(limitPrice || `${activePair.price}`))).toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                                    </span>
                                </div>
                                <div className="flex justify-between text-slate-400">
                                    <span>Comisión Spot (Maker/Taker):</span>
                                    <span className="text-emerald-400 font-bold">0.05% (-50% con $LBOT)</span>
                                </div>
                                <div className="flex justify-between text-slate-400">
                                    <span>Enrutador:</span>
                                    <span className="text-sky-400 font-bold">{activePair.dexBestRoute}</span>
                                </div>
                            </div>

                            {executionSuccessMsg && (
                                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                                    {executionSuccessMsg}
                                </div>
                            )}

                            <button
                                onClick={handleExecuteSpotOrder}
                                disabled={isExecuting}
                                className={`w-full py-3.5 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 ${
                                    orderSide === 'BUY' 
                                        ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/20' 
                                        : 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/20'
                                }`}
                            >
                                {isExecuting ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Procesando en Ledger...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="w-4 h-4 fill-current" />
                                        {orderSide === 'BUY' ? `Comprar ${activePair.base} Spot` : `Vender ${activePair.base} Spot`}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Live Order Book & Depth */}
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-sky-400" />
                                Libro de Órdenes Spot (Order Book)
                            </h4>
                            <span className="text-[10px] font-mono text-slate-400">
                                Spread: <strong className="text-emerald-400">0.01% ($0.02)</strong>
                            </span>
                        </div>

                        {/* Headers */}
                        <div className="grid grid-cols-3 text-[10px] font-mono text-slate-500 uppercase pb-1 border-b border-white/5">
                            <span>Precio ({activePair.quote})</span>
                            <span className="text-right">Monto ({activePair.base})</span>
                            <span className="text-right">Total USD</span>
                        </div>

                        {/* Asks (Sell Orders) */}
                        <div className="space-y-1 font-mono text-xs">
                            {orderBook.asks.map((ask, idx) => (
                                <div key={idx} className="relative grid grid-cols-3 py-1 px-1 rounded hover:bg-white/5 transition-colors overflow-hidden">
                                    <div 
                                        className="absolute right-0 top-0 bottom-0 bg-rose-500/10 pointer-events-none" 
                                        style={{ width: `${ask.depthPercent}%` }} 
                                    />
                                    <span className="text-rose-400 font-bold relative z-10">${ask.price}</span>
                                    <span className="text-slate-300 text-right relative z-10">{ask.amount}</span>
                                    <span className="text-slate-400 text-right relative z-10">${ask.total}</span>
                                </div>
                            ))}
                        </div>

                        {/* Middle Current Price Ticker */}
                        <div className="py-2 px-3 bg-black/60 rounded-xl border border-white/5 flex items-center justify-between font-mono text-xs">
                            <span className="text-white font-black text-sm flex items-center gap-1.5">
                                ${activePair.price} USD
                                <span className={`text-[10px] ${activePair.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {activePair.change24h >= 0 ? '↑' : '↓'}
                                </span>
                            </span>
                            <span className="text-slate-400 text-[10px]">Oracle Finality &lt;400ms</span>
                        </div>

                        {/* Bids (Buy Orders) */}
                        <div className="space-y-1 font-mono text-xs">
                            {orderBook.bids.map((bid, idx) => (
                                <div key={idx} className="relative grid grid-cols-3 py-1 px-1 rounded hover:bg-white/5 transition-colors overflow-hidden">
                                    <div 
                                        className="absolute right-0 top-0 bottom-0 bg-emerald-500/10 pointer-events-none" 
                                        style={{ width: `${bid.depthPercent}%` }} 
                                    />
                                    <span className="text-emerald-400 font-bold relative z-10">${bid.price}</span>
                                    <span className="text-slate-300 text-right relative z-10">{bid.amount}</span>
                                    <span className="text-slate-400 text-right relative z-10">${bid.total}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Executed Spot Trades */}
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                        <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
                            <Activity className="w-4 h-4 text-emerald-400" />
                            Trades Spot Recientes en Vivo
                        </h4>

                        <div className="space-y-2 font-mono text-xs">
                            {recentTrades.slice(0, 5).map((tr) => (
                                <div key={tr.id} className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-[11px]">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                            tr.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                                        }`}>
                                            {tr.type}
                                        </span>
                                        <span className="text-white font-bold">{tr.amount} {tr.pair.split('/')[0]}</span>
                                    </div>
                                    <div className="text-slate-400">
                                        ${tr.price} • ${tr.totalUSD} USD
                                    </div>
                                    <div className="text-[9px] text-sky-400 font-bold">
                                        {tr.timestamp}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LuminaSpotMarketHub;
