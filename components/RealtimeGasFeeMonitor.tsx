import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Fuel, 
    Zap, 
    TrendingUp, 
    Clock, 
    ShieldCheck, 
    AlertTriangle, 
    RefreshCw, 
    CheckCircle2,
    DollarSign,
    Sliders,
    Layers,
    Lock,
    Coins,
    Cpu
} from 'lucide-react';

export type GasAlertLevel = 'low' | 'average' | 'high' | 'ultra_fast';

export interface GasNetworkStatus {
    network: string;
    symbol: string;
    baseFeeGwei: number;
    lowGwei: number;
    avgGwei: number;
    highGwei: number;
    estimatedTimeSec: number;
    usdCostTransfer: number;
    usdCostRwaSwap: number;
    congestionPct: number;
    decimals: number;
}

export const RealtimeGasFeeMonitor: React.FC = () => {
    const [selectedLevel, setSelectedLevel] = useState<GasAlertLevel>('average');
    const [targetMaxGwei, setTargetMaxGwei] = useState<number>(35);
    const [isAlertActive, setIsAlertActive] = useState<boolean>(true);
    const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());
    const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

    // Bondex BDXN (18 decimals) and Luke Gas Engine state
    const [bdxnBalance, setBdxnBalance] = useState<string>('125400.000000000000000000');
    const [lukeGasMode, setLukeGasMode] = useState<boolean>(true);
    const [gasPriceUnit, setGasPriceUnit] = useState<'GWEI' | 'BDXN_WEI'>('GWEI');

    // Live Gas Networks including Bondex (BDXN) & Luke Gas Engine
    const [networks, setNetworks] = useState<GasNetworkStatus[]>([
        {
            network: 'Bondex Network (BDXN L1)',
            symbol: 'BDXN',
            baseFeeGwei: 1.25,
            lowGwei: 1.0,
            avgGwei: 1.25,
            highGwei: 2.0,
            estimatedTimeSec: 1,
            usdCostTransfer: 0.0001,
            usdCostRwaSwap: 0.0005,
            congestionPct: 12,
            decimals: 18
        },
        {
            network: 'Luke Gas Engine (Lumina Hub)',
            symbol: 'LUKE',
            baseFeeGwei: 0.45,
            lowGwei: 0.35,
            avgGwei: 0.45,
            highGwei: 0.80,
            estimatedTimeSec: 0.5,
            usdCostTransfer: 0.00002,
            usdCostRwaSwap: 0.0001,
            congestionPct: 8,
            decimals: 18
        },
        {
            network: 'Ethereum Mainnet',
            symbol: 'ETH',
            baseFeeGwei: 24.2,
            lowGwei: 21,
            avgGwei: 25,
            highGwei: 38,
            estimatedTimeSec: 12,
            usdCostTransfer: 1.45,
            usdCostRwaSwap: 8.90,
            congestionPct: 78,
            decimals: 18
        },
        {
            network: 'Arbitrum One (L2)',
            symbol: 'ARB',
            baseFeeGwei: 0.12,
            lowGwei: 0.1,
            avgGwei: 0.15,
            highGwei: 0.35,
            estimatedTimeSec: 2,
            usdCostTransfer: 0.01,
            usdCostRwaSwap: 0.08,
            congestionPct: 24,
            decimals: 18
        },
        {
            network: 'Polygon PoS',
            symbol: 'POL',
            baseFeeGwei: 32.5,
            lowGwei: 30,
            avgGwei: 35,
            highGwei: 55,
            estimatedTimeSec: 3,
            usdCostTransfer: 0.012,
            usdCostRwaSwap: 0.05,
            congestionPct: 45,
            decimals: 18
        }
    ]);

    // Periodic simulation ticker
    useEffect(() => {
        const timer = setInterval(() => {
            setNetworks(prev => prev.map(net => {
                const delta = (Math.random() - 0.49) * (net.baseFeeGwei * 0.05);
                const newBase = Math.max(0.001, Number((net.baseFeeGwei + delta).toFixed(4)));
                return {
                    ...net,
                    baseFeeGwei: newBase,
                    lowGwei: Number((newBase * 0.9).toFixed(4)),
                    avgGwei: Number((newBase * 1.1).toFixed(4)),
                    highGwei: Number((newBase * 1.5).toFixed(4)),
                    congestionPct: Math.min(99, Math.max(5, Math.round(net.congestionPct + (Math.random() - 0.5) * 4)))
                };
            }));
            setLastUpdated(new Date().toLocaleTimeString());
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
            setLastUpdated(new Date().toLocaleTimeString());
        }, 600);
    };

    return (
        <div className="bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-6 shadow-xl space-y-6 backdrop-blur-2xl">
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl">
                        <Fuel className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-black text-white uppercase tracking-tight font-mono">
                                Motor de Gas Luke & Bondex (Tokens BDXN 18 Decimals)
                            </h3>
                            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold rounded">
                                LUKE GAS ENGINE ACTIVE
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 font-mono">
                            Optimización de comisiones de gas impulsada por Motor Luke y liquidación nativa en tokens BDXN con precisión de 18 decimales.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-slate-400">
                        Actualizado: {lastUpdated}
                    </span>
                    <button
                        onClick={handleRefresh}
                        className="p-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl transition-all"
                        title="Actualizar mempool"
                    >
                        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
                    </button>
                </div>
            </div>

            {/* BONDEX BDXN BALANCE & LUKE GAS TOGGLE BAR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/50 p-4 rounded-2xl border border-white/5 font-mono">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                    <Coins className="w-6 h-6 text-amber-400 shrink-0" />
                    <div className="overflow-hidden">
                        <span className="text-[10px] text-slate-400 uppercase block">Balance Bondex (BDXN)</span>
                        <p className="text-xs font-bold text-white truncate">{bdxnBalance}</p>
                        <span className="text-[9px] text-emerald-400">Precisión: 18 decimales (Wei)</span>
                    </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div>
                        <span className="text-[10px] text-slate-400 uppercase block">Motor de Gas Luke</span>
                        <span className="text-xs font-bold text-emerald-400">
                            {lukeGasMode ? 'ACELERACIÓN L2 OPTIMIZADA' : 'ESTándar'}
                        </span>
                    </div>
                    <button
                        onClick={() => setLukeGasMode(!lukeGasMode)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            lukeGasMode ? 'bg-emerald-500 text-black shadow-md' : 'bg-slate-800 text-slate-400'
                        }`}
                    >
                        {lukeGasMode ? 'Luke ON' : 'Luke OFF'}
                    </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div>
                        <span className="text-[10px] text-slate-400 uppercase block">Unidad de Gas</span>
                        <span className="text-xs font-bold text-indigo-300">{gasPriceUnit}</span>
                    </div>
                    <button
                        onClick={() => setGasPriceUnit(gasPriceUnit === 'GWEI' ? 'BDXN_WEI' : 'GWEI')}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all"
                    >
                        Cambiar Unidad
                    </button>
                </div>
            </div>

            {/* ALERT LEVEL TOGGLE & THRESHOLD CONTROLS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
                <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-2">
                        Estrategia de Alerta de Gas
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                        {(['low', 'average', 'high', 'ultra_fast'] as GasAlertLevel[]).map(lvl => (
                            <button
                                key={lvl}
                                onClick={() => setSelectedLevel(lvl)}
                                className={`py-2 px-3 rounded-xl text-[11px] font-mono font-bold uppercase transition-all ${
                                    selectedLevel === lvl
                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                                        : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {lvl === 'low' ? '🟢 Bajo (Ahorro)' : lvl === 'average' ? '🟡 Promedio' : lvl === 'high' ? '🟠 Rápido' : '🔴 Urgente'}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-2">
                        Límite Máximo de Alerta ({gasPriceUnit})
                    </label>
                    <div className="flex items-center gap-3 bg-slate-900 border border-white/10 rounded-xl px-3 py-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <input
                            type="range"
                            min={1}
                            max={100}
                            value={targetMaxGwei}
                            onChange={(e) => setTargetMaxGwei(Number(e.target.value))}
                            className="w-full accent-emerald-400 cursor-pointer"
                        />
                        <span className="font-mono text-xs text-white font-bold w-16 text-right">{targetMaxGwei} {gasPriceUnit === 'GWEI' ? 'Gwei' : 'Wei'}</span>
                    </div>
                </div>

                <div className="flex flex-col justify-between">
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400 mb-2">
                        Estado del Oráculo Luke & BDXN
                    </span>
                    <div className="flex items-center justify-between bg-white/5 px-4 py-2.5 rounded-xl border border-white/10">
                        <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${isAlertActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                            <span className="text-xs font-mono text-white font-bold">
                                {isAlertActive ? 'Motor Luke Activo' : 'Silenciado'}
                            </span>
                        </div>
                        <button
                            onClick={() => setIsAlertActive(!isAlertActive)}
                            className={`text-[10px] font-mono px-2.5 py-1 rounded-lg font-bold transition-all ${
                                isAlertActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'
                            }`}
                        >
                            {isAlertActive ? 'Desactivar' : 'Activar'}
                        </button>
                    </div>
                </div>
            </div>

            {/* NETWORKS GAS TABLE / CARDS WITH BONDEX & LUKE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {networks.map(net => {
                    const rawGwei = selectedLevel === 'low' ? net.lowGwei : selectedLevel === 'average' ? net.avgGwei : selectedLevel === 'high' ? net.highGwei : (net.highGwei * 1.25);
                    const selectedVal = gasPriceUnit === 'GWEI' ? rawGwei : (rawGwei * 1e9);
                    const isExceeding = rawGwei > targetMaxGwei;

                    return (
                        <div 
                            key={net.network}
                            className={`p-4 rounded-2xl border transition-all space-y-3 bg-slate-950/70 ${
                                isExceeding && isAlertActive
                                    ? 'border-amber-500/50 bg-amber-500/5'
                                    : 'border-white/10 hover:border-emerald-500/40'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold font-mono text-white">{net.symbol}</span>
                                <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                                    net.congestionPct > 70 ? 'bg-rose-500/20 text-rose-400' :
                                    net.congestionPct > 40 ? 'bg-amber-500/20 text-amber-400' :
                                    'bg-emerald-500/20 text-emerald-400'
                                }`}>
                                    {net.congestionPct}% Red
                                </span>
                            </div>

                            <div>
                                <p className="text-[11px] text-slate-400 truncate">{net.network}</p>
                                <div className="text-xl font-black font-mono text-white mt-1 tabular-nums">
                                    {gasPriceUnit === 'GWEI' ? selectedVal.toFixed(2) : selectedVal.toExponential(2)} <span className="text-xs font-normal text-slate-400">{gasPriceUnit}</span>
                                </div>
                            </div>

                            <div className="space-y-1 text-[11px] font-mono border-t border-white/5 pt-2 text-slate-300">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Transfer:</span>
                                    <span className="text-emerald-400">${net.usdCostTransfer.toFixed(4)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">RWA Swap:</span>
                                    <span className="text-indigo-400">${net.usdCostRwaSwap.toFixed(4)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Decimales:</span>
                                    <span className="text-amber-300 font-bold">{net.decimals} (Wei)</span>
                                </div>
                            </div>

                            {isExceeding && isAlertActive && (
                                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-300 flex items-center gap-1.5">
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                    <span>Supera tu umbral</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RealtimeGasFeeMonitor;
