import React, { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  BookOpen,
  CheckCircle2,
  Building,
  Info,
  Layers
} from 'lucide-react';

const LuminaOracleBusinessModelSimulator: React.FC = () => {
  // Pilar 1: Servicios SaaS, Software y Consultoría (CIIU 6201 / 6202 / 7490)
  const [monthlyClients, setMonthlyClients] = useState<number>(12);
  const [avgTicketCop, setAvgTicketCop] = useState<number>(2800000); // $2.8M COP/mes por cliente
  const [techConsultingAnnualCop, setTechConsultingAnnualCop] = useState<number>(48000000);

  // Pilar 2: Gestión de Tesorería & Flujos Digitales (Sin respaldo físico agro/material)
  const [treasuryReserveUsd, setTreasuryReserveUsd] = useState<number>(25000);
  const [operatingReservePct, setOperatingReservePct] = useState<number>(40);
  const [operatingCostRatioPct, setOperatingCostRatioPct] = useState<number>(22);

  // Pilar 3: Reinversión Corporativa S.A.S. Unipersonal
  const [reinvestmentRate, setReinvestmentRate] = useState<number>(80);
  const [expansionYears, setExpansionYears] = useState<number>(5);
  const [selectedLesson, setSelectedLesson] = useState<'ciiu' | 'aislamiento' | 'reinversion'>('ciiu');

  const trm = 4200;
  const grossAnnualSaasCop = monthlyClients * avgTicketCop * 12 + techConsultingAnnualCop;
  const operatingCostsCop = grossAnnualSaasCop * (operatingCostRatioPct / 100);
  const netAnnualProfitCop = grossAnnualSaasCop - operatingCostsCop;
  const netAnnualProfitUsd = netAnnualProfitCop / trm;

  const liquidVaultUsd = treasuryReserveUsd * (operatingReservePct / 100);

  const simulateExpansion = () => {
    let currentNetUsd = netAnnualProfitUsd;
    let accumulatedTreasuryUsd = treasuryReserveUsd;
    const rows = [];

    for (let i = 1; i <= expansionYears; i++) {
      const reinvested = currentNetUsd * (reinvestmentRate / 100);
      const withdrawn = currentNetUsd * (1 - reinvestmentRate / 100);
      accumulatedTreasuryUsd += reinvested;
      const growthFactor = 1 + Math.min(0.18, reinvested / 180000);
      currentNetUsd = currentNetUsd * growthFactor;

      rows.push({
        year: i,
        revenueUsd: currentNetUsd,
        reinvestedUsd: reinvested,
        withdrawnUsd: withdrawn,
        treasuryUsd: accumulatedTreasuryUsd
      });
    }
    return rows;
  };

  const projectionData = simulateExpansion();
  const finalYearData = projectionData[projectionData.length - 1];

  const lessons = {
    ciiu: {
      title: '1. Objeto Social Real: Software, Datos y Consultoría (CIIU 6201 / 6202 / 7490)',
      content:
        'LuminaOfSol S.A.S. Unipersonal concentra su facturación electrónica DIAN en desarrollo de software, integración de pasarelas de pago, tableros financieros y consultoría técnica. Esto mantiene márgenes altos sin necesidad de bodegas de carga ni inventarios perecederos.',
      tips: 'Cada factura UBL 2.1 y asiento del Libro Mayor debe corresponder exclusivamente a servicios digitales o tecnológicos reales ejecutados por la S.A.S.'
    },
    aislamiento: {
      title: '2. Política Veritrust: Cero Cruce de Datos (Agro, Café/Cacao, INVIMA y Carga)',
      content:
        'Aunque existan propuestas externas (como Veritrust sobre proyectos agrícolas, exportación de café/cacao o trámites de alimentos) o cotizaciones puntuales exploratorias, LuminaOfSol NO presta servicios de comida ni licencias INVIMA, y NO respalda exportaciones físicas de materiales ni proyectos RWA sin maquetas ni tecnología verificada.',
      tips: 'Mantener un muro de aislamiento total evita pérdidas millonarias y protege la contabilidad y NIT de la S.A.S. frente a negocios ajenos de alto riesgo.'
    },
    reinversion: {
      title: '3. Reinversión Inteligente en Infraestructura S.A.S.',
      content:
        'Reinvertir utilidades dentro de la S.A.S. en equipos de cómputo, licencias cloud, cumplimiento DIAN y reservas líquidas reduce la carga tributaria por retiros personales y fortalece la caja operativa de manera sostenible.',
      tips: 'Prioriza reservas líquidas (30%–40% en caja/tesorería) antes de comprometer capital en nuevas líneas experimentales.'
    }
  };

  return (
    <div
      className="bg-[#0b1329] border border-indigo-500/30 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden space-y-8"
      id="lumina-oracle-business-simulator"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 pb-8 border-b border-white/10">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-3 py-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 font-bold uppercase tracking-wider rounded-lg">
              Simulador de Negocio Real S.A.S.
            </span>
            <span className="px-3 py-1 bg-indigo-400/10 text-indigo-300 border border-indigo-400/20 font-bold uppercase tracking-wider rounded-lg">
              CIIU 6201 / 6202 / 7490
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-3">
            Modelo Operativo SaaS, Pagos y Consultoría · LuminaOfSol S.A.S.
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Titular: Dra. Jhoana Paola Cabana Herrera · NIT 1042422227-1 · Cero Exposición Agro / INVIMA / Carga Física
          </p>
        </div>

        <div className="flex flex-wrap gap-4 items-center bg-black/40 border border-white/10 px-6 py-4 rounded-2xl">
          <div className="text-left pr-4 border-r border-white/10">
            <p className="text-[10px] text-slate-400 uppercase font-mono">Ingreso Anual Proyectado</p>
            <p className="text-emerald-400 text-lg font-mono font-bold tabular-nums">
              ${grossAnnualSaasCop.toLocaleString('es-CO')} COP
            </p>
          </div>
          <div className="text-left font-mono">
            <p className="text-[10px] text-slate-400 uppercase">Utilidad Neta Est.</p>
            <p className="text-white text-sm font-bold tabular-nums">
              ${Math.round(netAnnualProfitUsd).toLocaleString('en-US')} USD/año
            </p>
          </div>
        </div>
      </div>

      {/* Explicit Scope & Veritrust Isolation Alert */}
      <div className="bg-rose-950/25 border border-rose-500/35 p-5 rounded-2xl flex flex-col md:flex-row items-start gap-4">
        <div className="p-2.5 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-400 shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-rose-300 font-bold text-xs uppercase tracking-wider font-mono">
            Blindaje de Alcance y Aislamiento Veritrust (Sin Cruce de Datos)
          </h3>
          <p className="text-slate-300 text-xs leading-relaxed">
            Este simulador calcula únicamente ingresos reales de software, pasarelas y consultoría. Quedan{' '}
            <strong className="text-white">expresamente excluidos</strong> los negocios agrícolas (café, cacao),
            servicios de alimentos o licencias <strong className="text-white">INVIMA</strong>, y cualquier respaldo o
            garantía sobre exportación física de materiales o módulos RWA de los cuales no poseemos datos, maquetas ni
            tecnología desplegada.
          </p>
        </div>
      </div>

      {/* 3 Interactive Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pilar 1: SaaS & Consulting */}
        <div className="lg:col-span-4 bg-black/30 border border-white/10 rounded-3xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Pilar 1: Software &amp; Servicios
              </span>
              <span className="text-[10px] font-mono text-slate-400">DIAN UBL 2.1</span>
            </div>
            <h4 className="text-white text-base font-bold mt-4 mb-1">Facturación SaaS &amp; Consultoría</h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-5">
              Suscripciones de software, pasarelas de pago y asesoría tecnológica directa.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Clientes Activos / Mes</span>
                  <span className="text-white font-mono tabular-nums">{monthlyClients} clientes</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={monthlyClients}
                  onChange={(e) => setMonthlyClients(Number(e.target.value))}
                  className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Ticket Promedio Mensual (COP)</span>
                  <span className="text-white font-mono tabular-nums">${avgTicketCop.toLocaleString('es-CO')}</span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="10000000"
                  step="250000"
                  value={avgTicketCop}
                  onChange={(e) => setAvgTicketCop(Number(e.target.value))}
                  className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Contratos Consultoría Anual (COP)</span>
                  <span className="text-white font-mono tabular-nums">
                    ${techConsultingAnnualCop.toLocaleString('es-CO')}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180000000"
                  step="6000000"
                  value={techConsultingAnnualCop}
                  onChange={(e) => setTechConsultingAnnualCop(Number(e.target.value))}
                  className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Ingreso Bruto Anual:</span>
              <span className="text-white tabular-nums">${grossAnnualSaasCop.toLocaleString('es-CO')} COP</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Gastos Operativos ({operatingCostRatioPct}%):</span>
              <span className="text-rose-400 tabular-nums">-${Math.round(operatingCostsCop).toLocaleString('es-CO')} COP</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-bold border-t border-white/10 pt-2">
              <span>Utilidad Neta Anual:</span>
              <span className="tabular-nums">${Math.round(netAnnualProfitCop).toLocaleString('es-CO')} COP</span>
            </div>
          </div>
        </div>

        {/* Pilar 2: Treasury & Reserve Control */}
        <div className="lg:col-span-4 bg-black/30 border border-white/10 rounded-3xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Pilar 2: Caja &amp; Liquidez
              </span>
              <span className="text-[10px] font-mono text-slate-400">Cero Apalancamiento</span>
            </div>
            <h4 className="text-white text-base font-bold mt-4 mb-1">Control de Caja y Costos S.A.S.</h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-5">
              Reserva líquida operativa sin asumir deudas ni garantías físicas sobre mercancía de terceros.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Reserva Inicial de Caja (USD)</span>
                  <span className="text-white font-mono tabular-nums">${treasuryReserveUsd.toLocaleString('en-US')}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={treasuryReserveUsd}
                  onChange={(e) => setTreasuryReserveUsd(Number(e.target.value))}
                  className="w-full accent-indigo-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Colchón Líquido Protegido</span>
                  <span className="text-white font-mono tabular-nums">{operatingReservePct}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  step="5"
                  value={operatingReservePct}
                  onChange={(e) => setOperatingReservePct(Number(e.target.value))}
                  className="w-full accent-indigo-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Carga Operativa Cloud / Nómina</span>
                  <span className="text-white font-mono tabular-nums">{operatingCostRatioPct}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  step="2"
                  value={operatingCostRatioPct}
                  onChange={(e) => setOperatingCostRatioPct(Number(e.target.value))}
                  className="w-full accent-indigo-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Fondo Líquido Intocable:</span>
              <span className="text-emerald-400 tabular-nums">${Math.round(liquidVaultUsd).toLocaleString('en-US')} USD</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Exposición Agro / Carga Física:</span>
              <span className="text-emerald-400 font-bold">$0 USD (Bloqueado)</span>
            </div>
            <div className="flex justify-between text-indigo-300 font-bold border-t border-white/10 pt-2">
              <span>Margen Operativo Neto:</span>
              <span className="tabular-nums">{100 - operatingCostRatioPct}%</span>
            </div>
          </div>
        </div>

        {/* Pilar 3: Expansion & Tax Shield */}
        <div className="lg:col-span-4 bg-[#111936] border border-indigo-500/25 rounded-3xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" /> Pilar 3: Crecimiento S.A.S.
              </span>
              <span className="text-[10px] font-mono text-amber-300">Reinversión</span>
            </div>
            <h4 className="text-white text-base font-bold mt-4 mb-1">Proyección de Tesorería (USD)</h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-5">
              Compara reinvertir en herramientas de la S.A.S. frente a retiros personales gravados.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Porcentaje Reinvertido en S.A.S.</span>
                  <span className="text-amber-400 font-mono tabular-nums">{reinvestmentRate}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="10"
                  value={reinvestmentRate}
                  onChange={(e) => setReinvestmentRate(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Horizonte de Proyección</span>
                  <span className="text-white font-mono tabular-nums">{expansionYears} años</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="10"
                  step="1"
                  value={expansionYears}
                  onChange={(e) => setExpansionYears(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-white/10 h-1 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Retiro Anual Final Est.:</span>
              <span className="text-white tabular-nums">
                ${Math.round(finalYearData.withdrawnUsd).toLocaleString('en-US')} USD
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Renta Estimada Retiro (35%):</span>
              <span className="text-rose-400 tabular-nums">
                ${Math.round(finalYearData.withdrawnUsd * 0.35).toLocaleString('en-US')} USD
              </span>
            </div>
            <div className="flex justify-between text-amber-400 font-bold border-t border-white/10 pt-2">
              <span>Caja Acumulada Año {expansionYears}:</span>
              <span className="tabular-nums">
                ${Math.round(finalYearData.treasuryUsd).toLocaleString('en-US')} USD
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-white/10 pt-8">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-1.5 font-mono">
            <Info className="w-4 h-4 text-indigo-400" /> Guías de Operación Segura
          </h4>

          <button
            type="button"
            onClick={() => setSelectedLesson('ciiu')}
            className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
              selectedLesson === 'ciiu'
                ? 'bg-indigo-500/15 border-indigo-400/50 text-white'
                : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
            }`}
          >
            <h5 className="text-xs font-bold uppercase tracking-wider">1. Objeto Social Tech (CIIU 6201)</h5>
            <p className="text-[11px] text-slate-400 mt-1">Ingresos reales en software y consultoría sin inventario riesgoso.</p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedLesson('aislamiento')}
            className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
              selectedLesson === 'aislamiento'
                ? 'bg-rose-500/15 border-rose-400/50 text-white'
                : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
            }`}
          >
            <h5 className="text-xs font-bold uppercase tracking-wider">2. Aislamiento Veritrust &amp; Agro</h5>
            <p className="text-[11px] text-slate-400 mt-1">Cero café/cacao, cero INVIMA y cero carga física sin respaldo.</p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedLesson('reinversion')}
            className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
              selectedLesson === 'reinversion'
                ? 'bg-amber-500/15 border-amber-400/50 text-white'
                : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
            }`}
          >
            <h5 className="text-xs font-bold uppercase tracking-wider">3. Reinversión S.A.S.</h5>
            <p className="text-[11px] text-slate-400 mt-1">Capitalización interna de herramientas y reserva líquida.</p>
          </button>
        </div>

        <div className="lg:col-span-8 bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider rounded-lg font-mono mb-3 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Nota Estratégica LuminaOfSol
            </span>
            <h4 className="text-white text-lg font-bold mb-3">{lessons[selectedLesson].title}</h4>
            <p className="text-slate-300 text-xs leading-relaxed">{lessons[selectedLesson].content}</p>
          </div>

          <div className="bg-emerald-950/25 border border-emerald-500/25 p-4 rounded-2xl">
            <h5 className="text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Recomendación Operativa
            </h5>
            <p className="text-slate-300 text-xs leading-relaxed">{lessons[selectedLesson].tips}</p>
          </div>
        </div>
      </div>

      {/* Year-by-year projection */}
      <div className="bg-black/60 border border-white/10 rounded-2xl p-5">
        <span className="text-slate-400 uppercase font-bold font-mono text-[10px] tracking-wider block mb-4">
          Proyección Anual Compuesta (Años 1 al {expansionYears} · Base Software &amp; Consultoría)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {projectionData.slice(0, 5).map((data) => (
            <div key={data.year} className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded font-bold uppercase">
                Año #{data.year}
              </span>
              <div>
                <p className="text-[10px] text-slate-400">Utilidad Proyectada</p>
                <p className="text-white font-mono text-xs font-bold tabular-nums">
                  +${Math.round(data.revenueUsd).toLocaleString('en-US')} USD
                </p>
              </div>
              <div className="border-t border-white/10 pt-2">
                <p className="text-[10px] text-slate-400">Caja S.A.S.</p>
                <p className="text-emerald-400 font-mono text-xs font-bold tabular-nums">
                  ${Math.round(data.treasuryUsd).toLocaleString('en-US')} USD
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LuminaOracleBusinessModelSimulator;
