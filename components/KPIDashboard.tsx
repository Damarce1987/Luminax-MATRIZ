
import React from 'react';
import { BusinessKPIs } from '../types';
import { SalesTrendChart, MarketShareChart, EfficiencyChart, CACChart } from './KPICharts';
import Icon from './Icon';
import Skeleton from './Skeleton';

interface KPIDashboardProps {
  kpis: BusinessKPIs | null;
  isLoading: boolean;
}

const KPIDashboard: React.FC<KPIDashboardProps> = ({ kpis, isLoading }) => {
  if (!kpis && isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 h-full">
         {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-gray-800/40 rounded-xl border border-gray-700 p-4 flex flex-col space-y-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-32 w-full" />
            </div>
         ))}
      </div>
    );
  }

  if (!kpis) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 h-full">
      {/* Sales Trends */}
      <div className="bg-gray-800/40 rounded-xl border border-gray-700 p-4 flex flex-col hover:border-blue-500/50 transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sales Trends</h4>
            <p className="text-xl font-bold text-white mt-1">
              ${kpis.salesTrends[kpis.salesTrends.length - 1].value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:scale-110 transition-transform">
            <Icon name="trendingUp" className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-1 min-h-[100px]">
          <SalesTrendChart data={kpis.salesTrends} />
        </div>
      </div>

      {/* Market Share */}
      <div className="bg-gray-800/40 rounded-xl border border-gray-700 p-4 flex flex-col hover:border-emerald-500/50 transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Market Share</h4>
            <p className="text-xl font-bold text-white mt-1">
              {(kpis.marketShare.find(m => m.name === 'LuminaOfSol') || kpis.marketShare.find(m => m.name === 'LuminaX'))?.value.toFixed(1)}%
            </p>
          </div>
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
            <Icon name="globe" className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-1 min-h-[100px]">
          <MarketShareChart data={kpis.marketShare} />
        </div>
      </div>

      {/* Customer Acquisition Cost */}
      <div className="bg-gray-800/40 rounded-xl border border-gray-700 p-4 flex flex-col hover:border-amber-500/50 transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Avg. CAC</h4>
            <p className="text-xl font-bold text-white mt-1">
              ${kpis.customerAcquisitionCost.toFixed(2)}
            </p>
          </div>
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 group-hover:scale-110 transition-transform">
            <Icon name="dollar" className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-1 min-h-[100px]">
          <CACChart data={kpis.cacHistory} />
        </div>
      </div>

      {/* Operational Efficiency */}
      <div className="bg-gray-800/40 rounded-xl border border-gray-700 p-4 flex flex-col hover:border-purple-500/50 transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Op. Efficiency</h4>
            <p className="text-xl font-bold text-white mt-1">
              {kpis.operationalEfficiency.toFixed(1)}%
            </p>
          </div>
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 group-hover:scale-110 transition-transform">
            <Icon name="chip" className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-1 min-h-[100px]">
          <EfficiencyChart data={kpis.efficiencyHistory} />
        </div>
      </div>

      {/* DIAN Connectivity Status */}
      <div className="bg-gray-800/40 rounded-xl border border-red-500/20 p-4 flex flex-col justify-between hover:border-red-500/40 transition-colors group relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-20 h-20 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
        <div className="flex justify-between items-start mb-2 relative z-10">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DIAN Gateway</h4>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-lg font-black text-white leading-none tracking-tight">Approved</p>
            </div>
            <p className="text-[9px] text-emerald-400 font-mono mt-1 font-bold">UBL 2.1 • Transmitting</p>
          </div>
          <div className="p-2 bg-red-500/10 rounded-lg text-red-400 group-hover:scale-110 transition-transform">
            <Icon name="shieldCheck" className="w-4 h-4" />
          </div>
        </div>
        <div className="pt-2 border-t border-white/5 flex flex-col gap-1 text-[9px] font-mono text-slate-400 mt-2">
          <div className="flex justify-between">
            <span>NIT:</span>
            <span className="text-white font-bold">1042422227-1</span>
          </div>
          <div className="flex justify-between">
            <span>Test Sets:</span>
            <span className="text-emerald-400 font-black">Passed (100%)</span>
          </div>
          <div className="flex justify-between">
            <span>Certificado:</span>
            <span className="text-amber-400 font-bold">GSE RSA-4096 VALID</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPIDashboard;
