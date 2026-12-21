import React, { useState } from 'react';
import {
  Anchor,
  Cpu,
  ShieldCheck,
  Lock,
  Zap,
  FileCode2,
  Network,
  Receipt,
  KeyRound,
  CheckCircle2,
  Rocket,
  Scale,
  EyeOff,
  Server
} from 'lucide-react';

type PriorityTrack = 'dnda_pi' | 'lead_gen' | 'parallel';
type AccountingProvider = 'Siigo Nube' | 'Alegra Contable';

export const LuminaBarranquillaNodeHub: React.FC = () => {
  // Interactive state for Immediate Action Plan (3 steps)
  const [connectivityAudited, setConnectivityAudited] = useState<boolean>(false);
  const [latencyMs, setLatencyMs] = useState<string>('11.4 ms');

  const [accountingProvider, setAccountingProvider] = useState<AccountingProvider>('Siigo Nube');
  const [fiscalSynced, setFiscalSynced] = useState<boolean>(false);

  const [physicalSecurityVerified, setPhysicalSecurityVerified] = useState<boolean>(false);

  // Interactive state for Priority Deployment Decision (DNDA IP vs Lead Gen Automation)
  const [selectedTrack, setSelectedTrack] = useState<PriorityTrack>('dnda_pi');
  const [dndaFiled, setDndaFiled] = useState<boolean>(false);
  const [leadGenDeployed, setLeadGenDeployed] = useState<boolean>(false);

  const handleRunConnectivityAudit = () => {
    setConnectivityAudited(true);
    setLatencyMs('9.8 ms');
  };

  const handleSyncFiscal = () => {
    setFiscalSynced(true);
  };

  const handleVerifyPhysicalSecurity = () => {
    setPhysicalSecurityVerified(true);
  };

  const handleExecutePriorityTrack = () => {
    if (selectedTrack === 'dnda_pi') {
      setDndaFiled(true);
    } else if (selectedTrack === 'lead_gen') {
      setLeadGenDeployed(true);
    } else {
      setDndaFiled(true);
      setLeadGenDeployed(true);
    }
  };

  const completedActionsCount =
    (connectivityAudited ? 1 : 0) +
    (fiscalSynced ? 1 : 0) +
    (physicalSecurityVerified ? 1 : 0);

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <Anchor className="w-4 h-4 shrink-0" />
            <span>Nodo Barranquilla · Zona Franca Digital &amp; Cables Submarinos</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Estrategia Operacional: &ldquo;Eje de Resiliencia&rdquo; &amp; Prudencia Estratégica
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Punto de anclaje logístico en el Gran Caribe para{' '}
            <span className="text-slate-200 font-medium">LuminaOfSol S.A.S. (NIT 1042422227-1)</span>.
            Edge Computing para pruebas Paleo-Tech, custodia cifrada Ley 1581 y cumplimiento DIAN automatizado.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
          <span className="text-slate-400">TITULARIDAD UNIPERSONAL</span>
          <span className="text-white font-semibold">Dr. Jhoana Paola Cabana Herrera</span>
          <span className="text-emerald-400">
            Acciones Inmediatas: {completedActionsCount}/3 Verificadas
          </span>
        </div>
      </div>

      {/* 4-Column Telemetry Strip (Tabular Numerals, Zero Pills) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Latencia Cable Submarino</div>
          <div className="text-xl font-bold font-mono tabular-nums text-cyan-400">{latencyMs}</div>
          <div className="text-xs text-slate-500">Dual ISP · Hyperledger / Nexus</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Respaldo Energético</div>
          <div className="text-xl font-bold font-mono tabular-nums text-amber-400">99.98%</div>
          <div className="text-xs text-slate-500">UPS Industrial + Solar Bio-Antenas</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Custodia Ley 1581 (TEE)</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">AES-256-GCM</div>
          <div className="text-xs text-slate-500">On-Site Encrypted · Zero-Plaintext</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Perfil Institucional</div>
          <div className="text-xl font-bold font-mono text-indigo-400">Bajo Perfil</div>
          <div className="text-xs text-slate-500">DIAN Local · SaaS LLC Delaware</div>
        </div>
      </div>

      {/* Section 1: 3 Pillars of Operation ("Eje de Resiliencia") */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
            01 · Estrategia de Operación: &ldquo;Eje de Resiliencia&rdquo; (3 Pilares)
          </h3>
          <span className="text-xs font-mono text-slate-500">Gran Caribe · Edge &amp; Cloud</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>PILAR 01 · INFRAESTRUCTURA HÍBRIDA</span>
            </div>
            <h4 className="text-base font-semibold text-white">On-Premise Edge &amp; Cloud</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Núcleo de procesamiento en AWS/Azure combinado con centro{' '}
              <span className="text-slate-200">Edge Computing</span> en Barranquilla para pruebas
              Paleo-Tech, minimizando la latencia en mediciones de bio-antenas y acelerando el despliegue.
            </p>
          </div>

          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
              <Receipt className="w-4 h-4 shrink-0" />
              <span>PILAR 02 · CUMPLIMIENTO &ldquo;INVISIBLE&rdquo;</span>
            </div>
            <h4 className="text-base font-semibold text-white">DIAN Local + LLC Delaware</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Facturación Electrónica DIAN automatizada en segundo plano para la operación local,
              mientras el músculo comercial SaaS escala mediante la LLC en Delaware, separando el
              flujo operativo del crecimiento patrimonial.
            </p>
          </div>

          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-semibold">
              <Lock className="w-4 h-4 shrink-0" />
              <span>PILAR 03 · ARQUITECTURA DE DATOS</span>
            </div>
            <h4 className="text-base font-semibold text-white">Ley 1581 &amp; Enclaves TEE</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Custodia cifrada on-site en Barranquilla bajo estricto cumplimiento de la{' '}
              <span className="text-slate-200">Ley 1581 (Habeas Data)</span>. Los datos sensibles
              de HealthShield se procesan en TEE sin visibilidad en plano para administradores.
            </p>
          </div>
        </div>
      </div>

      {/* Section 2: Environment Management & Strategic Prudence */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
            02 · Gestión del Entorno y &ldquo;Prudencia Estratégica&rdquo; (Aislamiento de Riesgo)
          </h3>
          <span className="text-xs font-mono text-slate-500">Continuidad &amp; Blindaje</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-semibold">
              <Zap className="w-4 h-4 shrink-0" />
              <span>ESTABILIDAD ENERGÉTICA</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Redundancia eléctrica mediante <span className="text-slate-200">UPS de grado industrial</span>{' '}
              y respaldo solar dedicado para proteger los sensores de las bio-antenas ante
              fluctuaciones de la red regional.
            </p>
          </div>

          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono font-semibold">
              <Scale className="w-4 h-4 shrink-0" />
              <span>BLINDAJE LEGAL (FOUNDER RISK &amp; PI)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Manual de Funciones:</strong> Procesos estandarizados
              en repositorio seguro para eliminar dependencia unipersonal.{' '}
              <strong className="text-slate-200">Registro DNDA:</strong> Algoritmos de matrices de
              semiconductores Paleo-Tech registrados como código fuente.
            </p>
          </div>

          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold">
              <EyeOff className="w-4 h-4 shrink-0" />
              <span>NETWORKING CON &ldquo;BAJO PERFIL&rdquo;</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Operación de alta eficiencia técnica y cero exposición mediática. La transparencia
              fiscal con la DIAN y el cumplimiento regulatorio actúan como llave de acceso
              institucional sin fricciones.
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Immediate Action Plan (3 Interactive Controls) */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
          03 · Plan de Acción Inmediato (Nodo Barranquilla)
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Action 1: Connectivity Audit */}
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400 flex items-center gap-1.5">
                  <Network className="w-4 h-4" />
                  1. AUDITORÍA DE CONECTIVIDAD
                </span>
                <span className={connectivityAudited ? 'text-emerald-400' : 'text-slate-500'}>
                  {connectivityAudited ? 'VERIFICADO' : 'PENDIENTE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Verifica redundancia en ISP local y latencia hacia el Sovereign Asset Nexus
                (Blockchain / Hyperledger).
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunConnectivityAudit}
              className={`w-full py-2.5 px-4 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                connectivityAudited
                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                  : 'bg-cyan-600 hover:bg-cyan-500 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {connectivityAudited
                ? `Redundancia ISP Activa (${latencyMs})`
                : 'Ejecutar Auditoría de Conectividad'}
            </button>
          </div>

          {/* Action 2: Fiscal Sync */}
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 flex items-center gap-1.5">
                  <Server className="w-4 h-4" />
                  2. SINCRONIZACIÓN FISCAL
                </span>
                <span className={fiscalSynced ? 'text-emerald-400' : 'text-slate-500'}>
                  {fiscalSynced ? 'ENLAZADO' : 'PENDIENTE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automatiza la facturación electrónica DIAN en segundo plano mediante conector
                contable certificado.
              </p>
              <select
                aria-label="Proveedor Contable DIAN"
                value={accountingProvider}
                onChange={(e) => {
                  setAccountingProvider(e.target.value as AccountingProvider);
                  setFiscalSynced(false);
                }}
                className="w-full mt-1 rounded-lg bg-[#0C1220] border border-slate-700 px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Siigo Nube">Siigo Nube (Facturación DIAN)</option>
                <option value="Alegra Contable">Alegra Contable (Facturación DIAN)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleSyncFiscal}
              className={`w-full py-2.5 px-4 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                fiscalSynced
                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {fiscalSynced
                ? `DIAN Automatizada vía ${accountingProvider}`
                : `Sincronizar ${accountingProvider}`}
            </button>
          </div>

          {/* Action 3: Physical & Logical Security */}
          <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-indigo-400 flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4" />
                  3. SEGURIDAD FÍSICA Y LÓGICA
                </span>
                <span className={physicalSecurityVerified ? 'text-emerald-400' : 'text-slate-500'}>
                  {physicalSecurityVerified ? 'BLINDADO' : 'PENDIENTE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Protocolos de acceso físico a estaciones Edge, cifrado E2E del equipo y prueba de
                respaldo UPS + Solar.
              </p>
            </div>

            <button
              type="button"
              onClick={handleVerifyPhysicalSecurity}
              className={`w-full py-2.5 px-4 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                physicalSecurityVerified
                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {physicalSecurityVerified
                ? 'Acceso Físico, E2E y UPS Verificados'
                : 'Activar Protocolo Físico y Lógico'}
            </button>
          </div>
        </div>
      </div>

      {/* Section 4: Strategic Launch Decision (DNDA IP Shield vs Lead Gen Automation) */}
      <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
              04 · Plataforma de Lanzamiento · Decisión de Prioridad Operativa
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Despliegue de Automatización Lead Gen vs. Blindaje de Propiedad Intelectual (DNDA)
            </h3>
          </div>
          <div className="text-xs font-mono text-slate-400">
            Sede Barranquilla · Control Soberano
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setSelectedTrack('dnda_pi')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedTrack === 'dnda_pi'
                ? 'bg-indigo-500/10 border-indigo-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold">
              <FileCode2 className="w-4 h-4" />
              <span>OPCIÓN A · BLINDAJE PI (DNDA)</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Priorizar Registro DNDA (Paleo-Tech)
            </div>
            <div className="text-xs text-slate-400">
              Empaqueta y registra algoritmos de matrices de semiconductores como código fuente.
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTrack('lead_gen')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedTrack === 'lead_gen'
                ? 'bg-cyan-500/10 border-cyan-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold">
              <Rocket className="w-4 h-4" />
              <span>OPCIÓN B · AUTOMATIZACIÓN LEAD GEN</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Desplegar Captación de Clientes
            </div>
            <div className="text-xs text-slate-400">
              Activa el motor de prospección High-Ticket desde Barranquilla hacia la LLC Delaware.
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTrack('parallel')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedTrack === 'parallel'
                ? 'bg-emerald-500/10 border-emerald-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>OPCIÓN C · EJECUCIÓN EN PARALELO</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Blindaje DNDA + Lead Gen Simultáneo
            </div>
            <div className="text-xs text-slate-400">
              Radica el código fuente Paleo-Tech y activa la automatización comercial sin esperas.
            </div>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className={dndaFiled ? 'text-emerald-400' : 'text-slate-400'}>
              • Registro PI DNDA: {dndaFiled ? 'RADICADO (SHA-384 VERIFICADO)' : 'LISTO PARA RADICAR'}
            </span>
            <span className={leadGenDeployed ? 'text-emerald-400' : 'text-slate-400'}>
              • Motor Lead Gen Barranquilla: {leadGenDeployed ? 'DESPLEGADO EN VIVO' : 'EN ESPERA'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleExecutePriorityTrack}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
          >
            {selectedTrack === 'dnda_pi' && 'Ejecutar Blindaje PI ante DNDA'}
            {selectedTrack === 'lead_gen' && 'Desplegar Automatización Lead Gen'}
            {selectedTrack === 'parallel' && 'Ejecutar Blindaje DNDA + Lead Gen'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default LuminaBarranquillaNodeHub;
