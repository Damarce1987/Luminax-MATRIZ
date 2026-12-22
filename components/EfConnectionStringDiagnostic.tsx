import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Database,
  ShieldAlert,
  ShieldCheck,
  XCircle
} from 'lucide-react';
import {
  diagnoseEfConnectionString,
  type DiagnosticStatus
} from '../services/efConnectionDiagnostic';

const PRESET_EMPTY_ERROR = '   ';
const PRESET_EDMX =
  'metadata=res://*/Models.DianModel.csdl|res://*/Models.DianModel.ssdl|res://*/Models.DianModel.msl;provider=System.Data.SqlClient;provider connection string="Data Source=tcp:sql-server.internal,1433;Initial Catalog=DianHabilitacion;Integrated Security=True;Encrypt=True;"';
const PRESET_WEB_CONFIG = `<connectionStrings>
  <add name="DianDbContext"
       connectionString="Server=tcp:sql-server.internal,1433;Database=DianDb;Integrated Security=True;Encrypt=True;"
       providerName="System.Data.SqlClient" />
  <add name="TaxExtractReportDb"
       connectionString=""
       providerName="System.Data.SqlClient" />
</connectionStrings>`;

function statusTextClass(status: DiagnosticStatus): string {
  if (status === 'PASS') return 'text-emerald-400';
  if (status === 'WARN') return 'text-amber-300';
  return 'text-rose-400';
}

function statusBorderClass(status: DiagnosticStatus): string {
  if (status === 'PASS') return 'bg-emerald-500/5 border-emerald-500/25';
  if (status === 'WARN') return 'bg-amber-500/5 border-amber-500/25';
  return 'bg-rose-500/10 border-rose-500/35';
}

