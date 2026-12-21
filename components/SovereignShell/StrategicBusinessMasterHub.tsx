import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, TrendingUp, ShieldCheck, CheckCircle2, Clock, FileText, Globe, Cpu, AlertCircle, ArrowUpRight, DollarSign, RefreshCw, Lock, BarChart3, Coins, Zap, Wallet } from 'lucide-react';
import ComplianceAuditor from './ComplianceAuditor';
import GlobalMarketChartsWidget from './GlobalMarketChartsWidget';
import LuminaSynthesisEngineDashboard from '../LuminaSynthesisEngineDashboard';
import LumxGatewayFinanceDashboard from '../LumxGatewayFinanceDashboard';
import LuminaxDianNsrArchitectureMatrix from '../LuminaxDianNsrArchitectureMatrix';

interface MirroredRecord {
  id: string;
  symbol: string;
  assetName: string;
  price: number;
  currency: string;
  changePercent: number;
  sourceAccount: string;
  handshakeStatus: string;
  timestamp: string;
  zkpHash: string;
}

export const StrategicBusinessMasterHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'synthesis' | 'gateway' | 'charts' | 'dian' | 'trading' | 'ethics'>('synthesis');
  const [mirroredStocks, setMirroredStocks] = useState<MirroredRecord[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('Conectado (Modo Espejo Seguro)');

  // Fetch initial mirrored records
  useEffect(() => {
    fetch('/api/google-finance/mirror')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.records) {
          setMirroredStocks(data.records);
        }
      })
      .catch(err => console.error("Error fetching mirror records:", err));
  }, []);

  const handleSyncGoogleFinance = async () => {
    setIsSyncing(true);
    setSyncStatus('Estableciendo Handshake de solo lectura...');
    try {
      const res = await fetch('/api/google-finance/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'jhoanacabana16@gmail.com' })
      });
      const data = await res.json();
      if (data.success) {
        setMirroredStocks(data.records);
        setSyncStatus(`Sincronización exitosa (${data.syncedCount} registros en SQLite Mirror)`);
      } else {
        setSyncStatus('Error en el handshake con Google Finance Beta');
      }
    } catch (e) {
      setSyncStatus('Fallo de red al conectar con Google Finance');
    } finally {
      setIsSyncing(false);
    }
  };

  // DIAN Test Status state
  const [dianTests] = useState([
    { id: 't1', code: 'SET_1', name: 'Factura Electrónica de Venta (Standard)', status: 'PASSED', tests: '50/50', date: '2026-07-20' },
    { id: 't2', code: 'SET_2', name: 'Nota Crédito / Nota Débito Electrónica', status: 'PASSED', tests: '20/20', date: '2026-07-22' },
    { id: 't3', code: 'SET_3', name: 'Documento Soporte en Adquisiciones no Obligados', status: 'IN_PROGRESS', tests: '14/18', date: 'En curso' },
    { id: 't4', code: 'SET_4', name: 'Nomina Electrónica (Soporte de Pago)', status: 'QUEUED', tests: '0/25', date: 'Pendiente' },
  ]);

  const [simulationCapital] = useState(125000);

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-400">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-wider">LuminaX Master Hub (2026 - 2030)</h2>
              <p className="text-[10px] text-slate-500 font-mono">Estrategia Global • Inteligencia Bursátil • Habilitación DIAN • Ética IA</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/5">
          {[
            { id: 'synthesis', label: 'Synthesis Engine (MATRIZ)' },
            { id: 'gateway', label: 'Liquidación & Pagos' },
            { id: 'strategy', label: 'Visión 2030' },
            { id: 'charts', label: 'CMC Charts & RWA' },
            { id: 'dian', label: 'Habilitación DIAN' },
            { id: 'trading', label: 'Google Finance / Trading' },
            { id: 'ethics', label: 'Ética y Normativa' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'synthesis' && (
          <motion.div
            key="synthesis"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <LuminaSynthesisEngineDashboard />
          </motion.div>
        )}

        {activeTab === 'gateway' && (
          <motion.div
            key="gateway"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <LumxGatewayFinanceDashboard />
          </motion.div>
        )}

        {activeTab === 'charts' && (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <GlobalMarketChartsWidget />
          </motion.div>
        )}

        {activeTab === 'strategy' && (
          <motion.div
            key="strategy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Fase I (2026)</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">Consolidación y Habilitación</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pruebas técnicas con la DIAN, blindaje cognitivo con Mirror Mode y despliegue inicial de portafolio simulado bajo Google Finance API.
                </p>
              </div>

              <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-mono font-bold text-purple-400 uppercase tracking-widest">Fase II (2028)</span>
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">Expansión Multi-Activo</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Integración de pasarelas institucionales de trading en bolsa, custodia descentralizada de PI (DNDA) y oráculos de IA predictiva.
                </p>
              </div>

              <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Fase III (2030)</span>
                  <div className="w-2 h-2 rounded-full bg-slate-600" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">Soberanía Autónoma Total</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Ecosistema autónomo autogestionado para el comercio global con cumplimiento fiscal automático y blindaje cuántico de transacciones.
                </p>
              </div>
            </div>

            <div className="p-6 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider mb-1">Cuenta Maestra Registrada</h4>
                <p className="text-sm font-mono text-white">jhoanacabana16@gmail.com • <span className="text-emerald-400">Sovereign Node Certified</span></p>
              </div>
              <div className="px-4 py-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold">
                ACTIVO
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'dian' && (
          <motion.div
            key="dian"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
              <div>
                <h3 className="text-sm font-bold text-white">Estado del Proceso de Habilitación de Software (DIAN Colombia)</h3>
                <p className="text-xs text-slate-400 mt-0.5">Ambiente de Pruebas Habilitado • Monitoreo de Casos y Próximos Pasos</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-mono font-bold">
                <CheckCircle2 className="w-4 h-4" /> 75% Completado
              </div>
            </div>

            <div className="space-y-3">
              {dianTests.map((test) => (
                <div key={test.id} className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-[10px] font-mono text-slate-300">
                      {test.code}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{test.name}</h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">Progreso de pruebas: {test.tests} • Fecha: {test.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[9px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border ${
                      test.status === 'PASSED' ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' :
                      test.status === 'IN_PROGRESS' ? 'border-amber-500/20 bg-amber-500/10 text-amber-400' :
                      'border-slate-700 bg-slate-800 text-slate-400'
                    }`}>
                      {test.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl space-y-3">
              <h4 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" /> Pasos a seguir al obtener el Aval Definitivo de la DIAN:
              </h4>
              <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside font-medium leading-relaxed">
                <li>Migración automática del TestSetID al <strong className="text-white">Production Test Token</strong> emitido por el servicio web de la DIAN.</li>
                <li>Vinculación de la firma digital autorizada por entidad certificadora abierta para facturación electrónica en tiempo real.</li>
                <li>Activación del canal de recepción masiva de facturas de proveedores y conciliación contable automatizada.</li>
                <li>Sincronización con el sistema de trazabilidad fiscal en la nube con respaldo cifrado inmutable (SQLCipher).</li>
              </ul>
            </div>

            {/* Luminax DIAN-NSR Enterprise Engine Architecture Matrix */}
            <div className="pt-4 border-t border-white/10">
              <LuminaxDianNsrArchitectureMatrix />
            </div>
          </motion.div>
        )}

        {activeTab === 'trading' && (
          <motion.div
            key="trading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-6 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-2xl">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Google Finance Beta Integration & SQLite Mirror Mode</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Cuenta: <span className="text-indigo-300 font-mono">jhoanacabana16@gmail.com</span> • Estado: <span className="text-emerald-400 font-mono">{syncStatus}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSyncGoogleFinance}
                  disabled={isSyncing}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  {isSyncing ? 'Sincronizando...' : 'Handshake & Sync Mirror'}
                </button>
                <a
                  href="https://www.google.com/finance"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2"
                >
                  Google Finance Beta <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Activos Sincronizados en SQLite 'Mirror Mode' (Solo Lectura Cifrada)</h3>
                <span className="text-[10px] font-mono text-indigo-300 px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                  {mirroredStocks.length} Registros Activos
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[380px] overflow-y-auto pr-1">
                {mirroredStocks.map((stock) => (
                  <div key={stock.id} className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono font-bold text-indigo-400">{stock.symbol}</span>
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${stock.changePercent >= 0 ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-white truncate">{stock.assetName}</h4>
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-black font-mono text-white">${stock.price.toLocaleString()} {stock.currency}</span>
                      <span className="text-[8px] font-mono text-slate-500">{stock.timestamp.split('T')[1]?.substring(0, 8)}</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-slate-400">
                      <span>ZKP Hash:</span>
                      <span className="text-indigo-300 truncate max-w-[120px]">{stock.zkpHash}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Compliance Auditor & AI Ethics Sentinel */}
            <ComplianceAuditor />
          </motion.div>
        )}

        {activeTab === 'ethics' && (
          <motion.div
            key="ethics"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-6 bg-white/5 border border-white/5 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Políticas Éticas y Regulatorias de Inteligencia Artificial</h3>
                  <p className="text-xs text-slate-400">Cumplimiento normativo internacional y Habeas Data colombiano</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-indigo-300 font-mono uppercase">1. Privacidad por Diseño (ZKP)</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ningún dato de identificación personal (PII) ni credenciales de herencias o pasivos ajenos se almacena en servidores públicos. Uso estricto de Mirror Mode para procesamiento volátil.
                  </p>
                </div>
                <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-indigo-300 font-mono uppercase">2. Transparencia Algorítmica</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Los modelos de predicción y análisis de trading registran auditorías inmutables en SQLCipher, permitiendo trazabilidad y explicabilidad en cada decisión automatizada.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StrategicBusinessMasterHub;
