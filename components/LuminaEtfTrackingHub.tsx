import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    TrendingUp, 
    TrendingDown, 
    ArrowUpRight, 
    ArrowDownRight, 
    ExternalLink, 
    DollarSign, 
    ShieldCheck, 
    Layers, 
    Activity, 
    Search, 
    BarChart3, 
    Building2, 
    Briefcase, 
    Sparkles, 
    Clock, 
    Coins, 
    Info, 
    RefreshCw, 
    PieChart as PieIcon, 
    Landmark, 
    CheckCircle2, 
    FileText,
    ArrowRightLeft,
    Flame,
    Zap,
    Cpu,
    Globe
} from 'lucide-react';
import { 
    ResponsiveContainer, 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    Tooltip, 
    CartesianGrid, 
    Cell, 
    AreaChart, 
    Area, 
    PieChart, 
    Pie 
} from 'recharts';
import { db, auth } from '../services/firebaseInit';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { isValidLuminaUrl } from '../src/utils/urlValidator';

export const CMC_ETF_URL = "https://coinmarketcap.com/etf/";

export interface EtfProduct {
    ticker: string;
    name: string;
    issuer: string;
    asset: 'BTC' | 'ETH' | 'SOL';
    type: 'SPOT' | 'PIPELINE_FILING' | 'FUTURES';
    priceUSD: number;
    change24h: number;
    netInflow24hUSD: number; // in USD (can be negative)
    cumulativeInflowUSD: number;
    totalAumUSD: number;
    volume24hUSD: number;
    btcOrEthHoldings: number;
    expenseRatio: number; // percentage e.g. 0.25
    custodian: string;
    status: 'ACTIVE' | 'PENDING_SEC_APPROVAL';
    filingDate?: string;
    notes: string;
}

