
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FinancialData } from '../types';
import Skeleton from './Skeleton';

interface FinancialChartProps {
  data: FinancialData['history'];
  isLoading?: boolean;
}

type Interval = '7D' | '30D' | '90D';

const FinancialChart: React.FC<FinancialChartProps> = ({ data, isLoading }) => {
  const [interval, setInterval] = useState<Interval>('90D');

  const filteredData = useMemo(() => {
    if (!data) return [];
    // Map intervals to number of data points for this specific monthly-based dataset
    // In a real scenario with daily data, we would filter by date.
    // Here we treat 7D as last 7 points, 30D as last 30, etc.
    const sliceCount = interval === '7D' ? 7 : interval === '30D' ? 30 : 90;
    return data.slice(-sliceCount);
  }, [data, interval]);

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="w-32 h-4" />
          <div className="flex gap-1 bg-white/5 p-1 rounded-lg">
            {[1, 2, 3].map(i => <Skeleton key={i} className="w-10 h-6 rounded-md" />)}
          </div>
        </div>
        <Skeleton className="w-full flex-grow rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">Analytics Feed</span>
        </div>
        
        <div className="flex gap-1 bg-white/5 p-1 rounded-xl border border-white/5">
          {(['7D', '30D', '90D'] as Interval[]).map((opt) => (
            <button
              key={opt}
              onClick={() => setInterval(opt)}
              className={`px-3 py-1 rounded-lg text-[9px] font-black transition-all duration-300 ${
                interval === opt
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={filteredData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis 
              dataKey="month" 
              stroke="#475569" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#475569" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(2, 6, 23, 0.9)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                fontSize: '10px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(8px)',
                color: '#f8fafc'
              }}
              itemStyle={{ padding: '2px 0' }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px', color: '#94a3b8' }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            />
            <Line 
              type="monotone" 
              dataKey="income" 
              stroke="#10b981" 
              strokeWidth={2.5} 
              dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#020617' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={1500}
            />
            <Line 
              type="monotone" 
              dataKey="profit" 
              stroke="#3b82f6" 
              strokeWidth={2.5} 
              dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#020617' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Net Profit</span>
        </div>
      </div>
    </div>
  );
};

export default FinancialChart;
