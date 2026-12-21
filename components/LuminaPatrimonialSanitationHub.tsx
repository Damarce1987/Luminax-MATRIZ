import React, { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  FileCheck2,
  Landmark,
  Scale,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Lock,
  RefreshCw,
  FileSpreadsheet,
  ArrowUpRight
} from 'lucide-react';

type CommandOption = 'spv_create' | 'opt_a_sanitation' | 'opt_b_bic' | 'opt_c_contracts';

interface TenantAssetRow {
  id: string;
  unit: string;
  tenant: string;
  monthlyUsd: number;
  ipcIndexed: string;
  diasMora: number;
  riskLevel: 'Bajo' | 'Alerta 3d (HealthShield)' | 'Óptimo';
  ley527Signed: boolean;
}

const INITIAL_TENANTS: TenantAssetRow[] = [
  {
    id: 'HSB-01',
    unit: 'Hacienda Santa Bárbara · Torre Tecnológica & Oficinas',
    tenant: 'Servicios Tecnológicos & Datos del Caribe S.A.S.',
    monthlyUsd: 4800,
    ipcIndexed: 'IPC + 2.5%',
    diasMora: 0,
    riskLevel: 'Óptimo',
    ley527Signed: true
  },
  {
    id: 'HSB-02',
    unit: 'Hacienda Santa Bárbara · Bodega Logística Norte',
    tenant: 'Logística & Carga del Atlántico Ltda.',
    monthlyUsd: 3150,
    ipcIndexed: 'IPC + 3.0%',
    diasMora: 3,
    riskLevel: 'Alerta 3d (HealthShield)',
    ley527Signed: false
  },
  {
    id: 'HSB-03',
    unit: 'Hacienda Santa Bárbara · Estación Solar & Edge',
    tenant: 'LuminaOfSol S.A.S. (Uso Interno SPV)',
    monthlyUsd: 2200,
    ipcIndexed: 'Tarifa Fija USD',
    diasMora: 0,
    riskLevel: 'Bajo',
    ley527Signed: true
  }
];