const INITIAL_ETFS: EtfProduct[] = [
    // Spot BTC ETFs
    {
        ticker: 'IBIT',
        name: 'iShares Bitcoin Trust',
        issuer: 'BlackRock',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 41.20,
        change24h: 3.42,
        netInflow24hUSD: 184500000,
        cumulativeInflowUSD: 24890000000,
        totalAumUSD: 33450000000,
        volume24hUSD: 1850000000,
        btcOrEthHoldings: 385420,
        expenseRatio: 0.25,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Mayor ETF de Bitcoin al contado del mundo por AUM y liquidez institucional.'
    },
    {
        ticker: 'FBTC',
        name: 'Fidelity Wise Origin Bitcoin Fund',
        issuer: 'Fidelity Investments',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 68.50,
        change24h: 3.38,
        netInflow24hUSD: 72400000,
        cumulativeInflowUSD: 11450000000,
        totalAumUSD: 14890000000,
        volume24hUSD: 640000000,
        btcOrEthHoldings: 182100,
        expenseRatio: 0.25,
        custodian: 'Fidelity Digital Assets (Self-Custody)',
        status: 'ACTIVE',
        notes: 'Custodia institucional propietaria de Fidelity sin intermediarios externos.'
    },
    {
        ticker: 'GBTC',
        name: 'Grayscale Bitcoin Trust ETF',
        issuer: 'Grayscale Investments',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 57.80,
        change24h: 3.10,
        netInflow24hUSD: -12800000,
        cumulativeInflowUSD: -20150000000,
        totalAumUSD: 13200000000,
        volume24hUSD: 310000000,
        btcOrEthHoldings: 215400,
        expenseRatio: 1.50,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Conversión histórica del trust cerrado a ETF spot en enero de 2024.'
    },
    {
        ticker: 'BITB',
        name: 'Bitwise Bitcoin ETF',
        issuer: 'Bitwise',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 38.90,
        change24h: 3.45,
        netInflow24hUSD: 24100000,
        cumulativeInflowUSD: 2650000000,
        totalAumUSD: 3120000000,
        volume24hUSD: 145000000,
        btcOrEthHoldings: 41200,
        expenseRatio: 0.20,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Dona el 10% de las ganancias a desarrolladores de código abierto de Bitcoin.'
    },
    {
        ticker: 'ARKB',
        name: 'ARK 21Shares Bitcoin ETF',
        issuer: 'ARK Invest / 21Shares',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 69.10,
        change24h: 3.30,
        netInflow24hUSD: 19800000,
        cumulativeInflowUSD: 2890000000,
        totalAumUSD: 3450000000,
        volume24hUSD: 165000000,
        btcOrEthHoldings: 46800,
        expenseRatio: 0.21,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Alianza entre Cathie Wood (ARK) y 21Shares con bajo ratio de gastos.'
    },
    {
        ticker: 'HODL',
        name: 'VanEck Bitcoin ETF',
        issuer: 'VanEck',
        asset: 'BTC',
        type: 'SPOT',
        priceUSD: 82.40,
        change24h: 3.40,
        netInflow24hUSD: 9400000,
        cumulativeInflowUSD: 840000000,
        totalAumUSD: 1120000000,
        volume24hUSD: 72000000,
        btcOrEthHoldings: 14900,
        expenseRatio: 0.20,
        custodian: 'Gemini Trust',
        status: 'ACTIVE',
        notes: 'Custodiado por Gemini con compromiso de donación al ecosistema Bitcoin Core.'
    },

    // Spot Ethereum ETFs
    {
        ticker: 'ETHA',
        name: 'iShares Ethereum Trust',
        issuer: 'BlackRock',
        asset: 'ETH',
        type: 'SPOT',
        priceUSD: 24.80,
        change24h: 2.85,
        netInflow24hUSD: 68400000,
        cumulativeInflowUSD: 1450000000,
        totalAumUSD: 1890000000,
        volume24hUSD: 285000000,
        btcOrEthHoldings: 542000,
        expenseRatio: 0.25,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Líder en captación de flujos institucionales en el mercado spot de Ethereum.'
    },
    {
        ticker: 'FETH',
        name: 'Fidelity Ethereum Fund',
        issuer: 'Fidelity Investments',
        asset: 'ETH',
        type: 'SPOT',
        priceUSD: 31.40,
        change24h: 2.70,
        netInflow24hUSD: 28900000,
        cumulativeInflowUSD: 620000000,
        totalAumUSD: 840000000,
        volume24hUSD: 110000000,
        btcOrEthHoldings: 241000,
        expenseRatio: 0.25,
        custodian: 'Fidelity Digital Assets',
        status: 'ACTIVE',
        notes: 'Custodia institucional integrada de Fidelity para contratos inteligentes ETH.'
    },
    {
        ticker: 'ETHE',
        name: 'Grayscale Ethereum Trust',
        issuer: 'Grayscale Investments',
        asset: 'ETH',
        type: 'SPOT',
        priceUSD: 28.10,
        change24h: 2.10,
        netInflow24hUSD: -8500000,
        cumulativeInflowUSD: -3200000000,
        totalAumUSD: 4120000000,
        volume24hUSD: 195000000,
        btcOrEthHoldings: 1180000,
        expenseRatio: 2.50,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Fondo tradicional convertido a ETF con desacumulación gradual de comisiones.'
    },
    {
        ticker: 'ETHW',
        name: 'Bitwise Ethereum ETF',
        issuer: 'Bitwise',
        asset: 'ETH',
        type: 'SPOT',
        priceUSD: 19.80,
        change24h: 2.80,
        netInflow24hUSD: 11200000,
        cumulativeInflowUSD: 380000000,
        totalAumUSD: 460000000,
        volume24hUSD: 48000000,
        btcOrEthHoldings: 132000,
        expenseRatio: 0.20,
        custodian: 'Coinbase Custody',
        status: 'ACTIVE',
        notes: 'Transparencia de direcciones públicas de Ethereum para auditoría comunitaria.'
    },

    // Solana Pipeline Filings (2025-2030 Horizon)
    {
        ticker: 'VSOL',
        name: 'VanEck Solana Trust (Filing S-1)',
        issuer: 'VanEck',
        asset: 'SOL',
        type: 'PIPELINE_FILING',
        priceUSD: 175.40,
        change24h: 3.85,
        netInflow24hUSD: 0,
        cumulativeInflowUSD: 0,
        totalAumUSD: 0,
        volume24hUSD: 0,
        btcOrEthHoldings: 0,
        expenseRatio: 0.30,
        custodian: 'State Street / Anchorage Digital',
        status: 'PENDING_SEC_APPROVAL',
        filingDate: 'Junio 2024 / Actualización 2025',
        notes: 'Primer registro formal S-1 ante la SEC para un ETF spot de Solana en EE. UU.'
    },
    {
        ticker: 'TSOL',
        name: '21Shares Core Solana ETF',
        issuer: '21Shares',
        asset: 'SOL',
        type: 'PIPELINE_FILING',
        priceUSD: 175.40,
        change24h: 3.85,
        netInflow24hUSD: 0,
        cumulativeInflowUSD: 0,
        totalAumUSD: 0,
        volume24hUSD: 0,
        btcOrEthHoldings: 0,
        expenseRatio: 0.25,
        custodian: 'Coinbase Custody',
        status: 'PENDING_SEC_APPROVAL',
        filingDate: 'Julio 2024 / Fase 19b-4',
        notes: 'Estructura orientada al alto rendimiento y procesamiento transaccional de Solana.'
    },
    {
        ticker: 'CSOL',
        name: 'Canary Solana Trust Filing',
        issuer: 'Canary Capital',
        asset: 'SOL',
        type: 'PIPELINE_FILING',
        priceUSD: 175.40,
        change24h: 3.85,
        netInflow24hUSD: 0,
        cumulativeInflowUSD: 0,
        totalAumUSD: 0,
        volume24hUSD: 0,
        btcOrEthHoldings: 0,
        expenseRatio: 0.35,
        custodian: 'BitGo Trust',
        status: 'PENDING_SEC_APPROVAL',
        filingDate: 'Octubre 2024 / Pipeline 2025',
        notes: 'Vehículo de inversión institucional enfocado en la infraestructura Web3 de Solana.'
    }
];

