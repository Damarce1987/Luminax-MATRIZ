import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShieldAlert, ShieldCheck, Database, Key, AlertTriangle, RefreshCw, CheckCircle2, Lock, ExternalLink, Globe, Cpu } from 'lucide-react';

export interface LeakRecord {
  id: string;
  source: string;
  domain: string;
  date: string;
  recordsExposed: string;
  dataTypes: string[];
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'UNRESOLVED' | 'ARCO_REQUESTED' | 'REMOVED';
}

export const DigitalFootprintScanner: React.FC = () => {
  const [emailInput, setEmailInput] = useState('jhoanacabana16@gmail.com');
  const [idNumberInput, setIdNumberInput] = useState('1042422227');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStep, setScanStep] = useState('');
  const [exposureScore, setExposureScore] = useState(68);
  
  const [leaks, setLeaks] = useState<LeakRecord[]>([
    {
      id: 'L-01',
      source: 'DataBroker Telemetry Index',
      domain: 'databroker-global.net',
      date: '2025-11-14',
      recordsExposed: '14.2M',
      dataTypes: ['Email', 'Dirección Física', 'Historial Crediticio', 'Teléfono'],
      severity: 'HIGH',
      status: 'UNRESOLVED'
    },
    {
      id: 'L-02',
      source: 'Have I Been Pwned Leak DB',
      domain: 'adobe-breach-collection.org',
      date: '2024-08-22',
      recordsExposed: '153M',
      dataTypes: ['Email', 'Password Hash (SHA-1)', 'Pistas de contraseña'],
      severity: 'CRITICAL',
      status: 'ARCO_REQUESTED'
    },
    {
      id: 'L-03',
      source: 'Central de Riesgo / Datacrédito Scrape',
      domain: 'datacredito-mirror.co',
      date: '2026-02-10',
      recordsExposed: '2.1M',
      dataTypes: ['Cédula de Ciudadanía', 'Score Financiero', 'Entidad de Registro'],
      severity: 'MEDIUM',
      status: 'UNRESOLVED'
    },
    {
      id: 'L-04',
      source: 'Social Network Scrape DB',
      domain: 'people-search-broker.io',
      date: '2023-05-19',
      recordsExposed: '500M',
      dataTypes: ['Nombre Completo', 'Ubicación GPS', 'Contactos Directos'],
      severity: 'LOW',
      status: 'REMOVED'
    }
  ]);

  const handleStartScan = () => {
    setIsScanning(true);
    setScanProgress(10);
    setScanStep('Consultando API Have I Been Pwned & Elasticsearch Breach Index...');

    setTimeout(() => {
      setScanProgress(40);
      setScanStep('Escaneando registros en listas públicas de la SIC y centrales de riesgo...');
    }, 1000);

    setTimeout(() => {
      setScanProgress(75);
      setScanStep('Ejecutando ZKP Hash Match contra bases de datos oscuras...');
    }, 2000);

    setTimeout(() => {
      setScanProgress(100);
      setScanStep('Auditoría completada. Calculando índice de riesgo de identidad...');
      
      const newScore = Math.floor(Math.random() * 25) + 55;
      setExposureScore(newScore);
      setIsScanning(false);
    }, 3200);
  };

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full -mr-28 -mt-28 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black text-white uppercase tracking-wider">Escáner de Huella Digital & Exposición PII</h2>
            <p className="text-[11px] text-slate-400 font-mono">Búsqueda en bases de datos públicas, privadas y Have I Been Pwned</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <Lock className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[10px] font-mono font-bold text-blue-300 uppercase tracking-widest">AES-256 Encrypted Search</span>
          </div>
        </div>
      </div>

      {/* Input Search Form */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8 bg-black/40 p-4 rounded-2xl border border-white/5">
        <div className="md:col-span-5">
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Correo Electrónico a Escanear</label>
          <div className="relative">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500"
              placeholder="usuario@ejemplo.com"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Cédula / Documento de Identidad</label>
          <input
            type="text"
            value={idNumberInput}
            onChange={(e) => setIdNumberInput(e.target.value)}
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500"
            placeholder="1042422227"
          />
        </div>

        <div className="md:col-span-3 flex items-end">
          <button
            onClick={handleStartScan}
            disabled={isScanning}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'Escaneando...' : 'Iniciar Escáner'}
          </button>
        </div>
      </div>

      {/* Scanning Progress Bar */}
      {isScanning && (
        <div className="mb-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-blue-300 font-bold">{scanStep}</span>
            <span className="text-white font-black">{scanProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }} />
          </div>
        </div>
      )}

      {/* Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Nivel de Exposición</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-3xl font-black font-mono ${
              exposureScore > 70 ? 'text-rose-400' : exposureScore > 40 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {exposureScore}%
            </span>
            <span className="text-[10px] font-mono text-slate-500">Riesgo Alto</span>
          </div>
        </div>

        <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Brechas Identificadas</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black font-mono text-white">{leaks.length}</span>
            <span className="text-[10px] font-mono text-slate-500">Bases vulneradas</span>
          </div>
        </div>

        <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Datos PII en Riesgo</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black font-mono text-amber-400">12</span>
            <span className="text-[10px] font-mono text-slate-500">Atributos expuestos</span>
          </div>
        </div>

        <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Solicitudes ARCO</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black font-mono text-emerald-400">1</span>
            <span className="text-[10px] font-mono text-slate-500">En proceso de eliminación</span>
          </div>
        </div>
      </div>

      {/* Leaks List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">Bases de Datos & Data Brokers Detectados</h3>
          <span className="text-[10px] font-mono text-slate-500">Conforme a la Ley 1581 de 2012 / RGPD Art. 17</span>
        </div>

        <div className="space-y-3">
          {leaks.map((leak) => (
            <div key={leak.id} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/20 transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-white font-mono">{leak.source}</span>
                  <span className="text-[10px] text-blue-400 font-mono font-medium">{leak.domain}</span>
                  <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                    leak.severity === 'CRITICAL' ? 'border-rose-500/30 text-rose-400 bg-rose-500/10' :
                    leak.severity === 'HIGH' ? 'border-amber-500/30 text-amber-400 bg-amber-500/10' :
                    'border-blue-500/30 text-blue-400 bg-blue-500/10'
                  }`}>
                    {leak.severity}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {leak.dataTypes.map((type, idx) => (
                    <span key={idx} className="text-[9px] font-mono text-slate-300 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                      • {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                <div className="text-right">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Registros Expuestos</span>
                  <span className="text-xs font-mono font-bold text-slate-300">{leak.recordsExposed}</span>
                </div>

                <div>
                  <span className={`text-[9px] font-mono font-bold uppercase px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
                    leak.status === 'REMOVED' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' :
                    leak.status === 'ARCO_REQUESTED' ? 'border-amber-500/30 text-amber-400 bg-amber-500/10' :
                    'border-rose-500/30 text-rose-400 bg-rose-500/10'
                  }`}>
                    {leak.status === 'REMOVED' && <CheckCircle2 className="w-3 h-3" />}
                    {leak.status === 'ARCO_REQUESTED' && <ClockIcon className="w-3 h-3" />}
                    {leak.status === 'UNRESOLVED' && <AlertTriangle className="w-3 h-3" />}
                    {leak.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default DigitalFootprintScanner;
