import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, FileText, Plus, ShieldCheck, Fingerprint, Lock } from 'lucide-react';

interface IPAsset {
  id: string;
  name: string;
  type: string;
  hash: string;
  date: string;
  status: 'protected' | 'pending';
}

const IPVault: React.FC = () => {
  const [assets, setAssets] = useState<IPAsset[]>([
    { id: '1', name: 'LuminaX_Core_Algorithm_v4', type: 'Source Code', hash: 'SHA256: 4f2c...8a1e', date: '2026-07-28', status: 'protected' },
    { id: '2', name: 'Privacy_Mesh_Whitepaper', type: 'Document', hash: 'SHA256: 91d3...e5b2', date: '2026-07-25', status: 'protected' },
    { id: '3', name: 'Sovereign_Identity_Model', type: 'Design', hash: 'SHA256: 12a8...f7d1', date: '2026-07-29', status: 'pending' },
  ]);

  const addAsset = () => {
    const newAsset: IPAsset = {
      id: Date.now().toString(),
      name: `UNNAMED_ASSET_${Math.floor(Math.random() * 1000)}`,
      type: 'signal_capture',
      hash: `SHA256: ${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setAssets([newAsset, ...assets]);
  };

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-500">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Bóveda de Propiedad Intelectual</h3>
            <p className="text-[10px] text-slate-500 font-mono">Immutable IP Registry (DNDA Standard)</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={addAsset}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {assets.map((asset, index) => (
            <motion.div
              key={asset.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${asset.status === 'protected' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500 animate-pulse'}`}>
                  <Fingerprint className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono uppercase tracking-tight">{asset.name}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[8px] text-slate-500 font-mono uppercase">{asset.type}</span>
                    <span className="text-[8px] text-indigo-400 font-mono">{asset.hash}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border ${
                  asset.status === 'protected' 
                    ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' 
                    : 'border-amber-500/20 bg-amber-500/5 text-amber-400'
                }`}>
                  <ShieldCheck className="w-2.5 h-2.5" />
                  <span className="text-[8px] font-mono font-black uppercase">{asset.status}</span>
                </div>
                <span className="text-[8px] text-slate-600 font-mono">{asset.date}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900">
            <Lock className="w-3.5 h-3.5 text-slate-600" />
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] text-slate-500 font-mono font-bold uppercase tracking-widest">Storage Mode</span>
            <span className="text-[10px] text-white font-mono uppercase">Private SQLCipher</span>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-end">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-slate-500 font-mono font-bold uppercase tracking-widest">DNDA Compliance</span>
            <span className="text-[10px] text-emerald-500 font-mono uppercase">Validated</span>
          </div>
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
        </div>
      </div>
    </div>
  );
};

export default IPVault;