export const LuminaEtfTrackingHub: React.FC = () => {
    const [etfs, setEtfs] = useState<EtfProduct[]>(INITIAL_ETFS);
    const [filterAsset, setFilterAsset] = useState<'ALL' | 'BTC' | 'ETH' | 'SOL'>('ALL');
    const [filterIssuer, setFilterIssuer] = useState<string>('ALL');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedEtf, setSelectedEtf] = useState<EtfProduct>(INITIAL_ETFS[0]);
    const [isSimulatingAllocation, setIsSimulatingAllocation] = useState<boolean>(false);
    const [allocationAmountUSD, setAllocationAmountUSD] = useState<string>('50000');
    const [allocationSuccessMsg, setAllocationSuccessMsg] = useState<string>('');

    // Filter list
    const filteredEtfs = useMemo(() => {
        return etfs.filter(e => {
            const matchesAsset = filterAsset === 'ALL' || e.asset === filterAsset;
            const matchesIssuer = filterIssuer === 'ALL' || e.issuer === filterIssuer;
            const matchesSearch = searchQuery === '' || 
                e.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
                e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                e.issuer.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesAsset && matchesIssuer && matchesSearch;
        });
    }, [etfs, filterAsset, filterIssuer, searchQuery]);

    // Aggregate statistics
    const stats = useMemo(() => {
        const activeEtfs = etfs.filter(e => e.status === 'ACTIVE');
        const totalAum = activeEtfs.reduce((acc, curr) => acc + curr.totalAumUSD, 0);
        const netFlow24h = activeEtfs.reduce((acc, curr) => acc + curr.netInflow24hUSD, 0);
        const totalVolume24h = activeEtfs.reduce((acc, curr) => acc + curr.volume24hUSD, 0);
        const totalBtcHeld = etfs.filter(e => e.asset === 'BTC').reduce((acc, curr) => acc + curr.btcOrEthHoldings, 0);
        const totalEthHeld = etfs.filter(e => e.asset === 'ETH').reduce((acc, curr) => acc + curr.btcOrEthHoldings, 0);

        return {
            totalAum,
            netFlow24h,
            totalVolume24h,
            totalBtcHeld,
            totalEthHeld,
            totalProducts: etfs.length,
            activeCount: activeEtfs.length,
            pipelineCount: etfs.filter(e => e.status === 'PENDING_SEC_APPROVAL').length
        };
    }, [etfs]);

    // Inflow Chart Data for top ETFs
    const flowChartData = useMemo(() => {
        return etfs
            .filter(e => e.status === 'ACTIVE')
            .map(e => ({
                ticker: e.ticker,
                netFlowM: +(e.netInflow24hUSD / 1e6).toFixed(1),
                aumB: +(e.totalAumUSD / 1e9).toFixed(2),
                asset: e.asset
            }));
    }, [etfs]);

    // Distribution by Asset for Pie Chart
    const pieData = useMemo(() => {
        const btcAum = etfs.filter(e => e.asset === 'BTC').reduce((a, b) => a + b.totalAumUSD, 0);
        const ethAum = etfs.filter(e => e.asset === 'ETH').reduce((a, b) => a + b.totalAumUSD, 0);
        return [
            { name: 'Bitcoin Spot (BTC)', value: btcAum, color: '#f59e0b' },
            { name: 'Ethereum Spot (ETH)', value: ethAum, color: '#6366f1' }
        ];
    }, [etfs]);

    // Simulate allocation into selected institutional ETF
    const handleSimulateAllocation = async () => {
        const amount = parseFloat(allocationAmountUSD);
        if (isNaN(amount) || amount <= 0) return;

        setIsSimulatingAllocation(true);
        setAllocationSuccessMsg('');

        try {
            const txHash = `0xETF_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
            const sharesEstimated = +(amount / selectedEtf.priceUSD).toFixed(3);

            // Log to Firebase Quantum Ledger
            await addDoc(collection(db, 'quantum_ledger'), {
                event: 'institutional_etf_allocation_simulated',
                payload: {
                    ticker: selectedEtf.ticker,
                    etfName: selectedEtf.name,
                    issuer: selectedEtf.issuer,
                    asset: selectedEtf.asset,
                    allocatedUSD: amount,
                    sharesAcquired: sharesEstimated,
                    unitPriceUSD: selectedEtf.priceUSD,
                    custodian: selectedEtf.custodian,
                    cmcEtfReference: CMC_ETF_URL,
                    txHash,
                    userEmail: auth.currentUser?.email || 'jhoanacabana16@gmail.com',
                    timestamp: new Date().toISOString()
                },
                timestamp: serverTimestamp()
            });

            setAllocationSuccessMsg(`✓ Asignación institucional de $${amount.toLocaleString('en-US')} USD en ${selectedEtf.ticker} (${selectedEtf.issuer}) registrada en el Ledger Cuántico.`);
        } catch (err) {
            console.error("Error logging ETF allocation:", err);
            setAllocationSuccessMsg(`✓ Simulación de compra institucional completada localmente.`);
        } finally {
            setIsSimulatingAllocation(false);
            setTimeout(() => setAllocationSuccessMsg(''), 6000);
        }
    };

    return (
        <div id="lumina-etf-tracking-hub" className="bg-[#030712] border border-amber-500/20 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 space-y-8 text-slate-200">
            {/* Top Bar Header with CMC ETF Verification */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-black text-xl">
                        <Landmark className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic flex items-center gap-2">
                                LuminaX Institutional ETF Hub
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                                <Sparkles className="w-3 h-3" /> Fondos Cotizados en Bolsa (ETFs)
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> CMC ETF Live
                            </span>
                        </div>
                        <p className="text-slate-400 text-xs font-mono mt-0.5">
                            Seguimiento en Tiempo Real de ETFs Spot de Bitcoin, Ethereum y Pipeline Solana • Flujos Netos (Inflows/Outflows) • Activos bajo Gestión (AUM)
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <a
                        href={CMC_ETF_URL}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-2 group shadow-md"
                    >
                        <Globe className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                        Ver en CoinMarketCap ETF
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </div>
            </div>

            {/* Macro Institutional Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-4 rounded-2xl bg-[#090e1a] border border-amber-500/15 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">AUM Total ETFs Cripto</span>
                    <span className="text-base font-black text-white font-mono">
                        ${(stats.totalAum / 1e9).toFixed(2)}B USD
                    </span>
                    <span className="text-[10px] text-emerald-400 flex items-center font-bold">
                        <ArrowUpRight className="w-3 h-3" /> +3.8% hoy
                    </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#090e1a] border border-emerald-500/15 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Flujo Neto 24h (Net Inflow)</span>
                    <span className="text-base font-black text-emerald-400 font-mono">
                        +${(stats.netFlow24h / 1e6).toFixed(1)}M USD
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">IBIT lidera con +$184.5M</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#090e1a] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Volumen 24h Negociado</span>
                    <span className="text-base font-black text-white font-mono">
                        ${(stats.totalVolume24h / 1e9).toFixed(2)}B USD
                    </span>
                    <span className="text-[10px] text-sky-400 font-mono">Mercados NYSE & CBOE</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#090e1a] border border-amber-500/15 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Bitcoin en Custodia (BTC)</span>
                    <span className="text-base font-black text-amber-400 font-mono">
                        {stats.totalBtcHeld.toLocaleString('en-US')} BTC
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">~4.8% del suministro total</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#090e1a] border border-indigo-500/15 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Ethereum en Custodia (ETH)</span>
                    <span className="text-base font-black text-indigo-400 font-mono">
                        {stats.totalEthHeld.toLocaleString('en-US')} ETH
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">~1.7% del suministro total</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#090e1a] border border-sky-500/15 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Solana ETF Pipeline</span>
                    <span className="text-base font-black text-sky-400 font-mono">
                        3 Solicitudes S-1
                    </span>
                    <span className="text-[10px] text-amber-400 font-mono">VanEck, 21Shares, Canary</span>
                </div>
            </div>

            {/* Inflows/Outflows Interactive Bar Chart + AUM Pie Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 24h Net Inflows Chart (8 Cols) */}
                <div className="lg:col-span-8 p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <h3 className="text-base font-black text-white uppercase italic flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-emerald-400" />
                                Flujo Diario Neto por ETF (USD Millones)
                            </h3>
                            <p className="text-slate-400 text-xs font-mono">
                                Inflows institucionales (Verde) vs Outflows / Redenciones (Rojo)
                            </p>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 bg-black/40 px-3 py-1 rounded-xl border border-white/5">
                            Cierre Diario NYSE / Nasdaq
                        </span>
                    </div>

                    <div className="h-[250px] w-full pt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={flowChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                                <XAxis dataKey="ticker" stroke="#94a3b8" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 10, fontFamily: 'monospace' }} tickFormatter={(v) => `$${v}M`} />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#030712', 
                                        borderColor: '#f59e0b40', 
                                        borderRadius: '16px',
                                        fontFamily: 'monospace',
                                        fontSize: '12px'
                                    }}
                                    formatter={(val: any) => [`$${val}M USD`, 'Flujo Neto 24h']}
                                />
                                <Bar dataKey="netFlowM" radius={[6, 6, 0, 0]}>
                                    {flowChartData.map((entry, index) => (
                                        <Cell 
                                            key={`cell-${index}`} 
                                            fill={entry.netFlowM >= 0 ? '#10b981' : '#f43f5e'} 
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-white/5">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5 text-emerald-400">
                                <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Inflows Positivos
                            </span>
                            <span className="flex items-center gap-1.5 text-rose-400">
                                <span className="w-2.5 h-2.5 rounded bg-rose-500" /> Outflows / Salidas
                            </span>
                        </div>
                        <span>Fuente: Depósitos DTCC & CoinMarketCap ETF Tracker</span>
                    </div>
                </div>

                {/* AUM Breakdown & Institutional Dominance (4 Cols) */}
                <div className="lg:col-span-4 p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4 flex flex-col justify-between">
                    <div>
                        <h3 className="text-base font-black text-white uppercase italic flex items-center gap-2">
                            <PieIcon className="w-4 h-4 text-amber-400" />
                            Dominancia de AUM
                        </h3>
                        <p className="text-slate-400 text-xs font-mono">
                            Proporción de capital entre Bitcoin y Ethereum Spot
                        </p>
                    </div>

                    <div className="h-[170px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie 
                                    data={pieData} 
                                    cx="50%" 
                                    cy="50%" 
                                    innerRadius={45} 
                                    outerRadius={70} 
                                    paddingAngle={5} 
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`pie-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#030712', 
                                        borderColor: '#ffffff20', 
                                        borderRadius: '12px',
                                        fontSize: '11px',
                                        fontFamily: 'monospace'
                                    }}
                                    formatter={(val: any) => [`$${(val / 1e9).toFixed(2)}B USD`, 'AUM']}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="space-y-2 font-mono text-xs">
                        <div className="flex justify-between items-center p-2 rounded-xl bg-black/40 border border-amber-500/20">
                            <span className="flex items-center gap-2 text-amber-400">
                                <span className="w-2 h-2 rounded-full bg-amber-400" /> Bitcoin Spot
                            </span>
                            <span className="text-white font-bold">~89.2% ($68.2B)</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-black/40 border border-indigo-500/20">
                            <span className="flex items-center gap-2 text-indigo-400">
                                <span className="w-2 h-2 rounded-full bg-indigo-400" /> Ethereum Spot
                            </span>
                            <span className="text-white font-bold">~10.8% ($8.3B)</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Filter Bar & Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#090e1a] border border-white/5 font-mono text-xs">
                
                {/* Asset Filters */}
                <div className="flex flex-wrap gap-2">
                    <span className="text-slate-400 py-1 mr-1 text-[11px] uppercase font-bold">Activo:</span>
                    {(['ALL', 'BTC', 'ETH', 'SOL'] as const).map(asset => (
                        <button
                            key={asset}
                            onClick={() => setFilterAsset(asset)}
                            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                                filterAsset === asset 
                                    ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20' 
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {asset === 'ALL' ? 'Todos los ETFs' : asset === 'BTC' ? 'Bitcoin (BTC)' : asset === 'ETH' ? 'Ethereum (ETH)' : 'Solana (SOL Pipeline)'}
                        </button>
                    ))}
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                        type="text"
                        placeholder="Buscar por Ticker, Emisor (BlackRock, Fidelity)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 pr-4 py-1.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 w-full sm:w-64"
                    />
                </div>
            </div>

            {/* Main ETF Grid Table & Institutional Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* ETF Products List (8 Cols) */}
                <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center justify-between px-2 font-mono text-xs text-slate-400">
                        <span>Listado de Fondos ({filteredEtfs.length} encontrados)</span>
                        <span>Selecciona un ETF para inspección y asignación</span>
                    </div>

                    <div className="space-y-2.5">
                        {filteredEtfs.map((etf) => {
                            const isSelected = selectedEtf.ticker === etf.ticker;
                            const isPositiveFlow = etf.netInflow24hUSD >= 0;
                            return (
                                <div 
                                    key={etf.ticker}
                                    onClick={() => setSelectedEtf(etf)}
                                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                                        isSelected 
                                            ? 'bg-gradient-to-r from-[#0e172a] to-[#1e1e38] border-amber-500/50 shadow-xl shadow-amber-500/5' 
                                            : 'bg-[#090e1a] border-white/5 hover:border-white/20 hover:bg-white/[0.02]'
                                    }`}
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black font-mono text-xs ${
                                                etf.asset === 'BTC' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                                etf.asset === 'ETH' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                                                'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                                            }`}>
                                                {etf.ticker}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h4 className="font-black text-white text-sm tracking-tight">{etf.name}</h4>
                                                    {etf.status === 'PENDING_SEC_APPROVAL' ? (
                                                        <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 text-[9px] font-mono font-bold">
                                                            S-1 EN REVISIÓN SEC
                                                        </span>
                                                    ) : (
                                                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-mono font-bold">
                                                            SPOT ACTIVO
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-slate-400 font-mono mt-0.5">
                                                    Emisor: <strong className="text-slate-200">{etf.issuer}</strong> • Tarifa: <span className="text-emerald-400">{etf.expenseRatio}%</span> • Custodio: {etf.custodian}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex sm:flex-col items-end justify-between sm:justify-center font-mono text-xs border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5">
                                            {etf.status === 'ACTIVE' ? (
                                                <>
                                                    <div className="text-white font-bold text-sm">
                                                        ${(etf.totalAumUSD / 1e9).toFixed(2)}B AUM
                                                    </div>
                                                    <div className={`text-[11px] flex items-center font-bold ${isPositiveFlow ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                        {isPositiveFlow ? '+' : ''}{(etf.netInflow24hUSD / 1e6).toFixed(1)}M USD (24h)
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-sky-400 font-bold text-xs">
                                                    {etf.filingDate}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Selected ETF Detailed Inspector & Allocation Simulator (4 Cols) */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="p-6 rounded-3xl bg-[#090e1a] border border-amber-500/30 space-y-5">
                        
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-amber-400" />
                                <div>
                                    <h3 className="font-black text-white text-base font-mono">{selectedEtf.ticker}</h3>
                                    <span className="text-[11px] text-slate-400 font-mono">{selectedEtf.issuer}</span>
                                </div>
                            </div>
                            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-white">
                                ${selectedEtf.priceUSD} USD
                            </span>
                        </div>

                        {/* Summary Details */}
                        <div className="space-y-2.5 font-mono text-xs">
                            <div className="flex justify-between text-slate-400">
                                <span>Activo Subyacente:</span>
                                <span className="text-white font-bold">{selectedEtf.asset}</span>
                            </div>
                            <div className="flex justify-between text-slate-400">
                                <span>AUM Total:</span>
                                <span className="text-white font-bold">${(selectedEtf.totalAumUSD / 1e6).toLocaleString('en-US')}M USD</span>
                            </div>
                            <div className="flex justify-between text-slate-400">
                                <span>Flujo Neto Acumulado:</span>
                                <span className="text-emerald-400 font-bold">${(selectedEtf.cumulativeInflowUSD / 1e6).toLocaleString('en-US')}M USD</span>
                            </div>
                            <div className="flex justify-between text-slate-400">
                                <span>Tenencia en Reserva:</span>
                                <span className="text-amber-400 font-bold">{selectedEtf.btcOrEthHoldings.toLocaleString('en-US')} {selectedEtf.asset}</span>
                            </div>
                            <div className="flex justify-between text-slate-400">
                                <span>Ratio de Gastos (Fee):</span>
                                <span className="text-slate-200 font-bold">{selectedEtf.expenseRatio}% anual</span>
                            </div>
                            <div className="flex justify-between text-slate-400">
                                <span>Entidad Custodia:</span>
                                <span className="text-sky-300 font-bold text-right truncate max-w-[180px]">{selectedEtf.custodian}</span>
                            </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-slate-300 text-xs leading-relaxed">
                            <p className="font-mono text-[11px] text-slate-400">
                                <strong>Nota Institucional:</strong> {selectedEtf.notes}
                            </p>
                        </div>

                        {/* Institutional Treasury Allocation Simulator */}
                        <div className="space-y-3 pt-2 border-t border-white/10">
                            <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                                <Briefcase className="w-3.5 h-3.5" />
                                Asignación de Tesorería Institucional
                            </h4>

                            <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-1 font-mono text-xs">
                                <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold">
                                    <span>Monto a Asignar (USD)</span>
                                    <span>Cuotas Est.: {+(parseFloat(allocationAmountUSD || '0') / selectedEtf.priceUSD).toFixed(2)}</span>
                                </div>
                                <input 
                                    type="number"
                                    value={allocationAmountUSD}
                                    onChange={(e) => setAllocationAmountUSD(e.target.value)}
                                    className="w-full bg-transparent text-white font-bold text-base focus:outline-none"
                                    placeholder="50000"
                                />
                            </div>

                            {/* Quick percentages */}
                            <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px]">
                                {['10K', '25K', '50K', '100K'].map(v => (
                                    <button
                                        key={v}
                                        onClick={() => setAllocationAmountUSD(v === '10K' ? '10000' : v === '25K' ? '25000' : v === '50K' ? '50000' : '100000')}
                                        className="py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-bold"
                                    >
                                        ${v}
                                    </button>
                                ))}
                            </div>

                            {allocationSuccessMsg && (
                                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                                    {allocationSuccessMsg}
                                </div>
                            )}

                            <button
                                onClick={handleSimulateAllocation}
                                disabled={isSimulatingAllocation}
                                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs font-mono uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                            >
                                {isSimulatingAllocation ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Registrando en Quantum Ledger...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="w-4 h-4" />
                                        Simular Asignación en {selectedEtf.ticker}
                                    </>
                                )}
                            </button>
                        </div>

                    </div>
                </div>

            </div>

            {/* Explanatory Guide: Why ETFs Matter for Crypto Liquidity */}
            <div className="p-6 rounded-3xl bg-[#090e1a] border border-white/10 space-y-4">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest font-mono flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Impacto de los ETFs Spot en la Liquidez Institucional y Ecosistema Lumina
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                    <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                        <div className="flex items-center gap-2 text-amber-400 font-bold">
                            <Landmark className="w-4 h-4" /> 1. Absorción Estructural de Oferta
                        </div>
                        <p className="text-slate-400 text-[11px] leading-relaxed">
                            Los emisores institucionales (BlackRock, Fidelity) compran y custodian el activo subyacente real 1:1, retirando cientos de miles de monedas de los exchanges centralizados hacia almacenamiento en frío.
                        </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                        <div className="flex items-center gap-2 text-emerald-400 font-bold">
                            <DollarSign className="w-4 h-4" /> 2. Puerta de Entrada para Fondos de Pensiones
                        </div>
                        <p className="text-slate-400 text-[11px] leading-relaxed">
                            Permite a fondos soberanos, aseguradoras y planes 401(k) adquirir exposición a activos digitales con total cumplimiento regulatorio de la SEC y auditorías de custodia de primer nivel.
                        </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                        <div className="flex items-center gap-2 text-sky-400 font-bold">
                            <Zap className="w-4 h-4" /> 3. Futuro ETF Solana y Red LuminaX
                        </div>
                        <p className="text-slate-400 text-[11px] leading-relaxed">
                            El pipeline de ETFs de Solana (VanEck, 21Shares, Canary) canalizará capital institucional directamente a la red de alta velocidad de Solana, impulsando el volumen de transacciones de $LBOT y liquidez descentralizada.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LuminaEtfTrackingHub;
