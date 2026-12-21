import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  ShieldAlert,
  FileWarning,
  Terminal,
  Play,
  Download,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Lock,
  Layers,
  FileText,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  Wifi,
  FolderSearch
} from 'lucide-react';
import {
  validateRegistroDeterminista,
  runCanaryIsolationSuite,
  generateCierreJornadaMarkdown,
  VALIDATOR_PRESETS,
  INITIAL_QUARANTINE_LOG,
  INITIAL_CHECKLIST_11,
  LOCAL_TO_CLOUD_GATE_6,
  ENTITY_BOTTLENECK_AUDIT,
  ACTIVE_RULE_VERSION,
  VALIDATOR_SCHEMA_VERSION,
  type DeterministicValidationResult,
  type QuarantineEntry,
  type CanaryTestResult,
  type ChecklistItem
} from '../services/deterministicValidatorService';

type AuditSubTab = 'validator' | 'quarantine' | 'governance' | 'live-scan';

interface RealModuleEntry {
  name: string;
  relativePath: string;
  sizeBytes: number;
  lines: number;
  wiredInErp: boolean;
  status: 'ACTIVO_LIMPIO' | 'ACTIVO_CON_PLANTILLAS' | 'LEGADO_BIOLLM_SIMULADO' | 'HUERFANO_SIN_ENLACE';
  flags: string[];
}

interface RealModulesScanResponse {
  success: boolean;
  scannedAtUtc: string;
  summary: {
    totalScanned: number;
    activosLimpios: number;
    activosConPlantillas: number;
    legadoBiollmDepurar: number;
    huerfanosSinEnlace: number;
  };
  modules: RealModuleEntry[];
}

interface RealEntityProbeResponse {
  success: boolean;
  checkedAtUtc: string;
  canOfficiallyFileDianNow: boolean;
  envFlags: Record<string, boolean | string>;
  dependencyFlags: Record<string, boolean>;
  networkProbes: Array<{
    url: string;
    reachable: boolean;
    httpStatus: number | null;
    latencyMs: number;
    detail: string;
  }>;
  blockers: string[];
}

const FOLDER_STRUCTURE = [
  { path: '00_sandbox/', role: 'Pruebas y datos testigo (Canarios). Bloqueado para prod.' },
  { path: '01_raw_ingesta/', role: 'Entradas crudas inmutables antes de normalizar.' },
  { path: '02_procesado_nlp/borradores_revision/', role: 'Salidas IA/NLP en estado patron_no_validado.' },
  { path: '03_dominios_tecnicos/', role: 'Metales, materias primas, reciclaje, geofísica, yacimientos.' },
  { path: '04_salidas_operativas/', role: 'Solo registros verificado_tecnico en prod con soporte.' },
  { path: '99_archivo_y_auditoria/', role: 'Cuarentena (log_rechazos.jsonl), snapshots y cierres.' }
];

