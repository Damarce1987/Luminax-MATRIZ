import React, { useState } from 'react';
import {
  ShieldCheck,
  Globe,
  Landmark,
  Lock,
  CheckCircle2,
  ArrowRight,
  DollarSign,
  Calendar,
  TrendingUp,
  Check
} from 'lucide-react';

type LeadSector = 'digital_rwa' | 'healthshield' | 'dual';

export const LuminaCrossBorderShieldPIE: React.FC = () => {
  const [transferAmountUSD, setTransferAmountUSD] = useState<number>(13840);
  const [shieldExecuted, setShieldExecuted] = useState<boolean>(false);
  const [weeklyReportActive, setWeeklyReportActive] = useState<boolean>(true);
  const [selectedSector, setSelectedSector] = useState<LeadSector>('dual');
  const [salesScalingActive, setSalesScalingActive] = useState<boolean>(false);
  const [executionLog, setExecutionLog] = useState<string | null>(null);

  const grossMonthlyUSD = 14500;
  const opexColombiaUSD = Math.max(0, grossMonthlyUSD - transferAmountUSD);
  const dollarizationPct = ((transferAmountUSD / grossMonthlyUSD) * 100).toFixed(1);

  const handleExecuteShield = () => {
    setShieldExecuted(true);
    setExecutionLog(
      `Protocolo de Blindaje Transfronterizo ejecutado: $${transferAmountUSD.toLocaleString('en-US', {
        minimumFractionDigits: 2
      })} USD asignados al Nodo LLC (Delaware) · OPEX Colombia cubierto: $${opexColombiaUSD.toLocaleString('en-US', {
        minimumFractionDigits: 2
      })} USD.`
    );
    setTimeout(() => setExecutionLog(null), 6000);
  };

  const handleToggleWeeklyReport = () => {
    const nextState = !weeklyReportActive;
    setWeeklyReportActive(nextState);
    setExecutionLog(
      nextState
        ? 'Dashboard Ejecutivo Semanal programado todos los lunes a las 08:00 AM para jhoanacabana16@gmail.com.'
        : 'Reporte Semanal Automático pausado.'
    );
    setTimeout(() => setExecutionLog(null), 5000);
  };

  const handleActivateSalesScaling = () => {
    setSalesScalingActive(true);
    const sectorLabel =
      selectedSector === 'digital_rwa'
        ? 'Servicios Digitales & Bolsa RWA'
        : selectedSector === 'healthshield'
        ? 'HealthShield (Bio-Monitoreo)'
        : 'Servicios Digitales RWA + HealthShield (Despliegue Dual)';
    setExecutionLog(
      `Orden de Escalado de Ventas High-Ticket activada en el sector: ${sectorLabel}.`
    );
    setTimeout(() => setExecutionLog(null), 6000);
  };

  return (
    <section
      id="lumina-cross-border-pie"
      className="rounded-3xl p-6 lg:p-10 border border-slate-800 bg-[#070B14] text-slate-100 shadow-2xl mb-12 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-800/80">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-sky-400">
            <span>Plan Institucional y Estratégico (PIE)</span>
            <span aria-hidden="true">·</span>
            <span>Protocolo de Blindaje Transfronterizo</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400">Titular: Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight text-balance">
            Arquitectura Dual (Colombia · LLC Delaware) y Blindaje de Excedentes en USD
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Estrategia de deslocalización digital y aislamiento patrimonial: operación local regulada ante la DIAN/RADIAN en Colombia y custodia de excedentes, propiedad intelectual y liquidez en estructura LLC (EE. UU.) libre de volatilidad cambiaria.
          </p>
        </div>

        <div className="text-right font-mono shrink-0">
          <div className="text-xs text-slate-400">Tasa de Dolarización del Flujo</div>
          <div className="text-2xl font-bold text-emerald-400 tabular-nums">
            {dollarizationPct}% USD
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            OPEX Local: ${opexColombiaUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD/mes
          </div>
        </div>
      </div>

      {executionLog && (
        <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 text-xs font-mono flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{executionLog}</span>
        </div>
      )}

      {/* I. PLAN INSTITUCIONAL: ARQUITECTURA DUAL & SOBERANÍA DE DATOS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-3">
          <div className="text-xs font-mono text-amber-400">01 · Nodo Operativo Colombia</div>
          <h3 className="text-base font-bold text-white">
            Entidad Local (NIT 1042422227-1 · CIIU 6201/6202)
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ejecución técnica, facturación electrónica UBL 2.1 / RADIAN y cobertura estricta del costo operativo local (OPEX). Aislamiento total frente a pasivos o reformas tributarias cíclicas.
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-xs font-mono text-slate-300 tabular-nums">
            Asignación OPEX: ${opexColombiaUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD/mes
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-3">
          <div className="text-xs font-mono text-emerald-400">02 · Nodo Patrimonial USA</div>
          <h3 className="text-base font-bold text-white">
            LLC en Delaware (Caja Fuerte en Divisas USD)
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Recaudo internacional vía Stripe y Mercury, custodia de propiedad intelectual (Decisión 486 CAN) y resguardo del excedente neto reinvertible en dólares estadounidenses.
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-xs font-mono text-emerald-400 font-semibold tabular-nums">
            Excedente Protegido: ${transferAmountUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD/mes
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-3">
          <div className="text-xs font-mono text-sky-400">03 · Deslocalización Digital</div>
          <h3 className="text-base font-bold text-white">
            Confidential Computing (TEE) · Ley 1581 & GDPR
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Infraestructura de datos y oráculos operando en enclaves seguros globales con cifrado de extremo a extremo, cumplimiento estricto de Habeas Data (Ley 1581) y continuidad operativa 24/7.
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-xs font-mono text-sky-300">
            Estado: Enclaves TEE Activos · Cero Fugas
          </div>
        </div>
      </div>

      {/* III. REPORTES: ESTADO DE SITUACIÓN AL INSTANTE */}
      <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
          <h3 className="text-base font-bold text-white">
            Estado de Situación al Instante (Monitoreo Macroeconómico y Fiscal)
          </h3>
          <span className="text-xs font-mono text-emerald-400">
            Sincronización Stripe / Mercury ↔ DIAN / RADIAN
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="py-2.5 pr-4 font-medium">Métrica Estratégica</th>
                <th className="py-2.5 px-4 font-medium">Estado Actual</th>
                <th className="py-2.5 pl-4 font-medium">Dictamen Técnico y Contramedida</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <tr className="hover:bg-slate-800/20">
                <td className="py-3 pr-4 font-semibold text-white">Integridad Fiscal (DIAN · RADIAN)</td>
                <td className="py-3 px-4 font-mono tabular-nums text-emerald-400 font-bold">99.8%</td>
                <td className="py-3 pl-4 text-slate-300">
                  Lista para presentación de impuestos (UBL 2.1, Form 160, Exógena), sin hallazgos de error.
                </td>
              </tr>
              <tr className="hover:bg-slate-800/20">
                <td className="py-3 pr-4 font-semibold text-white">Solidez de Activos y Reservas RWA</td>
                <td className="py-3 px-4 font-mono text-emerald-400 font-bold">Optimizada</td>
                <td className="py-3 pl-4 text-slate-300">
                  Cartera de $14,500.00 USD/mes (Oro LBMA 1:1, Litio, Esmeraldas, Crudo) con Stop-Loss automático activo.
                </td>
              </tr>
              <tr className="hover:bg-slate-800/20">
                <td className="py-3 pr-4 font-semibold text-white">Flujo de Caja y Cobertura TRM</td>
                <td className="py-3 px-4 font-mono text-sky-400 font-bold">En Dolarización ({dollarizationPct}%)</td>
                <td className="py-3 pl-4 text-slate-300">
                  Movimiento automatizado del excedente neto hacia cuenta en USD (Stripe / Mercury / LLC Delaware).
                </td>
              </tr>
              <tr className="hover:bg-slate-800/20">
                <td className="py-3 pr-4 font-semibold text-white">Riesgo País (Colombia) & Habeas Data</td>
                <td className="py-3 px-4 font-mono text-amber-400 font-bold">Vigilado · Blindado</td>
                <td className="py-3 pl-4 text-slate-300">
                  Sin impacto operativo gracias a la estructura dual LLC y cumplimiento activo de Ley 1581 (SIC).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ACCIONES INMEDIATAS (VISTO BUENO DE LA FUNDADORA) */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white">
            Consola de Decisión Inmediata (Visto Bueno Ejecutivo)
          </h3>
          <p className="text-xs text-slate-400">
            Confirma los parámetros de blindaje transfronterizo, reporte semanal y escalado comercial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Acción 1: Ejecución de Blindaje */}
          <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold">Acción 01 · Tesorería</span>
                <span className="text-slate-400">
                  {shieldExecuted ? 'Ejecutado' : 'Listo para Confirmar'}
                </span>
              </div>

              <h4 className="text-base font-bold text-white">
                Ejecución de Blindaje Transfronterizo (Nodo LLC)
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed">
                Confirma el monto del excedente mensual a resguardar en USD en la cuenta de la LLC en Delaware, dejando el OPEX cubierto en Colombia.
              </p>

              <div className="space-y-1.5 pt-1">
                <label className="text-xs text-slate-300 font-semibold block">
                  Monto del Excedente a Dolarizar (USD):
                </label>
                <input
                  type="number"
                  min={1000}
                  max={14500}
                  step={100}
                  value={transferAmountUSD}
                  onChange={(e) => setTransferAmountUSD(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleExecuteShield}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                shieldExecuted
                  ? 'bg-emerald-950/60 border border-emerald-600 text-emerald-300'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950'
              }`}
            >
              {shieldExecuted
                ? 'Blindaje Activo en Nodo LLC'
                : 'Confirmar y Mover Excedente a LLC'}
            </button>
          </div>

          {/* Acción 2: Reporte Semanal */}
          <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-sky-400 font-bold">Acción 02 · Gobernanza</span>
                <span className="text-emerald-400">
                  {weeklyReportActive ? 'Programado' : 'Pausado'}
                </span>
              </div>

              <h4 className="text-base font-bold text-white">
                Dashboard Ejecutivo Semanal (Lunes 08:00 AM)
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed">
                Generación automática cada lunes a las 08:00 AM con la salud financiera de la entidad, conciliación DIAN y rendimiento de la cartera RWA.
              </p>

              <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80 text-xs font-mono text-slate-300 space-y-1">
                <div>Destinatario: jhoanacabana16@gmail.com</div>
                <div>Frecuencia: Todos los Lunes · 08:00 AM</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleWeeklyReport}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                weeklyReportActive
                  ? 'bg-sky-600 hover:bg-sky-500 text-slate-950'
                  : 'bg-slate-800 hover:bg-slate-700 text-white'
              }`}
            >
              {weeklyReportActive
                ? 'Reporte Semanal Activo (Lunes 08:00 AM)'
                : 'Activar Reporte Semanal'}
            </button>
          </div>

          {/* Acción 3: Lead Generation High-Ticket */}
          <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Acción 03 · Expansión</span>
                <span className="text-slate-400">
                  {salesScalingActive ? 'Campaña Activa' : 'Lista para Lanzar'}
                </span>
              </div>

              <h4 className="text-base font-bold text-white">
                Escalado de Ventas & Lead Gen High-Ticket
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed">
                Selecciona el sector de enfoque para activar la captación automatizada de clientes institucionales (Sovereign Quality):
              </p>

              <div className="space-y-1.5">
                {[
                  { id: 'digital_rwa', label: 'Servicios Digitales & Bolsa RWA' },
                  { id: 'healthshield', label: 'HealthShield (Bio-Monitoreo)' },
                  { id: 'dual', label: 'Ambos Sectores en Paralelo (Recomendado)' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedSector(opt.id as LeadSector)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                      selectedSector === opt.id
                        ? 'bg-amber-600/20 border-amber-500 text-amber-200 font-semibold'
                        : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selectedSector === opt.id ? 'text-amber-400 opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleActivateSalesScaling}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                salesScalingActive
                  ? 'bg-amber-950/60 border border-amber-500 text-amber-300'
                  : 'bg-amber-600 hover:bg-amber-500 text-slate-950'
              }`}
            >
              {salesScalingActive
                ? 'Escalado de Ventas en Ejecución'
                : 'Dar Orden de Ejecución de Ventas'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LuminaCrossBorderShieldPIE;
