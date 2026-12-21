import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet,
  ArrowRightLeft,
  ShieldCheck,
  Building2,
  Globe,
  Coins,
  Activity,
  Zap,
  Lock,
  FileCheck2,
  TrendingUp,
  BarChart3,
  RefreshCw,
  ExternalLink,
  DollarSign,
  ChevronRight,
  Landmark,
  Layers,
  History,
  AlertCircle,
  CreditCard,
  QrCode,
  CheckCircle2,
  Scale,
  Sparkles,
  Server,
  Cpu,
  Sliders,
  Send,
  Radio,
  Clock,
  Key,
  Database
} from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  country: string;
  currency: string;
  settlementTime: string;
  fee: string;
  status: 'ACTIVO' | 'EN_LÍNEA' | 'OPTIMIZADO' | 'INSTITUCIONAL';
  partner: string;
  type: 'FIAT_INSTANT' | 'DECENTRALIZED' | 'CROSS_BORDER' | 'COMMERCE_POS';
  description: string;
  features: string[];
  icon: any;
  badgeColor: string;
}

interface Transaction {
  id: string;
  type: 'FIAT_TO_CRYPTO' | 'CRYPTO_TO_FIAT' | 'SETTLEMENT' | 'JIT_ARBITRAGE' | 'TRAVEL_RULE_PASS';
  amount: string;
  asset: string;
  method: string;
  status: 'COMPLETED' | 'PROCESSING' | 'SETTLED' | 'VERIFIED';
  partner: 'BTG Pactual' | 'Bitso Business' | 'LuminaX ECN' | 'Solana Pay' | 'PSE ACH';
  time: string;
  zkpProof: string;
  latencyMs: number;
}

interface OracleFeed {
  pair: string;
  rate: string;
  change24h: string;
  latency: string;
  riskLevel: 'OPTIMAL' | 'SECURE' | 'MONITORED';
}