export const DeterministicValidatorAuditHub: React.FC = () => {
  const [subTab, setSubTab] = useState<AuditSubTab>('validator');

  // Tab 1: Validador Determinista
  const [selectedPresetId, setSelectedPresetId] = useState<string>(VALIDATOR_PRESETS[3].id);
  const [jsonInput, setJsonInput] = useState<string>(() =>
    JSON.stringify(VALIDATOR_PRESETS[3].payload, null, 2)
  );
  const [parseError, setParseError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<DeterministicValidationResult>(() =>
    validateRegistroDeterminista(VALIDATOR_PRESETS[3].payload, 3)
  );

  // Tab 2: Cuarentena y Pruebas Testigo
  const [quarantineLog, setQuarantineLog] = useState<QuarantineEntry[]>(INITIAL_QUARANTINE_LOG);
  const [canaryResults, setCanaryResults] = useState<CanaryTestResult[]>(() =>
    runCanaryIsolationSuite()
  );
  const [lastCanaryRunUtc, setLastCanaryRunUtc] = useState<string>(() => new Date().toISOString());

  // Tab 3: Checklist 11 Puntos, Gate 6/6 & Cierre de Jornada
  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST_11);
  const [cloudGateChecks, setCloudGateChecks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true
  });
  const [responsableCierre, setResponsableCierre] = useState<string>(
    'Dra. Jhoana Paola Cabana Herrera'
  );
  const [observacionesCierre, setObservacionesCierre] = useState<string>(
    'Auditoría de validadores internos y externos completada. Cero mezcla entre IA/NLP, sandbox y facturación DIAN UBL 2.1 / PUC.'
  );

  // Tab 4: Escáner Real en Tiempo Real de Módulos & Sonda DIAN
  const [liveScan, setLiveScan] = useState<RealModulesScanResponse | null>(null);
  const [entityProbe, setEntityProbe] = useState<RealEntityProbeResponse | null>(null);
  const [isScanningLive, setIsScanningLive] = useState(false);
  const [isProbingNetwork, setIsProbingNetwork] = useState(false);
  const [liveScanError, setLiveScanError] = useState<string | null>(null);
  const [moduleFilter, setModuleFilter] = useState<
    'ALL' | 'LEGADO_BIOLLM_SIMULADO' | 'ACTIVO_CON_PLANTILLAS' | 'ACTIVO_LIMPIO' | 'HUERFANO_SIN_ENLACE'
  >('ALL');
  const [moduleSearch, setModuleSearch] = useState('');

  const runLiveModuleScan = async (withDianProbe = false) => {
    setIsScanningLive(true);
    if (withDianProbe) setIsProbingNetwork(true);
    setLiveScanError(null);
    try {
      const [scanRes, probeRes] = await Promise.all([
        fetch('/api/audit/real-modules-scan'),
        fetch(`/api/audit/real-entity-probe${withDianProbe ? '?probe=true' : ''}`)
      ]);
      if (!scanRes.ok || !probeRes.ok) {
        throw new Error(`HTTP ${scanRes.status}/${probeRes.status}`);
      }
      const [scanData, probeData] = await Promise.all([scanRes.json(), probeRes.json()]);
      setLiveScan(scanData);
      setEntityProbe(probeData);
    } catch (err: unknown) {
      setLiveScanError(err instanceof Error ? err.message : 'Error consultando auditoría real en servidor');
    } finally {
      setIsScanningLive(false);
      setIsProbingNetwork(false);
    }
  };

  const filteredLiveModules = useMemo(() => {
    if (!liveScan) return [];
    return liveScan.modules.filter((m) => {
      const matchesStatus = moduleFilter === 'ALL' || m.status === moduleFilter;
      const q = moduleSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        m.relativePath.toLowerCase().includes(q) ||
        m.flags.some((f) => f.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [liveScan, moduleFilter, moduleSearch]);

  const handleDownloadDepurationJson = () => {
    if (!liveScan) return;
    const payload = {
      generatedAtUtc: new Date().toISOString(),
      entityProbe,
      modulesScan: liveScan
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `depuracion_real_modulos_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleLoadPreset = (presetId: string) => {
    const preset = VALIDATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setSelectedPresetId(presetId);
    setJsonInput(JSON.stringify(preset.payload, null, 2));
    setParseError(null);
    setValidationResult(validateRegistroDeterminista(preset.payload, quarantineLog.length + 1));
  };

  const handleRunValidation = (appendQuarantineIfRejected: boolean) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setParseError(null);
      const res = validateRegistroDeterminista(parsed, quarantineLog.length + 1);
      setValidationResult(res);

      if (appendQuarantineIfRejected && res.cuarentena) {
        setQuarantineLog((prev) => {
          const alreadyLogged = prev.some(
            (item) =>
              item.record_id === res.cuarentena!.record_id &&
              item.codigo_rechazo === res.cuarentena!.codigo_rechazo &&
              item.estado_resolucion !== 'resuelto_reprocesado'
          );
          if (alreadyLogged) return prev;
          return [res.cuarentena!, ...prev];
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error de sintaxis JSON';
      setParseError(`JSON inválido: ${msg}`);
    }
  };

  const handleRunCanaries = () => {
    setCanaryResults(runCanaryIsolationSuite());
    setLastCanaryRunUtc(new Date().toISOString());
  };

  const handleReprocessFromQuarantine = (entry: QuarantineEntry) => {
    const template = {
      record_id: `${entry.record_id}-REINGESTA`,
      entorno: entry.entorno_detectado === 'sandbox' ? 'staging' : entry.entorno_detectado,
      dominio: entry.dominio_detectado,
      origen: entry.origen,
      fecha_utc: new Date().toISOString(),
      version_regla: ACTIVE_RULE_VERSION,
      estado_validacion: 'borrador_revision',
      alcance: `Re-ingesta limpia tras cuarentena ${entry.quarantine_id}`,
      fuente_generacion: 'reproceso_manual_con_soporte',
      trazabilidad: {
        id_lote_o_muestra: 'CORREGIR_ID_LOTE',
        ubicacion_o_canal: 'CORREGIR_CANAL',
        unidad: '',
        soporte_tecnico: '',
        historial_pasos: ['cuarentena_previa', 'reingesta_limpia']
      },
      contenido: {
        quarantine_origen: entry.quarantine_id,
        nota: 'Completar unidad y soporte_tecnico reales antes de validar; nunca inventar valores.'
      }
    };
    setSelectedPresetId('');
    setJsonInput(JSON.stringify(template, null, 2));
    setParseError(null);
    setValidationResult(validateRegistroDeterminista(template, quarantineLog.length + 1));
    setSubTab('validator');
  };

  const handleMarkQuarantineResolved = (quarantineId: string) => {
    setQuarantineLog((prev) =>
      prev.map((q) =>
        q.quarantine_id === quarantineId ? { ...q, estado_resolucion: 'resuelto_reprocesado' } : q
      )
    );
  };

  const handleDownloadJsonl = () => {
    const content = quarantineLog.map((q) => JSON.stringify(q)).join('\n');
    const blob = new Blob([content], { type: 'application/x-ndjson;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `log_rechazos_${new Date().toISOString().split('T')[0]}.jsonl`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const cierreMarkdown = useMemo(
    () =>
      generateCierreJornadaMarkdown({
        responsable: responsableCierre,
        checklist,
        quarantineLog,
        canaryResults,
        observaciones: observacionesCierre
      }),
    [responsableCierre, checklist, quarantineLog, canaryResults, observacionesCierre]
  );

  const handleDownloadCierre = () => {
    const blob = new Blob([cierreMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cierre_jornada_${new Date().toISOString().split('T')[0]}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const stats = useMemo(() => {
    const canaryPassed = canaryResults.filter((c) => c.paso_aislamiento).length;
    const checklistDone = checklist.filter((c) => c.completado).length;
    const gatePassed = Object.values(cloudGateChecks).filter(Boolean).length;
    const activeQuarantine = quarantineLog.filter(
      (q) => q.estado_resolucion !== 'resuelto_reprocesado'
    ).length;
    return { canaryPassed, checklistDone, gatePassed, activeQuarantine };
  }, [canaryResults, checklist, cloudGateChecks, quarantineLog]);

  return (
    <div className="space-y-6">
      {/* Encabezado Soberano del Motor Determinista */}
      <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 shadow-xl">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-400">
              {VALIDATOR_SCHEMA_VERSION} · Regla {ACTIVE_RULE_VERSION} · Regla Cero Autollenado
            </div>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
              Auditoría de Modelos IA, Validadores & Control Determinista
            </h3>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Evita cruces confusos entre validadores internos, externos y modelos de IA. Toda
              extracción IA/NLP queda confinada como <code className="text-amber-300">patron_no_validado</code>{' '}
              y ningún registro sin soporte técnico o unidad real puede ingresar a{' '}
              <code className="text-emerald-300">04_salidas_operativas/</code> ni al Libro PUC / DIAN.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/assets/aistudio/Plan_Operativo_y_Marco_de_Expansi_n___Lumina_7c695f71.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Abrir Plan Operativo (PDF)</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Barra de métricas deterministas (sin pills estáticas) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-5 border-t border-slate-800/80">
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Aislamiento Canary</div>
            <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
              {stats.canaryPassed} / {canaryResults.length} sin fugas
            </div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Cuarentena Activa</div>
            <div className="text-lg font-bold text-amber-400 font-mono mt-0.5">
              {stats.activeQuarantine} registros retenidos
            </div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Checklist Base</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">
              {stats.checklistDone} / {checklist.length} controles
            </div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Puerta Local → Nube</div>
            <div
              className={`text-lg font-bold font-mono mt-0.5 ${
                stats.gatePassed === 6 ? 'text-cyan-400' : 'text-rose-400'
              }`}
            >
              {stats.gatePassed} / 6 requisitos
            </div>
          </div>
        </div>

        {/* Selector de pestañas internas */}
        <div className="flex flex-wrap gap-2 mt-6 bg-black/40 p-1.5 rounded-2xl border border-slate-800 w-fit">
          {[
            { id: 'validator', label: '1. Validador Determinista (JSON)', icon: Terminal },
            { id: 'quarantine', label: '2. Cuarentena & Pruebas Testigo', icon: ShieldAlert },
            { id: 'governance', label: '3. IA vs Técnico · 11 Puntos & Cierre', icon: Layers },
            { id: 'live-scan', label: '4. Depuración Real & Sonda DIAN', icon: FolderSearch }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setSubTab(tab.id as AuditSubTab);
                  if (tab.id === 'live-scan' && !liveScan) {
                    runLiveModuleScan(false);
                  }
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: VALIDADOR DETERMINISTA */}
      {subTab === 'validator' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Columna izquierda: Casos de prueba + Editor JSON */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white">
                  Inspección Determinista de Registro (`registro-estandar.v1`)
                </h4>
                <p className="text-xs text-slate-400">
                  Carga un caso del Plan Operativo o edita el JSON para verificar rechazo o promoción.
                </p>
              </div>
            </div>

            {/* Presets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VALIDATOR_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleLoadPreset(preset.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800/90 border-cyan-500/50 text-white'
                        : 'bg-black/30 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                      {preset.categoria}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate">{preset.nombre}</div>
                  </button>
                );
              })}
            </div>

            {/* Editor JSON */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Payload de Entrada (Validación estricta sin autollenado)
              </label>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                spellCheck={false}
                rows={15}
                className="w-full rounded-2xl bg-[#060911] border border-slate-800 focus:border-cyan-500/60 focus:outline-none p-4 font-mono text-xs text-slate-200 leading-relaxed"
              />
              {parseError && (
                <div className="mt-2 text-xs text-rose-400 font-mono">{parseError}</div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleRunValidation(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Ejecutar Validación Determinista</span>
              </button>
              <button
                onClick={() => handleRunValidation(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition-colors cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Validar y Registrar Rechazo en Cuarentena</span>
              </button>
            </div>
          </div>

          {/* Columna derecha: Veredicto Determinista + Arquitectura de Carpetas */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className={`rounded-3xl border p-6 space-y-4 ${
                validationResult.aprobado_prod
                  ? 'bg-emerald-950/20 border-emerald-500/40'
                  : 'bg-rose-950/20 border-rose-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Veredicto Determinista
                  </div>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {validationResult.aprobado_prod
                      ? 'APROBADO PARA SALIDA OPERATIVA'
                      : 'BLOQUEADO / RETENIDO SIN AUTORELLENO'}
                  </h4>
                </div>
                {validationResult.aprobado_prod ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
                ) : (
                  <Lock className="w-7 h-7 text-rose-400 shrink-0" />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-black/40 border border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    Estado Resultante
                  </div>
                  <div className="font-mono font-bold text-white mt-1">
                    {validationResult.estado_resultante}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    Carpeta Destino
                  </div>
                  <div className="font-mono font-bold text-cyan-300 mt-1 break-all">
                    {validationResult.carpeta_destino}
                  </div>
                </div>
              </div>

              {validationResult.codigo_rechazo && (
                <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-1">
                  <div className="text-[11px] font-mono font-bold text-rose-300">
                    Código: {validationResult.codigo_rechazo}
                  </div>
                  <div className="text-xs text-rose-100/90">{validationResult.detalle}</div>
                  {validationResult.campos_afectados.length > 0 && (
                    <div className="text-[11px] font-mono text-rose-300/80 pt-1">
                      Campos afectados: {validationResult.campos_afectados.join(', ')}
                    </div>
                  )}
                </div>
              )}

              {!validationResult.codigo_rechazo && (
                <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800 text-xs text-slate-200">
                  {validationResult.detalle}
                </div>
              )}

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  Trazabilidad de Reglas Evaluadas
                </div>
                <ul className="space-y-1">
                  {validationResult.reglas_aplicadas.map((regla, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span>{regla}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {validationResult.advertencias.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
                  {validationResult.advertencias.join(' ')}
                </div>
              )}
            </div>

            {/* Arquitectura Oficial de Carpetas */}
            <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-5 space-y-3">
              <div className="text-xs font-bold text-white">
                Arquitectura de Aislamiento por Carpetas
              </div>
              <div className="space-y-2">
                {FOLDER_STRUCTURE.map((f) => (
                  <div
                    key={f.path}
                    className={`p-2.5 rounded-xl border text-xs ${
                      validationResult.carpeta_destino === f.path
                        ? 'bg-cyan-950/30 border-cyan-500/50 text-white'
                        : 'bg-black/30 border-slate-800/80 text-slate-400'
                    }`}
                  >
                    <div className="font-mono font-bold text-cyan-300">{f.path}</div>
                    <div className="text-[11px] mt-0.5">{f.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: CUARENTENA & PRUEBAS TESTIGO */}
      {subTab === 'quarantine' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Pruebas Testigo (Canarios) */}
          <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white">
                  Pruebas Testigo (Canarios) & Control de Cero Filtración
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ejecuta una batería determinista reiniciando el contexto entre corridas para
                  comprobar que sandbox, IA/NLP y datos externos no contaminan producción ni DIAN/PUC.
                </p>
              </div>
              <button
                onClick={handleRunCanaries}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ejecutar Pruebas Canario (Reset Contexto)</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-slate-500">
              Última corrida verificada (UTC): {lastCanaryRunUtc}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {canaryResults.map((c) => (
                <div
                  key={c.id}
                  className={`p-4 rounded-2xl border space-y-2 ${
                    c.paso_aislamiento
                      ? 'bg-emerald-950/15 border-emerald-500/30'
                      : 'bg-rose-950/20 border-rose-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-300">{c.id}</span>
                    {c.paso_aislamiento ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> AISLADO OK
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-rose-400">
                        <XCircle className="w-3.5 h-3.5" /> FALLO FUGA
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-white">{c.nombre}</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{c.descripcion}</p>
                  <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-300 break-words">
                    Obtenido: {c.resultado_obtenido}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registro de Cuarentena */}
          <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white">
                  Registro de Cuarentena (`99_archivo_y_auditoria/cuarentena/log_rechazos.jsonl`)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Regla operativa: un registro en cuarentena nunca se edita en el lugar como salida
                  válida; se corrige en copia limpia y se reingesta desde el validador.
                </p>
              </div>
              <button
                onClick={handleDownloadJsonl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Exportar log_rechazos.jsonl</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                    <th className="py-3 pr-4">ID Cuarentena</th>
                    <th className="py-3 pr-4">Record ID</th>
                    <th className="py-3 pr-4">Entorno · Dominio</th>
                    <th className="py-3 pr-4">Código Rechazo</th>
                    <th className="py-3 pr-4">Estado</th>
                    <th className="py-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {quarantineLog.map((q) => (
                    <tr key={q.quarantine_id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 pr-4 font-mono text-cyan-300 whitespace-nowrap">
                        {q.quarantine_id}
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-white whitespace-nowrap">
                        {q.record_id}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-300">
                        <span className="font-mono">{q.entorno_detectado}</span> ·{' '}
                        <span className="font-mono">{q.dominio_detectado}</span>
                        <div className="text-[11px] text-slate-500 mt-0.5">{q.detalle}</div>
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-rose-300 whitespace-nowrap">
                        {q.codigo_rechazo}
                        <div className="text-[10px] text-slate-500">
                          {q.campos_afectados.join(', ')}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-mono whitespace-nowrap">
                        <span
                          className={
                            q.estado_resolucion === 'resuelto_reprocesado'
                              ? 'text-emerald-400'
                              : 'text-amber-300'
                          }
                        >
                          {q.estado_resolucion}
                        </span>
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleReprocessFromQuarantine(q)}
                          className="px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-[11px] font-semibold cursor-pointer"
                        >
                          Re-ingestar Copia
                        </button>
                        {q.estado_resolucion !== 'resuelto_reprocesado' && (
                          <button
                            onClick={() => handleMarkQuarantineResolved(q.quarantine_id)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer"
                          >
                            Marcar Reprocesado
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 3: SEPARACIÓN IA/NLP VS TÉCNICO, 11 PUNTOS, GATE 6/6 & CIERRE */}
      {subTab === 'governance' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Comparativa IA/NLP vs Validación Técnica */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#0C1220] border border-amber-500/30 p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-mono uppercase">
                <FileWarning className="w-4 h-4" />
                <span>Capa IA / NLP (Máximo: patron_no_validado)</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Alcance Permitido para Modelos de Lenguaje y Chatbots
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>• Extraer términos, fechas o candidatos desde texto libre o PDFs.</li>
                <li>• Clasificar borradores en categorías preliminares y agrupar recurrencias.</li>
                <li>• Proponer consultas o explicaciones contables/DIAN para revisión humana.</li>
                <li className="text-rose-300 font-semibold">
                  • PROHIBIDO: Declarar validez técnica, inventar unidades faltantes, aprobar lotes
                  o inyectar asientos directos en DIAN UBL 2.1 / Libro Mayor PUC.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#0C1220] border border-emerald-500/30 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-mono uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Validadores Deterministas (verificado_tecnico)</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Reglas Duras por Dominio & Operación Real S.A.S.
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  • <strong className="text-white">Metales / Materias Primas:</strong> Exige{' '}
                  <code>id_lote_o_muestra</code>, unidad explícita (<code>wt%</code>,{' '}
                  <code>ppm</code>) y certificado de laboratorio.
                </li>
                <li>
                  • <strong className="text-white">Reciclaje:</strong> Exige balance determinista{' '}
                  <code>masa_entrada === recuperada + merma</code> y calibración de báscula.
                </li>
                <li>
                  • <strong className="text-white">Geofísica / Yacimientos:</strong> Exige estación/canal,
                  unidad física (<code>Ohm*m</code>) y corrección de ruido.
                </li>
                <li>
                  • <strong className="text-white">LuminaOfSol S.A.S. (DIAN/PUC):</strong> Solo
                  acepta registros <code>prod</code> bajo CIIU <code>6201 / 6202 / 7490</code> con
                  CUFE/soporte real.
                </li>
              </ul>
            </div>
          </div>

          {/* Auditoría Real de Llegada a Entidades y Cuellos de Botella */}
          <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
            <div>
              <h4 className="text-base font-bold text-white">
                Auditoría de Llegada Real a Entidades &amp; Cuellos de Botella
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Diagnóstico estricto del estado actual del código: separa qué es real verificable,
                qué es plantilla local y qué requiere firma o radicado externo.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ENTITY_BOTTLENECK_AUDIT.map((item) => {
                const badgeColor =
                  item.etiqueta === 'REAL / VERIFICADO'
                    ? 'text-emerald-400'
                    : item.etiqueta === 'PLANTILLA / SIMULADO'
                      ? 'text-amber-300'
                      : 'text-rose-300';
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-black/30 border border-slate-800 space-y-2 text-xs"
                  >
                    <div className={`text-[11px] font-mono font-bold ${badgeColor}`}>
                      [{item.etiqueta}]
                    </div>
                    <div className="font-bold text-white">{item.entidad}</div>
                    <div className="text-slate-300 leading-relaxed">{item.estadoActual}</div>
                    <div className="text-[11px] text-rose-200/90">
                      <strong>Cuello de botella:</strong> {item.cuelloBotella}
                    </div>
                    <div className="text-[11px] text-cyan-300/90">
                      <strong>Siguiente paso real:</strong> {item.siguientePasoReal}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Checklist de 11 Puntos + Puerta Local -> Nube 6/6 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
              <div>
                <h4 className="text-base font-bold text-white">
                  Lista de Verificación Operativa (11 Puntos en 5 Categorías)
                </h4>
                <p className="text-xs text-slate-400">
                  Auditoría interactiva de aislamiento, sincronía local/nube, seguridad y trazabilidad.
                </p>
              </div>
              <div className="space-y-2.5">
                {checklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-xl bg-black/30 border border-slate-800 hover:border-slate-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={item.completado}
                      onChange={() =>
                        setChecklist((prev) =>
                          prev.map((c) =>
                            c.id === item.id ? { ...c, completado: !c.completado } : c
                          )
                        )
                      }
                      className="mt-0.5 accent-cyan-500"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono uppercase text-cyan-400">
                        #{item.id} · {item.categoria}
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">{item.titulo}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.descripcion}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Puerta Local -> Nube */}
              <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Puerta de Salida Local → Nube (6 de 6 Obligatorios)
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Si falta cualquier condición, la promoción a nube permanece bloqueada.
                  </p>
                </div>
                <div className="space-y-2">
                  {LOCAL_TO_CLOUD_GATE_6.map((gate) => (
                    <label
                      key={gate.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-black/30 border border-slate-800 text-xs text-slate-200 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={!!cloudGateChecks[gate.id]}
                        onChange={() =>
                          setCloudGateChecks((prev) => ({ ...prev, [gate.id]: !prev[gate.id] }))
                        }
                        className="accent-emerald-500"
                      />
                      <span>{gate.label}</span>
                    </label>
                  ))}
                </div>
                <div
                  className={`p-3 rounded-xl border text-xs font-mono font-bold ${
                    stats.gatePassed === 6
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {stats.gatePassed === 6
                    ? 'PUERTA HABILITADA (6/6): Sincronía Local ↔ Nube autorizada.'
                    : `PROMOCIÓN BLOQUEADA (${stats.gatePassed}/6): Corrige los requisitos pendientes antes de subir a nube.`}
                </div>
              </div>

              {/* Generador de Cierre de Jornada */}
              <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Cierre de Jornada (`99_archivo_y_auditoria/cierres_jornada/`)
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Genera el acta diaria auditable con rechazos, pruebas testigo y estado del sistema.
                  </p>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Responsable del Cierre
                    </label>
                    <input
                      type="text"
                      value={responsableCierre}
                      onChange={(e) => setResponsableCierre(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-slate-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Observaciones de Auditoría
                    </label>
                    <textarea
                      rows={3}
                      value={observacionesCierre}
                      onChange={(e) => setObservacionesCierre(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-slate-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50"
                    />
                  </div>
                  <pre className="p-3 rounded-xl bg-black/50 border border-slate-800 text-[10px] font-mono text-slate-300 max-h-40 overflow-y-auto whitespace-pre-wrap">
                    {cierreMarkdown}
                  </pre>
                  <button
                    onClick={handleDownloadCierre}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar Acta de Cierre (.md)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 4: DEPURACIÓN REAL DE MÓDULOS EN DISCO & SONDA DIAN EN TIEMPO REAL */}
      {subTab === 'live-scan' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Barra de control en tiempo real */}
          <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white">
                  Escáner Real del Repositorio &amp; Sonda HTTPS hacia Entidades (Sin Simulación)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Inspecciona en tiempo real todos los archivos en disco (`components/`, `services/`, `src/`),
                  detecta módulos heredados `BioLLM / 432 Hz / Quantum / Simulado` y prueba la conectividad
                  HTTPS real desde este servidor hacia DIAN (`vpfe-hab` / `vpfe`).
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={isScanningLive}
                  onClick={() => runLiveModuleScan(false)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isScanningLive ? 'animate-spin' : ''}`} />
                  <span>{isScanningLive ? 'Escaneando disco...' : 'Escanear Módulos en Tiempo Real'}</span>
                </button>
                <button
                  type="button"
                  disabled={isScanningLive}
                  onClick={() => runLiveModuleScan(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Wifi className={`w-3.5 h-3.5 ${isProbingNetwork ? 'animate-pulse' : ''}`} />
                  <span>{isProbingNetwork ? 'Probando DIAN HTTPS...' : 'Probar Conexión HTTPS Real a DIAN'}</span>
                </button>
                {liveScan && (
                  <button
                    type="button"
                    onClick={handleDownloadDepurationJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Exportar Auditoría JSON</span>
                  </button>
                )}
              </div>
            </div>

            {liveScanError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 font-mono">
                Error en escaneo real: {liveScanError}
              </div>
            )}

            {/* Resultado de Sonda DIAN & Credenciales Reales */}
            {entityProbe && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
                <div className="lg:col-span-6 p-4 rounded-2xl bg-black/40 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold text-white">
                      Estado Real de Variables de Entorno &amp; Firma DIAN
                    </div>
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        entityProbe.canOfficiallyFileDianNow ? 'text-emerald-400' : 'text-rose-300'
                      }`}
                    >
                      {entityProbe.canOfficiallyFileDianNow
                        ? 'LISTO PARA FIRMA .P12'
                        : 'BLOQUEADO SIN FIRMA .P12'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    {Object.entries(entityProbe.envFlags).map(([k, v]) => (
                      <div key={k} className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 flex justify-between gap-2">
                        <span className="text-slate-400 truncate">{k}</span>
                        <span className={v === true ? 'text-emerald-400 font-bold' : v === false ? 'text-rose-300' : 'text-amber-300'}>
                          {typeof v === 'boolean' ? (v ? 'SI' : 'NO') : String(v)}
                        </span>
                      </div>
                    ))}
                  </div>
                  {entityProbe.blockers.length > 0 && (
                    <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1">
                      <div className="text-[11px] font-mono font-bold text-rose-300">
                        Cuellos de Botella Reales Detectados:
                      </div>
                      {entityProbe.blockers.map((b, idx) => (
                        <div key={idx} className="text-xs text-rose-100/90">
                          • {b}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 p-4 rounded-2xl bg-black/40 border border-slate-800 space-y-3">
                  <div className="text-xs font-bold text-white">
                    Sonda de Red HTTPS Real hacia WebServices DIAN
                  </div>
                  {entityProbe.networkProbes.length === 0 ? (
                    <div className="text-xs text-slate-400 leading-relaxed">
                      Presiona <strong className="text-emerald-300">Probar Conexión HTTPS Real a DIAN</strong> para
                      ejecutar una petición real desde Node.js hacia <code>vpfe-hab.dian.gov.co</code> y{' '}
                      <code>vpfe.dian.gov.co</code> y medir su latencia y respuesta HTTP reales.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {entityProbe.networkProbes.map((p) => (
                        <div
                          key={p.url}
                          className={`p-3 rounded-xl border text-xs ${
                            p.reachable
                              ? 'bg-emerald-950/20 border-emerald-500/30'
                              : 'bg-rose-950/20 border-rose-500/30'
                          }`}
                        >
                          <div className="font-mono text-[11px] text-cyan-300 break-all">{p.url}</div>
                          <div className="flex items-center justify-between mt-1">
                            <span className={p.reachable ? 'text-emerald-400 font-bold' : 'text-rose-300 font-bold'}>
                              {p.detail}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">{p.latencyMs} ms</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="text-[11px] font-mono text-slate-500">
                    Verificado (UTC): {entityProbe.checkedAtUtc}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Inventario Real Depurado de Módulos en Disco */}
          {liveScan && (
            <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Archivos Reales</div>
                  <div className="text-xl font-black text-white font-mono">{liveScan.summary.totalScanned}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Activos Limpios</div>
                  <div className="text-xl font-black text-emerald-400 font-mono">{liveScan.summary.activosLimpios}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Activos c/ Plantillas</div>
                  <div className="text-xl font-black text-amber-300 font-mono">{liveScan.summary.activosConPlantillas}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Legado BioLLM/Mock</div>
                  <div className="text-xl font-black text-rose-400 font-mono">{liveScan.summary.legadoBiollmDepurar}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Huérfanos</div>
                  <div className="text-xl font-black text-slate-300 font-mono">{liveScan.summary.huerfanosSinEnlace}</div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'ALL', label: 'Todos' },
                      { id: 'LEGADO_BIOLLM_SIMULADO', label: 'Depurar BioLLM / Mock' },
                      { id: 'ACTIVO_CON_PLANTILLAS', label: 'Activos c/ Plantillas' },
                      { id: 'ACTIVO_LIMPIO', label: 'Activos Limpios' },
                      { id: 'HUERFANO_SIN_ENLACE', label: 'Huérfanos' }
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setModuleFilter(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                        moduleFilter === f.id
                          ? 'bg-cyan-600 text-white'
                          : 'bg-black/40 border border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={moduleSearch}
                  onChange={(e) => setModuleSearch(e.target.value)}
                  placeholder="Filtrar archivo o bandera (ej. BioLLM, DIAN)..."
                  className="rounded-xl bg-black/40 border border-slate-800 px-3.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50 w-full md:w-72"
                />
              </div>

              <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-[#0C1220]">
                    <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
                      <th className="py-2.5 pr-4">Archivo Real</th>
                      <th className="py-2.5 pr-4">Enlazado ERP</th>
                      <th className="py-2.5 pr-4">Clasificación</th>
                      <th className="py-2.5 pr-4">Hallazgos en Código</th>
                      <th className="py-2.5 text-right">Líneas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredLiveModules.map((m) => (
                      <tr key={m.relativePath} className="hover:bg-white/[0.02]">
                        <td className="py-2.5 pr-4 font-mono text-white">{m.relativePath}</td>
                        <td className="py-2.5 pr-4 font-mono">
                          <span className={m.wiredInErp ? 'text-emerald-400' : 'text-slate-500'}>
                            {m.wiredInErp ? 'SI' : 'NO'}
                          </span>
                        </td>
                        <td className="py-2.5 pr-4 font-mono">
                          <span
                            className={
                              m.status === 'ACTIVO_LIMPIO'
                                ? 'text-emerald-400'
                                : m.status === 'ACTIVO_CON_PLANTILLAS'
                                  ? 'text-amber-300'
                                  : m.status === 'LEGADO_BIOLLM_SIMULADO'
                                    ? 'text-rose-400'
                                    : 'text-slate-400'
                            }
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-[11px] text-slate-300">
                          {m.flags.length > 0 ? m.flags.join(' · ') : 'Limpio'}
                        </td>
                        <td className="py-2.5 text-right font-mono text-slate-400">{m.lines}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default DeterministicValidatorAuditHub;
