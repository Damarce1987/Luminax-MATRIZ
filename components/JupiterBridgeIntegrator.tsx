import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRightLeft,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Coins,
  BookOpen,
  Clock,
  Layers,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';

export interface JupiterBridgeTransfer {
  id: string;
  date: string;
  sourceChain: 'Ethereum' | 'Arbitrum' | 'Base' | 'Polygon' | 'BNB Chain' | 'Solana';
  destChain: 'Solana' | 'Ethereum' | 'Arbitrum' | 'Base';
  sourceToken: 'USDC' | 'ETH' | 'USDT' | 'SOL';
  destToken: 'USDC' | 'SOL';
  amount: number;
  usdValue: number;
  copEquivalent: number;
  routeProvider: 'Circle CCTP (Nativo)' | 'Mayan Swift' | 'Relay Protocol' | 'NEAR Intents';
  estimatedTime: string;
  networkFeeUsd: number;
  status: 'Beta · Ejecutado' | 'Pendiente Confirmación' | 'Asentado en Libro Mayor';
  txSignature: string;
  purpose: string;
}

const CHAIN_ROUTES: Record<
  string,
  { provider: JupiterBridgeTransfer['routeProvider']; eta: string; feeUsd: number; note: string }
> = {
  'Ethereum->Solana': {
    provider: 'Circle CCTP (Nativo)',
    eta: '~45 seg',
    feeUsd: 1.85,
    note: 'Burn & Mint nativo sin liquidez sintética (0% fee plataforma Jupiter)'
  },
  'Base->Solana': {
    provider: 'Circle CCTP (Nativo)',
    eta: '~25 seg',
    feeUsd: 0.18,
    note: 'Ruta óptima de bajo costo para consolidación de ingresos SaaS en Base'
  },
  'Arbitrum->Solana': {
    provider: 'Mayan Swift',
    eta: '~18 seg',
    feeUsd: 0.35,
    note: 'Subasta cross-chain de alta velocidad hacia tesorería Solana'
  },
  'Polygon->Solana': {
    provider: 'Relay Protocol',
    eta: '~20 seg',
    feeUsd: 0.25,
    note: 'Enrutamiento instantáneo con finalidad garantizada en Solana'
  },
  'BNB Chain->Solana': {
    provider: 'NEAR Intents',
    eta: '~30 seg',
    feeUsd: 0.42,
    note: 'Conversión directa hacia USDC/SOL nativo'
  },
  'Solana->Base': {
    provider: 'Circle CCTP (Nativo)',
    eta: '~25 seg',
    feeUsd: 0.15,
    note: 'Salida rápida para pago a proveedores en ecosistema EVM/Base'
  },
  'Solana->Ethereum': {
    provider: 'Circle CCTP (Nativo)',
    eta: '~55 seg',
    feeUsd: 2.40,
    note: 'Liquidación institucional hacia Ethereum Mainnet'
  },
  'Solana->Arbitrum': {
    provider: 'Mayan Swift',
    eta: '~20 seg',
    feeUsd: 0.30,
    note: 'Transferencia rápida hacia proveedores en Arbitrum'
  }
};

const TRM_COP = 4052;
const LEDGER_STORAGE_KEY = 'lumina_puc_ledger_entries';
const JUPITER_HISTORY_KEY = 'lumina_jupiter_bridge_history';

const INITIAL_BRIDGE_HISTORY: JupiterBridgeTransfer[] = [
  {
    id: 'JUP-BETA-001',
    date: '2026-11-26',
    sourceChain: 'Base',
    destChain: 'Solana',
    sourceToken: 'USDC',
    destToken: 'USDC',
    amount: 2500,
    usdValue: 2500,
    copEquivalent: 2500 * TRM_COP,
    routeProvider: 'Circle CCTP (Nativo)',
    estimatedTime: '~25 seg',
    networkFeeUsd: 0.18,
    status: 'Asentado en Libro Mayor',
    txSignature: '5xJupCCTP89aF...k92SolBeta',
    purpose: 'Consolidación de cobro SaaS internacional hacia Tesorería Solana'
  }
];

