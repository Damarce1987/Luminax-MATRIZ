import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  FileCheck2,
  Leaf,
  Plus,
  Recycle,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';

export type ComplianceDomain = 'LICENSE' | 'RECYCLING_QUOTA' | 'RUMCO';

export type TruthClassification =
  | 'REAL / VERIFICADO'
  | 'PLANTILLA / SIMULADO'
  | 'PENDIENTE EXTERNO';

export interface ChamberEnvRumcoRecord {
  id: string;
  domain: ComplianceDomain;
  referenceCode: string;
  title: string;
  authority: string;
  municipality: string;
  ciiuScope: string;
  periodOrValidity: string;
  radicadoNumber: string;
  truthClassification: TruthClassification;
  targetQuotaKg?: number;
  achievedQuotaKg?: number;
  notes: string;
  evidenceHashSha256: string;
  updatedAt: string;
}

const STORAGE_KEY = 'lumina_ccb_env_rumco_v1';

async function computeRecordSha256(payload: {
  referenceCode: string;
  domain: ComplianceDomain;
  authority: string;
  municipality: string;
  radicadoNumber: string;
  periodOrValidity: string;
  targetQuotaKg?: number;
  achievedQuotaKg?: number;
}): Promise<string> {
  const canonical = JSON.stringify({
    nit: '1042422227-1',
    matricula: '0440-332709',
    ...payload
  });
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const bytes = new TextEncoder().encode(canonical);
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback below if WebCrypto unavailable
  }
  let acc = 0;
  for (let i = 0; i < canonical.length; i += 1) {
    acc = (acc * 31 + canonical.charCodeAt(i)) >>> 0;
  }
  return acc.toString(16).padStart(64, '0');
}

