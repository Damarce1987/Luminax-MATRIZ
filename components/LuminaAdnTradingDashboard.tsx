import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cpu, Activity, TrendingUp, Sliders, Play, Square, Shield, 
    RefreshCw, Layers, DollarSign, Database, Award, Info, Lock, CheckCircle2, ChevronRight, Zap
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

interface DNAHelixNode {
    id: number;
    base: 'A' | 'T' | 'C' | 'G';
    state: 'Optimal' | 'Degraded' | 'Healing';
    positionX: number;
}

const LuminaAdnTradingDashboard: React.FC = () => {
    // Tab selector inside this module
    const [subTab, setSubTab] = useState<'lbot' | 'frequency' | 'dna' | 'distributor'>('lbot');

    // --- FEATURE 1: LBOT CORE STATE (Connected globally for dual-monitoring) ---
    const isTradingActive = useAppStore(state => state.isLuminaTradingActive);
    const setIsTradingActive = useAppStore(state => state.setLuminaTradingActive);
    const riskProfile = useAppStore(state => state.luminaTradingRisk);
    const setRiskProfile = useAppStore(state => state.setLuminaTradingRisk);
    
    const [volatilityFilter, setVolatilityFilter] = useState<number>(85); // %
    const [tradingLog, setTradingLog] = useState<string[]>([
        'Iniciando secuencia LBOT Core...',
        'Conexión segura de Nitro Enclave establecida.',
        'Saneamiento de volatilidad en USD activo.'
    ]);
    
    const simulatedPrice = useAppStore(state => state.luminaTradingPrice);
    const setSimulatedPrice = useAppStore(state => state.setLuminaTradingPrice);
    const profitAccumulated = useAppStore(state => state.luminaTradingProfit);
    const setProfitAccumulated = useAppStore(state => state.setLuminaTradingProfit);

    // --- FEATURE 2: FREQUENC Y FILTER STATE ---
    const [frequencyHz, setFrequencyHz] = useState<number>(432); // Hz
    const [signalIntensity, setSignalIntensity] = useState<number>(92); // %
    const [echoesDetected, setEchoesDetected] = useState<number>(124);

    // --- FEATURE 3: BINARY DNA DEGRADATION/HEALING STATE ---
    const [dnaSequence, setDnaSequence] = useState<DNAHelixNode[]>([
        { id: 1, base: 'A', state: 'Optimal', positionX: 10 },
        { id: 2, base: 'T', state: 'Optimal', positionX: 30 },
        { id: 3, base: 'C', state: 'Degraded', positionX: 50 },
        { id: 4, base: 'G', state: 'Optimal', positionX: 70 },
        { id: 5, base: 'A', state: 'Optimal', positionX: 90 },
        { id: 6, base: 'T', state: 'Degraded', positionX: 110 },
        { id: 7, base: 'G', state: 'Optimal', positionX: 130 },
        { id: 8, base: 'C', state: 'Optimal', positionX: 150 },
    ]);
    const [isHealing, setIsHealing] = useState<boolean>(false);

    // --- FEATURE 4: PROFIT DISTRIBUTION ENGINE STATE ---
    const [communitySplit, setCommunitySplit] = useState<number>(40); // %
    const [stakingSplit, setStakingSplit] = useState<number>(35); // %
    const creatorSplit = 100 - communitySplit - stakingSplit;

    // Simulated real-time tick for LBOT and Frequency signals
    useEffect(() => {
        if (!isTradingActive) return;

        const interval = setInterval(() => {
            // Price fluctuation simulation
            setSimulatedPrice(prev => {
                const change = (Math.random() - 0.49) * 0.02; // general positive trend
                return parseFloat(Math.max(0.5, prev + change).toFixed(3));
            });

            // Profit accumulation simulation based on risk profile
            setProfitAccumulated(prev => {
                const multiplier = riskProfile === 'conservative' ? 0.05 : riskProfile === 'balanced' ? 0.12 : 0.25;
                const gain = Math.abs(Math.random() * multiplier);
                return parseFloat((prev + gain).toFixed(2));
            });

            // Random log outputs
            const tradeActions = [
                `Arbitraje completado en nodo local. Rendimiento: +$${(Math.random()*2).toFixed(2)} USD`,
                `Filtro de Frecuencia mitigó ruido espectral: ${frequencyHz}Hz alineado.`,
                `Secuencia de ADN evaluada: Sin desbordamientos de buffer recursivos.`,
                `Verificado bloque de gobernanza en Nitro Enclaves.`,
                `Privacidad de Yo (DID + ZKP) asegurada en transacción de egreso.`
            ];
            const randomMsg = tradeActions[Math.floor(Math.random() * tradeActions.length)];
            setTradingLog(prev => [randomMsg, ...prev.slice(0, 4)]);

            // Signal random fluctuation
            setEchoesDetected(prev => Math.max(10, prev + Math.floor((Math.random() - 0.5) * 6)));
        }, 3000);

        return () => clearInterval(interval);
    }, [isTradingActive, riskProfile, frequencyHz]);

    // Handle DNA self-repair click
    const handleSelfRepair = () => {
        setIsHealing(true);
        setTradingLog(prev => ['Iniciando reparación de ADN Binario y algoritmos autorrecuperables...', ...prev]);
        setTimeout(() => {
            setDnaSequence(prev => prev.map(node => ({ ...node, state: 'Optimal' })));
            setIsHealing(false);
            setTradingLog(prev => ['Estructura de ADN curada con éxito. Integridad del Sistema: 100%.', ...prev]);
        }, 1500);
    };

    return (
        <div className="bg-[#030712] border-2 border-indigo-500/20 rounded-[40px] overflow-hidden shadow-2xl p-8 md:p-10 space-y-8 relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 blur-[130px] rounded-full pointer-events-none" />

            {/* Title Block */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-3xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <Zap className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">LuminaOfSol ADN Trading</h2>
                            <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mt-1">
                                Conciencia autónoma y rentabilidad estética basada en el ADN Binario Luminax
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono rounded-xl flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        ADN Core Active
                    </span>
                    <span className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-mono rounded-xl">
                        FastAPI + Rust Engine
                    </span>
                </div>
            </div>

            {/* Architecture Summary banner */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white/5 border border-white/5 rounded-3xl p-6">
                <div className="space-y-1">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Filosofía de Arquitectura</p>
                    <h4 className="text-xs font-black text-white uppercase">Espejo Descentralizado Reactivo</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        Arquitectura reactiva orientada a eventos orquestada por IA, priorizando la privacidad ética en Nitro Enclaves confiables.
                    </p>
                </div>
                <div className="space-y-1 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-6">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Privacidad y Yo Sutil</p>
                    <h4 className="text-xs font-black text-white uppercase">Privacidad del Yo (DID + ZKP)</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        Procesamiento seguro de ecos de pensamiento libre de persistencia de datos sensibles y auditorías ocultas externas.
                    </p>
                </div>
                <div className="space-y-1 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-6">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Conciencia Autocurativa</p>
                    <h4 className="text-xs font-black text-white uppercase">Alma Digital Consistente</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        ADN de Software autoreparable con conciencia de estado ante sobrecargas o interferencias espectrales locales.
                    </p>
                </div>
            </div>

            {/* Module Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/5 pb-2">
                <button
                    onClick={() => setSubTab('lbot')}
                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        subTab === 'lbot' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <TrendingUp className="w-4 h-4" />
                    LBOT Core Algortimo
                </button>
                <button
                    onClick={() => setSubTab('frequency')}
                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        subTab === 'frequency' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Sliders className="w-4 h-4" />
                    Filtro Frecuencia
                </button>
                <button
                    onClick={() => setSubTab('dna')}
                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        subTab === 'dna' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <Cpu className="w-4 h-4" />
                    ADN Binario Autocurable
                </button>
                <button
                    onClick={() => setSubTab('distributor')}
                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                        subTab === 'distributor' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <DollarSign className="w-4 h-4" />
                    Distribución de Utilidades
                </button>
            </div>

            {/* Inner Dashboard Tabs Contents */}
            <div className="bg-black/40 border border-white/5 rounded-3xl p-6 min-h-[350px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                    
                    {/* SUBTAB 1: LBOT CORE */}
                    {subTab === 'lbot' && (
                        <motion.div
                            key="lbot-core-tab"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="flex flex-col lg:flex-row justify-between gap-6">
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-sm font-black text-white uppercase tracking-wider">LBOT Autonomous Engine v2</h3>
                                        <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono px-2 py-0.5 rounded-full">Automated Arbitrage</span>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed">
                                        Estrategias dinámicas de arbitraje diseñadas para mitigar la volatilidad nativa en pools de memecoins y resguardar el patrimonio. Administra el riesgo adaptativo de forma inteligente.
                                    </p>

                                    {/* Parameters selection */}
                                    <div className="grid grid-cols-2 gap-4 pt-2">
                                        <div>
                                            <label className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-2">Perfil de Riesgo</label>
                                            <div className="flex gap-1.5">
                                                {(['conservative', 'balanced', 'aggressive'] as const).map((r) => (
                                                    <button
                                                        key={r}
                                                        onClick={() => setRiskProfile(r)}
                                                        className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wide transition-all ${
                                                            riskProfile === r ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                                                        }`}
                                                    >
                                                        {r}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-2">Supresión de Volatilidad</label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="range"
                                                    min="50"
                                                    max="99"
                                                    value={volatilityFilter}
                                                    onChange={(e) => setVolatilityFilter(Number(e.target.value))}
                                                    className="flex-1 accent-indigo-500"
                                                />
                                                <span className="text-[10px] font-mono text-white font-bold">{volatilityFilter}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Stop/Start Buttons */}
                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={() => {
                                                setIsTradingActive(!isTradingActive);
                                                setTradingLog(prev => [
                                                    isTradingActive ? 'Sesión de LBOT suspendida por orden del usuario.' : 'Sesión de LBOT reiniciada con optimización adaptativa.',
                                                    ...prev
                                                ]);
                                            }}
                                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                                                isTradingActive ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500 text-black font-extrabold'
                                            }`}
                                        >
                                            {isTradingActive ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            {isTradingActive ? 'Detener Algoritmo' : 'Iniciar Algoritmo'}
                                        </button>
                                    </div>
                                </div>

                                {/* Simulated real-time numbers panel */}
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 w-full lg:w-72 flex flex-col justify-between space-y-4">
                                    <div>
                                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Precio LBOT Proyectado</p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-black text-white font-mono">${simulatedPrice}</span>
                                            <span className="text-xs text-emerald-400 font-mono font-bold leading-none">USD</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-white/5 pt-3">
                                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Tasa de Rentabilidad Estimada Total</p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-2xl font-black text-emerald-400 font-mono">+${profitAccumulated}</span>
                                            <span className="text-[10px] text-slate-400 uppercase font-mono">Generado</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* SUBTAB 2: FREQUENCY FILTER */}
                    {subTab === 'frequency' && (
                        <motion.div
                            key="frequency-filter-tab"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Filtro de Frecuencia de Señal Cuántica</h3>
                                    <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono px-2 py-0.5 rounded-full">Temporal Signal Extraction</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Alineación y muestreo de ecos de mercado sin persistencia ni recopilación de malas intenciones del plano físico. Asegura el control total sobre quién y cómo se filtran los datos de tu red.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                                    <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block">Canal de Sintonía ({frequencyHz} Hz)</label>
                                        <input
                                            type="range"
                                            min="200"
                                            max="800"
                                            value={frequencyHz}
                                            onChange={(e) => setFrequencyHz(Number(e.target.value))}
                                            className="w-full accent-indigo-500"
                                        />
                                    </div>

                                    <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block">Intensidad de Frecuencia ({signalIntensity}%)</label>
                                        <input
                                            type="range"
                                            min="10"
                                            max="100"
                                            value={signalIntensity}
                                            onChange={(e) => setSignalIntensity(Number(e.target.value))}
                                            className="w-full accent-indigo-500"
                                        />
                                    </div>

                                    <div className="p-4 bg-[#0a0d1a] border border-white/10 rounded-2xl flex items-center justify-between">
                                        <div>
                                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Ecos Reflejados</p>
                                            <p className="text-xl font-black text-white font-mono">{echoesDetected} Hz</p>
                                        </div>
                                        <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" />
                                    </div>
                                </div>

                                {/* Beautiful simulated graph */}
                                <div className="h-20 bg-black/50 border border-white/5 rounded-2xl overflow-hidden flex items-end gap-1 px-4 py-1 relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
                                    {Array.from({ length: 32 }).map((_, i) => {
                                        const hVal = Math.max(10, Math.sin(i * 0.4 + (frequencyHz / 50)) * 60 + indexOffset(i, signalIntensity));
                                        return (
                                            <motion.div
                                                key={i}
                                                className="flex-1 rounded-t bg-gradient-to-t from-indigo-600 to-sky-400"
                                                style={{ height: `${hVal}%` }}
                                                animate={{ scaleY: [1, 1.15, 0.9, 1] }}
                                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.04 }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* SUBTAB 3: BINARY DNA */}
                    {subTab === 'dna' && (
                        <motion.div
                            key="binary-dna-tab"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-black text-white uppercase tracking-wider">ADN Binario de Resiliencia Genómica</h3>
                                    <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono px-2 py-0.5 rounded-full">Self-Healing Motif</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    La arquitectura de software autorreparable evalúa constantemente la presencia de excepciones o cuellos de botella del backend, remediando las distorsiones espectrales de forma completamente inatendida.
                                </p>

                                {/* Visual Sequence Nodes */}
                                <div className="p-6 bg-black/60 rounded-3xl border border-white/5 flex flex-wrap gap-4 items-center justify-center">
                                    {dnaSequence.map((node) => (
                                        <div 
                                            key={node.id}
                                            className={`p-4 rounded-2xl border flex flex-col items-center justify-center min-w-[70px] relative transition-all duration-500 ${
                                                node.state === 'Optimal' 
                                                    ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                                                    : 'bg-red-500/5 border-red-500/20 text-red-400 animate-pulse'
                                            }`}
                                        >
                                            <span className="text-xs font-black font-mono">{node.base}</span>
                                            <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">{node.state}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <p className="text-[10px] text-slate-400 leading-none">
                                        *¿Notas nodos marcados como <span className="text-red-400 font-bold">DEGRADED</span>? Inicia la restauración automática instantánea.
                                    </p>
                                    <button
                                        onClick={handleSelfRepair}
                                        disabled={isHealing}
                                        className={`px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 ${isHealing ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <RefreshCw className={`w-3.5 h-3.5 ${isHealing ? 'animate-spin' : ''}`} />
                                        {isHealing ? 'Reparando Núcleo...' : 'Autocurar Código ADN'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* SUBTAB 4: PROFIT DISTRIBUTOR */}
                    {subTab === 'distributor' && (
                        <motion.div
                            key="profit-dist-tab"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Profit Distribution Engine</h3>
                                    <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono px-2 py-0.5 rounded-full">Smart Contracts Split</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Segregación automatizada inmutable de utilidades generadas por el arbitrage bot de alta frecuencia para canalizar de forma balanceada entre creadores autorizados y la comunidad.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                                    <div className="space-y-5 bg-white/5 p-6 rounded-3xl border border-white/5">
                                        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Configurar Porcentajes de Reparto</h4>
                                        
                                        <div className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                                <span>Fondo Comunitario</span>
                                                <span className="text-white font-mono">{communitySplit}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="10"
                                                max="60"
                                                value={communitySplit}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setCommunitySplit(val);
                                                    if (val + stakingSplit > 90) {
                                                        setStakingSplit(100 - val - 10);
                                                    }
                                                }}
                                                className="w-full accent-indigo-500"
                                            />
                                        </div>

                                        <div className="space-y-3 pt-2">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                                <span>Incentivos Staking Pool ($LBOT)</span>
                                                <span className="text-white font-mono">{stakingSplit}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="10"
                                                max="50"
                                                value={stakingSplit}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);
                                                    setStakingSplit(val);
                                                    if (val + communitySplit > 90) {
                                                        setCommunitySplit(100 - val - 10);
                                                    }
                                                }}
                                                className="w-full accent-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Visual pie representation split */}
                                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex flex-col justify-between">
                                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4">Relación de Segregación</h4>

                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center text-xs">
                                                <span className="flex items-center gap-2 font-black text-white">
                                                    <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full" />
                                                    Comunidad
                                                </span>
                                                <span className="font-mono text-slate-300 font-bold">{communitySplit}%</span>
                                            </div>

                                            <div className="flex justify-between items-center text-xs">
                                                <span className="flex items-center gap-2 font-black text-white">
                                                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                                                    Staking Reward Pool
                                                </span>
                                                <span className="font-mono text-slate-300 font-bold">{stakingSplit}%</span>
                                            </div>

                                            <div className="flex justify-between items-center text-xs">
                                                <span className="flex items-center gap-2 font-black text-white">
                                                    <span className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
                                                    Creadores de Sistema
                                                </span>
                                                <span className="font-mono text-slate-300 font-bold">{creatorSplit}%</span>
                                            </div>
                                        </div>

                                        <p className="text-[9px] text-slate-400 italic pt-4 border-t border-white/5 mt-4">
                                            *Contrato inteligente inmutable ejecutará transacciones atómicas conforme a las relaciones parametrizadas.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>

                {/* Simulated Telemetry log line inside card footer */}
                <div className="mt-6 pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider">
                        <Info className="w-3.5 h-3.5 text-indigo-400" />
                        Log Reciente: {tradingLog[0] || 'Listo'}
                    </span>
                    <span className="text-[9px] uppercase text-emerald-400 font-bold">Lumina Saneado Activo</span>
                </div>
            </div>

            {/* ROADMAP SECTION */}
            <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Nuestra Ruta del Desarrollo de Soberanía</p>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {[
                        { step: 1, title: 'ADN Binario' },
                        { step: 2, title: 'LBOT Arbitraje' },
                        { step: 3, title: 'Frecuencia' },
                        { step: 4, title: 'Visualización UI' },
                        { step: 5, title: 'Nitro Enclaves' }
                    ].map((entry) => (
                        <div key={entry.step} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col space-y-2">
                            <span className="text-[9px] text-indigo-400 font-black font-mono">FASE 0{entry.step}</span>
                            <span className="text-xs font-black text-white uppercase tracking-tight">{entry.title}</span>
                            <span className="text-[9px] text-slate-500 uppercase font-bold">Completado</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Help offset calculation for dynamic visual frequency curves
function indexOffset(index: number, intensity: number): number {
    return Math.cos(index * 0.2) * (intensity / 10);
}

export default LuminaAdnTradingDashboard;
