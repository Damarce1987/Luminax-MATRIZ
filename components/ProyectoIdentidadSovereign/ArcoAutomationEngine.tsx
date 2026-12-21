import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, FileText, CheckCircle2, Clock, ShieldCheck, UserCheck, AlertCircle, RefreshCw, Key, Scale, Building2 } from 'lucide-react';

export interface ArcoPetition {
  id: string;
  brokerName: string;
  brokerCategory: 'Central de Riesgo' | 'Data Broker' | 'Red Social' | 'Buscador';
  rightType: 'ACCESO' | 'RECTIFICACIÓN' | 'CANCELACIÓN' | 'OPOSICIÓN';
  legalFramework: 'Ley 1581 de 2012 (COL)' | 'RGPD Art. 17 (EU)';
  status: 'DISPATCHED' | 'ACKNOWLEDGED' | 'RESOLVED' | 'PENDING_SIC_ESCALATION';
  dispatchedAt: string;
  deadlineDate: string;
  auditHash: string;
}

export const ArcoAutomationEngine: React.FC = () => {
  const [selectedBroker, setSelectedBroker] = useState('DataCrédito / Experian');
  const [selectedRight, setSelectedRight] = useState<'ACCESO' | 'RECTIFICACIÓN' | 'CANCELACIÓN' | 'OPOSICIÓN'>('CANCELACIÓN');
  const [selectedFramework, setSelectedFramework] = useState<'Ley 1581 de 2012 (COL)' | 'RGPD Art. 17 (EU)'>('Ley 1581 de 2012 (COL)');
  const [customJustification, setCustomJustification] = useState('Solicito la supresión total e inmediata de mis datos financieros y de contacto no autorizados conforme al Artículo 8 de la Ley 1581 de 2012.');
  const [isDispatching, setIsDispatching] = useState(false);

  const [petitions, setPetitions] = useState<ArcoPetition[]>([
    {
      id: 'ARCO-2026-001',
      brokerName: 'DataCrédito / Experian Colombia',
      brokerCategory: 'Central de Riesgo',
      rightType: 'CANCELACIÓN',
      legalFramework: 'Ley 1581 de 2012 (COL)',
      status: 'DISPATCHED',
      dispatchedAt: '2026-07-28',
      deadlineDate: '2026-08-18 (15 días hábiles)',
      auditHash: '0x8f2a9c1d4e7b3a'
    },
    {
      id: 'ARCO-2026-002',
      brokerName: 'Meta Platforms Ireland Ltd',
      brokerCategory: 'Red Social',
      rightType: 'OPOSICIÓN',
      legalFramework: 'RGPD Art. 17 (EU)',
      status: 'ACKNOWLEDGED',
      dispatchedAt: '2026-07-15',
      deadlineDate: '2026-08-15',
      auditHash: '0x3c9e1f4a7b8d2e'
    },
    {
      id: 'ARCO-2026-003',
      brokerName: 'Spokeo People Search Broker',
      brokerCategory: 'Data Broker',
      rightType: 'CANCELACIÓN',
      legalFramework: 'RGPD Art. 17 (EU)',
      status: 'RESOLVED',
      dispatchedAt: '2026-06-10',
      deadlineDate: '2026-07-01',
      auditHash: '0x9d4b2e1f8a3c5e'
    }
  ]);

  const handleDispatchArco = () => {
    setIsDispatching(true);
    
    setTimeout(() => {
      const newPetition: ArcoPetition = {
        id: `ARCO-${Date.now().toString().slice(-4)}`,
        brokerName: selectedBroker,
        brokerCategory: selectedBroker.includes('DataCrédito') || selectedBroker.includes('TransUnion') ? 'Central de Riesgo' : 'Data Broker',
        rightType: selectedRight,
        legalFramework: selectedFramework,
        status: 'DISPATCHED',
        dispatchedAt: new Date().toISOString().split('T')[0],
        deadlineDate: '15 días hábiles (Ley 1581)',
        auditHash: `0x${Math.random().toString(16).slice(2, 10)}`
      };

      setPetitions([newPetition, ...petitions]);
      setIsDispatching(false);
    }, 1800);
  };

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black text-white uppercase tracking-wider">Motor de Automatización de Derechos ARCO</h2>
            <p className="text-[11px] text-slate-400 font-mono">Ejercicio automatizado de Acceso, Rectificación, Cancelación y Oposición</p>
          </div>
        </div>

        <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          Firma Criptográfica ZKP Activa
        </div>
      </div>

      {/* New Request Generator */}
      <div className="bg-black/40 border border-white/5 rounded-2xl p-6 space-y-6">
        <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
          <Send className="w-4 h-4 text-emerald-400" /> Generar Nueva Solicitud ARCO Automatizada
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Entidad / Data Broker</label>
            <select
              value={selectedBroker}
              onChange={(e) => setSelectedBroker(e.target.value)}
              className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            >
              <option value="DataCrédito / Experian Colombia">DataCrédito / Experian Colombia</option>
              <option value="TransUnion / Cifin Colombia">TransUnion / Cifin Colombia</option>
              <option value="Meta Platforms (Facebook/Instagram)">Meta Platforms (Facebook/Instagram)</option>
              <option value="Google LLC (Resultados de Búsqueda)">Google LLC (Resultados de Búsqueda)</option>
              <option value="Clearview AI Facial Index">Clearview AI Facial Index</option>
              <option value="Spokeo People Search Broker">Spokeo People Search Broker</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Derecho Solicitado</label>
            <select
              value={selectedRight}
              onChange={(e) => setSelectedRight(e.target.value as any)}
              className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            >
              <option value="CANCELACIÓN">Cancelación / Supresión (Derecho al Olvido)</option>
              <option value="ACCESO">Acceso (Consulta de Registros)</option>
              <option value="RECTIFICACIÓN">Rectificación (Corrección de Datos)</option>
              <option value="OPOSICIÓN">Oposición (Bloqueo de Marketing/Perfilado)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Marco Jurídico de Amparo</label>
            <select
              value={selectedFramework}
              onChange={(e) => setSelectedFramework(e.target.value as any)}
              className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            >
              <option value="Ley 1581 de 2012 (COL)">Ley 1581 de 2012 (Colombia Habeas Data)</option>
              <option value="RGPD Art. 17 (EU)">Reglamento General de Protección de Datos (RGPD UE)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Sustento Legal & Solicitud Formal</label>
          <textarea
            value={customJustification}
            onChange={(e) => setCustomJustification(e.target.value)}
            rows={3}
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl p-3 text-xs text-slate-200 font-mono focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleDispatchArco}
            disabled={isDispatching}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-2 disabled:opacity-50"
          >
            <Send className={`w-4 h-4 ${isDispatching ? 'animate-bounce' : ''}`} />
            {isDispatching ? 'Firmando y Enviando...' : 'Despachar Petición Legal ARCO'}
          </button>
        </div>
      </div>

      {/* Active Petitions Ledger */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">Historial & Estado de Peticiones Radicadas</h3>

        <div className="space-y-3">
          {petitions.map((pet) => (
            <div key={pet.id} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-white font-mono">{pet.id}</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">{pet.brokerName}</span>
                  <span className="text-[9px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">{pet.rightType}</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400 pt-1">
                  <span>Marco: <strong className="text-slate-300">{pet.legalFramework}</strong></span>
                  <span>Radicado: <strong className="text-slate-300">{pet.dispatchedAt}</strong></span>
                  <span>Plazo Límite: <strong className="text-amber-300">{pet.deadlineDate}</strong></span>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                <div className="text-right">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block">Audit Hash (ZKP)</span>
                  <span className="text-[10px] font-mono text-slate-400">{pet.auditHash}</span>
                </div>

                <div>
                  <span className={`text-[9px] font-mono font-bold uppercase px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
                    pet.status === 'RESOLVED' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' :
                    pet.status === 'ACKNOWLEDGED' ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' :
                    'border-amber-500/30 text-amber-400 bg-amber-500/10'
                  }`}>
                    {pet.status === 'RESOLVED' && <CheckCircle2 className="w-3 h-3" />}
                    {pet.status === 'ACKNOWLEDGED' && <Clock className="w-3 h-3" />}
                    {pet.status === 'DISPATCHED' && <Send className="w-3 h-3" />}
                    {pet.status}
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

export default ArcoAutomationEngine;
