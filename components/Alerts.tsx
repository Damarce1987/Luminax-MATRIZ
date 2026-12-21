
import React from 'react';
import { Alert } from '../types';
import Icon from './Icon';

interface AlertsProps {
  alerts: Alert[];
}

const severityClasses = {
  critical: 'bg-red-500/20 text-red-300 border-red-500/50',
  warning: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
  info: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
};

const Alerts: React.FC<AlertsProps> = ({ alerts }) => {
  return (
    <div className="flex flex-col h-full animate-in">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-8 px-2">Operational Integrity</h3>
      
      <div className="flex-grow space-y-4">
        {alerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 opacity-20">
                <Icon name="check" className="w-8 h-8 mb-2" />
                <p className="text-[10px] uppercase tracking-widest font-bold">All Systems Nominal</p>
            </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300">
                <div className={`mt-0.5 ${alert.severity === 'critical' ? 'text-rose-500' : 'text-amber-500'}`}>
                    <Icon name="warning" className="w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">{alert.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;
