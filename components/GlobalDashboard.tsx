
import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line 
} from 'recharts';
import { GlobalDashboardData } from '../types';

interface GlobalDashboardProps {
  data: GlobalDashboardData;
}

const GlobalDashboard: React.FC<GlobalDashboardProps> = ({ data }) => {
  const [regionFilter, setRegionFilter] = useState('All');
  const [industryFilter, setIndustryFilter] = useState('All');

  const filteredMarketShare = useMemo(() => {
    return data.marketShareByRegion.filter(item => 
      (regionFilter === 'All' || item.region === regionFilter) &&
      (industryFilter === 'All' || item.industry === industryFilter)
    );
  }, [data, regionFilter, industryFilter]);

  const regions = useMemo(() => ['All', ...new Set(data.marketShareByRegion.map(d => d.region))], [data]);
  const industries = useMemo(() => ['All', ...new Set(data.marketShareByRegion.map(d => d.industry))], [data]);

  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Global Business Intelligence</h2>
        <div className="flex gap-4">
          <select className="bg-gray-700 text-white p-2 rounded" value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select className="bg-gray-700 text-white p-2 rounded" value={industryFilter} onChange={(e) => setIndustryFilter(e.target.value)}>
            {industries.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-700/50 p-4 rounded-lg h-64">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Sales Trends</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.salesTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="timestamp" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937' }} />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-700/50 p-4 rounded-lg h-64">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Market Share by Region</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filteredMarketShare}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="region" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937' }} />
              <Bar dataKey="share" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.economicIndicators.map(indicator => (
          <div key={indicator.name} className="bg-gray-700/50 p-4 rounded-lg">
            <h4 className="text-xs text-gray-400 uppercase">{indicator.name}</h4>
            <p className="text-2xl font-bold text-white">{indicator.value}%</p>
            <span className={`text-sm ${indicator.trend === 'up' ? 'text-green-400' : indicator.trend === 'down' ? 'text-red-400' : 'text-gray-400'}`}>
              Trend: {indicator.trend}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobalDashboard;