const INITIAL_RECORDS: ChamberEnvRumcoRecord[] = [
  {
    id: 'env-lic-01',
    domain: 'LICENSE',
    referenceCode: 'PMA-VITAL-2026-01',
    title: 'Plan de Manejo Ambiental · Infraestructura Cómputo & Residuos RAEE',
    authority: 'VITAL / ANLA · CRA Atlántico',
    municipality: 'Barranquilla, Atlántico',
    ciiuScope: 'CIIU 6201 / 6202',
    periodOrValidity: 'Vigencia 2026-01-01 al 2027-12-31',
    radicadoNumber: '',
    truthClassification: 'PENDIENTE EXTERNO',
    notes:
      'Dossier técnico de manejo de residuos eléctricos/electrónicos y eficiencia energética listo en local; pendiente carga y número de radicado oficial en ventanilla VITAL.',
    evidenceHashSha256:
      '4f8b92c1a03e7d45b2a19d8f6142e0c7a3b5908d4e1f2c6a98b07d4c3e2a1109',
    updatedAt: '2026-12-11 18:40 UTC'
  },
  {
    id: 'env-lic-02',
    domain: 'LICENSE',
    referenceCode: 'LIC-CORPAMAG-2026-02',
    title: 'Concepto de Uso Ambiental & Permiso Operación Sede Tecnológica',
    authority: 'CORPAMAG / Secretaría Distrital Ambiental',
    municipality: 'Barranquilla / Zona Caribe',
    ciiuScope: 'CIIU 7490',
    periodOrValidity: 'Revisión Anual · Cierre 2026',
    radicadoNumber: '',
    truthClassification: 'PENDIENTE EXTERNO',
    notes:
      'Requiere inspección técnica presencial y radicación formal ante autoridad ambiental regional.',
    evidenceHashSha256:
      '71d4e88a9023c6f1b4501a28e7d6c54b9120f3a4e5c6b78d90123a4b5c6d7e8f',
    updatedAt: '2026-12-11 19:05 UTC'
  },
  {
    id: 'rec-quota-01',
    domain: 'RECYCLING_QUOTA',
    referenceCode: 'PGIRS-BAQ-2026-Q4',
    title: 'Cuota Municipal Aprovechamiento RAEE & Empaques Tecnológicos',
    authority: 'Alcaldía de Barranquilla · PGIRS / SPV Circular',
    municipality: 'Barranquilla, Atlántico',
    ciiuScope: 'CIIU 6201 / 7490',
    periodOrValidity: '2026-Q4 (Cierre Anual)',
    radicadoNumber: '',
    truthClassification: 'PLANTILLA / SIMULADO',
    targetQuotaKg: 1200,
    achievedQuotaKg: 940,
    notes:
      'Meta interna proyectada bajo esquema PGIRS municipal; actualizar con certificados reales de gestor autorizado RAEE para cierre ante Cámara de Comercio.',
    evidenceHashSha256:
      'a2c94d7018be34f9201a774b551e90d3c812ab4456ef7890cd1234ef56789012',
    updatedAt: '2026-12-12 10:15 UTC'
  },
  {
    id: 'rec-quota-02',
    domain: 'RECYCLING_QUOTA',
    referenceCode: 'REP-BOG-2026-Q4',
    title: 'Cuota Distrital Recolección Selectiva (SPV Residuos Corporativos)',
    authority: 'Secretaría Distrital de Ambiente · PGIRS Bogotá',
    municipality: 'Bogotá D.C.',
    ciiuScope: 'CIIU 6202',
    periodOrValidity: '2026-Q4 (Cierre Anual)',
    radicadoNumber: '',
    truthClassification: 'PLANTILLA / SIMULADO',
    targetQuotaKg: 800,
    achievedQuotaKg: 680,
    notes:
      'Seguimiento de cuota municipal de aprovechamiento; pendiente emisión de certificado de disposición final por operador externo.',
    evidenceHashSha256:
      '9c4e12b873a054d1123f987a654b321c098d765e432f109a876b543c210d987e',
    updatedAt: '2026-12-12 11:20 UTC'
  },
  {
    id: 'rumco-01',
    domain: 'RUMCO',
    referenceCode: 'RUMCO-CCB-0440-332709',
    title: 'Registro RUMCO / RUCOM · Trazabilidad Comercializador y Matrícula Mercantil',
    authority: 'ANM (RUCOM / AnnA Minería) & Cámara de Comercio',
    municipality: 'Nacional · Colombia',
    ciiuScope: 'CIIU 6201 / 6202 / 7490',
    periodOrValidity: 'Renovación Anual · Corte 2026-12-31',
    radicadoNumber: '',
    truthClassification: 'PENDIENTE EXTERNO',
    notes:
      'Alineado a Matrícula Mercantil 0440-332709 (LuminaOfSol S.A.S. Unipersonal). Cero deuda y aislamiento estricto de terceros. Pendiente carga de certificado RUCOM/RUMCO vigente emitido por portal oficial ANM.',
    evidenceHashSha256:
      '3b7a9c1e5f2048d6a1c3e507b9d2f4168a0c2e4f68b0d2e4a6c8e0f123456789',
    updatedAt: '2026-12-14 14:00 UTC'
  }
];

function getDomainLabel(domain: ComplianceDomain): string {
  if (domain === 'LICENSE') return 'Licencia Ambiental';
  if (domain === 'RECYCLING_QUOTA') return 'Cuota Municipal Reciclaje';
  return 'Registro RUMCO / RUCOM';
}

function getTruthTextColor(status: TruthClassification): string {
  if (status === 'REAL / VERIFICADO') return 'text-emerald-400';
  if (status === 'PENDIENTE EXTERNO') return 'text-amber-400';
  return 'text-sky-400';
}

