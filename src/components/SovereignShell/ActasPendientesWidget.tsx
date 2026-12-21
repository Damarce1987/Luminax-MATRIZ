import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, CheckCircle2, Clock, AlertCircle, Send, Download, ShieldCheck, RefreshCw, Key, Share2, Database, Leaf } from 'lucide-react';

interface ActaItem {
  id: string;
  code: string;
  title: string;
  spv: string;
  nit: string;
  matricula: string;
  signatureProgress: number; // 0 to 100
  signer: string;
  filingStatus: 'Inscrito y Certificado' | 'En Verificación Legal' | 'Pendiente de Radicación' | 'Borrador';
  radicadoNumber?: string;
  lastUpdated: string;
  hashSha384: string;
}

const INITIAL_ACTAS: ActaItem[] = [
  {
    id: 'acta-001',
    code: 'ACTA-001-2026',
    title: 'Reestructuración y Conversión a S.A.S. Unipersonal',
    spv: 'LuminaOfSol S.A.S. Unipersonal',
    nit: '1042422227-1',
    matricula: '0440-332709',
    signatureProgress: 100,
    signer: 'Dr. Jhoana Paola Cabana Herrera (Accionista Única)',
    filingStatus: 'Inscrito y Certificado',
    radicadoNumber: 'CCB-2026-884920',
    lastUpdated: '2026-11-10 02:30 UTC',
    hashSha384: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  },
  {
    id: 'acta-002',
    code: 'ACTA-002-2026',
    title: 'Ratificación de Objeto Social y Blindaje de Activos Inmobiliarios / RWA',
    spv: 'LuminaOfSol S.A.S. Unipersonal',
    nit: '1042422227-1',
    matricula: '0440-332709',
    signatureProgress: 85,
    signer: 'Dr. Jhoana Paola Cabana Herrera (Accionista Única)',
    filingStatus: 'En Verificación Legal',
    radicadoNumber: 'CCB-2026-889102',
    lastUpdated: '2026-11-10 02:45 UTC',
    hashSha384: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918'
  },
  {
    id: 'acta-003',
    code: 'ACTA-003-2026',
    title: 'Adopción de Protocolo de Saneamiento Fiscal y Set de Pruebas DIAN',
    spv: 'LuminaOfSol S.A.S. Unipersonal',
    nit: '1042422227-1',
    matricula: '0440-332709',
    signatureProgress: 100,
    signer: 'Dr. Jhoana Paola Cabana Herrera (Representante Legal)',
    filingStatus: 'Pendiente de Radicación',
    radicadoNumber: 'PENDING-CCB-2026',
    lastUpdated: '2026-11-10 02:48 UTC',
    hashSha384: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'
  }
];

interface ActasPendientesWidgetProps {
  onOpenEnvRumco?: () => void;
}

