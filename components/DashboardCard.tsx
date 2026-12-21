
import React from 'react';
import Icon from './Icon';
import Skeleton from './Skeleton';

interface DashboardCardProps {
  title: string;
  value: string;
  iconName: string;
  colorClass: string;
  isLoading?: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, iconName, colorClass, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-3xl border border-white/5 animate-in">
        <Skeleton className="w-12 h-12 rounded-2xl mb-4" />
        <div>
          <Skeleton className="w-20 h-3 mb-2" />
          <Skeleton className="w-32 h-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-slate-700 transition-all duration-500 group animate-in">
      <div className={`p-4 rounded-2xl ${colorClass} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-500`}>
        <Icon name={iconName} className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{title}</p>
        <p className="text-3xl font-light tracking-tight text-white">{value}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