export const EfConnectionStringDiagnostic: React.FC = () => {
  const [connInput, setConnInput] = useState<string>('TaxExtractReportDb');
  const [webConfigInput, setWebConfigInput] = useState<string>(PRESET_WEB_CONFIG);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const report = useMemo(
    () => diagnoseEfConnectionString(connInput, webConfigInput),
    [connInput, webConfigInput]
  );

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="mt-6 bg-slate-900/70 border border-white/10 rounded-3xl p-6 space-y-5 relative z-10">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 pb-4 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold">
            <span className="text-emerald-400">[REAL / VERIFICADO · DIAGNÓSTICO LOCAL]</span>
            <span className="text-slate-400">· Procesamiento efímero en memoria (no guarda contraseñas)</span>
          </div>
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Database className="w-4 h-4 text-sky-400 shrink-0" />
            Diagnóstico Entity Framework (nameOrConnectionString)
          </h3>
          <p className="text-xs text-slate-400">
            Valida cadenas de conexión y bloques <code className="text-slate-200">&lt;connectionStrings&gt;</code> de <code className="text-slate-200">Web.config</code> para prevenir el error <code className="text-rose-300">System.ArgumentException: nameOrConnectionString</code> (como el fallo externo en DIAN/Gosocket).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setConnInput(PRESET_EMPTY_ERROR);
              setWebConfigInput('');
            }}
            className="px-2.5 py-1.5 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-200 text-[10px] font-mono font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer"
          >
            Probar Vacío (Error DIAN)
          </button>
          <button
            type="button"
            onClick={() => {
              setConnInput(PRESET_EDMX);
              setWebConfigInput('');
            }}
            className="px-2.5 py-1.5 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-200 text-[10px] font-mono font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer"
          >
            Probar EF6 EDMX
          </button>
          <button
            type="button"
            onClick={() => {
              setConnInput('TaxExtractReportDb');
              setWebConfigInput(PRESET_WEB_CONFIG);
            }}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-[10px] font-mono font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer"
          >
            Probar Web.config
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
            Valor de nameOrConnectionString (nombre o cadena)
          </label>
          <textarea
            value={connInput}
            onChange={(e) => setConnInput(e.target.value)}
            rows={3}
            placeholder='Ej: DefaultConnection, name=DianDbContext, o Server=...;Database=...;'
            className="w-full bg-slate-950 border border-white/10 rounded-2xl p-3 font-mono text-[11px] text-sky-200 focus:outline-none focus:border-sky-500/50 resize-y"
          />
          {report.hasPlaintextSecret && (
            <p className="text-[10px] font-mono text-amber-300 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>Contraseña detectada: se muestra redactada ([REDACTADO]) en todo el diagnóstico.</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
            Bloque &lt;connectionStrings&gt; de Web.config (opcional)
          </label>
          <textarea
            value={webConfigInput}
            onChange={(e) => setWebConfigInput(e.target.value)}
            rows={4}
            placeholder='<connectionStrings><add name="DefaultConnection" connectionString="..." providerName="System.Data.SqlClient" /></connectionStrings>'
            className="w-full bg-slate-950 border border-white/10 rounded-2xl p-3 font-mono text-[11px] text-emerald-200 focus:outline-none focus:border-emerald-500/40 resize-y"
          />
        </div>
      </div>

      {/* Overall Verdict */}
      <div className={`p-4 rounded-2xl border font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${statusBorderClass(report.overallStatus)}`}>
        <div className="flex items-start gap-2.5">
          {report.overallStatus === 'PASS' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : report.overallStatus === 'WARN' ? (
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <p className={`font-black uppercase text-[11px] ${statusTextClass(report.overallStatus)}`}>
              {report.wouldThrowArgumentException
                ? 'BLOQUEADO: Dispara ArgumentException en DbContext..ctor'
                : report.overallStatus === 'PASS'
                  ? 'Configuración estructural válida'
                  : report.overallStatus === 'WARN'
                    ? 'Advertencias de configuración detectadas'
                    : 'Error de configuración detectado'}
            </p>
            <p className="text-[11px] text-slate-300">{report.summaryMessage}</p>
          </div>
        </div>
        <span className="text-[10px] text-slate-400 shrink-0 tabular-nums">
          {report.checks.filter((c) => c.status === 'PASS').length}/{report.checks.length} OK
        </span>
      </div>

      {/* Check Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {report.checks.map((chk) => (
          <div key={chk.id} className={`p-3 rounded-xl border font-mono text-[10px] space-y-1 ${statusBorderClass(chk.status)}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-white">{chk.id} · {chk.label}</span>
              <span className={`font-black shrink-0 ${statusTextClass(chk.status)}`}>{chk.status}</span>
            </div>
            <p className="text-slate-300 break-words">{chk.detail}</p>
            {chk.remediation && <p className="text-slate-400">Acción: {chk.remediation}</p>}
          </div>
        ))}
      </div>

      {/* Parsed Web.config entries */}
      {report.webConfigEntries.length > 0 && (
        <div className="overflow-x-auto border border-white/10 rounded-2xl bg-slate-950/60 p-3">
          <table className="w-full text-left font-mono text-[10px]">
            <thead>
              <tr className="text-slate-400 border-b border-white/10 uppercase">
                <th className="py-1.5 pr-3">Nombre</th>
                <th className="py-1.5 px-2">Proveedor</th>
                <th className="py-1.5 px-2">Estado</th>
                <th className="py-1.5 pl-2">Vista redactada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {report.webConfigEntries.map((entry, idx) => (
                <tr key={`${entry.name}-${idx}`} className="text-slate-200">
                  <td className="py-2 pr-3 font-bold text-white">{entry.name}</td>
                  <td className="py-2 px-2 text-slate-300">{entry.providerName}</td>
                  <td className={`py-2 px-2 font-black ${statusTextClass(entry.entryStatus)}`}>
                    {entry.entryStatus}
                  </td>
                  <td className="py-2 pl-2 text-slate-400 break-all">{entry.redactedPreview}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Defensive C# Guard & Template */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="p-3 bg-slate-950 border border-white/10 rounded-2xl font-mono text-[10px] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sky-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Guardia preventiva C# (EF6 / Unity)
            </span>
            <button
              type="button"
              onClick={() => handleCopy(report.safeGuardSnippetCSharp, 'csharp')}
              className="text-sky-300 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedKey === 'csharp' ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
          <pre className="text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {report.safeGuardSnippetCSharp}
          </pre>
        </div>

        <div className="p-3 bg-slate-950 border border-white/10 rounded-2xl font-mono text-[10px] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-emerald-300">Plantilla Web.config sanitizada [PLANTILLA / SIMULADO]</span>
            <button
              type="button"
              onClick={() => handleCopy(report.safeWebConfigTemplate, 'webconfig')}
              className="text-emerald-300 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedKey === 'webconfig' ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
          <pre className="text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {report.safeWebConfigTemplate}
          </pre>
        </div>
      </div>

      <p className="text-[10px] font-mono text-slate-500">
        [PENDIENTE EXTERNO] Esta herramienta valida sintaxis y guardias de configuración localmente; no abre conexiones TCP/SQL ni modifica el servidor ASP.NET externo de DIAN/Gosocket.
      </p>
    </div>
  );
};

export default EfConnectionStringDiagnostic;
