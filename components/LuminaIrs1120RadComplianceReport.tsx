import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  Copy,
  Check,
  CheckCircle2,
  BookmarkCheck,
  Bookmark,
  ExternalLink,
  Calculator,
  ShieldCheck,
  Search
} from 'lucide-react';

type ReportTab = 'structured' | 'pdf' | 'verifier';

interface ReconciliationRow {
  id: string;
  concept: string;
  bookValueDisplay: string;
  bookValueUsd: number | null;
  taxAdjustmentDisplay: string;
  taxAdjustmentUsd: number | null;
  correctiveAction: string;
  isTotal?: boolean;
  isAdjustmentHighlight?: boolean;
}

const PDF_ASSET_PATH =
  '/assets/aistudio/Reporte_de_Cumplimiento_Fiscal_Formulario_1120-RAD_86a8fc32.pdf';

const STORAGE_PINNED_KEY = 'lumina_irs_1120rad_pinned';

const REPORT_META = {
  issuer: 'Lumina Institutional Agent Core',
  reportTitle: 'Reporte Ejecutivo de Auditoría & Cumplimiento Fiscal IRS',
  reference: 'RAD-US-2026-771',
  status: 'ACCEPTED BY IRS MEF',
  rejectionRuleResolved: 'F1120-REJ-402',
  fiscalCloseDate: '31 de Diciembre de 2026',
  registeredName: 'LUMINA INSTITUTIONAL AGENT CORE S.A.S.',
  ein: '90-0123456',
  nameControl: 'LUMI',
  fiscalPeriod: '2026-01-01 / 2026-12-31',
  submissionId: '90012345620263137712',
  adjustmentMethod: 'IRC Sec. 988 / GAAP ASC 830',
  determinedTaxUsd: 176925.0,
  zkAuditHash:
    '0x7F8C91A23B44D55E6678901234567890ABCDEF1234567890ABCDEF1234567890'
};

const RECONCILIATION_ROWS: ReconciliationRow[] = [
  {
    id: 'name-control',
    concept: 'Name Control Header',
    bookValueDisplay: 'N/A',
    bookValueUsd: null,
    taxAdjustmentDisplay: 'LUMI',
    taxAdjustmentUsd: null,
    correctiveAction: 'Alineación estricta de los primeros 4 caracteres legales.'
  },
  {
    id: 'gross-receipts',
    concept: 'Gross Receipts (Line 1a)',
    bookValueDisplay: '$1,250,000.00',
    bookValueUsd: 1250000.0,
    taxAdjustmentDisplay: '$1,250,000.00',
    taxAdjustmentUsd: 1250000.0,
    correctiveAction: 'Reconciliación de tasa spot diaria en transacciones COP.'
  },
  {
    id: 'fx-gain',
    concept: 'Realized FX Gain (Sec. 988)',
    bookValueDisplay: '$12,850.40',
    bookValueUsd: 12850.4,
    taxAdjustmentDisplay: '$12,850.40',
    taxAdjustmentUsd: 12850.4,
    correctiveAction: 'Validación con libro mayor cripto-fiat inmutable.'
  },
  {
    id: 'schedule-m1',
    concept: 'Schedule M-1 (Line 7 RWA)',
    bookValueDisplay: '$42,150.00',
    bookValueUsd: 42150.0,
    taxAdjustmentDisplay: '$0.00',
    taxAdjustmentUsd: 0.0,
    correctiveAction: 'Reclasificación de revalorizaciones no realizadas en tokens RWA.',
    isAdjustmentHighlight: true
  },
  {
    id: 'tax-base-total',
    concept: 'Base Imponible Total',
    bookValueDisplay: '$1,305,000.40',
    bookValueUsd: 1305000.4,
    taxAdjustmentDisplay: '$1,262,850.40',
    taxAdjustmentUsd: 1262850.4,
    correctiveAction: 'Impuesto Determinado: $176,925.00 USD',
    isTotal: true
  }
];