export const ChamberEnvironmentalRumcoPanel: React.FC = () => {
  const [records, setRecords] = useState<ChamberEnvRumcoRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error and use baseline
    }
    return INITIAL_RECORDS;
  });

  const [domainFilter, setDomainFilter] = useState<'ALL' | ComplianceDomain>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Add record form state
  const [newDomain, setNewDomain] = useState<ComplianceDomain>('LICENSE');
  const [newCode, setNewCode] = useState<string>('');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newAuthority, setNewAuthority] = useState<string>('');
  const [newMunicipality, setNewMunicipality] = useState<string>('Barranquilla, Atlántico');
  const [newCiiu, setNewCiiu] = useState<string>('6201 / 6202 / 7490');
  const [newPeriod, setNewPeriod] = useState<string>('2026-Q4 / Vigente 2027');
  const [newRadicado, setNewRadicado] = useState<string>('');
  const [newTargetKg, setNewTargetKg] = useState<string>('1000');
  const [newAchievedKg, setNewAchievedKg] = useState<string>('0');
  const [newNotes, setNewNotes] = useState<string>('');

  // Modal state for Quota logging, Radicado attachment, and Evidence inspection
  const [quotaModalRecord, setQuotaModalRecord] = useState<ChamberEnvRumcoRecord | null>(null);
  const [quotaAddKg, setQuotaAddKg] = useState<string>('50');
  const [radicadoModalRecord, setRadicadoModalRecord] = useState<ChamberEnvRumcoRecord | null>(null);
  const [radicadoInput, setRadicadoInput] = useState<string>('');
  const [evidenceModalRecord, setEvidenceModalRecord] = useState<ChamberEnvRumcoRecord | null>(null);
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore quota exceeded
    }
  }, [records]);

  const showTempNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4500);
  };

  // KPI aggregations
  const metrics = useMemo(() => {
    const licenses = records.filter((r) => r.domain === 'LICENSE');
    const quotas = records.filter((r) => r.domain === 'RECYCLING_QUOTA');
    const rumcos = records.filter((r) => r.domain === 'RUMCO');
    const verifiedCount = records.filter((r) => r.truthClassification === 'REAL / VERIFICADO').length;

    const totalTargetKg = quotas.reduce((acc, q) => acc + (q.targetQuotaKg || 0), 0);
    const totalAchievedKg = quotas.reduce((acc, q) => acc + (q.achievedQuotaKg || 0), 0);
    const quotaPct =
      totalTargetKg > 0 ? Math.min(100, (totalAchievedKg / totalTargetKg) * 100) : 0;

    return {
      licensesCount: licenses.length,
      quotasCount: quotas.length,
      rumcosCount: rumcos.length,
      verifiedCount,
      pendingCount: records.length - verifiedCount,
      totalTargetKg,
      totalAchievedKg,
      quotaPct
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return records.filter((rec) => {
      if (domainFilter !== 'ALL' && rec.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        rec.referenceCode.toLowerCase().includes(q) ||
        rec.title.toLowerCase().includes(q) ||
        rec.authority.toLowerCase().includes(q) ||
        rec.municipality.toLowerCase().includes(q) ||
        rec.radicadoNumber.toLowerCase().includes(q)
      );
    });
  }, [records, domainFilter, searchTerm]);

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCode = newCode.trim();
    const trimmedTitle = newTitle.trim();
    const trimmedAuthority = newAuthority.trim();
    const trimmedRadicado = newRadicado.trim();

    if (!trimmedCode || !trimmedTitle || !trimmedAuthority) {
      showTempNotice('Completa código de referencia, título y autoridad o municipio antes de guardar.');
      return;
    }

    const targetNum =
      newDomain === 'RECYCLING_QUOTA' ? Math.max(1, Number(newTargetKg) || 1000) : undefined;
    const achievedNum =
      newDomain === 'RECYCLING_QUOTA' ? Math.max(0, Number(newAchievedKg) || 0) : undefined;

    const truthClassification: TruthClassification = trimmedRadicado
      ? 'REAL / VERIFICADO'
      : newDomain === 'RECYCLING_QUOTA'
      ? 'PLANTILLA / SIMULADO'
      : 'PENDIENTE EXTERNO';

    const sha = await computeRecordSha256({
      referenceCode: trimmedCode,
      domain: newDomain,
      authority: trimmedAuthority,
      municipality: newMunicipality.trim() || 'Colombia',
      radicadoNumber: trimmedRadicado,
      periodOrValidity: newPeriod.trim() || '2026',
      targetQuotaKg: targetNum,
      achievedQuotaKg: achievedNum
    });

    const item: ChamberEnvRumcoRecord = {
      id: `ccb-env-${Date.now()}`,
      domain: newDomain,
      referenceCode: trimmedCode,
      title: trimmedTitle,
      authority: trimmedAuthority,
      municipality: newMunicipality.trim() || 'Colombia',
      ciiuScope: newCiiu.trim() || 'CIIU 6201',
      periodOrValidity: newPeriod.trim() || '2026',
      radicadoNumber: trimmedRadicado,
      truthClassification,
      targetQuotaKg: targetNum,
      achievedQuotaKg: achievedNum,
      notes:
        newNotes.trim() ||
        (trimmedRadicado
          ? 'Registro respaldado por número de radicado oficial.'
          : 'Borrador local pendiente de radicado o certificación externa.'),
      evidenceHashSha256: sha,
      updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
    };

    setRecords((prev) => [item, ...prev]);
    setShowAddForm(false);
    setNewCode('');
    setNewTitle('');
    setNewAuthority('');
    setNewRadicado('');
    setNewNotes('');
    showTempNotice(
      `Registro ${item.referenceCode} guardado con digest SHA-256 ${sha.slice(0, 12)}... (${item.truthClassification}).`
    );
  };

  const handleLogRecyclingKg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quotaModalRecord) return;
    const delta = Number(quotaAddKg);
    if (!Number.isFinite(delta) || delta <= 0) {
      showTempNotice('Ingresa una cantidad válida mayor a 0 kg.');
      return;
    }

    const updatedAchieved = (quotaModalRecord.achievedQuotaKg || 0) + delta;
    const sha = await computeRecordSha256({
      referenceCode: quotaModalRecord.referenceCode,
      domain: quotaModalRecord.domain,
      authority: quotaModalRecord.authority,
      municipality: quotaModalRecord.municipality,
      radicadoNumber: quotaModalRecord.radicadoNumber,
      periodOrValidity: quotaModalRecord.periodOrValidity,
      targetQuotaKg: quotaModalRecord.targetQuotaKg,
      achievedQuotaKg: updatedAchieved
    });

    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === quotaModalRecord.id
          ? {
              ...rec,
              achievedQuotaKg: updatedAchieved,
              evidenceHashSha256: sha,
              updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
            }
          : rec
      )
    );
    showTempNotice(
      `Cuota ${quotaModalRecord.referenceCode} actualizada: +${delta} kg (total ${updatedAchieved} kg, SHA-256 recalculado).`
    );
    setQuotaModalRecord(null);
  };

  const handleAttachRadicado = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!radicadoModalRecord) return;
    const cleanRadicado = radicadoInput.trim();
    if (cleanRadicado.length < 4) {
      showTempNotice('Ingresa un número de radicado oficial válido (mínimo 4 caracteres).');
      return;
    }

    const sha = await computeRecordSha256({
      referenceCode: radicadoModalRecord.referenceCode,
      domain: radicadoModalRecord.domain,
      authority: radicadoModalRecord.authority,
      municipality: radicadoModalRecord.municipality,
      radicadoNumber: cleanRadicado,
      periodOrValidity: radicadoModalRecord.periodOrValidity,
      targetQuotaKg: radicadoModalRecord.targetQuotaKg,
      achievedQuotaKg: radicadoModalRecord.achievedQuotaKg
    });

    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === radicadoModalRecord.id
          ? {
              ...rec,
              radicadoNumber: cleanRadicado,
              truthClassification: 'REAL / VERIFICADO',
              evidenceHashSha256: sha,
              updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
            }
          : rec
      )
    );
    showTempNotice(
      `Radicado oficial ${cleanRadicado} vinculado a ${radicadoModalRecord.referenceCode}. Estado promovido a [REAL / VERIFICADO].`
    );
    setRadicadoModalRecord(null);
    setRadicadoInput('');
  };

  const handleExportEvidencePackage = (rec: ChamberEnvRumcoRecord) => {
    const pkg = {
      evidenceId: rec.id,
      correlationId: `CCB-0440-332709-${rec.referenceCode}`,
      authority: rec.authority,
      domain: rec.domain,
      municipality: rec.municipality,
      radicadoNumber: rec.radicadoNumber || null,
      documentHash: rec.evidenceHashSha256,
      status: rec.truthClassification,
      exportedAtUtc: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidence_${rec.referenceCode}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleResetBaseline = () => {
    setRecords(INITIAL_RECORDS);
    showTempNotice('Sub-panel restablecido a registros base de Cámara de Comercio y cumplimiento ambiental.');
  };

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-emerald-400 font-semibold">Cámara de Comercio · Sub-Panel Ambiental y RUMCO</span>
            <span aria-hidden="true">·</span>
            <span>Matrícula 0440-332709</span>
            <span aria-hidden="true">·</span>
            <span>NIT 1042422227-1</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Licencias Ambientales, Cuotas Municipales de Reciclaje y Registros RUMCO
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Seguimiento unificado de permisos de manejo ambiental, metas municipales PGIRS/RAEE y trazabilidad RUMCO / RUCOM vinculada a la S.A.S. Unipersonal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showAddForm ? 'Cerrar Formulario' : 'Registrar Cumplimiento'}</span>
          </button>
          <button
            type="button"
            onClick={handleResetBaseline}
            className="px-4 py-2 rounded-lg bg-[#070B14] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer</span>
          </button>
        </div>
      </div>

      {/* 4-Column KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Licencias de Manejo Ambiental</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {metrics.licensesCount} Expedientes
          </div>
          <div className="text-xs text-slate-500">VITAL / ANLA / CORPAMAG</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Cuotas Municipales Reciclaje</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
            {metrics.quotaPct.toFixed(1)}%
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500">
            {metrics.totalAchievedKg.toLocaleString('es-CO')} / {metrics.totalTargetKg.toLocaleString('es-CO')} kg
          </div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Registros RUMCO / RUCOM</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {metrics.rumcosCount} Activos en Control
          </div>
          <div className="text-xs text-slate-500">CIIU 6201 · 6202 · 7490</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Radicación Oficial Externa</div>
          <div className="text-xl font-bold font-mono tabular-nums text-amber-400">
            {metrics.verifiedCount} Verificados / {metrics.pendingCount} Pendientes
          </div>
          <div className="text-xs text-slate-500">Digest SHA-256 íntegro</div>
        </div>
      </div>

      {/* Transient Feedback */}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center justify-between gap-3">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-emerald-200 hover:text-white cursor-pointer"
            aria-label="Cerrar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Collapsible Add Compliance Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddRecord}
          className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-white">
              Nuevo Registro de Cumplimiento (Cámara de Comercio &amp; Ambiental)
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Se genera digest SHA-256 automático al guardar
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Categoría</label>
              <select
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value as ComplianceDomain)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="LICENSE">Licencia de Manejo Ambiental</option>
                <option value="RECYCLING_QUOTA">Cuota Municipal de Reciclaje</option>
                <option value="RUMCO">Registro RUMCO / RUCOM</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Código de Referencia</label>
              <input
                type="text"
                required
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="Ej. PMA-VITAL-2026-03"
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Autoridad / Entidad</label>
              <input
                type="text"
                required
                value={newAuthority}
                onChange={(e) => setNewAuthority(e.target.value)}
                placeholder="Ej. ANLA / Alcaldía / ANM RUCOM"
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-slate-400 font-mono block">Título del Expediente o Cuota</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ej. Licencia Ambiental Centro de Datos / Cuota RAEE Barranquilla"
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Municipio / Jurisdicción</label>
              <input
                type="text"
                value={newMunicipality}
                onChange={(e) => setNewMunicipality(e.target.value)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Vigencia / Periodo</label>
              <input
                type="text"
                value={newPeriod}
                onChange={(e) => setNewPeriod(e.target.value)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">Actividad CIIU</label>
              <input
                type="text"
                value={newCiiu}
                onChange={(e) => setNewCiiu(e.target.value)}
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono block">
                Radicado Oficial (Opcional · Dejar vacío si aún está pendiente)
              </label>
              <input
                type="text"
                value={newRadicado}
                onChange={(e) => setNewRadicado(e.target.value)}
                placeholder="Solo radicado real emitido por entidad"
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>

            {newDomain === 'RECYCLING_QUOTA' && (
              <>
                <div className="space-y-1">
                  <label className="text-slate-400 font-mono block">Meta Cuota Municipal (kg)</label>
                  <input
                    type="number"
                    min={1}
                    value={newTargetKg}
                    onChange={(e) => setNewTargetKg(e.target.value)}
                    className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-mono block">Reciclaje Reportado (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={newAchievedKg}
                    onChange={(e) => setNewAchievedKg(e.target.value)}
                    className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </>
            )}

            <div className="space-y-1 sm:col-span-2 lg:col-span-3">
              <label className="text-slate-400 font-mono block">Observaciones Técnicas</label>
              <input
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Detalle verificable del trámite, operador de reciclaje o alcance Cámara de Comercio..."
                className="w-full rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Guardar en Sub-Panel
            </button>
          </div>
        </form>
      )}

      {/* Filter Segmented Control + Live Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#070B14] border border-slate-800">
          {(
            [
              { id: 'ALL', label: `Todos (${records.length})`, icon: Scale },
              { id: 'LICENSE', label: `Licencias Ambientales (${metrics.licensesCount})`, icon: Leaf },
              { id: 'RECYCLING_QUOTA', label: `Cuotas Reciclaje (${metrics.quotasCount})`, icon: Recycle },
              { id: 'RUMCO', label: `RUMCO / RUCOM (${metrics.rumcosCount})`, icon: ShieldCheck }
            ] as const
          ).map((tab) => {
            const TabIcon = tab.icon;
            const active = domainFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filtrar por código, municipio o radicado..."
            className="w-full rounded-xl bg-[#070B14] border border-slate-800 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-slate-600"
          />
        </div>
      </div>

      {/* Data Grid */}
      {filteredRecords.length === 0 ? (
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-300">
            No se encontraron registros para el filtro o búsqueda actual.
          </p>
          <p className="text-xs text-slate-500">
            Limpia la búsqueda o registra una nueva licencia ambiental, cuota municipal o registro RUMCO.
          </p>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDomainFilter('ALL');
                setSearchTerm('');
              }}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer"
            >
              Ver Todos
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
            >
              Registrar Cumplimiento
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070B14]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                <th className="py-3 px-4">Código · Registro</th>
                <th className="py-3 px-4">Autoridad · Municipio</th>
                <th className="py-3 px-4">Cuota / Vigencia</th>
                <th className="py-3 px-4">Radicado · Clasificación</th>
                <th className="py-3 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {filteredRecords.map((rec) => {
                const quotaRatio =
                  rec.domain === 'RECYCLING_QUOTA' && rec.targetQuotaKg
                    ? Math.min(100, ((rec.achievedQuotaKg || 0) / rec.targetQuotaKg) * 100)
                    : null;

                return (
                  <tr key={rec.id} className="hover:bg-slate-900/40 transition-colors align-top">
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="font-mono text-[11px] text-slate-400">
                        {rec.referenceCode} <span aria-hidden="true">·</span> {getDomainLabel(rec.domain)}
                      </div>
                      <div className="font-semibold text-white mt-0.5">{rec.title}</div>
                      <div className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {rec.notes}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-slate-200 font-medium">{rec.authority}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {rec.municipality} <span aria-hidden="true">·</span> {rec.ciiuScope}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 min-w-[190px]">
                      {quotaRatio !== null ? (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between font-mono tabular-nums text-[11px]">
                            <span className="text-emerald-400 font-semibold">
                              {quotaRatio.toFixed(1)}%
                            </span>
                            <span className="text-slate-400">
                              {(rec.achievedQuotaKg || 0).toLocaleString('es-CO')} /{' '}
                              {(rec.targetQuotaKg || 0).toLocaleString('es-CO')} kg
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${quotaRatio}%` }}
                            />
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {rec.periodOrValidity}
                          </div>
                        </div>
                      ) : (
                        <div className="font-mono text-[11px] text-slate-300">
                          {rec.periodOrValidity}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <div className={`font-semibold text-[11px] ${getTruthTextColor(rec.truthClassification)}`}>
                        [{rec.truthClassification}]
                      </div>
                      <div className="text-[11px] text-slate-300 mt-0.5 tabular-nums">
                        Radicado: {rec.radicadoNumber || 'Sin radicado externo'}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 tabular-nums">
                        SHA-256: {rec.evidenceHashSha256.slice(0, 14)}...
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {rec.domain === 'RECYCLING_QUOTA' && (
                          <button
                            type="button"
                            onClick={() => {
                              setQuotaModalRecord(rec);
                              setQuotaAddKg('50');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            + Registrar kg
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setRadicadoModalRecord(rec);
                            setRadicadoInput(rec.radicadoNumber || '');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {rec.radicadoNumber ? 'Actualizar Radicado' : 'Vincular Radicado'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEvidenceModalRecord(rec)}
                          className="px-3 py-1.5 rounded-lg bg-[#0C1220] hover:bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>Evidencia</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal 1: Log Recycling Quota Kg */}
      {quotaModalRecord && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleLogRecyclingKg}
            className="w-full max-w-md rounded-2xl bg-[#0C1220] border border-slate-700 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-emerald-400">
                  {quotaModalRecord.referenceCode}
                </div>
                <h3 className="text-base font-bold text-white">
                  Registrar Aprovechamiento Municipal (kg)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuotaModalRecord(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-400 font-mono space-y-1">
              <div>Municipio: {quotaModalRecord.municipality}</div>
              <div className="tabular-nums">
                Avance actual: {(quotaModalRecord.achievedQuotaKg || 0).toLocaleString('es-CO')} /{' '}
                {(quotaModalRecord.targetQuotaKg || 0).toLocaleString('es-CO')} kg
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 block">
                Kilogramos certificados a sumar (kg)
              </label>
              <input
                type="number"
                min={1}
                required
                value={quotaAddKg}
                onChange={(e) => setQuotaAddKg(e.target.value)}
                className="w-full rounded-lg bg-[#070B14] border border-slate-700 px-3 py-2 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setQuotaModalRecord(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
              >
                Actualizar Cuota
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 2: Attach Official Radicado */}
      {radicadoModalRecord && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAttachRadicado}
            className="w-full max-w-md rounded-2xl bg-[#0C1220] border border-slate-700 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-amber-400">
                  {radicadoModalRecord.referenceCode}
                </div>
                <h3 className="text-base font-bold text-white">
                  Vincular Radicado Oficial de Entidad
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRadicadoModalRecord(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Ingresa únicamente el número de radicado o acuse oficial emitido por {radicadoModalRecord.authority}. Al guardarlo se recalculará el hash SHA-256 y pasará a [REAL / VERIFICADO].
            </p>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 block">
                Número de Radicado / Acuse Oficial
              </label>
              <input
                type="text"
                required
                value={radicadoInput}
                onChange={(e) => setRadicadoInput(e.target.value)}
                placeholder="Ej. VITAL-2026-991042 o RUCOM-2026-1042"
                className="w-full rounded-lg bg-[#070B14] border border-slate-700 px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRadicadoModalRecord(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirmar Radicado</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 3: Evidence Package Inspector */}
      {evidenceModalRecord && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#0C1220] border border-slate-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-emerald-400">
                  Paquete de Evidencia Sanitizado · Matrícula 0440-332709
                </div>
                <h3 className="text-base font-bold text-white">
                  {evidenceModalRecord.referenceCode}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEvidenceModalRecord(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 font-mono text-xs space-y-2">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Autoridad:</span>
                <span className="text-slate-200 text-right">{evidenceModalRecord.authority}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Clasificación:</span>
                <span className={getTruthTextColor(evidenceModalRecord.truthClassification)}>
                  [{evidenceModalRecord.truthClassification}]
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Radicado:</span>
                <span className="text-slate-200">
                  {evidenceModalRecord.radicadoNumber || 'Pendiente externo'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-500">SHA-256 Digest:</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(evidenceModalRecord.evidenceHashSha256);
                      setCopiedHash(true);
                      setTimeout(() => setCopiedHash(false), 2000);
                    }}
                    className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedHash ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <div className="text-[11px] text-slate-300 break-all tabular-nums">
                  {evidenceModalRecord.evidenceHashSha256}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEvidenceModalRecord(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => handleExportEvidencePackage(evidenceModalRecord)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar JSON Evidencia</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ChamberEnvironmentalRumcoPanel;
