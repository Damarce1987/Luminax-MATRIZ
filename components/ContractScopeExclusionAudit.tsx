import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  FileWarning,
  Ban,
  CheckCircle2,
  FileText,
  Download,
  Plus,
  Filter
} from 'lucide-react';

type ScopeStatus = 'HABILITADO_SAS' | 'BLOQUEADO_SIN_CRUCE' | 'COTIZACION_AISLADA';

interface ContractAuditRecord {
  id: string;
  code: string;
  title: string;
  counterpartyOrOrigin: string;
  sector: 'Software & Consultoría (CIIU 6201/7490)' | 'Agro / Café / Cacao' | 'Alimentos & INVIMA' | 'Exportación Material Físico / RWA Sin Maqueta';
  status: ScopeStatus;
  financialRisk: 'Nulo (Operación Real S.A.S.)' | 'Alto (Pérdida Millonaria Excluida)' | 'Aislado (Sin Vínculo Directo)';
  auditNote: string;
  isolationClause: string;
}

const INITIAL_AUDIT_RECORDS: ContractAuditRecord[] = [
  {
    id: 'aud-01',
    code: 'CTR-SAS-6201',
    title: 'Servicios de Desarrollo de Software, ERP y Analítica Financiera',
    counterpartyOrOrigin: 'LuminaOfSol S.A.S. Unipersonal (NIT 1042422227-1)',
    sector: 'Software & Consultoría (CIIU 6201/7490)',
    status: 'HABILITADO_SAS',
    financialRisk: 'Nulo (Operación Real S.A.S.)',
    auditNote: 'Actividad principal habilitada en Cámara de Comercio (0440-332709) y DIAN UBL 2.1.',
    isolationClause: 'Alcance 100% digital/tecnológico; cero entrega o custodia de mercancía física agropecuaria o minera.'
  },
  {
    id: 'aud-02',
    code: 'EXCL-VERI-AGRO',
    title: 'Propuesta Veritrust · Exportación Agrícola (Café / Cacao)',
    counterpartyOrOrigin: 'Veritrust (Propuesta Externa Recibida)',
    sector: 'Agro / Café / Cacao',
    status: 'BLOQUEADO_SIN_CRUCE',
    financialRisk: 'Alto (Pérdida Millonaria Excluida)',
    auditNote: 'Excluido por completo. LuminaOfSol no cuenta con experiencia agronómica, acopio, maquetas ni objeto social para exportar café o cacao.',
    isolationClause: 'Cláusula de Aislamiento Total: Cero cruce de datos contables, fiscales (DIAN) ni contractuales con proyectos agrícolas.'
  },
  {
    id: 'aud-03',
    code: 'EXCL-INVIMA-01',
    title: 'Gestión de Alimentos, Bebidas y Licencias Sanitarias INVIMA',
    counterpartyOrOrigin: 'Solicitudes / Terceros Sector Alimentos',
    sector: 'Alimentos & INVIMA',
    status: 'BLOQUEADO_SIN_CRUCE',
    financialRisk: 'Alto (Pérdida Millonaria Excluida)',
    auditNote: 'No prestamos servicios regulatorios de alimentos, registros sanitarios INVIMA ni trazabilidad bromatológica.',
    isolationClause: 'Prohibición expresa de emitir facturas DIAN o asumir responsabilidad técnica por permisos sanitarios INVIMA.'
  },
  {
    id: 'aud-04',
    code: 'EXCL-MAT-RWA',
    title: 'Respaldo de Exportación de Materiales Físicos & RWA sin Maquetas',
    counterpartyOrOrigin: 'Aduanas / Custodia Material de Terceros',
    sector: 'Exportación Material Físico / RWA Sin Maqueta',
    status: 'BLOQUEADO_SIN_CRUCE',
    financialRisk: 'Alto (Pérdida Millonaria Excluida)',
    auditNote: 'No tenemos datos verificados, maquetas ni infraestructura futura desplegada para garantizar exportaciones físicas de minerales o carga de alto valor.',
    isolationClause: 'Deslinde total de responsabilidad solidaria ante pérdidas logísticas, aduaneras o reclamos millonarios.'
  },
  {
    id: 'aud-05',
    code: 'COT-AISLADA-01',
    title: 'Cotizaciones Puntuales sin Relación Directa de Negocio',
    counterpartyOrOrigin: 'Consultas exploratorias externas',
    sector: 'Agro / Café / Cacao',
    status: 'COTIZACION_AISLADA',
    financialRisk: 'Aislado (Sin Vínculo Directo)',
    auditNote: 'Una cotización exploratoria o borrador no constituye vínculo contractual, sociedad ni compromiso de ejecución comercial.',
    isolationClause: 'Archivo separado de solo consulta; bloqueado para facturación electrónica o asientos en el Libro Mayor PUC.'
  }
];

