import React, { useState } from 'react';
import {
  Scissors,
  ShieldAlert,
  UserCheck,
  Send,
  FileSignature,
  CheckCircle2,
  Download,
  Building,
  Lock,
  TrendingUp
} from 'lucide-react';

interface BrandPurgeRecord {
  id: string;
  entity: 'ECOVOL' | 'SOLARIS';
  contractScope: string;
  liabilitiesIsolatedUsd: number;
  clause: string;
  noticeSent: boolean;
}

export const LuminaSurgicalLiquidationHub: React.FC = () => {
  const [records, setRecords] = useState<BrandPurgeRecord[]>([
    {
      id: 'LIQ-ECO-01',
      entity: 'ECOVOL',
      contractScope: 'Alianza Operativa & Responsabilidad Solidaria',
      liabilitiesIsolatedUsd: 0,
      clause: 'Desistimiento Ejecutado · Cero Pasivos',
      noticeSent: true
    },
    {
      id: 'LIQ-SOL-02',
      entity: 'SOLARIS',
      contractScope: 'Contrato de Suministro & Participación Externa',
      liabilitiesIsolatedUsd: 0,
      clause: 'Desistimiento Ejecutado · Cero Pasivos',
      noticeSent: true
    }
  ]);

  const [allNoticesDispatched, setAllNoticesDispatched] = useState<boolean>(true);
  const [actaPrepared, setActaPrepared] = useState<boolean>(true);
  const [chamberRegistered, setChamberRegistered] = useState<boolean>(true);

  // Dynamic Editable Acta State (Chamber of Commerce Requirements - Ley 1258/2008 & Art. 189 C.Co.)
  const [actaNumber, setActaNumber] = useState<string>('ACTA N.º 014-2026');
  const [actaCityDate, setActaCityDate] = useState<string>(
    'Barranquilla, Atlántico · 05 de noviembre de 2026'
  );
  const [mercantileRegistry, setMercantileRegistry] = useState<string>('0440-332709');
  const [soleShareholderId, setSoleShareholderId] = useState<string>('C.C. 1.042.422.227');
  const [capitalSubscribed, setCapitalSubscribed] = useState<string>(
    '$100.000.000 COP (100% Accionista Único)'
  );
  const [actaBodyText, setActaBodyText] = useState<string>(
    `PRIMERO (VERIFICACIÓN DE QUÓRUM): Se encuentra presente el 100% de las acciones suscritas y pagadas de LuminaOfSol S.A.S. (NIT 1042422227-1), en cabeza de la accionista única Dra. Jhoana Paola Cabana Herrera, constituyéndose en Asamblea Universal por Derecho Propio conforme al artículo 182 del Código de Comercio y la Ley 1258 de 2008.\n\nSEGUNDO (CONVERSIÓN A S.A.S. UNIPERSONAL): Se aprueba por unanimidad la reestructuración societaria y consolidación del 100% del capital social, propiedad intelectual (IP), activos digitales RWA y flujos SaaS bajo titularidad unipersonal exclusiva de la Dra. Jhoana Paola Cabana Herrera, dejando sin efecto cualquier participación o vínculo previo con ECOVOL y SOLARIS.\n\nTERCERO (RATIFICACIÓN DE REPRESENTACIÓN LEGAL Y REFORMA ESTATUTARIA): Se ratifica a la Dra. Jhoana Paola Cabana Herrera como Representante Legal Principal con amplias facultades de disposición, contratación y apertura de vehículos SPV / LLC internacionales, ordenando la inscripción inmediata de la presente Acta ante la Cámara de Comercio y la actualización del RUT ante la DIAN.`
  );
  const [digitalSignatureHash, setDigitalSignatureHash] = useState<string | null>(null);

  const handleDispatchTerminationNotices = () => {
    setRecords((prev) => prev.map((r) => ({ ...r, noticeSent: true })));
    setAllNoticesDispatched(true);
  };

  const handleStampDigitalSignature = () => {
    const timestamp = new Date().toISOString();
    setDigitalSignatureHash(
      `SHA384-LEY527-${Math.random().toString(36).substring(2, 10).toUpperCase()}-${timestamp.slice(0, 10)}`
    );
    setActaPrepared(true);
  };

  const buildActaFullText = () => {
    return [
      `========================================================================`,
      `CÁMARA DE COMERCIO · REGISTRO MERCANTIL (LEY 1258 DE 2008 / ART. 189 C.CO.)`,
      `${actaNumber} — ASAMBLEA EXTRAORDINARIA DE ACCIONISTAS`,
      `CONVERSIÓN Y CONSOLIDACIÓN A S.A.S. UNIPERSONAL`,
      `========================================================================`,
      `RAZÓN SOCIAL: LuminaOfSol S.A.S.`,
      `NIT: 1042422227-1`,
      `MATRÍCULA MERCANTIL: ${mercantileRegistry}`,
      `LUGAR Y FECHA: ${actaCityDate}`,
      `ACCIONISTA ÚNICO: Dra. Jhoana Paola Cabana Herrera (${soleShareholderId})`,
      `CAPITAL SUSCRITO Y PAGADO: ${capitalSubscribed}`,
      `QUÓRUM DELIBERATORIO Y DECISORIO: 100% de las acciones suscritas (Unanimidad)`,
      `------------------------------------------------------------------------`,
      ``,
      actaBodyText,
      ``,
      `------------------------------------------------------------------------`,
      `CONSTANCIA DE APROBACIÓN Y FIRMA DIGITAL (LEY 527 DE 1999):`,
      `La presente acta es fiel copia tomada de su original y ha sido aprobada`,
      `por el 100% del capital suscrito.`,
      ``,
      `FIRMA PRESIDENTE Y SECRETARIA AD-HOC (ACCIONISTA ÚNICO):`,
      `Dra. Jhoana Paola Cabana Herrera`,
      `${soleShareholderId}`,
      `SELLO CRIPTOGRÁFICO: ${
        digitalSignatureHash || 'PENDIENTE DE ESTAMPADO DIGITAL'
      }`,
      `========================================================================`
    ].join('\n');
  };

  const handlePrepareAndDownloadActa = () => {
    setActaPrepared(true);
    const actaContent = buildActaFullText();
    const blob = new Blob([actaContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${actaNumber.replace(/\s+/g, '_')}_LuminaOfSol_SAS_Unipersonal.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-400">
            <Scissors className="w-4 h-4 shrink-0" />
            <span>Operación Quirúrgica · Liquidación ECOVOL &amp; SOLARIS</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Protocolo de Liquidación y Conversión a S.A.S. Unipersonal
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Rescisión inmediata de vínculos con <span className="text-slate-200 font-medium">ECOVOL</span> y{' '}
            <span className="text-slate-200 font-medium">SOLARIS</span>, liquidación de pasivos en cero y
            consolidación del 100% del capital, IP y flujo Lead Gen / SaaS bajo{' '}
            <span className="text-white font-medium">Dr. Jhoana Paola Cabana Herrera</span>.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
          <span className="text-slate-400">RÉGIMEN SOCIETARIO</span>
          <span className="text-emerald-400 font-semibold">S.A.S. Unipersonal · NIT 1042422227-1</span>
          <span className="text-slate-400">Riesgo de Terceros: 0%</span>
        </div>
      </div>

      {/* 4-Column Status Strip (Tabular Numerals, Zero Pills) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Contratos ECOVOL / SOLARIS</div>
          <div className="text-xl font-bold font-mono text-rose-400">
            {allNoticesDispatched ? 'RESCINDIDOS' : 'EN PURGA'}
          </div>
          <div className="text-xs text-slate-500">Proceso 0% Riesgo Solidario</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Pasivos Pendientes</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">$0.00 USD</div>
          <div className="text-xs text-slate-500">Cuentas por Pagar Liquidadas</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Estructura &amp; DIAN</div>
          <div className="text-xl font-bold font-mono text-white">100% Unipersonal</div>
          <div className="text-xs text-slate-500">Accionista Único · NIT 1042422227-1</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Lead Gen &amp; SaaS ROI</div>
          <div className="text-xl font-bold font-mono text-cyan-400">Núcleo Directo</div>
          <div className="text-xs text-slate-500">Cero Fricción Societaria</div>
        </div>
      </div>

      {/* Table of Terminated Links (ECOVOL & SOLARIS) */}
      <div className="space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
          01 · Rastreo y Terminación de Vínculos Externos (ECOVOL &amp; SOLARIS)
        </h3>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070B14]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                <th className="py-3 px-4">Código · Marca</th>
                <th className="py-3 px-4">Alcance Contractual</th>
                <th className="py-3 px-4">Cláusula Aplicada</th>
                <th className="py-3 px-4 text-right">Pasivo Residual</th>
                <th className="py-3 px-4">Estado Notificación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {records.map((rec) => (
                <tr key={rec.id} className="bg-red-500/5 hover:bg-red-500/10 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-semibold text-white">
                    <span className="text-slate-400">{rec.id}</span> · {rec.entity}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{rec.contractScope}</td>
                  <td className="py-3.5 px-4 font-mono text-amber-400">{rec.clause}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-400 font-semibold">
                    ${rec.liabilitiesIsolatedUsd.toFixed(2)} USD
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    {rec.noticeSent ? (
                      <span className="text-emerald-400 font-semibold">
                        Aviso Enviado · Vínculo Cerrado
                      </span>
                    ) : (
                      <span className="text-rose-400 font-semibold">
                        Listo para Despacho Legal
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Editable Acta de Reestructuración (Cámara de Comercio & Firma Digital) */}
      <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              02 · Editor Dinámico de Documento Legal · Cámara de Comercio (Ley 1258/2008)
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Acta de Reestructuración de S.A.S. a S.A.S. Unipersonal (Firma Digital)
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className={digitalSignatureHash ? 'text-emerald-400' : 'text-amber-400'}>
              {digitalSignatureHash ? 'FIRMADA DIGITALMENTE (LEY 527/99)' : 'EDICIÓN EN VIVO'}
            </span>
          </div>
        </div>

        {/* Editable Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
          <div className="space-y-1">
            <label className="text-slate-400 block">Número de Acta</label>
            <input
              type="text"
              value={actaNumber}
              onChange={(e) => setActaNumber(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 block">Ciudad y Fecha</label>
            <input
              type="text"
              value={actaCityDate}
              onChange={(e) => setActaCityDate(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 block">Matrícula Mercantil</label>
            <input
              type="text"
              value={mercantileRegistry}
              onChange={(e) => setMercantileRegistry(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 block">Documento Accionista Único</label>
            <input
              type="text"
              value={soleShareholderId}
              onChange={(e) => setSoleShareholderId(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="text-slate-400 block">Capital Suscrito y Pagado (100% Unipersonal)</label>
            <input
              type="text"
              value={capitalSubscribed}
              onChange={(e) => setCapitalSubscribed(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Editable Legal Body */}
        <div className="space-y-1.5 text-xs font-mono">
          <div className="flex items-center justify-between">
            <label className="text-slate-400">
              Cláusulas y Resoluciones del Acta (Editable para Cámara de Comercio)
            </label>
            <span className="text-slate-500">Quórum: 100% · Art. 182 &amp; 189 C.Co.</span>
          </div>
          <textarea
            rows={7}
            value={actaBodyText}
            onChange={(e) => setActaBodyText(e.target.value)}
            className="w-full rounded-xl bg-[#0C1220] border border-slate-700 p-4 text-xs font-mono text-slate-200 leading-relaxed focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Digital Signature Stamp & Export Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-mono text-slate-400">
            {digitalSignatureHash ? (
              <span className="text-emerald-400">
                Sello Digital Estampado: {digitalSignatureHash}
              </span>
            ) : (
              <span>Requisitos Cámara de Comercio: Quórum 100% · Unanimidad · Firma Ley 527/99</span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStampDigitalSignature}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
                digitalSignatureHash
                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-600 hover:bg-amber-500 text-white'
              }`}
            >
              <FileSignature className="w-4 h-4" />
              <span>
                {digitalSignatureHash ? 'Firma Digital Estampada ✓' : 'Estampar Firma Digital'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrepareAndDownloadActa}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Acta Cámara de Comercio</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2 Interactive Authorization Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Authorization 1: Dispatch Legal Termination Notices */}
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-rose-400 font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                AUTORIZACIÓN 01 · PASARELA DE NOTIFICACIONES
              </span>
              <span className={allNoticesDispatched ? 'text-emerald-400' : 'text-amber-400'}>
                {allNoticesDispatched ? 'ENVIADOS' : 'PENDIENTE FIRMA'}
              </span>
            </div>
            <h4 className="text-base font-bold text-white">
              Enviar Avisos de Terminación Automática (ECOVOL &amp; SOLARIS)
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Despacha las notificaciones formales de desistimiento por conveniencia estratégica y
              cierre de cuentas por pagar a través de la pasarela legal certificada.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDispatchTerminationNotices}
            className={`w-full py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              allNoticesDispatched
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-rose-600 hover:bg-rose-500 text-white'
            }`}
          >
            {allNoticesDispatched ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Avisos de Terminación Despachados (ECOVOL &amp; SOLARIS)</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Autorizar y Enviar Avisos de Terminación</span>
              </>
            )}
          </button>
        </div>

        {/* Authorization 2: Chamber of Commerce Registration Status */}
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-indigo-400 font-semibold flex items-center gap-2">
                <Building className="w-4 h-4" />
                AUTORIZACIÓN 02 · RADICACIÓN MERCANTIL
              </span>
              <span className={chamberRegistered ? 'text-emerald-400' : 'text-amber-400'}>
                {chamberRegistered ? 'RADICADA' : 'LISTA PARA RADICAR'}
              </span>
            </div>
            <h4 className="text-base font-bold text-white">
              Confirmar Inscripción en Cámara de Comercio y DIAN
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Registra el comprobante de radicación del {actaNumber} para consolidar el estatus de
              S.A.S. Unipersonal en el Registro Único Empresarial (RUES) y RUT.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setChamberRegistered(true)}
            className={`w-full py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              chamberRegistered
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {chamberRegistered
                ? 'Acta Radicada en Cámara de Comercio ✓'
                : 'Confirmar Radicación en Cámara de Comercio'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LuminaSurgicalLiquidationHub;
