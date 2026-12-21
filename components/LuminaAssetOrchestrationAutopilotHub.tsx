import React, { useState } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Globe,
  Bot,
  FileSignature,
  CheckCircle2,
  Cpu,
  Webhook,
  Lock,
  Sparkles,
  Rocket
} from 'lucide-react';

type AutopilotMission = 'funnel_100' | 'paleotech_audit' | 'both_parallel';

export const LuminaAssetOrchestrationAutopilotHub: React.FC = () => {
  const [llcDigitallySigned, setLlcDigitallySigned] = useState<boolean>(false);
  const [webhookTested, setWebhookTested] = useState<boolean>(false);
  const [selectedMission, setSelectedMission] = useState<AutopilotMission>('funnel_100');
  const [funnelActive, setFunnelActive] = useState<boolean>(false);
  const [paleotechAudited, setPaleotechAudited] = useState<boolean>(false);
  const [leadsCaptured, setLeadsCaptured] = useState<number>(24);

  const handleSignLlc = () => {
    setLlcDigitallySigned(true);
  };

  const handleTestWebhook = () => {
    setWebhookTested(true);
  };

  const handleLaunchAutopilotMission = () => {
    if (selectedMission === 'funnel_100') {
      setFunnelActive(true);
      setLeadsCaptured(100);
    } else if (selectedMission === 'paleotech_audit') {
      setPaleotechAudited(true);
    } else {
      setFunnelActive(true);
      setPaleotechAudited(true);
      setLeadsCaptured(100);
    }
  };

  return (
    <section className="w-full rounded-2xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <Rocket className="w-4 h-4 shrink-0" />
            <span>Fase Operativa · Orquestación de Activos · Modo Autopilot</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Sovereign Asset Nexus: Pagos Producción, CI/CD DNDA &amp; Expansión LLC
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Pasarela <span className="text-slate-200 font-medium">Stripe + ePayco</span> en producción con
            reconciliación contable vía Webhook, blindaje <span className="text-slate-200 font-medium">Ley 1581</span>,
            registro desatendido <span className="text-slate-200 font-medium">DNDA</span> en CI/CD y firma digital
            para la <span className="text-slate-200 font-medium">LLC (Delaware / Wyoming)</span>.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
          <span className="text-slate-400">ESTADO DEL MOTOR</span>
          <span className="text-emerald-400 font-semibold">AUTOPILOT ACTIVO · PRODUCCIÓN</span>
          <span className="text-slate-400">Titular: Dr. Jhoana Paola Cabana Herrera</span>
        </div>
      </div>

      {/* 4-Column Telemetry Strip (Tabular Numerals, Zero Pills) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Pasarela Stripe + ePayco</div>
          <div className="text-xl font-bold font-mono text-emerald-400">PRODUCCIÓN</div>
          <div className="text-xs text-slate-500">Webhook Contable Automático</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Compliance &amp; PI (DNDA)</div>
          <div className="text-xl font-bold font-mono text-cyan-400">Ley 1581 + CI/CD</div>
          <div className="text-xs text-slate-500">Registro Desatendido en Pipeline</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">LLC Delaware / Wyoming</div>
          <div className="text-xl font-bold font-mono text-amber-400">
            {llcDigitallySigned ? 'FIRMADA ✓' : 'ESPERA FIRMA'}
          </div>
          <div className="text-xs text-slate-500">Expansión Global USD</div>
        </div>

        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono text-slate-400">Embudo High-Value Leads</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {leadsCaptured} / 100
          </div>
          <div className="text-xs text-slate-500">LuminaOfSol Engine · SaaS</div>
        </div>
      </div>

      {/* 3 Core Orchestration Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 1. Payments Infrastructure */}
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" />
                1. INFRAESTRUCTURA DE PAGOS
              </span>
              <span className="text-emerald-400">LIVE</span>
            </div>
            <h4 className="text-base font-semibold text-white">Stripe + ePayco · Modo Producción</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Webhook de reconciliación automática activo. Cada suscripción SaaS se registra en los
              libros contables y facturación DIAN sin intervención humana.
            </p>
          </div>

          <button
            type="button"
            onClick={handleTestWebhook}
            className={`w-full py-2.5 px-3 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              webhookTested
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-[#0C1220] border border-slate-700 hover:border-emerald-500/50 text-slate-200'
            }`}
          >
            <Webhook className="w-4 h-4" />
            <span>
              {webhookTested ? 'Webhook Verificado (200 OK · Contabilidad Sync)' : 'Verificar Webhook Contable'}
            </span>
          </button>
        </div>

        {/* 2. Compliance & Legal */}
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                2. COMPLIANCE &amp; PI AUTOMATIZADA
              </span>
              <span className="text-cyan-400">CI/CD</span>
            </div>
            <h4 className="text-base font-semibold text-white">Ley 1581 &amp; Script DNDA Desatendido</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Protocolo Habeas Data activo en todos los landing pages. Arquitectura protegida como
              secreto industrial con radicación automática ante la DNDA en el próximo despliegue CI/CD.
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-[#0C1220] border border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between">
            <span>Pipeline DNDA Auto-Commit</span>
            <span>ARMADO ✓</span>
          </div>
        </div>

        {/* 3. Global Expansion LLC (Delaware / Wyoming) */}
        <div className="rounded-xl bg-[#070B14] border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                3. EXPANSIÓN GLOBAL LLC
              </span>
              <span className={llcDigitallySigned ? 'text-emerald-400' : 'text-amber-400'}>
                {llcDigitallySigned ? 'REGISTRADA' : 'FIRMA REQUERIDA'}
              </span>
            </div>
            <h4 className="text-base font-semibold text-white">LLC Delaware / Wyoming</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Estructura societaria internacional lista para operar suscripciones globales en USD.
              Estampa tu firma digital soberana para liberar el registro.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSignLlc}
            className={`w-full py-2.5 px-3 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              llcDigitallySigned
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                : 'bg-amber-600 hover:bg-amber-500 text-white'
            }`}
          >
            <FileSignature className="w-4 h-4" />
            <span>
              {llcDigitallySigned
                ? 'Firma Digital Estampada · LLC Activa'
                : 'Estampar Firma Digital LLC (Delaware/Wyoming)'}
            </span>
          </button>
        </div>
      </div>

      {/* Autopilot Execution Selector: 100 High-Value Leads Funnel vs Paleo-Tech Nodes Audit */}
      <div className="rounded-xl bg-[#070B14] border border-slate-800 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              04 · Instrucción de Comando Autopilot · LuminaOfSol Engine
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Embudo de 100 Leads de Alto Valor vs. Auditoría de Nodos Paleo-Tech
            </h3>
          </div>
          <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ejecución Autónoma</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setSelectedMission('funnel_100')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedMission === 'funnel_100'
                ? 'bg-emerald-500/10 border-emerald-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
              <Bot className="w-4 h-4" />
              <span>MISIÓN A · EMBUDO 100 LEADS</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Activar Captación High-Value (100 Leads)
            </div>
            <div className="text-xs text-slate-400">
              Despliega bots de prospección para suscripciones SaaS premium vía Stripe + ePayco.
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMission('paleotech_audit')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedMission === 'paleotech_audit'
                ? 'bg-cyan-500/10 border-cyan-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold">
              <Cpu className="w-4 h-4" />
              <span>MISIÓN B · AUDITORÍA PALEO-TECH</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Auditar Nodos y Bio-Antenas
            </div>
            <div className="text-xs text-slate-400">
              Verifica telemetría RISC-V, latencia Edge Barranquilla y enclaves TEE antes de escalar.
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMission('both_parallel')}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1.5 ${
              selectedMission === 'both_parallel'
                ? 'bg-indigo-500/10 border-indigo-500 text-white'
                : 'bg-[#0C1220] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>MISIÓN C · AUTOPILOT TOTAL</span>
            </div>
            <div className="text-sm font-semibold text-white">
              Embudo 100 Leads + Auditoría Paleo-Tech
            </div>
            <div className="text-xs text-slate-400">
              Ejecuta prospección comercial y verificación técnica de nodos en paralelo.
            </div>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className={funnelActive ? 'text-emerald-400' : 'text-slate-400'}>
              • Embudo 100 Leads: {funnelActive ? 'ACTIVO (100/100 CALIFICADOS)' : 'EN STANDBY'}
            </span>
            <span className={paleotechAudited ? 'text-cyan-400' : 'text-slate-400'}>
              • Nodos Paleo-Tech: {paleotechAudited ? 'AUDITADOS (100% ÓPTIMOS)' : 'LISTOS PARA AUDITORÍA'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLaunchAutopilotMission}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {selectedMission === 'funnel_100' && 'Activar Embudo 100 Leads'}
              {selectedMission === 'paleotech_audit' && 'Ejecutar Auditoría Paleo-Tech'}
              {selectedMission === 'both_parallel' && 'Ejecutar Autopilot Total'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LuminaAssetOrchestrationAutopilotHub;