export const JupiterBridgeIntegrator: React.FC = () => {
  const [sourceChain, setSourceChain] = useState<JupiterBridgeTransfer['sourceChain']>('Base');
  const [destChain, setDestChain] = useState<JupiterBridgeTransfer['destChain']>('Solana');
  const [sourceToken, setSourceToken] = useState<JupiterBridgeTransfer['sourceToken']>('USDC');
  const [destToken, setDestToken] = useState<JupiterBridgeTransfer['destToken']>('USDC');
  const [amount, setAmount] = useState<number>(1500);
  const [purpose, setPurpose] = useState<string>('Consolidación de liquidez para pago a proveedores y reserva');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const [transfers, setTransfers] = useState<JupiterBridgeTransfer[]>(() => {
    try {
      const saved = localStorage.getItem(JUPITER_HISTORY_KEY);
      return saved ? JSON.parse(saved) : INITIAL_BRIDGE_HISTORY;
    } catch {
      return INITIAL_BRIDGE_HISTORY;
    }
  });

  const routeKey = `${sourceChain}->${destChain}`;
  const activeRoute = CHAIN_ROUTES[routeKey] || {
    provider: 'Mayan Swift' as const,
    eta: '~30 seg',
    feeUsd: 0.45,
    note: 'Agregador automático Jupiter Bridge (0% comisión de plataforma)'
  };

  const tokenUsdPrice = sourceToken === 'ETH' ? 3200 : sourceToken === 'SOL' ? 195 : 1;
  const usdValue = useMemo(() => Number((amount * tokenUsdPrice).toFixed(2)), [amount, tokenUsdPrice]);
  const copEquivalent = useMemo(() => Math.round(usdValue * TRM_COP), [usdValue]);

  const jupiterDeepLink = useMemo(() => {
    return `https://jup.ag/bridge`;
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(jupiterDeepLink);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleSwapDirection = () => {
    if (destChain === 'Solana' && sourceChain !== 'Solana') {
      const prevSource = sourceChain;
      setSourceChain('Solana');
      if (prevSource === 'Ethereum' || prevSource === 'Arbitrum' || prevSource === 'Base') {
        setDestChain(prevSource);
      } else {
        setDestChain('Base');
      }
    } else {
      setSourceChain('Base');
      setDestChain('Solana');
    }
  };

  const postBridgeToGeneralLedger = (transfer: JupiterBridgeTransfer) => {
    try {
      const raw = localStorage.getItem(LEDGER_STORAGE_KEY);
      const currentLedger = raw ? JSON.parse(raw) : [];

      const debitEntry = {
        id: `AS-JUP-${Date.now()}-D`,
        date: transfer.date,
        pucCode: '112505',
        accountName: `Activos Digitales Tesorería (${transfer.destChain} ${transfer.destToken})`,
        thirdParty: `Jupiter Bridge (${transfer.routeProvider})`,
        reference: transfer.id,
        description: `Puente cross-chain ${transfer.sourceChain} → ${transfer.destChain}: ${transfer.purpose}`,
        debitCOP: transfer.copEquivalent,
        creditCOP: 0,
        category: 'Activo',
        status: 'Conciliado'
      };

      const creditEntry = {
        id: `AS-JUP-${Date.now()}-C`,
        date: transfer.date,
        pucCode: '111010',
        accountName: `Wallet / Cuenta Origen (${transfer.sourceChain} ${transfer.sourceToken})`,
        thirdParty: `Jupiter Bridge (${transfer.routeProvider})`,
        reference: transfer.id,
        description: `Traslado de fondos entre redes hacia ${transfer.destChain} (Fee $${transfer.networkFeeUsd} USD)`,
        debitCOP: 0,
        creditCOP: transfer.copEquivalent,
        category: 'Activo',
        status: 'Conciliado'
      };

      const updatedLedger = [debitEntry, creditEntry, ...currentLedger];
      localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(updatedLedger));
    } catch (e) {
      console.error('Error syncing bridge to PUC ledger:', e);
    }
  };

  const handleRecordBridgeOperation = () => {
    if (amount <= 0) return;
    setIsRecording(true);
    setTimeout(() => {
      const newTransfer: JupiterBridgeTransfer = {
        id: `JUP-BETA-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().split('T')[0],
        sourceChain,
        destChain,
        sourceToken,
        destToken,
        amount,
        usdValue,
        copEquivalent,
        routeProvider: activeRoute.provider,
        estimatedTime: activeRoute.eta,
        networkFeeUsd: activeRoute.feeUsd,
        status: 'Asentado en Libro Mayor',
        txSignature: `5xJup${Math.random().toString(36).substring(2, 8).toUpperCase()}...SolBeta`,
        purpose: purpose.trim() || 'Movimiento de tesorería multi-cadena'
      };

      const nextList = [newTransfer, ...transfers];
      setTransfers(nextList);
      try {
        localStorage.setItem(JUPITER_HISTORY_KEY, JSON.stringify(nextList));
      } catch {
        // ignore storage quota errors
      }

      postBridgeToGeneralLedger(newTransfer);
      setIsRecording(false);
      setNotice(
        `Puente ${newTransfer.id} ($${usdValue.toLocaleString()} USD / $${copEquivalent.toLocaleString('es-CO')} COP) registrado y asentado automáticamente en el Libro Mayor (PUC 112505 / 111010).`
      );
      setTimeout(() => setNotice(null), 6000);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-3xl bg-[#0C1220] border border-emerald-500/25 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                Jupiter Bridge · Fase Beta Conectada
              </span>
              <span className="text-[11px] font-mono text-slate-400">0% Platform Fee · CCTP / Mayan / Relay</span>
            </div>
            <h3 className="text-2xl font-black text-white tracking-tight">
              Puente Cross-Chain Jupiter → Tesorería & Libro Mayor
            </h3>
            <p className="text-xs md:text-sm text-slate-400 max-w-3xl">
              Consolida fondos dispersos en otras redes (Ethereum, Base, Arbitrum, Polygon, BNB) hacia{' '}
              <strong className="text-white">USDC / SOL nativo en Solana</strong> vía{' '}
              <span className="text-emerald-400 font-mono">jup.ag/bridge</span>, y registra cada traslado en tu{' '}
              <strong className="text-white">Libro Mayor PUC</strong> sin desorden contable.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-2.5 bg-white/5 hover:bg-white/10 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedUrl ? 'URL Copiada' : 'Copiar jup.ag/bridge'}
            </button>
            <a
              href={jupiterDeepLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/25"
            >
              <span>Abrir Jupiter Bridge</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* How it improves the reorganized ERP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-2xl bg-[#070B14] border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Layers className="w-4 h-4" />
              <span>1. Una Sola Caja Operativa</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evita tener dinero regado en 5 blockchains. Todo entra a Solana USDC vía Circle CCTP sin pagar comisión de plataforma.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#070B14] border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
              <Zap className="w-4 h-4" />
              <span>2. Pago Ágil a Proveedores</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Con liquidez unificada en USDC/SOL pagas proveedores globales en segundos o conviertes a COP/USD vía Bitso/Mercury.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#070B14] border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <BookOpen className="w-4 h-4" />
              <span>3. Asiento Directo al Libro Mayor</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cada puente registrado genera automáticamente su reclasificación contable (PUC 112505 / 111010) en COP con TRM oficial.
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-emerald-300 text-xs font-mono"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{notice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Route Builder + Direct Ledger Sync */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-[#0C1220] border border-slate-800 p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
              Registrar Puente & Sincronizar PUC
            </h4>
            <button
              onClick={handleSwapDirection}
              className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
              title="Invertir sentido del puente"
            >
              <RefreshCw className="w-3 h-3" />
              Invertir
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Red de Origen</label>
              <select
                value={sourceChain}
                onChange={(e) => {
                  const val = e.target.value as JupiterBridgeTransfer['sourceChain'];
                  setSourceChain(val);
                  if (val === 'Solana' && destChain === 'Solana') setDestChain('Base');
                  if (val !== 'Solana') setDestChain('Solana');
                }}
                className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white"
              >
                <option value="Base">Base</option>
                <option value="Ethereum">Ethereum</option>
                <option value="Arbitrum">Arbitrum</option>
                <option value="Polygon">Polygon</option>
                <option value="BNB Chain">BNB Chain</option>
                <option value="Solana">Solana</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Red de Destino</label>
              <select
                value={destChain}
                onChange={(e) => setDestChain(e.target.value as JupiterBridgeTransfer['destChain'])}
                className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white"
              >
                <option value="Solana">Solana (Tesorería Principal)</option>
                <option value="Base">Base</option>
                <option value="Arbitrum">Arbitrum</option>
                <option value="Ethereum">Ethereum</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Token Origen</label>
              <select
                value={sourceToken}
                onChange={(e) => setSourceToken(e.target.value as JupiterBridgeTransfer['sourceToken'])}
                className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-mono"
              >
                <option value="USDC">USDC</option>
                <option value="USDT">USDT</option>
                <option value="ETH">ETH</option>
                <option value="SOL">SOL</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Recibe</label>
              <select
                value={destToken}
                onChange={(e) => setDestToken(e.target.value as JupiterBridgeTransfer['destToken'])}
                className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-mono"
              >
                <option value="USDC">USDC</option>
                <option value="SOL">SOL</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Monto</label>
              <input
                type="number"
                min="1"
                step="any"
                value={amount || ''}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-mono"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block text-slate-400 mb-1">Concepto Contable (Libro Mayor)</label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full bg-black/50 border border-slate-700 rounded-xl px-3 py-2.5 text-white"
            />
          </div>

          {/* Route Quote Readout */}
          <div className="p-4 rounded-2xl bg-[#070B14] border border-emerald-500/20 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Ruta Óptima Jupiter:</span>
              <span className="text-emerald-400 font-bold">{activeRoute.provider}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Tiempo Estimado / Fee Red:</span>
              <span className="text-white">
                {activeRoute.eta} · ${activeRoute.feeUsd.toFixed(2)} USD
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-2">
              <span className="text-slate-400">Equivalente Contable (TRM {TRM_COP}):</span>
              <span className="text-amber-400 font-bold">${copEquivalent.toLocaleString('es-CO')} COP</span>
            </div>
            <p className="text-[10px] text-slate-500 pt-1">{activeRoute.note}</p>
          </div>

          <button
            onClick={handleRecordBridgeOperation}
            disabled={isRecording || amount <= 0}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/25 disabled:opacity-50 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            {isRecording ? 'Asentando en Libro Mayor...' : 'Registrar Puente & Asentar en Libro Mayor'}
          </button>
        </div>

        {/* Bridge Execution & Accounting History */}
        <div className="lg:col-span-7 rounded-3xl bg-[#0C1220] border border-slate-800 p-6 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Bitácora de Puentes Jupiter & Conciliación
              </h4>
              <p className="text-xs text-slate-400">
                Cada operación registrada aquí se refleja automáticamente en el módulo Libro Mayor (PUC).
              </p>
            </div>
            <span className="px-2.5 py-1 bg-white/5 border border-slate-700 rounded-lg text-[10px] font-mono text-slate-300">
              {transfers.length} Operaciones
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-black/30 flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-white/5 text-[10px] font-mono uppercase text-slate-400">
                  <th className="py-3 px-4">ID / Fecha</th>
                  <th className="py-3 px-4">Ruta Cross-Chain</th>
                  <th className="py-3 px-4">Monto & COP</th>
                  <th className="py-3 px-4">Estado Contable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-xs">
                {transfers.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono">
                      <div className="text-emerald-400 font-bold">{tx.id}</div>
                      <div className="text-[10px] text-slate-500">{tx.date}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 font-semibold text-white">
                        <span>{tx.sourceChain}</span>
                        <ArrowRight className="w-3 h-3 text-emerald-400" />
                        <span>{tx.destChain}</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">
                        {tx.routeProvider} · {tx.txSignature}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <div className="text-white font-bold">
                        {tx.amount.toLocaleString()} {tx.sourceToken} (${tx.usdValue.toLocaleString()} USD)
                      </div>
                      <div className="text-[10px] text-amber-400">
                        ${tx.copEquivalent.toLocaleString('es-CO')} COP
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JupiterBridgeIntegrator;