export const LuminaPatrimonialSanitationHub: React.FC = () => {
  const [spvAuthorized, setSpvAuthorized] = useState<boolean>(false);
  const [bicMigrated, setBicMigrated] = useState<boolean>(false);
  const [banrepRegistered, setBanrepRegistered] = useState<boolean>(false);
  const [selectedCommand, setSelectedCommand] = useState<CommandOption>('spv_create');
  const [commandExecutedLog, setCommandExecutedLog] = useState<string | null>(null);

  // 4 Required Documents for Contingency Report
  const [docsVerified, setDocsVerified] = useState<{
    accionistas: boolean;
    estadoCuenta: boolean;
    matrizContratos: boolean;
    libertadTradicion: boolean;
  }>({
    accionistas: true,
    estadoCuenta: true,
    matrizContratos: false,
    libertadTradicion: false
  });

  const [contingencyReportIssued, setContingencyReportIssued] = useState<boolean>(false);
  const [healthShieldNotified, setHealthShieldNotified] = useState<boolean>(false);

  const toggleDoc = (key: keyof typeof docsVerified) => {
    setDocsVerified((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const verifiedDocsCount = Object.values(docsVerified).filter(Boolean).length;

  const handleExecuteCommand = () => {
    if (selectedCommand === 'spv_create') {
      setSpvAuthorized(true);
      setCommandExecutedLog(
        'SPV Inmobiliaria autorizada: Hacienda Santa Bárbara aislada en vehículo autónomo sin riesgo cruzado con LuminaOfSol S.A.S. BIC.'
      );
    } else if (selectedCommand === 'opt_a_sanitation') {
      setHealthShieldNotified(true);
      setCommandExecutedLog(
        'Opción A ejecutada: Conciliación bancaria API Siigo/Alegra + DIAN activa y alerta temprana HealthShield Legal (3 días) enviada a HSB-02.'
      );
    } else if (selectedCommand === 'opt_b_bic') {
      setBicMigrated(true);
      setCommandExecutedLog(
        'Opción B ejecutada: Captable depurado (100% Dr. Jhoana Paola Cabana Herrera) y estatutos S.A.S. BIC listos para líneas verdes.'
      );
    } else {
      setDocsVerified({
        accionistas: true,
        estadoCuenta: true,
        matrizContratos: true,
        libertadTradicion: true
      });
      setCommandExecutedLog(
        'Opción C ejecutada: Auditoría LASIIN completada; contratos migrados a firma biométrica Ley 527 de 1999 con pagaré en blanco y pólizas vinculadas a la SPV.'
      );
    }
  };

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <Building2 className="w-4 h-4 shrink-0" />
            <span>Sovereign Asset Nexus · Protocolo &ldquo;Zero-Legacy&rdquo; &amp; &ldquo;Cero Errores&rdquo;</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Auditoría y Saneamiento Patrimonial: Hacienda Santa Bárbara &amp; SPV
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Limpieza sistémica de pasivos, depuración societaria 100% unipersonal, aislamiento en{' '}
            <span className="text-slate-200 font-medium">SPV Inmobiliaria</span>, transición a{' '}
            <span className="text-slate-200 font-medium">S.A.S. BIC</span> y registro cambiario ante el
            Banco de la República (Formularios 11, 12 y 13).
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
          <span className="text-slate-400">CAPTABLE SOBERANO</span>
          <span className="text-white font-semibold">100% Jhoana Paola Cabana Herrera</span>
          <span className="text-emerald-400">
            SPV: {spvAuthorized ? 'AUTORIZADA' : 'LISTA'} · BIC: {bicMigrated ? 'ACTIVA' : 'EN TRANSICIÓN'}
          </span>
        </div>
      </div>

      {/* Real-Time Control Dashboard (4 KPIs, Tabular Numerals, Zero Pills) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Occupancy Rate (Ocupación)</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">96.4%</div>
          <div className="text-xs text-slate-500">Hacienda Santa Bárbara · 3 Unidades</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Cash Flow Neto Inmobiliario</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">$10,150.00 USD/mes</div>
          <div className="text-xs text-slate-500">Conciliado API Siigo/Alegra + DIAN</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Risk Assessment Arrendatarios</div>
          <div className="text-xl font-bold font-mono tabular-nums text-amber-400">1 Alerta (3d)</div>
          <div className="text-xs text-slate-500">HealthShield Legal · Cobro Preventivo</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Estatus Cambiario BanRep</div>
          <div className="text-xl font-bold font-mono text-cyan-400">
            {banrepRegistered ? 'F11·F12·F13 OK' : 'F11·F12·F13'}
          </div>
          <div className="text-xs text-slate-500">Inversión Extranjera &amp; LLC USA</div>
        </div>
      </div>

      {/* Section 1: Hacienda Santa Bárbara Real Estate & Tenant Audit Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
            01 · Auditoría Forense de Activos y Arrendatarios (Hacienda Santa Bárbara)
          </h3>
          <button
            type="button"
            onClick={() => setHealthShieldNotified(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
              healthShieldNotified
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-amber-600 hover:bg-amber-500 text-white'
            }`}
          >
            {healthShieldNotified
              ? 'Alerta HealthShield (3 días) Enviada a HSB-02'
              : 'Ejecutar Alerta Temprana HealthShield (3 días)'}
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070B14]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                <th className="py-3 px-4">ID · Unidad</th>
                <th className="py-3 px-4">Arrendatario / Titular</th>
                <th className="py-3 px-4 text-right">Canon Mensual</th>
                <th className="py-3 px-4">Indexación</th>
                <th className="py-3 px-4">Mora / Riesgo</th>
                <th className="py-3 px-4">Firma Ley 527/99</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {INITIAL_TENANTS.map((row) => {
                const isAlert = row.diasMora >= 3;
                return (
                  <tr
                    key={row.id}
                    className={isAlert ? 'bg-red-500/10' : 'hover:bg-slate-900/40'}
                  >
                    <td className="py-3.5 px-4 font-mono text-slate-200">
                      <span className="text-slate-400">{row.id}</span> · {row.unit}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{row.tenant}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-white font-semibold">
                      ${row.monthlyUsd.toLocaleString('en-US')}.00 USD
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">{row.ipcIndexed}</td>
                    <td className="py-3.5 px-4 font-mono">
                      {isAlert ? (
                        <span className="text-red-400 font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {row.diasMora} días · {row.riskLevel}
                        </span>
                      ) : (
                        <span className="text-emerald-400">0 días · {row.riskLevel}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      {row.ley527Signed ? (
                        <span className="text-emerald-400">Biométrica + Pagaré</span>
                      ) : (
                        <span className="text-amber-400">Pendiente Migración SPV</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 2: 3 Structural Pillars (Hard Reset & BIC, SPV & BanRep, LASIIN Audit) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-semibold">
            <Scale className="w-4 h-4 shrink-0" />
            <span>HARD RESET SOCIETARIO &amp; S.A.S. BIC</span>
          </div>
          <h4 className="text-base font-semibold text-white">Captable Limpio &amp; Líneas Verdes</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Exclusión/liquidación de socios pasivos mediante reducción de capital o cesión de
            acciones. Transición a <span className="text-slate-200">LuminaOfSol S.A.S. BIC</span>{' '}
            para acceder a crédito verde y blindaje regulatorio.
          </p>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold">
              <Landmark className="w-4 h-4 shrink-0" />
              <span>SPV INMOBILIARIA &amp; BANREP</span>
            </div>
            <button
              type="button"
              onClick={() => setBanrepRegistered(true)}
              className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
            >
              {banrepRegistered ? 'F11-13 Registrados' : 'Registrar F11-13'}
            </button>
          </div>
          <h4 className="text-base font-semibold text-white">Aislamiento &amp; Régimen Cambiario</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Vehículo autónomo (SPV) para Hacienda Santa Bárbara y registro de Inversión Extranjera
            (<span className="text-slate-200">Formularios 11, 12 y 13 Banco de la República</span>)
            enlazado por API con Mercury/Stripe y DIAN.
          </p>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>AUDITORÍA LASIIN &amp; RUTA 2027</span>
          </div>
          <h4 className="text-base font-semibold text-white">6 Frentes + Hoja de Ruta 30/60d</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Cobertura <span className="text-slate-200">LASIIN</span> (Laboral, Administrativo,
            Seguridad, Inmobiliario, Impuestos, Notarial). Fase 1 (30d): Saneamiento y BIC · Fase 2
            (60d): Transferencia a SPV · Fase 3: API Cambiaria continua.
          </p>
        </div>
      </div>

      {/* Section 3: 4-Document Contingency Checklist & Command Execution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 4 Documents for Contingency Report */}
        <div className="lg:col-span-5 rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono uppercase text-slate-300 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-amber-400" />
              <span>Documentación Base ({verifiedDocsCount}/4)</span>
            </div>
            <button
              type="button"
              onClick={() => setContingencyReportIssued(true)}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
            >
              Emitir Informe Contingencias
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { key: 'accionistas', label: '1. Libro de Accionistas Actual (100% Unipersonal)' },
              { key: 'estadoCuenta', label: '2. Estado de Cuenta Detallado Hacienda Santa Bárbara' },
              { key: 'matrizContratos', label: '3. Matriz de Contratos (Proveedores y Arrendatarios)' },
              { key: 'libertadTradicion', label: '4. Certificado de Libertad y Tradición (Gravámenes)' }
            ].map((item) => {
              const checked = docsVerified[item.key as keyof typeof docsVerified];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleDoc(item.key as keyof typeof docsVerified)}
                  className={`w-full p-2.5 rounded-lg border text-left font-mono flex items-center justify-between transition-colors cursor-pointer ${
                    checked
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span>{item.label}</span>
                  <span>{checked ? 'VERIFICADO' : 'CARGAR'}</span>
                </button>
              );
            })}
          </div>

          {contingencyReportIssued && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300">
              Informe de Contingencias emitido: 0 embargos activos · 1 mora preventiva de 3 días
              (HSB-02) · Captable listo para migración a S.A.S. BIC y SPV.
            </div>
          )}
        </div>

        {/* Right: Command Selector (SPV Authorization + Options A, B, C) */}
        <div className="lg:col-span-7 rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-amber-400">
                Comando de Ejecución Inmediata · Soberanía Patrimonial
              </span>
              <Lock className="w-4 h-4 text-slate-500" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedCommand('spv_create')}
                className={`p-3 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                  selectedCommand === 'spv_create'
                    ? 'bg-indigo-500/15 border-indigo-500 text-white'
                    : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono font-semibold text-indigo-400">
                  AUTORIZAR SPV INMOBILIARIA
                </div>
                <div className="mt-0.5 text-slate-300">
                  Aislar Hacienda Santa Bárbara como primera medida de riesgo cero.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCommand('opt_a_sanitation')}
                className={`p-3 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                  selectedCommand === 'opt_a_sanitation'
                    ? 'bg-amber-500/15 border-amber-500 text-white'
                    : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono font-semibold text-amber-400">
                  OPCIÓN A · SANEAMIENTO ACTIVO
                </div>
                <div className="mt-0.5 text-slate-300">
                  Auditoría Hacienda Santa Bárbara + Conciliación API DIAN.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCommand('opt_b_bic')}
                className={`p-3 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                  selectedCommand === 'opt_b_bic'
                    ? 'bg-emerald-500/15 border-emerald-500 text-white'
                    : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono font-semibold text-emerald-400">
                  OPCIÓN B · MIGRACIÓN A S.A.S. BIC
                </div>
                <div className="mt-0.5 text-slate-300">
                  Hard Reset societario (100% unipersonal) y estatutos BIC.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCommand('opt_c_contracts')}
                className={`p-3 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                  selectedCommand === 'opt_c_contracts'
                    ? 'bg-cyan-500/15 border-cyan-500 text-white'
                    : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono font-semibold text-cyan-400">
                  OPCIÓN C · CONTRATOS &amp; LASIIN
                </div>
                <div className="mt-0.5 text-slate-300">
                  Firma biométrica Ley 527/99, pagaré en blanco y pólizas SPV.
                </div>
              </button>
            </div>
          </div>

          {commandExecutedLog && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{commandExecutedLog}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleExecuteCommand}
            className="w-full py-3 px-5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ejecutar Comando Seleccionado</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LuminaPatrimonialSanitationHub;
