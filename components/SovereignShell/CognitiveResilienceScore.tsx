import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Activity, Brain, ShieldCheck, Zap, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';

interface CognitiveResilienceScoreProps {
  onResilienceDrop?: (dropDetails: { score: number; timestamp: string; hash: string }) => void;
}

export const CognitiveResilienceScore: React.FC<CognitiveResilienceScoreProps> = ({ onResilienceDrop }) => {
  const [score, setScore] = useState(94.2);
  const [entropy, setEntropy] = useState('0.012 eV');
  const prevScoreRef = useRef(94.2);

  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() * 1.2 - 0.6);
      setScore(prev => {
        const nextScore = Number(Math.max(82, Math.min(99.9, prev + delta)).toFixed(1));
        
        // Check for significant drop (e.g. drop > 0.8 or falling below 88)
        if (prevScoreRef.current - nextScore > 0.7 || (nextScore < 88 && prevScoreRef.current >= 88)) {
          if (onResilienceDrop) {
            const timeStr = new Date().toTimeString().split(' ')[0];
            const randomHash = `SQLC_ENC_${Math.random().toString(16).toUpperCase().slice(2, 10)}`;
            onResilienceDrop({ score: nextScore, timestamp: timeStr, hash: randomHash });
          }
        }
        
        prevScoreRef.current = nextScore;
        return nextScore;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [onResilienceDrop]);

  const data = [
    {
      name: 'Resilience',
      value: score,
      fill: '#6366f1',
    },
  ];

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Cognitive Resilience Score</h3>
            <p className="text-[10px] text-slate-500 font-mono">Real-time Interaction Pattern Stability Index</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[8px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Stable</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 h-48 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart 
              innerRadius="75%" 
              outerRadius="100%" 
              barSize={12} 
              data={data} 
              startAngle={180} 
              endAngle={0}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar background dataKey="value" cornerRadius={12} fill="#6366f1" />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center mt-6">
            <span className="text-3xl font-black text-white font-mono tracking-tighter">{score}%</span>
            <span className="text-[8px] text-slate-500 font-mono uppercase tracking-widest mt-0.5">Stability Index</span>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="p-3.5 bg-white/5 border border-white/5 rounded-2xl">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-slate-500 font-mono font-bold uppercase">Pattern Entropy</span>
              <span className="text-[9px] text-indigo-400 font-mono">{entropy}</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full transition-all duration-500" style={{ width: `${score}%` }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
              <span className="text-[8px] text-slate-500 font-mono font-bold uppercase block mb-1">Jitter Rate</span>
              <span className="text-xs font-black text-white font-mono">0.04 ms</span>
            </div>
            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
              <span className="text-[8px] text-slate-500 font-mono font-bold uppercase block mb-1">Sync Fidelity</span>
              <span className="text-xs font-black text-emerald-400 font-mono">99.98%</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[9px] text-slate-400 font-mono bg-indigo-500/5 border border-indigo-500/10 p-3 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Neural interaction variance is within baseline zero-knowledge thresholds.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CognitiveResilienceScore;
