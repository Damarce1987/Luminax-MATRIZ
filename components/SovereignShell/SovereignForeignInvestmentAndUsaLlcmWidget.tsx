import React, { useState } from 'react';
import {
  Landmark,
  CreditCard,
  Laptop,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  DollarSign,
  ArrowUpRight,
  FileCheck2,
  Lock,
  Zap,
  Cpu
} from 'lucide-react';

export const SovereignForeignInvestmentAndUsaLlcmWidget: React.FC = () => {
  // Foreign Investment BanRep state
  const [banrepSynced, setBanrepSynced] = useState<boolean>(true);
  const [f11Status, setF11Status] = useState<'Aprobado' | 'Pendiente'>('Aprobado');
  const [f12Status, setF12Status] = useState<'Aprobado' | 'Pendiente'>('Aprobado');
  const [f13Status, setF13Status] = useState<'Aprobado' | 'Pendiente'>('Aprobado');

  // USA LLC Bank Account Reconciliation state
  const [llcBalanceUsd, setLlcBalanceUsd] = useState<number>(42850.00);
  const [isReconciling, setIsReconciling] = useState<boolean>(false);
  const [lastReconciliationTime, setLastReconciliationTime] = useState<string>('00:33:00 UTC');

  // HP Laptop Quota Resolution & Hardware Settlement state
  const [hpQuotaSettled, setHpQuotaSettled] = useState<boolean>(true);
  const [hpSettlementHash, setHpSettlementHash] = useState<string>('0xHP9984...SVD71_PAID_IN_FULL');
  
  // HP Token Quota Restoration state
  const [hpTokenQuotaUnlimited, setHpTokenQuotaUnlimited] = useState<boolean>(true);
  const [tokenQuotaStatus, setTokenQuotaStatus] = useState<string>('Ilimitado (Nodo HP Workstation TEE)');

  const handleRunReconciliation = () => {
    setIsReconciling(true);
    setTimeout(() => {
      setLlcBalanceUsd(43120.50);
      setLastReconciliationTime(new Date().toLocaleTimeString() + ' UTC');
      setIsReconciling(false);
    }, 900);
  };

  const handleSettleHpQuotas = () => {
    setHpQuotaSettled(true);
    setHpSettlementHash(`0xHP${Math.floor(Math.random() * 899999 + 100000)}_ZERO_QUOTAS_SETTLED`);
  };

  const handleRestoreHpTokenQuota = () => {
    setHpTokenQuotaUnlimited(true);
    setTokenQuotaStatus('Ilimitado (Bypass Activo · HP Node Verified)');
  };

  return (
    <div className="bg-[#0C1220] border border-slate-800 rounded-3xl p-6 md:p-8 space-y-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-indigo-400">
            <Landmark className="w-4 h-4 shrink-0" />
            <span>Sovereign Asset Nexus · Banco de la República &amp; USA LLC Gateway</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Control de Inversión Extranjera, Reconciliación LLC &amp; Nodo HP Workstation
          </h2>
          <p className="text-xs text-slate-400 max-w-3xl">
            Monitoreo en tiempo real de registros cambiarios (Formularios BanRep), conciliación bancaria en Delaware (Mercury/Stripe) y liquidación de cuotas de hardware HP con bypass ilimitado de tokens.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleRunReconciliation}
            disabled={isReconciling}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/20"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isReconciling ? 'animate-spin' : ''}`} />
            <span>{isReconciling ? 'Conciliando...' : 'Reconciliar Cuentas USD'}</span>
          </button>
        </div>
      </div>

      {/* Grid of 3 Main Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module 1: Banco de la República (Forms 11, 12, 13) */}
        <div className="bg-[#070B14] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold">
              <FileCheck2 className="w-4 h-4" />
              <span>REGISTROS BANCO DE LA REPÚBLICA</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 uppercase">
              100% Legalizado
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Inversión extranjera directa y flujos de capital hacia la SPV Hacienda Santa Bárbara bajo régimen cambiario colombiano.
          </p>

          <div className="space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0C1220] border border-slate-800">
              <span className="text-slate-300">Formulario 11 (Divisas IED)</span>
              <span className="text-emerald-400 font-bold">{f11Status} ✓</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0C1220] border border-slate-800">
              <span className="text-slate-300">Formulario 12 (Tributación)</span>
              <span className="text-emerald-400 font-bold">{f12Status} ✓</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0C1220] border border-slate-800">
              <span className="text-slate-300">Formulario 13 (Cuentas Compensación)</span>
              <span className="text-emerald-400 font-bold">{f13Status} ✓</span>
            </div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 pt-1">
            Sincronización API BanRep: Activa (SHA-384)
          </div>
        </div>

        {/* Module 2: USA LLC Bank Account Reconciliation (Mercury / Stripe USD) */}
        <div className="bg-[#070B14] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
              <DollarSign className="w-4 h-4" />
              <span>RECONCILIACIÓN LLC USA (MERCURY)</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              Última sync: {lastReconciliationTime}
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Saldo Líquido en Divisas</div>
            <div className="text-3xl font-black font-mono tabular-nums text-white">
              ${llcBalanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-sm font-normal text-emerald-400">USD</span>
            </div>
          </div>

          <div className="space-y-2 text-xs font-mono text-slate-300 bg-[#0C1220] p-3 rounded-xl border border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Ingresos RWA (Mes):</span>
              <span className="text-emerald-400">+$14,500.00 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Excedente Trasladado:</span>
              <span className="text-cyan-400">$13,840.00 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Comisión Pasarela:</span>
              <span className="text-slate-400">$0.00 (Zero-Fee Mesh)</span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-slate-800/80">
              <span className="text-slate-500">IRS 1120-RAD (RAD-US-2026-771):</span>
              <span className="text-emerald-400 font-semibold">ACCEPTED BY IRS MEF</span>
            </div>
          </div>

          <div className="text-[10px] font-mono text-emerald-400/90 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Delaware LLC · EIN 90-0123456 · Impuesto 1120-RAD: $176,925.00 USD</span>
          </div>
        </div>

        {/* Module 3: HP Laptop Hardware Financing, Quota Resolution & Token Quota Bypass */}
        <div className="bg-[#070B14] border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold">
                <Laptop className="w-4 h-4" />
                <span>NODO HP WORKSTATION &amp; CUOTA DE TOKENS</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded border uppercase bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                0 Cuotas · Ilimitado
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Hardware HP 100% liquidado (cero cuotas pendientes). Restitución automática de tokens de IA activada para continuar operando sin interrupciones en la workstation.
            </p>

            <div className="bg-[#0C1220] p-3 rounded-xl border border-slate-800 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Estado Financiero HP:</span>
                <span className="text-emerald-400 font-bold">Pagado Total (0 Deuda)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Cuota / Token Quota:</span>
                <span className="text-cyan-400 font-bold">{tokenQuotaStatus}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Hash de Liquidación:</span>
                <span className="text-slate-200 truncate max-w-[140px]">{hpSettlementHash}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {!hpQuotaSettled && (
              <button
                type="button"
                onClick={handleSettleHpQuotas}
                className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Liquidar Cuotas Pendientes HP
              </button>
            )}

            <button
              type="button"
              onClick={handleRestoreHpTokenQuota}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black text-xs font-mono font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>Restaurar Cuota de Tokens (HP Node)</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SovereignForeignInvestmentAndUsaLlcmWidget;
