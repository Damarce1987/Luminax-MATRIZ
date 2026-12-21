import React, { useState } from 'react';
import {
  ShieldAlert,
  Coins,
  Ban,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';

interface RwaProjectEvaluation {
  id: string;
  projectName: string;
  assetCategory:
    | 'Software / SaaS & Datos (CIIU 6201)'
    | 'Referencia Teórica RWA (Sin Maqueta)'
    | 'Agricultura / Café / Cacao'
    | 'Alimentos / Licencias INVIMA'
    | 'Exportación Material Físico (Sin Respaldo)';
  marketCycle: 'Estable' | 'Alcista (Bullish)' | 'Bajista / Alta Volatilidad (Bear)';
  timeHorizon: 'Corto Plazo (< 6m)' | 'Medio Plazo (1-2a)' | 'Largo Plazo (2030+)';
  status: 'Habilitado · Alcance S.A.S.' | 'Solo Estudio · Sin Maqueta RWA' | 'Bloqueado · Cero Cruce de Datos';
  evaluationNote: string;
}

const INITIAL_PROJECTS: RwaProjectEvaluation[] = [
  {
    id: 'PRJ-01',
    projectName: 'Infraestructura SaaS, Pagos y Contabilidad DIAN (LuminaOfSol)',
    assetCategory: 'Software / SaaS & Datos (CIIU 6201)',
    marketCycle: 'Estable',
    timeHorizon: 'Largo Plazo (2030+)',
    status: 'Habilitado · Alcance S.A.S.',
    evaluationNote: 'Objeto social real de la S.A.S. Unipersonal. Sin exposición agrícola, alimentaria ni logística física.'
  },
  {
    id: 'PRJ-02',
    projectName: 'Propuesta Veritrust · Exportación de Café y Cacao (Externa)',
    assetCategory: 'Agricultura / Café / Cacao',
    marketCycle: 'Bajista / Alta Volatilidad (Bear)',
    timeHorizon: 'Corto Plazo (< 6m)',
    status: 'Bloqueado · Cero Cruce de Datos',
    evaluationNote: 'BLOQUEO PERMANENTE: Rama agrícola ajena a LuminaOfSol. Sin experiencia, datos ni acopio; cero cruce con contratos S.A.S.'
  },
  {
    id: 'PRJ-03',
    projectName: 'Gestión de Alimentos y Registros Sanitarios INVIMA',
    assetCategory: 'Alimentos / Licencias INVIMA',
    marketCycle: 'Estable',
    timeHorizon: 'Corto Plazo (< 6m)',
    status: 'Bloqueado · Cero Cruce de Datos',
    evaluationNote: 'BLOQUEO PERMANENTE: No brindamos servicios de comida ni tramitación/respaldo de licencias INVIMA.'
  },
  {
    id: 'PRJ-04',
    projectName: 'Respaldo de Exportación de Material Físico / Carga Millonaria',
    assetCategory: 'Exportación Material Físico (Sin Respaldo)',
    marketCycle: 'Bajista / Alta Volatilidad (Bear)',
    timeHorizon: 'Corto Plazo (< 6m)',
    status: 'Bloqueado · Cero Cruce de Datos',
    evaluationNote: 'BLOQUEO PERMANENTE: No asumimos garantías sobre exportación física de materiales para evitar pérdidas millonarias.'
  },
  {
    id: 'PRJ-05',
    projectName: 'Arquitectura Conceptual RWA (Sin Datos ni Maquetas Actuales)',
    assetCategory: 'Referencia Teórica RWA (Sin Maqueta)',
    marketCycle: 'Estable',
    timeHorizon: 'Largo Plazo (2030+)',
    status: 'Solo Estudio · Sin Maqueta RWA',
    evaluationNote: 'Sin maquetas, sin bóveda física ni tecnología futura desplegada. Mantenido únicamente como estudio teórico aislado.'
  }
];

export const LuminaRwaMarketTimingGate: React.FC = () => {
  const [projects, setProjects] = useState<RwaProjectEvaluation[]>(INITIAL_PROJECTS);
  const [newProjectName, setNewProjectName] = useState<string>('');
  const [newCategory, setNewCategory] = useState<RwaProjectEvaluation['assetCategory']>('Agricultura / Café / Cacao');
  const [newMarketCycle, setNewMarketCycle] = useState<RwaProjectEvaluation['marketCycle']>('Estable');

  const handleEvaluateNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    let calculatedStatus: RwaProjectEvaluation['status'] = 'Habilitado · Alcance S.A.S.';
    let note = 'Validado dentro del objeto social de Software, Datos y Consultoría (CIIU 6201 / 6202 / 7490).';

    if (
      newCategory === 'Agricultura / Café / Cacao' ||
      newCategory === 'Alimentos / Licencias INVIMA' ||
      newCategory === 'Exportación Material Físico (Sin Respaldo)'
    ) {
      calculatedStatus = 'Bloqueado · Cero Cruce de Datos';
      note =
        'BLOQUEADO PERMANENTEMENTE: Fuera del alcance de LuminaOfSol S.A.S. Cero cruce de datos con facturación DIAN, contratos o patrimonio.';
    } else if (newCategory === 'Referencia Teórica RWA (Sin Maqueta)') {
      calculatedStatus = 'Solo Estudio · Sin Maqueta RWA';
      note = 'REFERENCIAL: No existen maquetas, custodia ni compromiso financiero sobre activos físicos RWA.';
    } else if (newMarketCycle === 'Bajista / Alta Volatilidad (Bear)') {
      calculatedStatus = 'Bloqueado · Cero Cruce de Datos';
      note = 'DESCARTADO POR RIESGO: Ciclo bajista / alta volatilidad. Cero exposición de capital.';
    }

    const newEval: RwaProjectEvaluation = {
      id: `PRJ-${Date.now().toString().slice(-3)}`,
      projectName: newProjectName.trim(),
      assetCategory: newCategory,
      marketCycle: newMarketCycle,
      timeHorizon: 'Medio Plazo (1-2a)',
      status: calculatedStatus,
      evaluationNote: note
    };

    setProjects([newEval, ...projects]);
    setNewProjectName('');
  };

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Filtro de Riesgos &amp; Aislamiento de Datos (Cero Cruce de Datos)</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Exclusión Permanente: Cero Agro (Café/Cacao), Cero INVIMA y Cero Exportación de Material
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Mandato de protección patrimonial: LuminaOfSol S.A.S. Unipersonal opera exclusivamente en{' '}
            <span className="text-slate-200 font-medium">software, analítica y consultoría (CIIU 6201/6202/7490)</span>. No contamos con maquetas ni tecnología desplegada para RWA físico ni experiencia en comercio agrícola o licencias sanitarias.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
          <span className="text-slate-400">POLÍTICA DE RIESGO</span>
          <span className="text-rose-400 font-semibold">Cero Agro / INVIMA / Carga</span>
          <span className="text-emerald-400">Aislamiento Activo</span>
        </div>
      </div>

      {/* 3 Core Rule Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-emerald-500/30 p-5 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold">
            <Coins className="w-4 h-4 shrink-0" />
            <span>ALCANCE REAL S.A.S. (TECH)</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Solo facturamos y operamos sobre <strong className="text-slate-200">software, pasarelas de pago, DIAN UBL 2.1 y analítica de datos</strong>. Las cotizaciones externas aisladas no crean relación comercial.
          </p>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-rose-500/30 p-5 space-y-2">
          <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-semibold">
            <Ban className="w-4 h-4 shrink-0" />
            <span>EXCLUSIÓN PERMANENTE AGRO &amp; INVIMA</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Rechazo permanente a propuestas agrícolas (<strong className="text-slate-200">café, cacao, cosechas, Veritrust agro</strong>) y servicios de alimentos o <strong className="text-slate-200">licencias INVIMA</strong>.
          </p>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-amber-500/30 p-5 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-semibold">
            <Clock className="w-4 h-4 shrink-0" />
            <span>RWA SIN MAQUETAS NI RESPALDO FÍSICO</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            No tenemos datos, maquetas ni custodia real para respaldar <strong className="text-slate-200">exportaciones físicas de material</strong>. Cero riesgo de pérdidas millonarias por garantías no cubiertas.
          </p>
        </div>
      </div>

      {/* Project Evaluation & Simulator Form */}
      <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Evaluador de Compatibilidad Contractual
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Verificar Propuesta o Cotización Contra el Objeto Social S.A.S.
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Filtro Anti-Cruce de Datos</span>
        </div>

        <form onSubmit={handleEvaluateNewProject} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400 block">Nombre de la Propuesta</label>
            <input
              type="text"
              placeholder="Ej. Propuesta Veritrust / Software ERP"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400 block">Rama / Categoría</label>
            <select
              aria-label="Rama / Categoría"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as RwaProjectEvaluation['assetCategory'])}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
            >
              <option value="Agricultura / Café / Cacao">Agricultura / Café / Cacao (Bloqueado)</option>
              <option value="Alimentos / Licencias INVIMA">Alimentos / Licencias INVIMA (Bloqueado)</option>
              <option value="Exportación Material Físico (Sin Respaldo)">Exportación Material Físico (Bloqueado)</option>
              <option value="Referencia Teórica RWA (Sin Maqueta)">Referencia Teórica RWA (Sin Maqueta)</option>
              <option value="Software / SaaS & Datos (CIIU 6201)">Software / SaaS &amp; Datos (Habilitado)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400 block">Nivel de Riesgo / Ciclo</label>
            <select
              aria-label="Nivel de Riesgo / Ciclo"
              value={newMarketCycle}
              onChange={(e) => setNewMarketCycle(e.target.value as RwaProjectEvaluation['marketCycle'])}
              className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
            >
              <option value="Estable">Estable / Controlado</option>
              <option value="Alcista (Bullish)">Alcista (Bullish)</option>
              <option value="Bajista / Alta Volatilidad (Bear)">Bajista / Alto Riesgo</option>
            </select>
          </div>

          <div className="space-y-1 flex flex-col justify-end">
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Evaluar y Aislar
            </button>
          </div>
        </form>
      </div>

      {/* Projects Evaluation Table */}
      <div className="space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
          Registro de Evaluaciones y Bloqueos Preventivos
        </h3>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070B14]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                <th className="py-3 px-4">Propuesta / Línea</th>
                <th className="py-3 px-4">Rama</th>
                <th className="py-3 px-4">Estatus de Control</th>
                <th className="py-3 px-4">Criterio de Aislamiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {projects.map((proj) => {
                const isApproved = proj.status === 'Habilitado · Alcance S.A.S.';
                const isStudy = proj.status === 'Solo Estudio · Sin Maqueta RWA';
                return (
                  <tr
                    key={proj.id}
                    className={
                      isApproved
                        ? 'hover:bg-slate-900/40'
                        : isStudy
                        ? 'bg-amber-500/5 hover:bg-amber-500/10'
                        : 'bg-rose-500/5 hover:bg-rose-500/10'
                    }
                  >
                    <td className="py-3.5 px-4 font-mono font-semibold text-white">
                      <span className="text-slate-400">{proj.id}</span> · {proj.projectName}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{proj.assetCategory}</td>
                    <td className="py-3.5 px-4 font-mono">
                      {isApproved ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {proj.status}
                        </span>
                      ) : isStudy ? (
                        <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                          {proj.status}
                        </span>
                      ) : (
                        <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                          {proj.status}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 text-[11px] leading-relaxed">
                      {proj.evaluationNote}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default LuminaRwaMarketTimingGate;
