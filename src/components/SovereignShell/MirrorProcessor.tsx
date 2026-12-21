import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ghost, ShieldX, Zap, RefreshCw, Layers } from 'lucide-react';

interface MirrorStream {
  id: string;
  type: 'telemetry' | 'metadata' | 'signal';
  value: string;
  status: 'purged' | 'processing';
}

const MirrorProcessor: React.FC = () => {
  const [isMirroring, setIsMirroring] = useState(false);
  const [streams, setStreams] = useState<MirrorStream[]>([]);

  const startMirrorMode = () => {
    setIsMirroring(true);
    setStreams([]);
  };

  useEffect(() => {
    if (!isMirroring) return;

    const interval = setInterval(() => {
      const types: ('telemetry' | 'metadata' | 'signal')[] = ['telemetry', 'metadata', 'signal'];
      const newStream: MirrorStream = {
        id: Math.random().toString(36).substr(2, 9),
        type: types[Math.floor(Math.random() * types.length)],
        value: `DATA_PACKET_${Math.random().toString(16).toUpperCase().slice(2, 8)}`,
        status: 'processing'
      };

      setStreams(prev => [newStream, ...prev].slice(0, 8));

      setTimeout(() => {
        setStreams(prev => prev.map(s => s.id === newStream.id ? { ...s, status: 'purged' } : s));
      }, 1000);
    }, 1500);

    return () => clearInterval(interval);
  }, [isMirroring]);

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${isMirroring ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
            <Ghost className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Mirror Mode Processor</h3>
            <p className="text-[10px] text-slate-500 font-mono">Volatile Data Execution Layer</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => isMirroring ? setIsMirroring(false) : startMirrorMode()}
          className={`px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-tighter transition-all flex items-center gap-2 ${
            isMirroring 
              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          }`}
        >
          {isMirroring ? <ShieldX className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
          {isMirroring ? 'Terminate Mirror' : 'Initialize Mirror'}
        </motion.button>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {streams.length === 0 && !isMirroring && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-40 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-2xl"
            >
              <Layers className="w-8 h-8 text-slate-700 mb-2" />
              <p className="text-[10px] text-slate-600 font-mono uppercase tracking-widest text-center px-8">
                Ready for sovereign signal orchestration
              </p>
            </motion.div>
          )}
          {streams.map((stream) => (
            <motion.div
              key={stream.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl group"
            >
              <div className="flex items-center gap-3">
                <div className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase ${
                  stream.type === 'telemetry' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' :
                  stream.type === 'metadata' ? 'border-indigo-500/30 text-indigo-500 bg-indigo-500/5' :
                  'border-emerald-500/30 text-emerald-500 bg-emerald-500/5'
                }`}>
                  {stream.type}
                </div>
                <span className="text-[10px] font-mono text-slate-400">{stream.value}</span>
              </div>
              <div className="flex items-center gap-2">
                {stream.status === 'processing' ? (
                  <RefreshCw className="w-3 h-3 text-indigo-400 animate-spin" />
                ) : (
                  <ShieldX className="w-3 h-3 text-rose-500" />
                )}
                <span className={`text-[8px] font-mono font-black uppercase ${
                  stream.status === 'purged' ? 'text-rose-500' : 'text-indigo-400'
                }`}>
                  {stream.status}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(i => (
            <motion.div 
              key={i}
              animate={isMirroring ? { 
                height: [4, 12, 4],
                backgroundColor: ['#475569', '#818cf8', '#475569']
              } : { height: 4 }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
              className="w-1 rounded-full bg-slate-700"
            />
          ))}
        </div>
        <span className="text-[8px] text-slate-600 font-mono uppercase tracking-[0.2em]">
          Zero-Knowledge Execution
        </span>
      </div>
    </div>
  );
};

export default MirrorProcessor;