export const ContractScopeExclusionAudit: React.FC = () => {
  const [records, setRecords] = useState<ContractAuditRecord[]>(INITIAL_AUDIT_RECORDS);
  const [filterStatus, setFilterStatus] = useState<'ALL' | ScopeStatus>('ALL');
  const [newTitle, setNewTitle] = useState('');
  const [newOrigin, setNewOrigin] = useState('');
  const [newSector, setNewSector] = useState<ContractAuditRecord['sector']>('Agro / Café / Cacao');
  const [notice, setNotice] = useState<string | null>(null);

  const filteredRecords = useMemo(() => {
    if (filterStatus === 'ALL') return records;
    return records.filter((r) => r.status === filterStatus);
  }, [records, filterStatus]);

  const counts = useMemo(() => {
    return {
      habilitados: records.filter((r) => r.status === 'HABILITADO_SAS').length,
      bloqueados: records.filter((r) => r.status === 'BLOQUEADO_SIN_CRUCE').length,
      cotizaciones: records.filter((r) => r.status === 'COTIZACION_AISLADA').length
    };
  }, [records]);

  const handleRegisterIsolation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const isAllowed = newSector === 'Software & Consultoría (CIIU 6201/7490)';
    const entry: ContractAuditRecord = {
      id: `aud-${Date.now()}`,
      code: isAllowed ? `CTR-SAS-${records.length + 1}` : `EXCL-${records.length + 1}`,
      title: newTitle.trim(),
      counterpartyOrOrigin: newOrigin.trim() || 'Tercero / Propuesta Externa',
      sector: newSector,
      status: isAllowed ? 'HABILITADO_SAS' : 'BLOQUEADO_SIN_CRUCE',
      financialRisk: isAllowed ? 'Nulo (Operación Real S.A.S.)' : 'Alto (Pérdida Millonaria Excluida)',
      auditNote: isAllowed
        ? 'Validado dentro del objeto social tecnológico de LuminaOfSol S.A.S.'
        : 'Bloqueado automáticamente: fuera de objeto social (sin maquetas, datos ni licencias INVIMA/Agro/Exportación).',
      isolationClause: isAllowed
        ? 'Contrato habilitado para facturación UBL 2.1 y registro en Libro Mayor.'
        : 'Cero cruce de datos con contabilidad, DIAN o patrimonio de la S.A.S.'
    };

    setRecords((prev) => [entry, ...prev]);
    setNewTitle('');
    setNewOrigin('');
    setNotice(
      isAllowed
        ? `Contrato "${entry.title}" validado dentro del alcance real S.A.S.`
        : `Propuesta "${entry.title}" aislada y bloqueada sin cruce de datos.`
    );
    setTimeout(() => setNotice(null), 4000);
  };

  const handleExportCertificate = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      entity: 'LuminaOfSol S.A.S. Unipersonal',
      nit: '1042422227-1',
      matricula: '0440-332709',
      titular: 'Dra. Jhoana Paola Cabana Herrera',
      authorizedScope: ['CIIU 6201 - Desarrollo de Sistemas Informáticos', 'CIIU 6202 - Consultoría Informática', 'CIIU 7490 - Actividades Técnicas y Científicas'],
      explicitExclusions: [
        'Propuestas agrícolas y exportación de café, cacao o cosechas (incluidas referencias de Veritrust)',
        'Alimentos, bebidas y tramitación o respaldo de licencias sanitarias INVIMA',
        'Respaldo financiero o custodia de exportaciones físicas de materiales sin maquetas ni datos verificados',
        'Operación activa RWA sin infraestructura física propia ni validación técnica'
      ],
      records
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `acta_exclusion_cruce_datos_luminaofsol_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Certificado de Exclusión y Cero Cruce de Datos descargado.');
    setTimeout(() => setNotice(null), 4000);
  };

  return (
    <section className="rounded-3xl bg-[#070B14] border border-slate-800 p-6 md:p-8 space-y-6 text-slate-100 shadow-2xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-400">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Revisión Contractual · Cero Cruce de Datos</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Alcance Real S.A.S. y Exclusión de Riesgos (Agro / INVIMA / Exportación de Material)
          </h2>
          <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
            Control preventivo para evitar cruce de datos con propuestas externas (como Veritrust en café, cacao o agro), trámites de comida o licencias <strong className="text-white">INVIMA</strong>, y respaldos millonarios en exportaciones físicas o módulos RWA sin maquetas ni datos reales.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCertificate}
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold rounded-xl transition-colors shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          Exportar Acta de Exclusión
        </button>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-[#0C1220] border border-emerald-500/30">
          <div className="text-xs font-mono text-emerald-400 mb-1">Contratos Habilitados (Tech/SaaS)</div>
          <div className="text-2xl font-bold text-white font-mono tabular-nums">{counts.habilitados}</div>
          <div className="text-[11px] text-slate-400 mt-1">CIIU 6201 / 6202 / 7490</div>
        </div>
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/40">
          <div className="text-xs font-mono text-red-300 mb-1">Sectores Bloqueados (Sin Cruce)</div>
          <div className="text-2xl font-bold text-red-400 font-mono tabular-nums">{counts.bloqueados}</div>
          <div className="text-[11px] text-red-200/80 mt-1">Cero Agro, Café/Cacao, INVIMA ni Carga Física</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#0C1220] border border-amber-500/30">
          <div className="text-xs font-mono text-amber-400 mb-1">Cotizaciones Aisladas</div>
          <div className="text-2xl font-bold text-white font-mono tabular-nums">{counts.cotizaciones}</div>
          <div className="text-[11px] text-slate-400 mt-1">Sin vínculo comercial ni registro DIAN</div>
        </div>
      </div>

      {/* Filter + Add Record */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 p-5 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase">
            <Plus className="w-4 h-4" />
            <span>Filtrar / Registrar Propuesta o Cotización</span>
          </div>

          <form onSubmit={handleRegisterIsolation} className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Nombre del Contrato o Propuesta</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ej. Cotización externa café o software ERP"
                className="w-full rounded-xl bg-[#070B14] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Contraparte / Origen</label>
              <input
                type="text"
                value={newOrigin}
                onChange={(e) => setNewOrigin(e.target.value)}
                placeholder="Ej. Veritrust / Proveedor externo"
                className="w-full rounded-xl bg-[#070B14] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Rama / Sector</label>
              <select
                value={newSector}
                onChange={(e) => setNewSector(e.target.value as ContractAuditRecord['sector'])}
                className="w-full rounded-xl bg-[#070B14] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Agro / Café / Cacao">Agro / Café / Cacao (Se Bloquea)</option>
                <option value="Alimentos & INVIMA">Alimentos &amp; Licencias INVIMA (Se Bloquea)</option>
                <option value="Exportación Material Físico / RWA Sin Maqueta">Exportación Material / RWA Sin Maqueta (Se Bloquea)</option>
                <option value="Software & Consultoría (CIIU 6201/7490)">Software &amp; Consultoría CIIU 6201/7490 (Habilitado)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
            >
              Evaluar y Aislar Contrato
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Filter className="w-3.5 h-3.5" />
              <span>Matriz de Revisión Contractual</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'ALL', label: 'Todos' },
                { id: 'BLOQUEADO_SIN_CRUCE', label: 'Bloqueados' },
                { id: 'COTIZACION_AISLADA', label: 'Cotizaciones Aisladas' },
                { id: 'HABILITADO_SAS', label: 'Habilitados S.A.S.' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilterStatus(btn.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                    filterStatus === btn.id
                      ? 'bg-slate-800 text-white border border-slate-600'
                      : 'text-slate-400 hover:text-white bg-white/5'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredRecords.map((rec) => {
              const isBlocked = rec.status === 'BLOQUEADO_SIN_CRUCE';
              const isAllowed = rec.status === 'HABILITADO_SAS';
              return (
                <div
                  key={rec.id}
                  className={`p-4 rounded-2xl border space-y-2 ${
                    isBlocked
                      ? 'bg-red-500/10 border-red-500/40'
                      : isAllowed
                      ? 'bg-emerald-500/5 border-emerald-500/30'
                      : 'bg-amber-500/5 border-amber-500/30'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-300">
                        {rec.code}
                      </span>
                      <span className="text-xs font-bold text-white">{rec.title}</span>
                    </div>
                    <span
                      className={`text-[11px] font-mono font-bold flex items-center gap-1 shrink-0 ${
                        isBlocked ? 'text-red-400' : isAllowed ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {isBlocked ? (
                        <Ban className="w-3.5 h-3.5" />
                      ) : isAllowed ? (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      ) : (
                        <FileWarning className="w-3.5 h-3.5" />
                      )}
                      {rec.status === 'BLOQUEADO_SIN_CRUCE'
                        ? 'BLOQUEADO · SIN CRUCE'
                        : rec.status === 'HABILITADO_SAS'
                        ? 'HABILITADO S.A.S.'
                        : 'COTIZACIÓN AISLADA'}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400">
                    Origen: <span className="text-slate-200">{rec.counterpartyOrOrigin}</span> · Sector:{' '}
                    <span className="text-slate-200">{rec.sector}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{rec.auditNote}</p>

                  <div className="text-[11px] font-mono text-slate-300 bg-black/30 px-3 py-2 rounded-xl border border-white/5 flex items-start gap-2">
                    <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{rec.isolationClause}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContractScopeExclusionAudit;
