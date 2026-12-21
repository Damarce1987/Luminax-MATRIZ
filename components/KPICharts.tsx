
import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { BusinessKPIs } from '../types';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export const SalesTrendChart: React.FC<{ data: BusinessKPIs['salesTrends'] }> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
        <XAxis 
          dataKey="timestamp" 
          stroke="#9ca3af" 
          fontSize={10} 
          tickFormatter={(val) => val.split(':')[1] + ':' + val.split(':')[2]}
        />
        <YAxis stroke="#9ca3af" fontSize={10} />
        <Tooltip 
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
        />
        <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export const MarketShareChart: React.FC<{ data: BusinessKPIs['marketShare'] }> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={40}
          outerRadius={60}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
        />
        <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export const EfficiencyChart: React.FC<{ data: BusinessKPIs['efficiencyHistory'] }> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
        <XAxis 
          dataKey="timestamp" 
          stroke="#9ca3af" 
          fontSize={10} 
          tickFormatter={(val) => val.split(':')[1] + ':' + val.split(':')[2]}
        />
        <YAxis stroke="#9ca3af" fontSize={10} domain={[0, 100]} />
        <Tooltip 
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
        />
        <Line type="stepAfter" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export const CACChart: React.FC<{ data: BusinessKPIs['cacHistory'] }> = ({ data }) => (
  <div className="h-full w-full">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
        <XAxis 
          dataKey="timestamp" 
          stroke="#9ca3af" 
          fontSize={10} 
          tickFormatter={(val) => val.split(':')[1] + ':' + val.split(':')[2]}
        />
        <YAxis stroke="#9ca3af" fontSize={10} />
        <Tooltip 
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
        />
        <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);