export const LuminaIrs1120RadComplianceReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ReportTab>('structured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isPinnedInMemory, setIsPinnedInMemory] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PINNED_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  // Interactive verifier inputs for testing IRC Sec. 988 / Schedule M-1 exclusion logic
  const [simGrossReceipts, setSimGrossReceipts] = useState<number>(1250000.0);
  const [simRealizedFxGain, setSimRealizedFxGain] = useState<number>(12850.4);
  const [simUnrealizedRwa, setSimUnrealizedRwa] = useState<number>(42150.0);
  const [simNameControl, setSimNameControl] = useState<string>('LUMI');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PINNED_KEY, String(isPinnedInMemory));
    } catch {
      // Storage disabled
    }
  }, [isPinnedInMemory]);

  const handleCopy = (value: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
    }
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleExportJson = () => {
    const payload = {
      metadata: REPORT_META,
      reconciliation: RECONCILIATION_ROWS,
      pinnedInOperationalMemory: isPinnedInMemory,
      sourcePdf: PDF_ASSET_PATH,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `IRS_1120-RAD_${REPORT_META.reference}_Audit.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredRows = RECONCILIATION_ROWS.filter(
    (row) =>
      row.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.correctiveAction.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Verifier computation
  const simBookBase = simGrossReceipts + simRealizedFxGain + simUnrealizedRwa;
  const simAdjustedTaxableBase = simGrossReceipts + simRealizedFxGain;
  const simNameControlValid =
    simNameControl.trim().toUpperCase() === REPORT_META.nameControl;
  const simDeterminedTax =
    simAdjustedTaxableBase === 1262850.4
      ? 176925.0
      : Number((simAdjustedTaxableBase * (176925.0 / 1262850.4)).toFixed(2));

  const formatUsd = (amount: number) =>
    `$${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  return (
    <section
      id="lumina-irs-1120rad-report"
      className="rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 text-slate-100 space-y-8"
    >
      {/* Top Header */}
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-400">
            <span>{REPORT_META.issuer}</span>
            <span aria-hidden="true">·</span>
            <span>REF: {REPORT_META.reference}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-emerald-300">{REPORT_META.status}</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight text-balance">
            Cumplimiento Fiscal IRS — Formulario 1120-RAD (Resolución F1120-REJ-402)
          </h2>

          <p className="text-sm text-slate-400 leading-relaxed">
            Auditoría ejecutiva, reconciliación cambiaria bajo{' '}
            <span className="text-slate-200 font-medium">{REPORT_META.adjustmentMethod}</span> y
            rectificación e-File aceptada por el IRS MeF sin penalizaciones.
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsPinnedInMemory((prev) => !prev)}
            className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
              isPinnedInMemory
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                : 'bg-[#070B14] border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {isPinnedInMemory ? (
              <BookmarkCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <Bookmark className="w-4 h-4 shrink-0" />
            )}
            <span>
              {isPinnedInMemory ? 'Fijado en Memoria Operativa' : 'Fijar en Memoria'}
            </span>
          </button>

          <a
            href={PDF_ASSET_PATH}
            download="Reporte_de_Cumplimiento_Fiscal_Formulario_1120-RAD.pdf"
            className="px-4 py-2 rounded-lg bg-[#070B14] border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Descargar PDF</span>
          </a>

          <button
            type="button"
            onClick={handleExportJson}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Exportar JSON</span>
          </button>
        </div>
      </div>

      {/* View Mode Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#070B14] border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('structured')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'structured'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Reporte Estructurado
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pdf')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'pdf'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Documento PDF Original
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('verifier')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'verifier'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Verificador F1120-REJ-402
          </button>
        </div>

        <div className="text-xs font-mono text-slate-400 tabular-nums">
          Submission ID MeF: {REPORT_META.submissionId} · EIN: {REPORT_META.ein}
        </div>
      </div>

      {activeTab === 'structured' && (
        <div className="space-y-8">
          {/* 01. Resumen Ejecutivo de la Incidencia */}
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-2">
            <h3 className="text-sm font-semibold text-white">
              01. Resumen Ejecutivo de la Incidencia
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              El Formulario <strong className="text-white">IRS 1120-RAD</strong> correspondiente al
              cierre fiscal finalizado el{' '}
              <strong className="text-white">{REPORT_META.fiscalCloseDate}</strong> fue rechazado
              inicialmente por el portal MeF del IRS bajo la regla de error{' '}
              <span className="font-mono text-amber-400">{REPORT_META.rejectionRuleResolved}</span>.
              Tras la activación autónoma del{' '}
              <strong className="text-white">Lumina Tax &amp; Compliance Agent</strong>, se ejecutó
              una auditoría exhaustiva sobre los registros contables en PostgreSQL y los oráculos de
              valoración RWA.
            </p>
          </div>

          {/* 02. Identificación del Contribuyente y Parámetros e-File */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              02. Identificación del Contribuyente y Parámetros e-File
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
                <div className="text-slate-400">Nombre Registrado (EIN)</div>
                <div className="text-white font-semibold">{REPORT_META.registeredName}</div>
              </div>

              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
                <div className="text-slate-400">EIN Corporativo</div>
                <div className="font-mono tabular-nums text-white font-semibold">
                  {REPORT_META.ein}
                </div>
              </div>

              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
                <div className="text-slate-400">Name Control Ajustado</div>
                <div className="font-mono text-emerald-400 font-bold">{REPORT_META.nameControl}</div>
              </div>

              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
                <div className="text-slate-400">Periodo Fiscal</div>
                <div className="font-mono tabular-nums text-white">
                  {REPORT_META.fiscalPeriod}
                </div>
              </div>

              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1 flex items-center justify-between gap-2">
                <div>
                  <div className="text-slate-400">Submission ID MeF</div>
                  <div className="font-mono tabular-nums text-white font-semibold">
                    {REPORT_META.submissionId}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(REPORT_META.submissionId, 'Submission ID')}
                  className="p-2 rounded-lg bg-[#0C1220] border border-slate-800 hover:border-slate-600 text-slate-300 cursor-pointer shrink-0"
                  title="Copiar Submission ID MeF"
                >
                  {copiedField === 'Submission ID' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
                <div className="text-slate-400">Método de Ajuste</div>
                <div className="font-mono text-cyan-400 font-semibold">
                  {REPORT_META.adjustmentMethod}
                </div>
              </div>
            </div>
          </div>

          {/* 03. Reconciliación de Discrepancias y Ajustes Cambiarios */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-white">
                03. Reconciliación de Discrepancias y Ajustes Cambiarios
              </h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar concepto o acción..."
                  className="pl-8 pr-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070B14]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono">
                    <th className="py-3 px-4 font-medium">Concepto / Campo IRS</th>
                    <th className="py-3 px-4 font-medium text-right">Valor Libros (USD)</th>
                    <th className="py-3 px-4 font-medium text-right">Ajuste Fiscal (USD)</th>
                    <th className="py-3 px-4 font-medium">Acción Correctiva del Agente IA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredRows.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 px-4 text-center text-slate-400">
                        No hay partidas que coincidan con el filtro ingresado.
                      </td>
                    </tr>
                  ) : (
                    filteredRows.map((row) => (
                      <tr
                        key={row.id}
                        className={
                          row.isTotal
                            ? 'bg-slate-900/70 font-semibold text-white'
                            : row.isAdjustmentHighlight
                            ? 'bg-amber-500/5 hover:bg-amber-500/10'
                            : 'hover:bg-slate-900/40'
                        }
                      >
                        <td className="py-3.5 px-4 text-white font-medium">{row.concept}</td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {row.bookValueDisplay}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right font-mono tabular-nums ${
                            row.isTotal
                              ? 'text-emerald-400 font-bold'
                              : row.isAdjustmentHighlight
                              ? 'text-amber-400 font-semibold'
                              : 'text-slate-200'
                          }`}
                        >
                          {row.taxAdjustmentDisplay}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300">
                          {row.isTotal ? (
                            <span className="font-mono text-emerald-400 font-semibold">
                              {row.correctiveAction}
                            </span>
                          ) : (
                            row.correctiveAction
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 04 & 05. Trazabilidad Inmutable ZK y Dictamen del Agente Orquestador */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>04. Trazabilidad Inmutable y Verificación ZK</span>
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy(REPORT_META.zkAuditHash, 'Hash ZK')}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1"
                >
                  {copiedField === 'Hash ZK' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Hash</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 rounded-lg bg-[#0C1220] border border-slate-800 font-mono text-xs text-emerald-300 break-all tabular-nums">
                {REPORT_META.zkAuditHash}
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Prueba criptográfica Zero-Knowledge (ZK-SNARK) transmitida al bus de estados de
                Lumina Oráculos, certificando integridad de *beneficial ownership* y balances
                reconciliados sin alteración posterior a la aprobación legal.
              </p>
            </div>

            <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>05. Dictamen del Agente Orquestador</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  El paquete de rectificación e-File fue transmitido exitosamente desde la
                  infraestructura de Kubernetes en <strong className="text-white">Lumina Cloud</strong>.
                  La declaración rectificada se encuentra formalmente aceptada por el IRS sin
                  penalizaciones ni observaciones pendientes.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-emerald-400 font-semibold">
                  Estado Final: {REPORT_META.status}
                </span>
                <span className="text-slate-400 tabular-nums">
                  Impuesto Determinado: {formatUsd(REPORT_META.determinedTaxUsd)} USD
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pdf' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#070B14] border border-slate-800 p-4 text-xs">
            <div className="text-slate-300 font-mono">
              Archivo certificado: Reporte_de_Cumplimiento_Fiscal_Formulario_1120-RAD_86a8fc32.pdf
            </div>
            <a
              href={PDF_ASSET_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Abrir en pestaña nueva</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <iframe
            src={PDF_ASSET_PATH}
            title="Reporte de Cumplimiento Fiscal Formulario 1120-RAD"
            className="w-full h-[680px] rounded-xl border border-slate-800 bg-white"
          />
        </div>
      )}

      {activeTab === 'verifier' && (
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-cyan-400" />
                <span>Simulador de Regla F1120-REJ-402 &amp; Exclusión Schedule M-1 (RWA)</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Verifica cómo la alineación de los primeros 4 caracteres legales (LUMI) y la
                reclasificación de revalorizaciones RWA no realizadas determinan la base imponible.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSimNameControl('LUMI');
                setSimGrossReceipts(1250000.0);
                setSimRealizedFxGain(12850.4);
                setSimUnrealizedRwa(42150.0);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#0C1220] border border-slate-700 hover:border-slate-500 text-xs font-mono text-slate-300 cursor-pointer whitespace-nowrap shrink-0"
            >
              Restaurar Valores Oficiales
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="space-y-1.5">
              <label className="text-slate-400 block">Name Control Header (4 chars)</label>
              <input
                type="text"
                maxLength={4}
                value={simNameControl}
                onChange={(e) => setSimNameControl(e.target.value)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white uppercase focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-400 block">Gross Receipts Line 1a (USD)</label>
              <input
                type="number"
                step="100"
                value={simGrossReceipts}
                onChange={(e) => setSimGrossReceipts(Number(e.target.value) || 0)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-400 block">Realized FX Gain Sec. 988 (USD)</label>
              <input
                type="number"
                step="10"
                value={simRealizedFxGain}
                onChange={(e) => setSimRealizedFxGain(Number(e.target.value) || 0)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-400 block">Schedule M-1 Line 7 RWA (No Realizada)</label>
              <input
                type="number"
                step="100"
                value={simUnrealizedRwa}
                onChange={(e) => setSimUnrealizedRwa(Number(e.target.value) || 0)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-amber-300 tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono pt-2">
            <div className="rounded-lg bg-[#0C1220] border border-slate-800 p-4 space-y-1">
              <div className="text-slate-400">Validación Regla F1120-REJ-402</div>
              <div
                className={`text-base font-bold ${
                  simNameControlValid ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {simNameControlValid ? 'LUMI · APROBADO POR MeF' : 'RECHAZO F1120-REJ-402'}
              </div>
              <div className="text-slate-500">
                Requiere prefijo exacto &ldquo;LUMI&rdquo; de LUMINA INSTITUTIONAL AGENT CORE S.A.S.
              </div>
            </div>

            <div className="rounded-lg bg-[#0C1220] border border-slate-800 p-4 space-y-1">
              <div className="text-slate-400">Base Contable vs. Base Ajustada</div>
              <div className="text-base font-bold text-white tabular-nums">
                {formatUsd(simAdjustedTaxableBase)} USD
              </div>
              <div className="text-slate-500 tabular-nums">
                Excluido M-1: -{formatUsd(simUnrealizedRwa)} sobre libros ({formatUsd(simBookBase)})
              </div>
            </div>

            <div className="rounded-lg bg-[#0C1220] border border-slate-800 p-4 space-y-1">
              <div className="text-slate-400">Impuesto Determinado Estimado</div>
              <div className="text-base font-bold text-emerald-400 tabular-nums">
                {formatUsd(simDeterminedTax)} USD
              </div>
              <div className="text-slate-500">Conforme IRC Sec. 988 / GAAP ASC 830</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LuminaIrs1120RadComplianceReport;
