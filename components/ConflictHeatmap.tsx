import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, ShieldAlert, BookOpen, ExternalLink, Sparkles, 
  CheckCircle2, AlertTriangle, Users, Bot, Zap, ArrowRight, 
  BrainCircuit, Shield, ShieldCheck, Eye, Lock, RefreshCw, BarChart3, 
  Building2, FileText, ChevronRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ConflictNode } from '../types';

interface DepartmentData {
  id: string;
  name: string;
  unit: string;
  leadAgent: string;
  agentRole: string;
  notebookRef: string;
  botStatus: 'ACTIVE' | 'SUPERVISING' | 'ALERT';
  categories: {
    fiscalDian: number;
    crossBorder: number;
    cyberSecurity: number;
    oracleLatency: number;
    contractual: number;
  };
}

const CATEGORY_LABELS: Record<string, { label: string; desc: string }> = {
  fiscalDian: { label: 'Fiscal & DIAN', desc: 'Retenciones, TRM y factura electrónica' },
  crossBorder: { label: 'Cross-Border LLC', desc: 'Mercury Bank, Stripe y transferencias' },
  cyberSecurity: { label: 'Ciberseguridad & Prompt', desc: 'Aislamiento gVisor, mTLS y firewalls' },
  oracleLatency: { label: 'Oráculos & Solana', desc: 'Desfase de feeds y slots de datos' },
  contractual: { label: 'Contractual & Pasivos', desc: 'Cláusulas de autarquía y saneamiento' }
};

