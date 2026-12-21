import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  Sliders,
  Shield,
  Zap,
  Globe,
  DollarSign,
  BarChart3,
  EyeOff,
  RefreshCw,
  Search,
  Lock,
  ArrowRightLeft,
  Flame,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export type AssetCategory = 'ALL' | 'ACCIONES' | 'COMMODITIES' | 'DIVISAS' | 'INDICES' | 'CRIPTO';

export interface MarketTicker {
  symbol: string;
  name: string;
  category: AssetCategory;
  price: number;
  change24h: number;
  volume24h: string;
  high24h: number;
  low24h: number;
  unit: string;
  correlationTag?: string;
  spreadBps: number;
  anomaly?: {
    type: 'LOW_FLOAT_SURGE' | 'CROSS_CORRELATION' | 'SPREAD_DIVERGENCE';
    note: string;
  };
}

export const LuminaOfSolHub: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTicker, setSelectedTicker] = useState<string>('ECOPETROL');
  const [frequencyMode, setFrequencyMode] = useState<'ULTRA_SOLANA' | 'BALANCED' | 'STEALTH' | 'BATCH'>('ULTRA_SOLANA');
  const [frequencyIntervalMs, setFrequencyIntervalMs] = useState<number>(400);
  const [actingAsMirrorActive, setActingAsMirrorActive] = useState<boolean>(true);
  const [privateOrderState, setPrivateOrderState] = useState<{ amount: string; side: 'BUY' | 'SELL'; status: string | null }>({
    amount: '1000',
    side: 'BUY',
    status: null
  });

  const baseTickers: MarketTicker[] = [
    // Acciones
    { symbol: 'ECOPETROL', name: 'Ecopetrol S.A. (BVC / ADR)', category: 'ACCIONES', price: 2380.0, change24h: 1.82, volume24h: '$18.4M COP', high24h: 2410, low24h: 2340, unit: 'COP', correlationTag: 'Brent -0.78', spreadBps: 1.2 },
    { symbol: 'BANCOLOMBIA', name: 'Bancolombia Preferencial', category: 'ACCIONES', price: 34500.0, change24h: -0.45, volume24h: '$12.1M COP', high24h: 34900, low24h: 34200, unit: 'COP', correlationTag: 'COLCAP +0.89', spreadBps: 2.1 },
    { symbol: 'NVDA', name: 'NVIDIA Corp', category: 'ACCIONES', price: 138.25, change24h: 3.44, volume24h: '$42.8B USD', high24h: 140.10, low24h: 136.00, unit: 'USD', correlationTag: 'Semis +0.94', spreadBps: 0.5, anomaly: { type: 'LOW_FLOAT_SURGE', note: 'Demanda institucional sostenida en derivados Wasm' } },
    { symbol: 'AAPL', name: 'Apple Inc.', category: 'ACCIONES', price: 232.50, change24h: 0.62, volume24h: '$16.2B USD', high24h: 234.00, low24h: 231.10, unit: 'USD', correlationTag: 'Tech +0.82', spreadBps: 0.8 },
    { symbol: 'MSFT', name: 'Microsoft Corp', category: 'ACCIONES', price: 448.10, change24h: 1.15, volume24h: '$14.9B USD', high24h: 451.20, low24h: 445.80, unit: 'USD', correlationTag: 'Cloud +0.91', spreadBps: 0.7 },

    // Materias Primas / Referencia Analítica (Excluido Agro/Café/Alimentos)
    { symbol: 'ORO_XAU', name: 'Oro Spot Referencia (XAU/USD)', category: 'COMMODITIES', price: 2745.20, change24h: 1.28, volume24h: '$28.4B USD', high24h: 2755.00, low24h: 2730.10, unit: 'USD/oz', correlationTag: 'Real Yields -0.84', spreadBps: 0.9 },
    { symbol: 'BRENT_CRUDE', name: 'Petróleo Brent Referencia', category: 'COMMODITIES', price: 74.80, change24h: -1.12, volume24h: '$34.2B USD', high24h: 76.10, low24h: 74.20, unit: 'USD/bbl', correlationTag: 'COP FX -0.75', spreadBps: 1.5 },
    { symbol: 'LITIO_CARBONATO', name: 'Carbonato de Litio Referencia', category: 'COMMODITIES', price: 14200.0, change24h: 0.90, volume24h: '$890M USD', high24h: 14500, low24h: 13950, unit: 'USD/ton', correlationTag: 'Energy +0.77', spreadBps: 3.5 },
    { symbol: 'COBRE_GRADE_A', name: 'Cobre Referencia (LME)', category: 'COMMODITIES', price: 4.38, change24h: 0.45, volume24h: '$6.2B USD', high24h: 4.42, low24h: 4.34, unit: 'USD/lb', correlationTag: 'China PMI +0.81', spreadBps: 1.1 },

    // Divisas
    { symbol: 'USD_COP', name: 'Dólar / Peso Colombiano (TRM)', category: 'DIVISAS', price: 4185.50, change24h: 0.32, volume24h: '$1.4B USD', high24h: 4210, low24h: 4172, unit: 'COP', correlationTag: 'Petróleo -0.72', spreadBps: 1.8 },
    { symbol: 'EUR_USD', name: 'Euro / Dólar Estadounidense', category: 'DIVISAS', price: 1.0842, change24h: -0.18, volume24h: '$98.5B USD', high24h: 1.0880, low24h: 1.0830, unit: 'USD', correlationTag: 'DXY -0.98', spreadBps: 0.4 },
    { symbol: 'GBP_USD', name: 'Libra Esterlina / Dólar', category: 'DIVISAS', price: 1.2985, change24h: 0.22, volume24h: '$44.1B USD', high24h: 1.3020, low24h: 1.2950, unit: 'USD', correlationTag: 'Gilts +0.65', spreadBps: 0.6 },
    { symbol: 'USD_JPY', name: 'Dólar / Yen Japonés', category: 'DIVISAS', price: 152.40, change24h: 0.48, volume24h: '$62.4B USD', high24h: 153.10, low24h: 151.80, unit: 'JPY', correlationTag: 'US10Y +0.88', spreadBps: 0.5 },

    // Índices
    { symbol: 'MSCI_COLCAP', name: 'Índice Bursátil Colombia COLCAP', category: 'INDICES', price: 1340.50, change24h: 0.74, volume24h: '$48.2M COP', high24h: 1348, low24h: 1334, unit: 'PTS', correlationTag: 'Latam +0.70', spreadBps: 1.4 },
    { symbol: 'SP500', name: 'S&P 500 Index', category: 'INDICES', price: 5860.20, change24h: 0.55, volume24h: '$210B USD', high24h: 5875, low24h: 5840, unit: 'PTS', correlationTag: 'Macro 1.0', spreadBps: 0.2 },
    { symbol: 'NASDAQ100', name: 'Nasdaq 100 Index', category: 'INDICES', price: 20380.10, change24h: 0.88, volume24h: '$140B USD', high24h: 20450, low24h: 20290, unit: 'PTS', correlationTag: 'Tech +0.99', spreadBps: 0.3 },

    // Criptomonedas
    { symbol: 'SOL_USD', name: 'Solana Lumina (LuminaOfSol Core)', category: 'CRIPTO', price: 178.40, change24h: 4.82, volume24h: '$4.2B USD', high24h: 182.50, low24h: 171.00, unit: 'USD', correlationTag: 'MEV Shield +0.96', spreadBps: 0.8, anomaly: { type: 'LOW_FLOAT_SURGE', note: 'Flujo ultra rápido validado fuera de mempool' } },
    { symbol: 'BTC_USD', name: 'Bitcoin Spot', category: 'CRIPTO', price: 68450.0, change24h: 2.14, volume24h: '$32.1B USD', high24h: 69100, low24h: 67800, unit: 'USD', correlationTag: 'Liquidity +0.85', spreadBps: 0.4 },
    { symbol: 'ETH_USD', name: 'Ethereum Spot', category: 'CRIPTO', price: 2640.0, change24h: 1.45, volume24h: '$15.8B USD', high24h: 2680, low24h: 2610, unit: 'USD', correlationTag: 'DeFi +0.92', spreadBps: 0.6 }
  ];

  const [tickers, setTickers] = useState<MarketTicker[]>(baseTickers);

  // Update frequency cadence based on Sovereign Frequency Filter mode
  useEffect(() => {
    switch (frequencyMode) {
      case 'ULTRA_SOLANA':
        setFrequencyIntervalMs(400); // 400ms burst
        break;
      case 'BALANCED':
        setFrequencyIntervalMs(1500); // 1.5s
        break;
      case 'STEALTH':
        setFrequencyIntervalMs(Math.floor(1000 + Math.random() * 2000)); // randomized stealth
        break;
      case 'BATCH':
        setFrequencyIntervalMs(5000); // 5s snapshot
        break;
    }
  }, [frequencyMode]);

  // Real-time market tick generator according to the calibrated Sovereign Frequency Filter
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(t => {
        const delta = (Math.random() - 0.495) * 0.003 * t.price;
        const newPrice = Number((t.price + delta).toFixed(t.price > 500 ? 1 : 2));
        const priceDeltaPct = Number((((newPrice - t.low24h) / t.low24h) * 100).toFixed(2));
        return {
          ...t,
          price: newPrice,
          change24h: Number((t.change24h + (Math.random() - 0.49) * 0.04).toFixed(2))
        };
      }));
    }, frequencyIntervalMs);

    return () => clearInterval(interval);
  }, [frequencyIntervalMs]);

  const filteredTickers = useMemo(() => {
    return tickers.filter(t => {
      const matchesCat = selectedCategory === 'ALL' || t.category === selectedCategory;
      const matchesQuery = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.symbol.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [tickers, selectedCategory, searchQuery]);

  const activeTicker = useMemo(() => {
    return tickers.find(t => t.symbol === selectedTicker) || tickers[0];
  }, [tickers, selectedTicker]);

  const handleExecutePrivateOrder = useCallback(() => {
    setPrivateOrderState(prev => ({ ...prev, status: 'GENERATING_ZKP' }));
    setTimeout(() => {
      setPrivateOrderState(prev => ({
        ...prev,
        status: `ORDEN_EJECUTADA_ESPEJO: ${prev.side} de ${prev.amount} ${activeTicker.symbol} a ${activeTicker.price.toLocaleString()} ${activeTicker.unit} procesada en RAM volátil (0 Bytes en servidor).`
      }));
      setTimeout(() => {
        setPrivateOrderState(prev => ({ ...prev, status: null }));
      }, 4000);
    }, 900);
  }, [activeTicker, privateOrderState.side, privateOrderState.amount]);

  return (
    <div className="space-y-8 text-slate-100">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white font-mono">
                Bolsa de Valores LuminaOfSol
              </h1>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                Plataforma de soberanía financiera y agregación analítica multimercado en tiempo real con computación confidencial y privacidad de intenciones
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-4 font-mono">
            <span>Next.js 14 / TypeScript</span>
            <span aria-hidden="true">·</span>
            <span>Rust Tokio Market Engine</span>
            <span aria-hidden="true">·</span>
            <span>TimescaleDB & Redis PubSub</span>
            <span aria-hidden="true">·</span>
            <span>WebAuthn FIDO2 ZKP</span>
            <span aria-hidden="true">·</span>
            <span>Acting as a Mirror</span>
          </div>
        </div>

        {/* Sovereign Frequency Filter Control Button Group */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="p-1 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-1">
            <button
              onClick={() => setFrequencyMode('ULTRA_SOLANA')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                frequencyMode === 'ULTRA_SOLANA'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Solana Ultra (400ms)</span>
            </button>

            <button
              onClick={() => setFrequencyMode('BALANCED')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                frequencyMode === 'BALANCED'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Calibrado (1.5s)</span>
            </button>

            <button
              onClick={() => setFrequencyMode('STEALTH')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                frequencyMode === 'STEALTH'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Sigilo / Invisible</span>
            </button>

            <button
              onClick={() => setFrequencyMode('BATCH')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                frequencyMode === 'BATCH'
                  ? 'bg-white/15 text-white border border-white/20 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Batch (5s)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Acting as a Mirror Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-slate-300">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-indigo-400 shrink-0" />
          <p className="leading-relaxed">
            <strong className="text-indigo-400">ARQUITECTURA ACTING AS A MIRROR:</strong> Esta interfaz procesa cálculos proyectivos y órdenes de forma 100% local en tu navegador mediante WebAssembly. El servidor opera como un espejo de telemetría sin retener tesis de inversión, decisiones ni intenciones de usuario.
          </p>
        </div>
        <div className="shrink-0 px-3 py-1 bg-black/40 border border-white/10 rounded-xl text-[10px] text-emerald-400 font-bold">
          PERSISTENCIA: 0 BYTES
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Activo Seleccionado</span>
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {activeTicker.price.toLocaleString()} <span className="text-xs font-normal text-slate-400">{activeTicker.unit}</span>
          </div>
          <div className={`text-[11px] font-mono mt-1 flex items-center gap-1.5 ${
            activeTicker.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {activeTicker.change24h >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            <span className="tabular-nums">{activeTicker.change24h >= 0 ? `+${activeTicker.change24h}` : activeTicker.change24h}% (24h)</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Volumen 24h Consolidado</span>
            <BarChart3 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-cyan-300 tabular-nums">
            {activeTicker.volume24h}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Spread L2: {activeTicker.spreadBps} bps
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Correlación de Mercado</span>
            <ArrowRightLeft className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-indigo-300">
            {activeTicker.correlationTag || 'Alpha Neutral'}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Inferencia contextual en tiempo real
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span>Filtro de Frecuencia</span>
            <Sliders className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white tabular-nums">
            {frequencyIntervalMs} ms
          </div>
          <div className="text-[11px] text-emerald-400 font-mono mt-1">
            Modo: {frequencyMode}
          </div>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white/5 border border-white/10">
          {(['ALL', 'ACCIONES', 'COMMODITIES', 'DIVISAS', 'INDICES', 'CRIPTO'] as AssetCategory[]).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'Todos los Activos' : cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar activo o ticker..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>
      </div>

      {/* Main Grid: Live Multi-Market Ticker Table + Interactive Chart & Mirror Order Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Ticker Table (Left 7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
              Cotizaciones en Streaming ({filteredTickers.length})
            </h2>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              TimescaleDB + Redis PubSub
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-[10px] uppercase">
                  <th className="pb-3 pl-2">Símbolo / Activo</th>
                  <th className="pb-3 text-right">Precio Spot</th>
                  <th className="pb-3 text-right">Var. 24h</th>
                  <th className="pb-3 text-right hidden sm:table-cell">Volumen</th>
                  <th className="pb-3 text-right pr-2">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTickers.map(t => {
                  const isSelected = selectedTicker === t.symbol;
                  const isPositive = t.change24h >= 0;

                  return (
                    <tr
                      key={t.symbol}
                      onClick={() => setSelectedTicker(t.symbol)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                      }`}
                    >
                      <td className="py-3 pl-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{t.symbol}</span>
                          {t.anomaly && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              ANOMALÍA
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate max-w-[160px]">{t.name}</div>
                      </td>

                      <td className="py-3 text-right text-white font-bold tabular-nums">
                        {t.price.toLocaleString()} <span className="text-[10px] text-slate-400">{t.unit}</span>
                      </td>

                      <td className={`py-3 text-right font-bold tabular-nums ${
                        isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {isPositive ? `+${t.change24h}` : t.change24h}%
                      </td>

                      <td className="py-3 text-right text-slate-400 tabular-nums hidden sm:table-cell">
                        {t.volume24h}
                      </td>

                      <td className="py-3 text-right pr-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTicker(t.symbol);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                            isSelected 
                              ? 'bg-amber-400 text-black shadow-sm' 
                              : 'bg-white/5 hover:bg-white/15 text-slate-300'
                          }`}
                        >
                          {isSelected ? 'Activo' : 'Ver'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Asset Terminal & Private Order Simulator (Right 5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-white">
                Terminal {activeTicker.symbol}
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {activeTicker.category}
            </span>
          </div>

          {/* SVG Price Sparkline Simulator */}
          <div className="h-44 w-full rounded-2xl bg-black/40 border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">Rango 24h: {activeTicker.low24h} - {activeTicker.high24h}</span>
              <span className="text-emerald-400 font-bold">RSI (14): 58.4</span>
            </div>

            {/* Stylized SVG Chart Line */}
            <div className="relative h-24 w-full flex items-end">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
                <path
                  d="M0,35 Q15,20 30,28 T60,15 T85,18 T100,8"
                  fill="none"
                  stroke={activeTicker.change24h >= 0 ? '#10b981' : '#f43f5e'}
                  strokeWidth="2.5"
                />
                <path
                  d="M0,35 Q15,20 30,28 T60,15 T85,18 T100,8 L100,40 L0,40 Z"
                  fill={activeTicker.change24h >= 0 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)'}
                />
              </svg>
            </div>

            <div className="flex justify-between text-[9px] font-mono text-slate-500">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>Actual</span>
            </div>
          </div>

          {/* Anomaly Insight Box if detected */}
          {activeTicker.anomaly && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-300 space-y-1">
              <div className="flex items-center gap-2 font-bold">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Diagnóstico de Anomalía: {activeTicker.anomaly.type}</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {activeTicker.anomaly.note}
              </p>
            </div>
          )}

          {/* Private Order Execution Simulator (Acting as a Mirror) */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-4 font-mono">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white font-bold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                Simulador de Orden Espejo (Zero-State)
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">Sin Huella</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPrivateOrderState(prev => ({ ...prev, side: 'BUY' }))}
                className={`py-2 rounded-xl text-xs font-bold transition-all ${
                  privateOrderState.side === 'BUY'
                    ? 'bg-emerald-500 text-black shadow-sm'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Comprar / Bid
              </button>
              <button
                onClick={() => setPrivateOrderState(prev => ({ ...prev, side: 'SELL' }))}
                className={`py-2 rounded-xl text-xs font-bold transition-all ${
                  privateOrderState.side === 'SELL'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Vender / Ask
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 uppercase">Cantidad</label>
              <input
                type="number"
                value={privateOrderState.amount}
                onChange={(e) => setPrivateOrderState(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white tabular-nums focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={handleExecutePrivateOrder}
              disabled={privateOrderState.status === 'GENERATING_ZKP'}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all active:scale-95 disabled:opacity-50"
            >
              {privateOrderState.status === 'GENERATING_ZKP'
                ? 'Generando Prueba ZKP...'
                : `Ejecutar Orden Confidencial (${privateOrderState.side})`}
            </button>

            {privateOrderState.status && (
              <div className="text-[11px] p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                {privateOrderState.status}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuminaOfSolHub;