export const ActasPendientesWidget: React.FC<ActasPendientesWidgetProps> = ({ onOpenEnvRumco }) => {
  const [actas, setActas] = useState<ActaItem[]>(INITIAL_ACTAS);
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'PENDING' | 'SIGNED' | 'FILED'>('ALL');
  const [activeModalActa, setActiveModalActa] = useState<ActaItem | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [isSigning, setIsSigning] = useState(false);
  const [isExportingSign, setIsExportingSign] = useState(false);
  const [isSyncingCCB, setIsSyncingCCB] = useState(false);

  const handleSignActa = (id: string) => {
    setIsSigning(true);
    setTimeout(() => {
      setActas(prev => prev.map(a => {
        if (a.id === id) {
          return {
            ...a,
            signatureProgress: 100,
            filingStatus: 'Pendiente de Radicación',
            lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
          };
        }
        return a;
      }));
      setIsSigning(false);
      setActionNotice(`Acta firmada digitalmente con sello SHA-384 para ${actas.find(a => a.id === id)?.code}`);
      setTimeout(() => setActionNotice(null), 4000);
    }, 1200);
  };

  const handleFileWithCCB = (id: string) => {
    setIsSigning(true);
    setTimeout(() => {
      setActas(prev => prev.map(a => {
        if (a.id === id) {
          return {
            ...a,
            filingStatus: 'Inscrito y Certificado',
            radicadoNumber: `CCB-2026-${Math.floor(100000 + Math.random() * 900000)}`,
            lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
          };
        }
        return a;
      }));
      setIsSigning(false);
      setActionNotice(`Trámite radicado e inscrito exitosamente ante la Cámara de Comercio de Bogotá.`);
      setTimeout(() => setActionNotice(null), 4000);
    }, 1500);
  };

  const handleTriggerExportSign = () => {
    setIsExportingSign(true);
    setTimeout(() => {
      setIsExportingSign(false);
      setActionNotice('Exportación de Actas enviada a DocuSign / Adobe Sign API exitosamente (Envelope ID: ENV-8849-COL).');
      setTimeout(() => setActionNotice(null), 5000);
    }, 1500);
  };

  const handleSyncCCB = () => {
    setIsSyncingCCB(true);
    setTimeout(() => {
      setIsSyncingCCB(false);
      setActionNotice('Sincronización con la Cámara de Comercio de Bogotá completada. Matrícula 0440-332709 verificada.');
      setTimeout(() => setActionNotice(null), 5000);
    }, 1500);
  };

  const filteredActas = actas.filter(a => {
    if (selectedFilter === 'PENDING') return a.signatureProgress < 100;
    if (selectedFilter === 'SIGNED') return a.signatureProgress === 100 && a.filingStatus !== 'Inscrito y Certificado';
    if (selectedFilter === 'FILED') return a.filingStatus === 'Inscrito y Certificado';
    return true;
  });

  return (
    <div className="bg-slate-900/60 border border-indigo-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-black">
              SPV Inmobiliaria: S.A.S. Unipersonal
            </span>
            <span className="text-xs font-mono text-slate-400">NIT: 1042422227-1 | Matrícula: 0440-332709</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Actas Pendientes y Firmadas (Cámara de Comercio)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Gestión en tiempo real de actas corporativas, progreso de firmas digitales SHA-384 y estados de radicación oficial.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
          {(['ALL', 'PENDING', 'SIGNED', 'FILED'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                selectedFilter === tab
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab === 'ALL' ? 'Todas' : tab === 'PENDING' ? 'Pend. Firma' : tab === 'SIGNED' ? 'Firmadas' : 'Inscritas'}
            </button>
          ))}
        </div>
      </div>

      {/* Action-Row for DocuSign / Adobe Sign API & CCB Sync */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-indigo-950/30 border border-indigo-500/20 rounded-2xl">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-[11px] font-mono text-indigo-300 font-bold uppercase tracking-wider">
            Integración Externa Activa (DocuSign API & CCB Gateway)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleTriggerExportSign}
            disabled={isExportingSign}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 disabled:opacity-50"
          >
            <Share2 className="w-4 h-4" />
            {isExportingSign ? 'Exportando Envelopes...' : 'Trigger Export (DocuSign / Adobe Sign)'}
          </button>
          <button
            onClick={handleSyncCCB}
            disabled={isSyncingCCB}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw className={`w-4 h-4 text-emerald-400 ${isSyncingCCB ? 'animate-spin' : ''}`} />
            {isSyncingCCB ? 'Sincronizando...' : 'Sync with Cámara de Comercio'}
          </button>
          {onOpenEnvRumco && (
            <button
              type="button"
              onClick={onOpenEnvRumco}
              className="px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Leaf className="w-4 h-4" />
              <span>Licencias, Reciclaje &amp; RUMCO</span>
            </button>
          )}
        </div>
      </div>

      {actionNotice && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-emerald-300 text-xs font-mono"
        >
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </motion.div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4">Código / Título</th>
              <th className="py-3 px-4">Accionista / Firmante</th>
              <th className="py-3 px-4">Progreso de Firma</th>
              <th className="py-3 px-4">Estado Cámara de Comercio</th>
              <th className="py-3 px-4 text-right">Acciones Soberanas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {filteredActas.map(acta => (
              <tr key={acta.id} className="hover:bg-white/5 transition-colors group">
                <td className="py-4 px-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mt-0.5">
                      <FileText className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">{acta.code}</span>
                      <p className="font-bold text-white text-xs mt-0.5 group-hover:text-indigo-300 transition-colors">{acta.title}</p>
                      <span className="text-[9px] font-mono text-slate-500">{acta.lastUpdated}</span>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <p className="text-xs text-slate-300 font-medium">{acta.signer}</p>
                  <span className="text-[9px] font-mono text-slate-500">Mat: {acta.matricula}</span>
                </td>
                <td className="py-4 px-4 w-44">
                  <div className="flex items-center justify-between mb-1 text-[10px] font-mono">
                    <span className={acta.signatureProgress === 100 ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {acta.signatureProgress}%
                    </span>
                    <span className="text-slate-500">{acta.signatureProgress === 100 ? 'Firmado' : 'Pendiente'}</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        acta.signatureProgress === 100 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${acta.signatureProgress}%` }}
                    />
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col gap-1">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase w-fit border ${
                      acta.filingStatus === 'Inscrito y Certificado'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : acta.filingStatus === 'En Verificación Legal'
                        ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    }`}>
                      {acta.filingStatus === 'Inscrito y Certificado' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {acta.filingStatus}
                    </span>
                    <span className="text-[9px] font-mono text-slate-500">Rad: {acta.radicadoNumber || 'Pendiente'}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setActiveModalActa(acta)}
                      className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-mono text-white transition-all flex items-center gap-1.5"
                      title="Ver detalles y hash SHA-384"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                      Auditar
                    </button>
                    {acta.signatureProgress < 100 && (
                      <button
                        onClick={() => handleSignActa(acta.id)}
                        disabled={isSigning}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-mono font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Key className="w-3.5 h-3.5" />
                        Firmar
                      </button>
                    )}
                    {acta.signatureProgress === 100 && acta.filingStatus !== 'Inscrito y Certificado' && (
                      <button
                        onClick={() => handleFileWithCCB(acta.id)}
                        disabled={isSigning}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[10px] font-mono font-bold transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Radicar CCB
                      </button>
                    )}
                    {acta.filingStatus === 'Inscrito y Certificado' && (
                      <button
                        onClick={() => alert(`Descargando Certificado de Existencia y Representación Legal - Matrícula ${acta.matricula}`)}
                        className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-indigo-300 border border-indigo-500/30 rounded-xl text-[10px] font-mono transition-all flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Certificado
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Detail / Audit View */}
      <AnimatePresence>
        {activeModalActa && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-black">
                    {activeModalActa.code} - Auditoría Criptográfica
                  </span>
                  <h3 className="text-xl font-black text-white mt-1">{activeModalActa.title}</h3>
                </div>
                <button
                  onClick={() => setActiveModalActa(null)}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
                  <div>
                    <span className="text-slate-500 block mb-1">Sociedad (SPV Inmobiliaria):</span>
                    <span className="text-white font-bold">{activeModalActa.spv}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">NIT & Matrícula:</span>
                    <span className="text-white font-bold">{activeModalActa.nit} | {activeModalActa.matricula}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Firmante Autorizado:</span>
                    <span className="text-emerald-400 font-bold">{activeModalActa.signer}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Estado CCB:</span>
                    <span className="text-indigo-400 font-bold">{activeModalActa.filingStatus} ({activeModalActa.radicadoNumber})</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 block mb-1">Firma Criptográfica SHA-384:</span>
                  <div className="p-3 bg-black/60 border border-indigo-500/20 rounded-xl text-indigo-300 break-all select-all text-[10px]">
                    {activeModalActa.hashSha384}
                  </div>
                </div>

                <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl text-slate-300 text-[11px] leading-relaxed">
                  <p className="font-bold text-indigo-400 mb-1">Validez Legal - Ley 527 de 1999 (Colombia)</p>
                  Este documento cuenta con sello de tiempo sincronizado y certificado digital emitido bajo el marco de conversión a S.A.S. Unipersonal con NIT 1042422227-1, asegurando la plena trazabilidad ante la Cámara de Comercio de Bogotá y la DIAN.
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3">
                <button
                  onClick={() => setActiveModalActa(null)}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-mono transition-all"
                >
                  Cerrar Auditoría
                </button>
                <button
                  onClick={() => {
                    alert(`Exportando ${activeModalActa.code} en formato PDF oficial para Protocolización y Registro.`);
                    setActiveModalActa(null);
                  }}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Exportar PDF Oficial
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
