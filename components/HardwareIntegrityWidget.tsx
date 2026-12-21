import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Cpu, HardDrive, Key, Activity, ShieldAlert, CheckCircle2, Lock, ChevronDown, ListRestart, History } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface TPMDiagnostic {
  component: string;
  status: 'passed' | 'warning' | 'critical';
  details: string;
  lastCheck: string;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  event: string;
  status: 'success' | 'failure';
}

const sparklineData = Array.from({ length: 30 }, (_, i) => ({
  day: i,
  failures: Math.floor(Math.random() * 5),
}));

const HardwareIntegrityWidget: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [isDeepScanning, setIsDeepScanning] = useState(false);
  const [isLogExpanded, setIsLogExpanded] = useState(false);
  const [diagnostics, setDiagnostics] = useState<TPMDiagnostic[]>([
    { component: 'Secure Boot', status: 'passed', details: 'UEFI signatures verified (db/dbx matches)', lastCheck: '2m ago' },
    { component: 'TPM 2.0 PCRs', status: 'passed', details: 'Platform Configuration Registers consistent with gold image', lastCheck: '5m ago' },
    { component: 'LUKS Header', status: 'passed', details: 'Anti-forensic stripes intact; no tampering detected', lastCheck: '10m ago' },
    { component: 'IOMMU Isolation', status: 'passed', details: 'VT-d memory protection active for all TEE domains', lastCheck: '1h ago' },
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    { id: '1', timestamp: '2026-07-24 01:10:04', event: 'System Integrity Validation', status: 'success' },
    { id: '2', timestamp: '2026-07-24 00:45:12', event: 'TPM PCR Reconstruction', status: 'success' },
    { id: '3', timestamp: '2026-07-23 23:15:45', event: 'Secure Boot Policy Update', status: 'success' },
    { id: '4', timestamp: '2026-07-23 21:05:33', event: 'LUKS Header Verification', status: 'failure' },
  ]);

  const runDiagnostics = () => {
    setIsScanning(true);
    // Simulate diagnostic scan
    setTimeout(() => {
      setIsScanning(false);
      const newEntry: AuditLogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        event: 'Manual System Audit',
        status: Math.random() > 0.1 ? 'success' : 'failure'
      };
      setAuditLogs(prev => [newEntry, ...prev]);
    }, 2000);
  };

  const runDeepScan = () => {
    setIsDeepScanning(true);
    setTimeout(() => {
      setIsDeepScanning(false);
      const newEntry: AuditLogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        event: 'Low-Level Hardware Deep Scan',
        status: 'success'
      };
      setAuditLogs(prev => [newEntry, ...prev]);
    }, 5000);
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Hardware Integrity</h3>
              <p className="text-[10px] text-emerald-500/70 font-mono font-bold uppercase tracking-widest mt-0.5">TPM 2.0 Diagnostic Suite</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLogExpanded(!isLogExpanded)}
              className={`p-2.5 rounded-xl border transition-all ${isLogExpanded ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-400' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}`}
              title="Audit Logs"
            >
              <History className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={runDiagnostics}
              disabled={isScanning || isDeepScanning}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-mono font-bold text-white uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              {isScanning ? (
                <>
                  <Activity className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  Scanning Node...
                </>
              ) : (
                <>
                  <Cpu className="w-3.5 h-3.5" />
                  Run Full Audit
                </>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={runDeepScan}
              disabled={isScanning || isDeepScanning}
              className="px-5 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-xl text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              {isDeepScanning ? (
                <>
                  <Activity className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                  Analyzing...
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Run Deep Scan
                </>
              )}
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-3xl flex items-center gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl">
              <Lock className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-[9px] text-slate-500 font-mono uppercase font-black">Boot-Level Security</p>
              <p className="text-sm font-bold text-white">Verified Immutable</p>
            </div>
          </div>
          <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-3xl flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Key className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-[9px] text-slate-500 font-mono uppercase font-black">Vault Key Status</p>
              <p className="text-sm font-bold text-white">TPM-Bound / Sealed</p>
            </div>
          </div>
        </div>

        <div className="h-24 mb-8 bg-slate-900/30 rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest px-1 mb-4">Integrity Check Failures (Last 30 Days)</p>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line type="monotone" dataKey="failures" stroke="#f43f5e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <AnimatePresence mode="wait">
          {isLogExpanded ? (
            <motion.div
              key="audit-logs"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3 mb-8 overflow-hidden"
            >
              <div className="flex items-center justify-between px-1">
                <p className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-widest">Hardware Audit Log</p>
                <span className="text-[8px] text-slate-600 font-mono uppercase">Last 10 Entries</span>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-3 bg-slate-900/30 border border-white/5 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      <div>
                        <p className="text-[10px] font-bold text-white font-mono uppercase tracking-tight">{log.event}</p>
                        <p className="text-[8px] text-slate-500 font-mono">{log.timestamp}</p>
                      </div>
                    </div>
                    <span className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded-full ${log.status === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hardening-status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest px-1">System Hardening Status</p>
              {diagnostics.map((diag, index) => (
                <motion.div
                  key={diag.component}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${diag.status === 'passed' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <div>
                      <p className="text-xs font-bold text-white font-mono">{diag.component}</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">{diag.details}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                      <span className="text-[8px] font-mono font-black text-emerald-400 uppercase">{diag.status}</span>
                    </div>
                    <span className="text-[8px] text-slate-600 font-mono mt-1 uppercase">{diag.lastCheck}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 pt-8 border-t border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-slate-600" />
            <span className="text-[9px] text-slate-600 font-mono font-bold uppercase tracking-widest">Atenuación de Ingeniería Inversa Activa</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] text-emerald-500 font-mono font-bold uppercase tracking-widest">TPM ACTIVE (v2.0)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HardwareIntegrityWidget;

