import React, { useState } from 'react';
import {
  FileSignature,
  Building,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

type SignatureStatus = 'Firmada Digitalmente' | 'Pendiente Firma';
type ChamberStatus =
  | 'Inscrita en RUES'
  | 'En Revisión Jurídica'
  | 'Lista para Radicación'
  | 'Pendiente Firma Previa';

interface ActaRecord {
  id: string;
  actaNumber: string;
  date: string;
  subject: string;
  signatureStatus: SignatureStatus;
  signatureHash?: string;
  chamberStatus: ChamberStatus;
  ruesCode?: string;
}

const INITIAL_ACTAS: ActaRecord[] = [
  {
    id: 'ACT-014',
    actaNumber: 'ACTA N.º 014-2026',
    date: '2026-11-05',
    subject: 'Conversión y Consolidación a S.A.S. Unipersonal (100% Jhoana Cabana)',
    signatureStatus: 'Firmada Digitalmente',
    signatureHash: 'SHA384-LEY527-9F82E4C1',
    chamberStatus: 'En Revisión Jurídica',
    ruesCode: 'RAD-CC-2026-88412'
  },
  {
    id: 'ACT-013',
    actaNumber: 'ACTA N.º 013-2026',
    date: '2026-11-05',
    subject: 'Terminación Estratégica ECOVOL & SOLARIS · Liquidación Pasivos $0',
    signatureStatus: 'Firmada Digitalmente',
    signatureHash: 'SHA384-LEY527-4A19B7D0',
    chamberStatus: 'Inscrita en RUES',
    ruesCode: 'REG-CC-09482910'
  },
  {
    id: 'ACT-012',
    actaNumber: 'ACTA N.º 012-2026',
    date: '2026-11-04',
    subject: 'Constitución SPV Inmobiliaria · Aislamiento Hacienda Santa Bárbara',
    signatureStatus: 'Pendiente Firma',
    chamberStatus: 'Pendiente Firma Previa'
  },
  {
    id: 'ACT-011',
    actaNumber: 'ACTA N.º 011-2026',
    date: '2026-11-03',
    subject: 'Reforma Estatutaria · Transición a LuminaOfSol S.A.S. BIC',
    signatureStatus: 'Pendiente Firma',
    chamberStatus: 'Lista para Radicación'
  }
];

export const SovereignActasRegistryWidget: React.FC = () => {
  const [actas, setActas] = useState<ActaRecord[]>(INITIAL_ACTAS);
  const [filter, setFilter] = useState<'ALL' | 'SIGNED' | 'PENDING'>('ALL');

  const handleSignAndAdvance = (id: string) => {
    setActas((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.signatureStatus === 'Pendiente Firma') {
          return {
            ...item,
            signatureStatus: 'Firmada Digitalmente',
            signatureHash: `SHA384-LEY527-${Math.random()
              .toString(36)
              .substring(2, 10)
              .toUpperCase()}`,
            chamberStatus: 'En Revisión Jurídica',
            ruesCode: `RAD-CC-2026-${Math.floor(10000 + Math.random() * 89999)}`
          };
        }
        if (item.chamberStatus !== 'Inscrita en RUES') {
          return {
            ...item,
            chamberStatus: 'Inscrita en RUES',
            ruesCode: item.ruesCode || `REG-CC-${Math.floor(10000000 + Math.random() * 89999999)}`
          };
        }
        return item;
      })
    );
  };

  const filteredActas = actas.filter((a) => {
    if (filter === 'SIGNED') return a.signatureStatus === 'Firmada Digitalmente';
    if (filter === 'PENDING') return a.signatureStatus === 'Pendiente Firma';
    return true;
  });

  const signedCount = actas.filter((a) => a.signatureStatus === 'Firmada Digitalmente').length;
  const pendingCount = actas.filter((a) => a.signatureStatus === 'Pendiente Firma').length;

  return (
    <div className="bg-[#0C1220] border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-indigo-400">
            <Building className="w-4 h-4 shrink-0" />
            <span>Registro Mercantil · Cámara de Comercio &amp; Firma Digital Ley 527/99</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Actas Pendientes y Firmadas · Estado ante Cámara de Comercio
          </h2>
          <p className="text-xs text-slate-400">
            Control centralizado de actas societarias de{' '}
            <span className="text-slate-200 font-medium">LuminaOfSol S.A.S. (NIT 1042422227-1)</span>,
            estampado criptográfico y seguimiento de inscripción en RUES.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              filter === 'ALL'
                ? 'bg-indigo-600 border-indigo-500 text-white font-semibold'
                : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Todas ({actas.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('SIGNED')}
            className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              filter === 'SIGNED'
                ? 'bg-emerald-600 border-emerald-500 text-white font-semibold'
                : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Firmadas ({signedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('PENDING')}
            className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              filter === 'PENDING'
                ? 'bg-amber-600 border-amber-500 text-white font-semibold'
                : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Pendientes ({pendingCount})
          </button>
        </div>
      </div>

      {/* Table of Actas */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#070B14]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
              <th className="py-3.5 px-4">Acta · Fecha</th>
              <th className="py-3.5 px-4">Objeto Societario</th>
              <th className="py-3.5 px-4">Firma Digital (Ley 527/99)</th>
              <th className="py-3.5 px-4">Trámite Cámara de Comercio</th>
              <th className="py-3.5 px-4 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-xs">
            {filteredActas.map((acta) => {
              const isSigned = acta.signatureStatus === 'Firmada Digitalmente';
              const isRegistered = acta.chamberStatus === 'Inscrita en RUES';

              return (
                <tr key={acta.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-4 px-4 font-mono">
                    <div className="font-bold text-white">{acta.actaNumber}</div>
                    <div className="text-[11px] text-slate-500">{acta.date}</div>
                  </td>

                  <td className="py-4 px-4 text-slate-300 max-w-md">
                    <div className="font-medium text-slate-200">{acta.subject}</div>
                    {acta.ruesCode && (
                      <div className="text-[11px] font-mono text-cyan-400 mt-0.5">
                        Ref: {acta.ruesCode}
                      </div>
                    )}
                  </td>

                  <td className="py-4 px-4 font-mono">
                    {isSigned ? (
                      <div>
                        <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          Firmada Digitalmente
                        </span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">
                          {acta.signatureHash}
                        </span>
                      </div>
                    ) : (
                      <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        Pendiente Firma
                      </span>
                    )}
                  </td>

                  <td className="py-4 px-4 font-mono">
                    <span
                      className={
                        isRegistered
                          ? 'text-emerald-400 font-semibold'
                          : acta.chamberStatus === 'En Revisión Jurídica'
                          ? 'text-cyan-400 font-semibold'
                          : 'text-amber-400'
                      }
                    >
                      {acta.chamberStatus}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-right font-mono">
                    {!isSigned ? (
                      <button
                        type="button"
                        onClick={() => handleSignAndAdvance(acta.id)}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <FileSignature className="w-3.5 h-3.5" />
                        <span>Firmar y Radicar</span>
                      </button>
                    ) : !isRegistered ? (
                      <button
                        type="button"
                        onClick={() => handleSignAndAdvance(acta.id)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>Confirmar RUES</span>
                      </button>
                    ) : (
                      <span className="text-emerald-400 text-[11px] inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Completado</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SovereignActasRegistryWidget;