export const LumxGatewayFinanceDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'methods' | 'gateway' | 'kafka' | 'risk' | 'ledger' | 'roadmap'>('methods');
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(new Date().toLocaleTimeString());
  const [btgStatus, setBtgStatus] = useState<'CONNECTED' | 'SYNCING'>('CONNECTED');
  const [bitsoStatus, setBitsoStatus] = useState<'ACTIVE' | 'AUDITING'>('ACTIVE');
  const [kafkaTps, setKafkaTps] = useState<number>(15420);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [simulationAmount, setSimulationAmount] = useState<string>('5000000');
  const [simulatedCurrency, setSimulatedCurrency] = useState<'COP' | 'MXN' | 'BRL' | 'USD'>('COP');
  const [confirmedPaymentState, setConfirmedPaymentState] = useState<boolean>(false);

  // Formas de Pago Actualizadas & Verificadas
  const paymentMethods: PaymentMethod[] = [
    {
      id: 'PM-PSE',
      name: 'PSE / Transferencia ACH Colombia',
      country: 'Colombia (CO)',
      currency: 'COP / USDC',
      settlementTime: '< 3.2 segundos',
      fee: '0.12% + $0.00 COP',
      status: 'ACTIVO',
      partner: 'Red ACH Colombia / Bancolombia / Davivienda',
      type: 'FIAT_INSTANT',
      description: 'Débito bancario en tiempo real con conversión automática a USDC/USDT sobre Solana y facturación electrónica DIAN con retención en la fuente automatizada.',
      features: ['Conciliación bancaria instantánea', 'Emisión de Factura Electrónica DIAN', 'Cero contracargos con garantía ZKP', 'Soporte para más de 28 bancos colombianos'],
      icon: Landmark,
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    },
    {
      id: 'PM-SPEI',
      name: 'SPEI Interbancario 24/7 México',
      country: 'México (MX)',
      currency: 'MXN / USDC',
      settlementTime: '< 850 milisegundos',
      fee: '0.10% (Sin costo fijo)',
      status: 'EN_LÍNEA',
      partner: 'Bitso Business API / Sistema SPEI Banxico',
      type: 'FIAT_INSTANT',
      description: 'CLABE interbancaria virtual dedicada para empresas con liquidación y dispersión inmediata de fondos fiat-a-cripto bajo la Ley Fintech mexicana (CNBV).',
      features: ['Asignación de CLABEs únicas por cliente', 'Dispersión masiva automatizada vía API', 'Cumplimiento normativo CNBV & SAT', 'Liquidación en fin de semana y festivos'],
      icon: Building2,
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'PM-PIX',
      name: 'Pix Instantáneo Brasil',
      country: 'Brasil (BR)',
      currency: 'BRL / USDC',
      settlementTime: '< 400 milisegundos',
      fee: '0.08% Spread fijo',
      status: 'OPTIMIZADO',
      partner: 'BTG Pactual / Banco Central do Brasil (BCB)',
      type: 'FIAT_INSTANT',
      description: 'Riel de pagos instantáneo por clave Pix o QR Code dinámico con acreditación sub-segundo e integración directa al ledger bancario de BTG Pactual.',
      features: ['QR Pix Dinámico con payload seguro', 'Integración nativa BTG Investment Banking', 'Conversión automática a stablecoins institucionales', 'Disponibilidad 24/7/365'],
      icon: Zap,
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    },
    {
      id: 'PM-SOLANA',
      name: 'Solana Pay & LMNX Sovereign Engine',
      country: 'Global / Descentralizado',
      currency: 'USDC / USDT / SOL / $LMNX',
      settlementTime: '< 400 milisegundos',
      fee: '< $0.0008 USD Tx',
      status: 'OPTIMIZADO',
      partner: 'Solana High-Speed ECN Validator Hub',
      type: 'DECENTRALIZED',
      description: 'Liquidación atómica en cadena con finalidad criptográfica instantánea, compatibilidad con Point of Sale (POS) y pruebas de solvencia zk-SNARKs.',
      features: ['Finalidad sub-segundo con 15,000+ TPS', 'Comisiones de red microscópicas', 'WebAuthn Passkey Signing sin seed phrase', 'Zero-slippage en swaps mediante ECN pool'],
      icon: Activity,
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    },
    {
      id: 'PM-SWIFT',
      name: 'SWIFT & Fedwire Transfronterizo',
      country: 'Internacional (US / UE / LatAm)',
      currency: 'USD / EUR / Stablecoin Escrow',
      settlementTime: 'Same-Day / T+0',
      fee: '0.05% Institucional',
      status: 'INSTITUCIONAL',
      partner: 'Delaware Sovereign Trust / BTG Pactual Wire',
      type: 'CROSS_BORDER',
      description: 'Transferencias internacionales para tesorerías corporativas, emisión de deuda tokenizada y colateral respaldado por bonos del tesoro (T-Bills RWA).',
      features: ['Cuentas segregadas en banca de inversión', 'Auditoría continua de reservas 1:1', 'Soporte para transferencias de alto volumen ($100K+)', 'Cumplimiento FATF Travel Rule'],
      icon: Globe,
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
    },
    {
      id: 'PM-JIT-POS',
      name: 'Arbitraje JIT para Comercios & POS QR',
      country: 'Red de Comercios LatAm',
      currency: 'Multi-Moneda (Local + Cripto)',
      settlementTime: 'Instantáneo (< 1.5s)',
      fee: '0.25% Todo Incluido',
      status: 'ACTIVO',
      partner: 'LuminaX Merchant Gateway / Bitso POS',
      type: 'COMMERCE_POS',
      description: 'Los comercios cobran en cualquier moneda o stablecoin y reciben su moneda local de preferencia inmediatamente sin riesgo de fluctuación cambiaria.',
      features: ['Protección contra volatilidad en tiempo real', 'Terminales POS QR y Web Checkout SDK', 'Liquidación diaria en cuenta bancaria local', 'Facturación automática sin fricción'],
      icon: QrCode,
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'PM-VIRTUAL-CARD',
      name: 'Tarjetas Corporativas Virtuales Sovereign',
      country: 'Visa / Mastercard Multi-Jurisdicción',
      currency: 'USD / BRL / MXN / COP',
      settlementTime: 'Tiempo Real',
      fee: '0.00% en compras',
      status: 'ACTIVO',
      partner: 'LuminaX Sovereign Card Program / Bitso',
      type: 'COMMERCE_POS',
      description: 'Emisión instantánea de tarjetas virtuales vinculadas a tesorería en stablecoins para gastos operativos empresariales y compras globales.',
      features: ['Límites de gasto dinámicos por departamento', 'Cero exposición de fondos no autorizados', 'Integración Apple Pay / Google Pay', 'Cashback soberano en tokens de gobernanza'],
      icon: CreditCard,
      badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
    }
  ];

  // Feeds de Oráculos en Vivo
  const oracleFeeds: OracleFeed[] = [
    { pair: 'USD / COP (Tasa Spot)', rate: '$4,128.50 COP', change24h: '-0.34%', latency: '0.12ms', riskLevel: 'OPTIMAL' },
    { pair: 'USD / MXN (Interbancario)', rate: '$18.42 MXN', change24h: '+0.15%', latency: '0.18ms', riskLevel: 'OPTIMAL' },
    { pair: 'USD / BRL (Comercial)', rate: 'R$ 5.48 BRL', change24h: '+0.08%', latency: '0.15ms', riskLevel: 'OPTIMAL' },
    { pair: 'USDC / USD (Peg Parity)', rate: '$1.0001 USD', change24h: '+0.01%', latency: '0.05ms', riskLevel: 'SECURE' },
    { pair: 'T-Bill 3M Yield RWA', rate: '5.18% APY', change24h: '+0.02%', latency: '1.20s', riskLevel: 'SECURE' }
  ];

  // Live Transacciones
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'TX-9081',
      type: 'FIAT_TO_CRYPTO',
      amount: '$15,000,000 COP',
      asset: '3,633.28 USDC',
      method: 'PSE / ACH Colombia',
      status: 'COMPLETED',
      partner: 'PSE ACH',
      time: 'Just now',
      zkpProof: 'zk_snark_991fa820',
      latencyMs: 142
    },
    {
      id: 'TX-9082',
      type: 'JIT_ARBITRAGE',
      amount: '$250,000 MXN',
      asset: '13,572.20 USDC → MXN Net',
      method: 'SPEI Interbancario',
      status: 'SETTLED',
      partner: 'Bitso Business',
      time: '45s ago',
      zkpProof: 'zk_snark_33be0012',
      latencyMs: 88
    },
    {
      id: 'TX-9083',
      type: 'SETTLEMENT',
      amount: '$50,000.00 USD',
      asset: 'Treasury Bond Collateral',
      method: 'SWIFT / Fedwire',
      status: 'SETTLED',
      partner: 'BTG Pactual',
      time: '2m ago',
      zkpProof: 'zk_snark_7a18cc90',
      latencyMs: 230
    },
    {
      id: 'TX-9084',
      type: 'TRAVEL_RULE_PASS',
      amount: 'R$ 82,400 BRL',
      asset: '15,036.50 USDC',
      method: 'Pix Instantáneo',
      status: 'VERIFIED',
      partner: 'BTG Pactual',
      time: '5m ago',
      zkpProof: 'zk_fatf_proof_8819',
      latencyMs: 95
    }
  ]);

  const triggerSync = () => {
    setIsSyncing(true);
    setBtgStatus('SYNCING');
    setTimeout(() => {
      setLastSync(new Date().toLocaleTimeString());
      setKafkaTps(15000 + Math.floor(Math.random() * 800));
      setIsSyncing(false);
      setBtgStatus('CONNECTED');
    }, 1200);
  };

  const handleConfirmSimulation = () => {
    setConfirmedPaymentState(true);
    setTimeout(() => {
      setConfirmedPaymentState(false);
    }, 4000);
  };

  return (
    <div id="lumina-sovereign-finops-hub" className="space-y-8 p-1">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/50 border border-emerald-500/30 p-8 shadow-[0_0_90px_rgba(16,185,129,0.15)]">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                <Zap className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xs font-mono font-black text-emerald-400 uppercase tracking-[0.3em]">
                Project: LuminaX Sovereign FinOps Hub
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                Rust Tokio • CockroachDB • Kafka Core
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                FATF Travel Rule • 15,000+ TPS
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none">
              Interoperabilidad <span className="text-emerald-400">Fiat & Cripto</span> Soberana
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-mono leading-relaxed">
              Tagline: El estándar universal para la interoperabilidad financiera entre el ecosistema fiat y la economía digital descentralizada con liquidación atómica, arbitraje JIT y soberanía de datos ZKP.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="p-4 bg-black/70 border border-white/10 rounded-2xl font-mono text-xs space-y-2 min-w-[210px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Kafka Bus TPS:</span>
                <span className="font-black text-emerald-400">{kafkaTps.toLocaleString()} TPS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">BTG Pactual Wire:</span>
                <span className={`font-black ${btgStatus === 'CONNECTED' ? 'text-emerald-400' : 'text-amber-400 animate-pulse'}`}>
                  {btgStatus}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Bitso Business API:</span>
                <span className="text-blue-400 font-black">{bitsoStatus}</span>
              </div>
              <div className="pt-1 border-t border-white/5 text-[10px] text-slate-500">
                Última Auditoría: {lastSync}
              </div>
            </div>

            <button
              id="btn-sync-finops-ledger"
              onClick={triggerSync}
              disabled={isSyncing}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/25 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Sincronizando...' : 'Sincronizar FinOps Bus'}</span>
            </button>
          </div>
        </div>

        {/* Rapid Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
          {[
            { label: 'Formas de Pago', value: '7 Rieles Activos', desc: 'PSE, SPEI, Pix, Solana, SWIFT, POS, Tarjetas', icon: Wallet, color: 'text-emerald-400' },
            { label: 'Latencia Liquidación', value: '< 180 ms', desc: 'Liquidación atómica sub-segundo', icon: Zap, color: 'text-blue-400' },
            { label: 'Cumplimiento FATF', value: 'Travel Rule ZKP', desc: 'Cero exposición de datos personales', icon: ShieldCheck, color: 'text-purple-400' },
            { label: 'Arquitectura', value: 'Hexagonal Kafka', desc: 'Rust Tokio + CockroachDB', icon: Server, color: 'text-amber-400' }
          ].map((stat, i) => (
            <div key={i} className="p-3.5 bg-black/40 rounded-2xl border border-white/5 space-y-1">
              <div className="flex items-center gap-2">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold">{stat.label}</span>
              </div>
              <div className="text-base font-black text-white font-mono">{stat.value}</div>
              <div className="text-[10px] text-slate-500 font-mono leading-tight">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-slate-900/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl">
        {[
          { id: 'methods', label: '1. Formas de Pago Actualizadas', icon: Wallet },
          { id: 'gateway', label: '2. Transacciones & Liquidación', icon: ArrowRightLeft },
          { id: 'kafka', label: '3. Arquitectura Hexagonal Kafka', icon: Server },
          { id: 'risk', label: '4. Motor de Riesgo & Oráculos', icon: Scale },
          { id: 'ledger', label: '5. BTG Pactual & FATF ZKP', icon: Landmark },
          { id: 'roadmap', label: 'Roadmap de Implementación', icon: Globe }
        ].map(tab => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Formas de Pago Actualizadas & Verificadas */}
      {activeTab === 'methods' && (
        <div className="space-y-6">
          {/* Header Description */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-950 border border-white/10 rounded-3xl">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-bold uppercase">
                  CONFIRMACIÓN OFICIAL 2026-2030
                </span>
                <span className="text-slate-400 text-xs font-mono">• 7 Pasarelas Certificadas</span>
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                Formas de Pago Soportadas & Rieles de Liquidación
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Rieles de transferencia instantánea, liquidación multimoneda e interoperabilidad banco-a-cadena sin intermediarios innecesarios.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Todos los Rieles Operativos
              </span>
            </div>
          </div>

          {/* Grid of Payment Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paymentMethods.map(pm => {
              const IconComp = pm.icon;
              return (
                <div
                  key={pm.id}
                  onClick={() => setSelectedMethod(pm)}
                  className="p-6 bg-slate-950/90 border border-white/10 hover:border-emerald-500/40 rounded-3xl space-y-4 transition-all hover:bg-slate-900/60 cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black uppercase border ${pm.badgeColor}`}>
                        {pm.status}
                      </span>
                    </div>

                    <div>
                      <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">{pm.country}</div>
                      <h4 className="text-base font-black text-white mt-0.5 group-hover:text-emerald-300 transition-colors">
                        {pm.name}
                      </h4>
                    </div>

                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {pm.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 font-mono text-[11px]">
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Tiempo Liq.</span>
                        <span className="text-emerald-400 font-bold">{pm.settlementTime}</span>
                      </div>
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Comisión</span>
                        <span className="text-white font-bold">{pm.fee}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/5">
                    <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Partner / Red:</div>
                    <div className="text-xs font-mono text-slate-300 font-bold truncate">{pm.partner}</div>
                    
                    <button className="w-full mt-2 py-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-300 font-mono text-[11px] font-bold uppercase transition-all flex items-center justify-center gap-1.5">
                      <span>Ver Especificaciones</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Payment Confirmation & Simulator Panel */}
          <div className="p-6 lg:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 border border-indigo-500/30 rounded-3xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-white uppercase tracking-tight">
                    Simulador & Confirmador de Liquidación Atómica
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">
                    Calcula y confirma conversiones de pago con comprobante ZKP y arbitraje JIT
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-xs font-bold uppercase">
                Motor Rust Axum v4.2
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Input Form */}
              <div className="space-y-4">
                <label className="text-xs font-mono font-bold text-slate-300 uppercase block">
                  Monto a Liquidar:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-mono font-bold text-sm">$</span>
                  <input
                    type="text"
                    value={simulationAmount}
                    onChange={e => setSimulationAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 bg-black/60 border border-white/10 rounded-2xl font-mono text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="flex gap-2 font-mono text-xs">
                  {(['COP', 'MXN', 'BRL', 'USD'] as const).map(curr => (
                    <button
                      key={curr}
                      onClick={() => setSimulatedCurrency(curr)}
                      className={`flex-1 py-2 rounded-xl font-bold uppercase transition-all ${
                        simulatedCurrency === curr
                          ? 'bg-emerald-500 text-slate-950 font-black'
                          : 'bg-black/40 text-slate-400 border border-white/5 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversion Results */}
              <div className="p-4 bg-black/60 border border-white/10 rounded-2xl space-y-3 font-mono text-xs">
                <div className="text-slate-400 text-[10px] uppercase font-bold">Cálculo de Liquidación Estimado</div>
                <div className="flex justify-between items-center text-sm font-bold text-white">
                  <span>Recibes en Stablecoin:</span>
                  <span className="text-emerald-400 text-base">
                    {simulatedCurrency === 'COP' ? `${(Number(simulationAmount || 0) / 4128.5).toFixed(2)} USDC` :
                     simulatedCurrency === 'MXN' ? `${(Number(simulationAmount || 0) / 18.42).toFixed(2)} USDC` :
                     simulatedCurrency === 'BRL' ? `${(Number(simulationAmount || 0) / 5.48).toFixed(2)} USDC` :
                     `${Number(simulationAmount || 0).toFixed(2)} USDC`}
                  </span>
                </div>

                <div className="space-y-1 text-[11px] text-slate-400 pt-2 border-t border-white/5">
                  <div className="flex justify-between">
                    <span>Riel Seleccionado:</span>
                    <span className="text-white font-bold">{simulatedCurrency === 'COP' ? 'PSE ACH Instant' : simulatedCurrency === 'MXN' ? 'SPEI 24/7' : simulatedCurrency === 'BRL' ? 'Pix BTG' : 'SWIFT Fedwire'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Comisión de Red:</span>
                    <span className="text-emerald-300 font-bold">&lt; 0.12% ($0.00 COP)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tiempo de Dispersión:</span>
                    <span className="text-blue-300 font-bold">&lt; 850 ms</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex flex-col justify-between space-y-3">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl font-mono text-[11px] text-emerald-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Garantía de Arbitraje JIT
                  </div>
                  <p className="text-slate-400 text-[10px]">
                    Tasa fija bloqueada por 180 segundos mediante oráculo cambiario en tiempo real. Cero slippage.
                  </p>
                </div>

                <button
                  id="btn-confirm-payment-route"
                  onClick={handleConfirmSimulation}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{confirmedPaymentState ? '¡Liquidación Confirmada & ZKP Emitido!' : 'Confirmar & Validar Riel de Pago'}</span>
                </button>
              </div>
            </div>

            {confirmedPaymentState && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-emerald-500/15 border border-emerald-500/40 rounded-2xl text-xs font-mono text-emerald-300 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span><strong>Prueba ZKP Generada:</strong> zk_snark_proof_0x882a9910c • Bloque asentado en CockroachDB</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">Latencia: 112ms • Protocolo mTLS</span>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Transacciones en Tiempo Real & Liquidación */}
      {activeTab === 'gateway' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-950 border border-white/10 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                Flujo de Transacciones en Vivo
              </h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Bitso & BTG Ledger Sync</span>
              </div>
            </div>

            <div className="divide-y divide-white/5 font-mono">
              {transactions.map(tx => (
                <div key={tx.id} className="p-5 hover:bg-white/[0.02] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-2xl ${
                        tx.type === 'FIAT_TO_CRYPTO' ? 'bg-emerald-500/10 text-emerald-400' :
                        tx.type === 'JIT_ARBITRAGE' ? 'bg-indigo-500/10 text-indigo-400' :
                        tx.type === 'TRAVEL_RULE_PASS' ? 'bg-purple-500/10 text-purple-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>
                        <ArrowRightLeft className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white">{tx.id}</span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-tighter">
                            {tx.method} • {tx.partner}
                          </span>
                        </div>
                        <div className="text-base font-black text-white mt-0.5">
                          {tx.amount} <span className="text-slate-500 text-xs">→ {tx.asset}</span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1">
                          Prueba ZKP: <span className="text-indigo-400 font-bold">{tx.zkpProof}</span> ({tx.latencyMs}ms)
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
                        tx.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                        tx.status === 'SETTLED' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                        tx.status === 'VERIFIED' ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' :
                        'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="space-y-6">
            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5">
              <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                Operaciones FinOps Rápidas
              </h3>

              <div className="grid grid-cols-1 gap-3 font-mono text-xs">
                <button className="w-full p-4 bg-emerald-500 hover:bg-emerald-400 rounded-2xl text-slate-950 font-black uppercase tracking-wider flex items-center justify-between group transition-all">
                  <span>Dispersión Masiva ACH / SPEI</span>
                  <ArrowRightLeft className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-black uppercase tracking-wider flex items-center justify-between group transition-all">
                  <span>Emitir Tarjeta Virtual Corporativa</span>
                  <CreditCard className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-black uppercase tracking-wider flex items-center justify-between group transition-all">
                  <span>Generar QR POS con Arbitraje JIT</span>
                  <QrCode className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase">
                <ShieldCheck className="w-5 h-5" />
                Soberanía & Cero Retención
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Cada transferencia pasa por un enrutador efímero en memoria que genera una prueba de conocimiento cero (ZKP) antes de destruir el payload sensible del pagador.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Arquitectura Hexagonal Basada en Eventos con Kafka */}
      {activeTab === 'kafka' && (
        <div className="p-6 lg:p-8 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Server className="w-6 h-6 text-indigo-400" />
                Arquitectura Hexagonal Basada en Eventos (Apache Kafka Core)
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Desacoplamiento total entre adaptadores de entrada bancarios, microservicios en Rust y adaptadores de salida ledger/blockchain.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-xs font-bold uppercase">
              Throughput: {kafkaTps.toLocaleString()} TPS
            </span>
          </div>

          {/* Hexagonal Visual Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
            {/* Input Adapters */}
            <div className="p-5 bg-slate-900/60 border border-indigo-500/30 rounded-2xl space-y-4">
              <div className="flex items-center justify-between text-indigo-300 font-bold uppercase text-[11px]">
                <span className="flex items-center gap-2">
                  <Landmark className="w-4 h-4" />
                  Adaptadores de Entrada (Ingress)
                </span>
                <span className="text-indigo-400">mTLS</span>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">PSE / ACH Colombia Listener</div>
                  <div className="text-[10px] text-slate-400">Topic: `tx.fiat.ingress.cop`</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">SPEI México Webhook Receiver</div>
                  <div className="text-[10px] text-slate-400">Topic: `tx.fiat.ingress.mxn`</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">Pix Instant Gateway Handler</div>
                  <div className="text-[10px] text-slate-400">Topic: `tx.fiat.ingress.brl`</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">Bitso Business API Connector</div>
                  <div className="text-[10px] text-slate-400">Topic: `tx.crypto.ingress.bitso`</div>
                </div>
              </div>
            </div>

            {/* Core Domain Engine in Rust */}
            <div className="p-5 bg-gradient-to-b from-indigo-950/60 to-slate-900/80 border border-emerald-500/40 rounded-2xl space-y-4 shadow-lg shadow-emerald-500/5">
              <div className="flex items-center justify-between text-emerald-300 font-bold uppercase text-[11px]">
                <span className="flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Núcleo de Dominio (Rust Tokio)
                </span>
                <span className="text-emerald-400">Memory Safe</span>
              </div>

              <div className="space-y-2.5">
                <div className="p-3 bg-black/60 rounded-xl border border-emerald-500/20 space-y-1">
                  <div className="text-white font-bold">LuminaX Sovereign Engine</div>
                  <div className="text-[10px] text-emerald-400">Procesamiento paralelo sin locks (Arc / RwLock)</div>
                </div>
                <div className="p-3 bg-black/60 rounded-xl border border-emerald-500/20 space-y-1">
                  <div className="text-white font-bold">Motor de Arbitraje JIT & Spread</div>
                  <div className="text-[10px] text-slate-300">Cálculo de slippage 0 con oráculos en memoria</div>
                </div>
                <div className="p-3 bg-black/60 rounded-xl border border-emerald-500/20 space-y-1">
                  <div className="text-white font-bold">Circuito VeriTrust ZKP</div>
                  <div className="text-[10px] text-indigo-300">Generación de pruebas zk-SNARK Groth16</div>
                </div>
                <div className="p-3 bg-black/60 rounded-xl border border-emerald-500/20 space-y-1">
                  <div className="text-white font-bold">FATF Travel Rule Evaluator</div>
                  <div className="text-[10px] text-purple-300">Cumplimiento regulatorio instantáneo</div>
                </div>
              </div>
            </div>

            {/* Output Adapters */}
            <div className="p-5 bg-slate-900/60 border border-purple-500/30 rounded-2xl space-y-4">
              <div className="flex items-center justify-between text-purple-300 font-bold uppercase text-[11px]">
                <span className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Adaptadores de Salida (Egress)
                </span>
                <span className="text-purple-400">ACID + Consensus</span>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">BTG Pactual Core Ledger Adapter</div>
                  <div className="text-[10px] text-slate-400">Asiento contable fiduciario inmutable</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">Solana High-Speed RPC Egress</div>
                  <div className="text-[10px] text-slate-400">Envío de transacciones a 15,000+ TPS</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">CockroachDB Multi-Region Cluster</div>
                  <div className="text-[10px] text-slate-400">Consistencia transaccional serializable</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-bold">DIAN & SAT Compliance Gateway</div>
                  <div className="text-[10px] text-slate-400">Emisión de comprobantes fiscales</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Motor de Riesgo Predictivo & Oráculos */}
      {activeTab === 'risk' && (
        <div className="p-6 lg:p-8 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Scale className="w-6 h-6 text-amber-400" />
                Motor de Riesgo Predictivo & Feeds de Oráculos
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Calibración en tiempo real de tipos de cambio, volatilidad de colateral y evaluación de contrapartes.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs font-bold uppercase">
              Oráculos de Baja Latencia: 0.12ms
            </span>
          </div>

          {/* Oracle Feeds Table */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {oracleFeeds.map((feed, i) => (
              <div key={i} className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3 font-mono">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white font-black">{feed.pair}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    feed.change24h.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {feed.change24h}
                  </span>
                </div>

                <div className="text-2xl font-black text-emerald-400">
                  {feed.rate}
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-white/5">
                  <span>Latencia: <strong className="text-white">{feed.latency}</strong></span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 uppercase font-bold">
                    Riesgo: {feed.riskLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Risk Engine Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3 font-mono text-xs">
              <div className="text-white font-bold uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                FATF Travel Rule Compliance (VASP-to-VASP)
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                El sistema cifra la información de remitente y beneficiario dentro de un circuito ZK. Los datos solo se revelan ante requerimientos regulatorios auditados con firma multisig.
              </p>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10px] space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Protocolo:</span>
                  <span className="text-emerald-300 font-bold">OpenVASP / IVMS101 + ZKP</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Estado de Certificación:</span>
                  <span className="text-white font-bold">VALIDADO (Zero-Leakage)</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-3 font-mono text-xs">
              <div className="text-white font-bold uppercase flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Protección contra Desviación Cambiaria (Slippage Zero)
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                En caso de volatilidad repentina en mercados fiat o de stablecoins, el motor JIT ejecuta un hedge sintético en el pool de liquidez antes de liberar la transacción.
              </p>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10px] space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Límite de Desviación Permitido:</span>
                  <span className="text-amber-300 font-bold">0.05% Max Spread</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Fondo de Cobertura ECN:</span>
                  <span className="text-white font-bold">$2.4M USD en Reserva</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: BTG Pactual & FATF ZKP Ledger */}
      {activeTab === 'ledger' && (
        <div className="p-6 lg:p-8 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Landmark className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-tight">
                  BTG Pactual Sovereign Ledger & Cumplimiento FATF
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Sincronización con infraestructura de banca de inversión y custodia segregada de activos.
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono text-xs font-bold uppercase">
              Auditoría: Basilea III
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            <div className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Reserva Segregada</span>
              <div className="text-3xl font-black text-white">$4,850,200.00 <span className="text-xs text-slate-500">USD</span></div>
              <p className="text-[11px] text-slate-400">Custodia en fideicomiso independiente sin mezcla de pasivos.</p>
            </div>

            <div className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Capacidad de Liquidación</span>
              <div className="text-3xl font-black text-emerald-400">$1.2B <span className="text-xs text-slate-500">COP/Día</span></div>
              <p className="text-[11px] text-slate-400">Línea de crédito rotativa para compensación sub-segundo.</p>
            </div>

            <div className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Nodos de Validación</span>
              <div className="text-3xl font-black text-indigo-400">12 Nodos <span className="text-xs text-slate-500">K8s</span></div>
              <p className="text-[11px] text-slate-400">Multi-cloud AWS + Azure con aislamiento por VPC.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Roadmap */}
      {activeTab === 'roadmap' && (
        <div className="p-6 lg:p-8 bg-slate-950 border border-white/10 rounded-3xl space-y-6">
          <div className="pb-4 border-b border-white/10">
            <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
              <Globe className="w-6 h-6 text-emerald-400" />
              Roadmap de Implementación • LuminaX Sovereign FinOps Hub
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Hitos estratégicos hacia la interoperabilidad financiera global
            </p>
          </div>

          <div className="space-y-4">
            {[
              { id: '01', title: 'Integración Bridge API & SDK Universal', desc: 'Completar la fase de integración de Bridge API con protocolos mTLS y SDK universal para comercios y plataformas.', status: 'COMPLETADO', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
              { id: '02', title: 'Tokenización de Activos en Capa de Liquidación', desc: 'Ejecutar la tokenización de activos en la capa de liquidación mediante el motor Lumina Sovereign.', status: 'ACTIVO', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' },
              { id: '03', title: 'Auditoría Formal & Pentesting Kubernetes', desc: 'Realizar auditoría de seguridad formal, pentesting de contratos inteligentes y pruebas de carga en cluster Kubernetes.', status: 'EN PROCESO', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
              { id: '04', title: 'Sincronización Final Quantum Ledger (15,000+ TPS)', desc: 'Sincronización final del Quantum Ledger para escalabilidad masiva y alta concurrencia.', status: 'PLANIFICADO', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
              { id: '05', title: 'Activación del Nodo de Oráculos en Tiempo Real', desc: 'Activación del nodo de oráculos para la validación continua de riesgos y feeds cambiarios en tiempo real.', status: 'CALIBRACIÓN', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' }
            ].map((step, i) => (
              <div key={i} className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-mono font-black text-emerald-400 shrink-0 text-xs">
                    {step.id}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white font-mono">{step.title}</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{step.desc}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase border shrink-0 ${step.color}`}>
                  {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LumxGatewayFinanceDashboard;
