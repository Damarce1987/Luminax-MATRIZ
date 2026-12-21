import React from 'react';
import Icon from './Icon';
import Skeleton from './Skeleton';
import { useAppStore } from '../store/useAppStore';

const AIRecommendations: React.FC = () => {
  const { recommendations, handleManualRefresh, isRefreshing, isRecsLoading } = useAppStore();
  const isLoading = isRefreshing || isRecsLoading;

  return (
    <div className="flex flex-col h-full animate-in">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-100 flex items-center">
                <Icon name="brain" className="w-5 h-5 mr-3 text-slate-400" />
                Intelligence Stream
            </h3>
            {recommendations.some(r => r.isFallback) && (
                <span className="px-2 py-0.5 bg-slate-800 text-[8px] text-slate-400 rounded-full font-mono tracking-widest">
                    RECOVERY_MODE
                </span>
            )}
        </div>
        <button
          onClick={handleManualRefresh}
          disabled={isLoading}
          className="p-2 text-slate-500 hover:text-white transition-colors disabled:opacity-50"
        >
          <Icon name="refresh" className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      
      <div className="flex-grow space-y-6">
        {isLoading && recommendations.length === 0 ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
                <div key={i} className="pl-8 border-l border-slate-800">
                    <Skeleton className="w-32 h-4 mb-2" />
                    <Skeleton className="w-full h-12 mb-2" />
                    <Skeleton className="w-24 h-3" />
                </div>
            ))}
          </div>
        ) : recommendations.length === 0 ? (
            <p className="text-[10px] text-slate-600 italic">Universal calm. No immediate alerts.</p>
        ) : (
          recommendations.map((rec, idx) => (
            <div key={`rec-${idx}`} className="group relative pl-8 border-l border-slate-800 hover:border-slate-600 transition-colors duration-500 pb-2">
                <div className={`absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full ${rec.priority === 'high' ? 'bg-rose-500' : rec.priority === 'medium' ? 'bg-amber-500' : 'bg-sky-500'}`} />
                
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-2 group-hover:text-white transition-colors">{rec.title}</h4>
                <p className="text-sm text-slate-400 font-light leading-relaxed mb-3">{rec.description}</p>
                
                {rec.potentialImpact && (
                    <div className="text-[10px] text-emerald-500/80 font-bold uppercase tracking-widest mb-3">
                        <span className="opacity-50 mr-2">—</span> Impact: {rec.potentialImpact}
                    </div>
                )}

                {rec.traceability && (
                    <div className="mt-4 p-3 bg-slate-900/50 rounded-xl border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex justify-between items-center mb-2">
                             <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest flex items-center gap-1">
                                <Icon name="shield" className="w-2.5 h-2.5" />
                                Neural Accountability Trace
                            </span>
                            <span className="text-[8px] font-black text-indigo-400">{rec.traceability.confidenceScore}% Confidence</span>
                        </div>
                        <p className="text-[9px] text-slate-400 font-mono">
                            <span className="text-indigo-500/80">Source Matrix:</span> {rec.traceability.verifiedNode}
                        </p>
                        <p className="text-[9px] text-slate-400 font-mono mt-1">
                           <span className="text-indigo-500/80">Logic Path:</span> {rec.traceability.sourceLogic}
                        </p>
                    </div>
                )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AIRecommendations;
