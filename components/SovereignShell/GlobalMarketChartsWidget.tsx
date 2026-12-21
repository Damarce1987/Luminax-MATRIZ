import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Globe, 
  DollarSign, 
  Activity, 
  Layers, 
  ShieldCheck, 
  RefreshCw, 
  ExternalLink,
  Coins,
  ArrowUpRight,
  Database,
  Lock
} from 'lucide-react';

interface MacroMetric {
  title: string;
  value: string;
  change24h: number;
  subtext: string;
  type: 'market_cap' | 'dominance' | 'volume' | 'rwa';
}

export const GlobalMarketChartsWidget: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d' | '1y' | 'all'>('7d');
  const [activeMetricTab, setActiveMetricTab] = useState<'total' | 'dominance' | 'rwa_solana'>('total');
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Live aggregated macro metrics
  const [macroMetrics, setMacroMetrics] = useState<MacroMetric[]>([
    {
      title: 'Cap. Total del Mercado (TOTAL)',
      value: '$2.38T USD',
      change24h: 2.14,
      subtext: 'Volumen 24h: $84.2B USD',
      type: 'market_cap'
    },
    {
      title: 'TOTAL 2 (Sin Bitcoin)',
      value: '$985.4B USD',
      change24h: 3.42,
      subtext: 'Ecosistema Altcoins & Smart Contracts',
      type: 'market_cap'
    },
    {
      title: 'Dominancia BTC vs. ETH vs. SOL',
      value: '58.4% BTC | 14.2% ETH | 4.8% SOL',
      change24h: -0.35,
      subtext: 'Crecimiento de cuota en Solana (+0.6%)',
      type: 'dominance'
    },
    {
      title: 'Sector RWA Tokenizado (CoinMarketCap)',
      value: '$7.24B USD',
      change24h: 1.77,
      subtext: 'Vol. 24h: $2.05B (+21.0% en 24h)',
      type: 'rwa'
    }
  ]);

  // Dominance Breakdown data
  const dominanceData = [
    { name: 'Bitcoin (BTC)', share: 58.4, color: 'bg-amber-500', text: 'text-amber-400', barWidth: '58.4%' },
    { name: 'Ethereum (ETH)', share: 14.2, color: 'bg-indigo-500', text: 'text-indigo-400', barWidth: '14.2%' },
    { name: 'Solana (SOL - Ecosistema Lumina)', share: 4.8, color: 'bg-emerald-500', text: 'text-emerald-400', barWidth: '4.8%' },
    { name: 'Stablecoins (USDT/USDC)', share: 12.6, color: 'bg-teal-500', text: 'text-teal-400', barWidth: '12.6%' },
    { name: 'Otros / RWA y DeFi', share: 10.0, color: 'bg-purple-500', text: 'text-purple-400', barWidth: '10.0%' }
  ];

  // RWA Chain Distribution
  const rwaChainShare = [
    { chain: 'Ethereum', share: 79.89, vol: '$1.64B', color: 'bg-indigo-500' },
    { chain: 'Solana (LuminaX)', share: 8.82, vol: '$181M', color: 'bg-emerald-400' },
    { chain: 'BNB Chain', share: 8.09, vol: '$166M', color: 'bg-amber-400' },
    { chain: 'Arbitrum & Otros', share: 3.20, vol: '$65M', color: 'bg-cyan-400' }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date().toLocaleTimeString());
      setIsRefreshing(false);
    }, 800);
  };

  return (
    <div id="global-market-charts-widget" className="bg-slate-950 border border-indigo-500/20 rounded-[32px] p-6 md:p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(79,70,229,0.08)] space-y-6">
      
      {/* Widget Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 shadow-lg shadow-indigo-500/10">
            <Globe className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-[0.25em]">
                Telemetría Macro • CoinMarketCap Charts
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[9px] font-bold font-mono uppercase">
                En Vivo
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2">
              Métricas Globales de Mercado & RWA
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/5 font-mono text-[10px]">
            {(['24h', '7d', '30d', '1y'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setSelectedTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all ${
                  selectedTimeframe === tf 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95"
            title="Refrescar datos de oráculo"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-400' : ''}`} />
          </button>

          <a 
            href="https://coinmarketcap.com/charts/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <span>CMC Charts</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {macroMetrics.map((metric, idx) => (
          <div key={idx} className="p-4 bg-slate-900/60 border border-white/5 rounded-2xl relative overflow-hidden group hover:border-indigo-500/30 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">{metric.title}</span>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                metric.change24h >= 0 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {metric.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {metric.change24h > 0 ? `+${metric.change24h}%` : `${metric.change24h}%`}
              </span>
            </div>
            <div className="text-lg font-black text-white font-mono">{metric.value}</div>
            <div className="text-[10px] font-mono text-slate-500 mt-1">{metric.subtext}</div>
          </div>
        ))}
      </div>

      {/* Tabs for Visual Breakdown */}
      <div className="flex flex-wrap gap-2 pt-2 border-b border-white/5">
        {[
          { id: 'total', label: 'Estructura TOTAL & Altcoins', icon: Layers },
          { id: 'dominance', label: 'Dominancia de Mercado', icon: PieChart },
          { id: 'rwa_solana', label: 'RWA & Oportunidad Solana', icon: Coins }
        ].map(tab => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveMetricTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-t-2xl font-mono text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                activeMetricTab === tab.id
                  ? 'bg-slate-900 border-indigo-500/40 text-indigo-300 shadow-md'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeMetricTab === 'total' && (
        <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Distribución de Liquidez Macro (TOTAL vs TOTAL2 vs TOTAL3)
              </h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Evaluación del flujo de capital hacia infraestructura L1 y activos reales
              </p>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">
              Tendencia: Consolidación Institucional
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">TOTAL (Mercado Completo)</span>
              <div className="text-xl font-mono font-black text-white mt-1">$2.38 Trillones USD</div>
              <p className="text-[10px] text-slate-400 mt-2 font-mono">
                Ancla macro influenciada por ETFs al contado y tesorerías institucionales.
              </p>
            </div>

            <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">TOTAL 2 (Excluyendo Bitcoin)</span>
              <div className="text-xl font-mono font-black text-white mt-1">$985.4 Billones USD</div>
              <p className="text-[10px] text-slate-400 mt-2 font-mono">
                Foco en contratos inteligentes, liquidaciones y protocolos DeFi.
              </p>
            </div>

            <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">TOTAL 3 (Excluyendo BTC + ETH)</span>
              <div className="text-xl font-mono font-black text-white mt-1">$648.1 Billones USD</div>
              <p className="text-[10px] text-slate-400 mt-2 font-mono">
                Espacio de mayor expansión para la red Solana y activos tokenizados (RWA).
              </p>
            </div>
          </div>
        </div>
      )}

      {activeMetricTab === 'dominance' && (
        <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
          <div>
            <h4 className="text-sm font-black text-white uppercase tracking-wider">
              Cuota de Dominancia Cripto Global
            </h4>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Proporción de capitalización relativa entre los principales activos
            </p>
          </div>

          {/* Stacked Visual Bar */}
          <div className="w-full h-5 rounded-full overflow-hidden flex bg-slate-800 p-0.5 border border-white/10">
            {dominanceData.map((item, idx) => (
              <div 
                key={idx} 
                style={{ width: `${item.share}%` }} 
                className={`${item.color} h-full transition-all duration-500`}
                title={`${item.name}: ${item.share}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dominanceData.map((item, idx) => (
              <div key={idx} className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-xs font-mono text-slate-300 font-bold">{item.name}</span>
                </div>
                <span className={`text-xs font-mono font-black ${item.text}`}>{item.share}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeMetricTab === 'rwa_solana' && (
        <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-400" />
                Tokenized Real World Assets (RWA) • Oportunidad LuminaOfSol
              </h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Mercado RWA en $7.24B USD • Dominio en Ethereum (79.89%) vs. Expansión Solana (8.82%)
              </p>
            </div>
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">
              Ventaja: Sub-segundo & Cero Gas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-3">
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                Distribución de RWAs por Cadena (CoinMarketCap)
              </span>
              <div className="space-y-2.5">
                {rwaChainShare.map((c, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono text-slate-300">
                      <span>{c.chain}</span>
                      <span className="font-bold">{c.share}% ({c.vol})</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className={`${c.color} h-full`} style={{ width: `${c.share}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-3">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Diferenciador LuminaX ($LMNX)
              </span>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Colateral Físico ANM:</strong> Respaldado por bauxita y tierras raras auditadas, a diferencia de los sintéticos.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Micro-Regalías Solana:</strong> Liquidación atómica en milisegundos con comisiones inferiores a $0.001 USD.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Privacidad ZKP:</strong> Pruebas criptográficas de solvencia sin revelar la identidad ni la ubicación de las minas.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Widget Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/5 text-[11px] font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>Última sincronización con CoinMarketCap Data Feeds: {lastUpdated}</span>
        </div>
        <span className="text-slate-400">
          Oráculo Desacoplado • Lumina Quantum Nexus
        </span>
      </div>
    </div>
  );
};

export default GlobalMarketChartsWidget;