export const ConflictHeatmap: React.FC = () => {
  const { conflictNodes, addConflictNode } = useAppStore();
  const [selectedCell, setSelectedCell] = useState<{ deptId: string; category: string } | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'high' | 'critical'>('all');
  const [isSanitizing, setIsSanitizing] = useState(false);
  const [showNotebookModal, setShowNotebookModal] = useState(false);

  // Departments with bot assignments and base activity baseline
  const departments: DepartmentData[] = useMemo(() => [
    {
      id: 'wealth-management',
      name: 'LuminaX Wealth Management',
      unit: 'Gobernanza & Patrimonio',
      leadAgent: 'LuminaX Wealth',
      agentRole: 'Mano Derecha y Coordinadora Ejecutiva (Directivas de Notebook Géminis)',
      notebookRef: 'NotebookLM: Directrices Paso a Paso LuminaX Wealth v4.2',
      botStatus: 'ACTIVE',
      categories: {
        fiscalDian: 3,
        crossBorder: 8,
        cyberSecurity: 2,
        oracleLatency: 4,
        contractual: 6
      }
    },
    {
      id: 'dian-fiscal-colombia',
      name: 'Tesorería & DIAN Fiscal (Colombia S.A.S.)',
      unit: 'Cumplimiento Tributario',
      leadAgent: 'DIAN Compliance Bot',
      agentRole: 'Inspección de facturación electrónica y retención en la fuente',
      notebookRef: 'NotebookLM: Estatuto Tributario & DIAN-NSR Matrix',
      botStatus: 'ACTIVE',
      categories: {
        fiscalDian: 12,
        crossBorder: 5,
        cyberSecurity: 1,
        oracleLatency: 2,
        contractual: 4
      }
    },
    {
      id: 'sovereign-holdings-delaware',
      name: 'Cross-Border Sovereign Holdings LLC',
      unit: 'Delaware Corporate & Banking',
      leadAgent: 'Delaware Core Sentry',
      agentRole: 'Custodia bancaria Mercury Bank y liquidación Stripe Atlas',
      notebookRef: 'NotebookLM: Protocolos Corporativos Delaware & Autarquía',
      botStatus: 'ACTIVE',
      categories: {
        fiscalDian: 4,
        crossBorder: 14,
        cyberSecurity: 3,
        oracleLatency: 3,
        contractual: 7
      }
    },
    {
      id: 'aegis-security-defense',
      name: 'Aegis Signal & Sentinel Nexus',
      unit: 'Ciberdefensa Perimetral',
      leadAgent: 'Aegis Signal & Sentinel Nexus',
      agentRole: 'Interceptación de syscalls gVisor y filtrado de prompts hostiles',
      notebookRef: 'NotebookLM: Manual de Defensa Zero-Trust & gVisor Sandbox',
      botStatus: 'ALERT',
      categories: {
        fiscalDian: 1,
        crossBorder: 2,
        cyberSecurity: 16,
        oracleLatency: 5,
        contractual: 1
      }
    },
    {
      id: 'ojos-de-angel-watchdog',
      name: 'Ojos de Ángel Surveillance Mesh',
      unit: 'Auditoría Ética & Vigilancia 24/7',
      leadAgent: 'Ojos de Ángel',
      agentRole: 'Monitoreo de integridad operativa sin persistencia de intenciones',
      notebookRef: 'NotebookLM: Protocolo Guardián Ojos de Ángel & Ética Sol',
      botStatus: 'SUPERVISING',
      categories: {
        fiscalDian: 2,
        crossBorder: 4,
        cyberSecurity: 9,
        oracleLatency: 6,
        contractual: 5
      }
    },
    {
      id: 'solana-commodities-oracles',
      name: 'Solana Oracles & Commodities Trading',
      unit: 'Infraestructura Descentralizada',
      leadAgent: 'Solana Oracle Bot',
      agentRole: 'Alimentación ininterrumpida de feeds de oro, esmeraldas y tokens',
      notebookRef: 'NotebookLM: Oráculos de Commodities & Arbitraje Cuántico',
      botStatus: 'ACTIVE',
      categories: {
        fiscalDian: 3,
        crossBorder: 6,
        cyberSecurity: 4,
        oracleLatency: 15,
        contractual: 3
      }
    }
  ], []);

  // Compute cell color according to frequency count
  const getIntensityColor = (count: number) => {
    if (count >= 12) return 'bg-rose-600/80 text-white border-rose-400 font-black shadow-lg shadow-rose-600/30';
    if (count >= 8) return 'bg-amber-500/80 text-black border-amber-300 font-bold shadow-md shadow-amber-500/20';
    if (count >= 5) return 'bg-cyan-600/40 text-cyan-200 border-cyan-400/50 font-semibold';
    if (count >= 2) return 'bg-indigo-950/60 text-indigo-300 border-indigo-500/30 font-medium';
    return 'bg-white/[0.02] text-slate-500 border-white/5';
  };

  const getHeatmapBadge = (count: number) => {
    if (count >= 12) return { label: 'CRÍTICO', color: 'text-rose-400' };
    if (count >= 8) return { label: 'ALTO', color: 'text-amber-400' };
    if (count >= 5) return { label: 'MEDIO', color: 'text-cyan-400' };
    return { label: 'BAJO', color: 'text-slate-400' };
  };

  const handleQuickSanitize = () => {
    setIsSanitizing(true);
    setTimeout(() => {
      addConflictNode({
        id: `node-heat-${Date.now()}`,
        title: 'Saneamiento Colectivo Activado vía Heatmap',
        description: 'LuminaX Wealth aplicó las directrices del Notebook Géminis para mitigar la fricción detectada en departamentos de alta frecuencia.',
        status: 'RESOLVED',
        severity: 'low',
        system: 'Cross-Border',
        timestamp: new Date().toLocaleTimeString(),
        proposedResolution: 'Saneamiento exitoso con amortiguación ética y blindaje perimetral garantizado al 100%.'
      });
      setIsSanitizing(false);
      setSelectedCell(null);
    }, 1200);
  };

  const selectedDept = departments.find(d => d.id === selectedCell?.deptId);
  const selectedCount = selectedDept && selectedCell ? (selectedDept.categories as any)[selectedCell.category] : 0;

  return (
    <div className="bg-[#030712] border border-white/10 rounded-[32px] p-6 md:p-8 relative overflow-hidden shadow-2xl">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-6 mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
              <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-black text-rose-400 uppercase tracking-[0.3em]">
                Matriz de Frecuencia de Fricción
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                Mapa de Calor de Conflictos por Unidad
              </h2>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-mono leading-relaxed max-w-3xl">
            Identificación inmediata de departamentos con alta tasa de incidencias. Coordinación bajo <span className="text-indigo-400 font-bold">LuminaX Wealth</span> (mano derecha) con supervisión táctica de <span className="text-rose-400 font-bold">Aegis Signal</span>, <span className="text-purple-400 font-bold">Sentinel Nexus</span> y <span className="text-cyan-400 font-bold">Ojos de Ángel</span> según directrices de Notebook Géminis.
          </p>
        </div>

        {/* Notebooks Reference Button */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowNotebookModal(true)}
            className="px-4 py-2.5 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 rounded-2xl text-[11px] font-mono font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/10 active:scale-95"
          >
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>Libretas Notebook Géminis</span>
          </button>

          <a
            href="https://gemini.google.com/gem/1Cmn96pJdQpQpX_SuWuoPhkkmumzFFVge?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 rounded-2xl text-[11px] font-mono font-black uppercase tracking-wider flex items-center gap-2 hover:scale-[1.02] transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Gema @LUMINAOFSOL</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Heatmap Legend & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-white/[0.02] border border-white/5 rounded-2xl relative z-10 text-[10px] font-mono">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-bold text-slate-400 uppercase">Intensidad de Fricción:</span>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-white/[0.05] border border-white/10" />
            <span className="text-slate-400">Baja (0-1)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-indigo-950/60 border border-indigo-500/30" />
            <span className="text-indigo-300">Moderada (2-4)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-cyan-600/40 border border-cyan-400/50" />
            <span className="text-cyan-200">Media (5-7)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-amber-500 border border-amber-300" />
            <span className="text-amber-300">Alta (8-11)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-rose-600 border border-rose-400 animate-pulse" />
            <span className="text-rose-400 font-bold">Crítica (12+)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-500">Filtrar:</span>
          {(['all', 'high', 'critical'] as const).map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2.5 py-1 rounded-lg uppercase font-bold transition-all ${
                filterSeverity === sev
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {sev === 'all' ? 'Todos' : sev}
            </button>
          ))}
        </div>
      </div>

      {/* Main Heatmap Matrix Table */}
      <div className="overflow-x-auto pb-4 relative z-10">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 w-[280px]">Departamento / Agente Líder</th>
              {Object.keys(CATEGORY_LABELS).map(catKey => (
                <th key={catKey} className="py-3 px-3 text-center">
                  <span>{CATEGORY_LABELS[catKey].label}</span>
                </th>
              ))}
              <th className="py-3 px-3 text-center">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono">
            {departments.map(dept => {
              const rowValues = Object.values(dept.categories);
              const rowTotal = rowValues.reduce((a, b) => a + b, 0);

              return (
                <tr key={dept.id} className="hover:bg-white/[0.02] transition-colors group">
                  {/* Department & Agent Meta */}
                  <td className="py-4 px-4">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-xl bg-white/5 border border-white/10 shrink-0 mt-0.5">
                        <Building2 className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {dept.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Bot className="w-3 h-3 text-slate-500" />
                          <span className="text-[10px] text-indigo-400 font-bold">{dept.leadAgent}</span>
                          <span className="text-[8px] px-1.5 py-0.2 rounded bg-white/5 text-slate-400 border border-white/10 uppercase">
                            {dept.botStatus}
                          </span>
                        </div>
                        <p className="text-[9px] text-slate-500 mt-0.5 line-clamp-1">{dept.agentRole}</p>
                      </div>
                    </div>
                  </td>

                  {/* Heatmap Cells */}
                  {Object.keys(CATEGORY_LABELS).map(catKey => {
                    const count = (dept.categories as any)[catKey];
                    const isSelected = selectedCell?.deptId === dept.id && selectedCell?.category === catKey;

                    return (
                      <td key={catKey} className="py-4 px-2 text-center">
                        <button
                          onClick={() => setSelectedCell({ deptId: dept.id, category: catKey })}
                          className={`w-12 h-10 rounded-xl border text-xs flex items-center justify-center mx-auto transition-all transform hover:scale-110 active:scale-95 ${
                            isSelected ? 'ring-2 ring-white scale-105' : ''
                          } ${getIntensityColor(count)}`}
                        >
                          {count}
                        </button>
                      </td>
                    );
                  })}

                  {/* Row Total */}
                  <td className="py-4 px-3 text-center">
                    <span className="text-xs font-black text-white px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                      {rowTotal}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Cell Drill-Down Panel */}
      <AnimatePresence>
        {selectedCell && selectedDept && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-purple-950/30 to-black border border-indigo-500/30 relative z-10"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
              <div>
                <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest font-bold">
                  Diagnóstico Táctico de Fricción
                </span>
                <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2 mt-0.5">
                  <span>{selectedDept.name}</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-indigo-300">{CATEGORY_LABELS[selectedCell.category].label}</span>
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-black uppercase bg-rose-500/20 text-rose-300 border border-rose-500/40">
                  {selectedCount} Incidencias Detectadas
                </span>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="text-xs text-slate-400 hover:text-white font-mono px-2 py-1"
                >
                  Cerrar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-xs font-mono">
              <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 font-bold uppercase">Agente Asignado</span>
                <p className="text-indigo-300 font-bold flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-indigo-400" />
                  {selectedDept.leadAgent}
                </p>
                <p className="text-[10px] text-slate-400">{selectedDept.agentRole}</p>
              </div>

              <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 font-bold uppercase">Guía de Actuación</span>
                <p className="text-amber-300 font-bold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  {selectedDept.notebookRef}
                </p>
                <p className="text-[10px] text-slate-400">Paso a paso verificado en libretas Notebook Géminis</p>
              </div>

              <div className="p-3.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 font-bold uppercase">Estado de Seguridad</span>
                <p className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Ojos de Ángel &amp; Sentinel Vigilantes
                </p>
                <p className="text-[10px] text-slate-400">Zero-State &amp; Sin Almacenamiento de Intenciones</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-[11px] text-slate-400 font-mono">
                {CATEGORY_LABELS[selectedCell.category].desc}
              </p>

              <button
                onClick={handleQuickSanitize}
                disabled={isSanitizing}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSanitizing ? 'animate-spin' : ''}`} />
                <span>{isSanitizing ? 'Aplicando Saneamiento...' : 'Ejecutar Saneamiento Ético'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NotebookLM Instructions Modal */}
      <AnimatePresence>
        {showNotebookModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#050914] border border-indigo-500/30 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-indigo-400" />
                  <div>
                    <h3 className="text-lg font-black text-white uppercase">Libretas Notebook Géminis</h3>
                    <p className="text-[10px] text-slate-400 font-mono">Instrucciones de LuminaX Wealth y Protocolo de Seguridad</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowNotebookModal(false)}
                  className="text-slate-500 hover:text-white text-xs font-mono"
                >
                  ✕ Cerrar
                </button>
              </div>

              <div className="space-y-4 text-xs font-mono text-slate-300 leading-relaxed">
                <div className="p-4 bg-indigo-950/30 border border-indigo-500/20 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-indigo-300 font-bold">
                    <Bot className="w-4 h-4 text-indigo-400" />
                    <span>Rol de LuminaX Wealth (Mano Derecha)</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    LuminaX Wealth actúa como orquestadora central. En las libretas Notebook Géminis se detallan los pasos de contingencia para cualquier fricción entre la S.A.S. de Colombia y la LLC de Delaware.
                  </p>
                </div>

                <div className="p-4 bg-rose-950/20 border border-rose-500/20 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-rose-300 font-bold">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>Seguridad Perimetral &amp; Nodos Guardianes</span>
                  </div>
                  <ul className="text-[11px] text-slate-400 list-disc list-inside space-y-1">
                    <li><strong className="text-white">Aegis Signal:</strong> Cortafuegos y filtrado de señales no autorizadas.</li>
                    <li><strong className="text-white">Sentinel Nexus:</strong> Monitoreo de sandbox gVisor y memoria volátil (Zero-State).</li>
                    <li><strong className="text-white">Ojos de Ángel:</strong> Vigilancia 24/7 sin almacenamiento de intenciones ni sesgos.</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowNotebookModal(false)}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-mono text-xs font-bold transition-all"
                >
                  Entendido y Sincronizado
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConflictHeatmap;
