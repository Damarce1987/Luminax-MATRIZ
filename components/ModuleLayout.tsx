import React, { Suspense, lazy, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import {
  CreditCard,
  Rocket,
  DollarSign,
  Landmark,
  FileText,
  ShieldCheck,
  Globe,
  TrendingUp,
  Coins,
  FileSignature,
  Building2,
  Compass,
  ArrowRightLeft,
  Terminal,
  FolderKanban,
  Leaf,
  Bot
} from 'lucide-react';

// Core Unified Business Modules (Lazy-loaded for performance)
// 1. Pagos & Tesorería
const LumxGatewayFinanceDashboard = lazy(() => import('./LumxGatewayFinanceDashboard'));
const LuminaAssetOrchestrationAutopilotHub = lazy(() => import('./LuminaAssetOrchestrationAutopilotHub'));
const FinanceDashboard = lazy(() => import('./FinanceDashboard'));
const LuminaXTreasuryManager = lazy(() => import('./LuminaXTreasuryManager'));
const JupiterBridgeIntegrator = lazy(() => import('./JupiterBridgeIntegrator'));

// 2. Facturación & DIAN
const LuminaDianElectronicInvoicing = lazy(() => import('./LuminaDianElectronicInvoicing'));
const LuminaDianSpecificReportsAndCfe = lazy(() => import('./LuminaDianSpecificReportsAndCfe'));
const LuminaDianFiscalDashboard = lazy(() => import('./LuminaDianFiscalDashboard'));
const LuminaIrs1120RadComplianceReport = lazy(() => import('./LuminaIrs1120RadComplianceReport'));
const ExportInvoiceBorrador = lazy(() => import('./ExportInvoiceBorrador'));

// 3. Libro Mayor, Proveedores & Inventario
const UnifiedLedgerSuppliersHub = lazy(() => import('./UnifiedLedgerSuppliersHub'));

// 4. Modelos de Negocio & RWA
const LuminaOracleBusinessModelSimulator = lazy(() => import('./LuminaOracleBusinessModelSimulator'));
const LuminaRwaMarketTimingGate = lazy(() => import('./LuminaRwaMarketTimingGate'));
const LuminaOfSolHub = lazy(() => import('./LuminaOfSolHub'));
const LuminaRwaExchangeRegulatoryHub = lazy(() => import('./LuminaRwaExchangeRegulatoryHub'));
const ContractScopeExclusionAudit = lazy(() => import('./ContractScopeExclusionAudit'));
const DeterministicValidatorAuditHub = lazy(() => import('./DeterministicValidatorAuditHub'));

// 5. Gobernanza S.A.S. & Actas
const ActasPendientesWidget = lazy(() =>
  import('../src/components/SovereignShell/ActasPendientesWidget').then((m) => ({
    default: m.ActasPendientesWidget
  }))
);
const LuminaSurgicalLiquidationHub = lazy(() => import('./LuminaSurgicalLiquidationHub'));
const LuminaPatrimonialSanitationHub = lazy(() => import('./LuminaPatrimonialSanitationHub'));
const LuminaStrategicPlan2027 = lazy(() => import('./LuminaStrategicPlan2027'));
const LuminaCrossBorderShieldPIE = lazy(() => import('./LuminaCrossBorderShieldPIE'));
const ProjectManagementDashboard = lazy(() => import('./ProjectManagementDashboard'));
const LuminaAnmEnvironmentalSpvHub = lazy(() => import('./LuminaAnmEnvironmentalSpvHub'));
const LuminaInstitutionalBotAssistant = lazy(() => import('./LuminaInstitutionalBotAssistant'));
const ChamberEnvironmentalRumcoPanel = lazy(() => import('./ChamberEnvironmentalRumcoPanel'));

interface ModuleLayoutProps {
  states?: any;
}

const LoadingModule = () => (
  <div className="w-full py-16 flex flex-col items-center justify-center space-y-4">
    <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
    <p className="text-[10px] font-mono text-emerald-400/70 uppercase tracking-widest">
      Cargando Módulo Operativo...
    </p>
  </div>
);

interface TabItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HubSubNav: React.FC<{
  title: string;
  subtitle: string;
  tabs: TabItem[];
  activeTab: string;
  onSelect: (id: string) => void;
  accentColor?: string;
}> = ({ title, subtitle, tabs, activeTab, onSelect, accentColor = 'text-emerald-400' }) => (
  <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-5 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl">
    <div>
      <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${accentColor}`}>
        {subtitle}
      </span>
      <h2 className="text-xl md:text-2xl font-black text-white tracking-tight mt-0.5">{title}</h2>
    </div>
    <div className="flex flex-wrap gap-2 bg-black/40 p-1.5 rounded-2xl border border-slate-800">
      {tabs.map((tab) => {
        const IconComp = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isActive
                ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <IconComp className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

const ModuleLayout: React.FC<ModuleLayoutProps> = () => {
  const { activeHub } = useAppStore();

  const [pagosTab, setPagosTab] = useState<'gateway' | 'jupiter' | 'autopilot' | 'summary' | 'treasury'>('gateway');
  const [facturasTab, setFacturasTab] = useState<'emit' | 'verifier' | 'fiscal' | 'international'>('emit');
  const [negociosTab, setNegociosTab] = useState<'simulator' | 'rwa' | 'trade' | 'validator' | 'anm-spv'>('simulator');
  const [corpTab, setCorpTab] = useState<'actas' | 'env-rumco' | 'sanitation' | 'plan2027' | 'project' | 'bot-assistant'>('actas');

  if (!activeHub) return null;

  return (
    <Suspense fallback={<LoadingModule />}>
      <AnimatePresence mode="wait">
        {/* 1. PAGOS & TESORERÍA */}
        {activeHub === 'pagos' && (
          <motion.div
            key="pagos-hub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <HubSubNav
              subtitle="01 · Cobros, Pasarelas y Liquidez"
              title="Pagos & Tesorería"
              accentColor="text-emerald-400"
              activeTab={pagosTab}
              onSelect={(id) => setPagosTab(id as any)}
              tabs={[
                { id: 'gateway', label: 'Pasarela PSE / Stripe / Crypto', icon: CreditCard },
                { id: 'jupiter', label: 'Puente Jupiter (Beta)', icon: ArrowRightLeft },
                { id: 'autopilot', label: 'Orquestación & Webhooks', icon: Rocket },
                { id: 'summary', label: 'Balance e Impuestos', icon: DollarSign },
                { id: 'treasury', label: 'Tesorería y Bonos', icon: Landmark }
              ]}
            />
            {pagosTab === 'gateway' && <LumxGatewayFinanceDashboard />}
            {pagosTab === 'jupiter' && <JupiterBridgeIntegrator />}
            {pagosTab === 'autopilot' && <LuminaAssetOrchestrationAutopilotHub />}
            {pagosTab === 'summary' && <FinanceDashboard />}
            {pagosTab === 'treasury' && <LuminaXTreasuryManager />}
          </motion.div>
        )}

        {/* 2. FACTURACIÓN & DIAN */}
        {activeHub === 'facturas' && (
          <motion.div
            key="facturas-hub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <HubSubNav
              subtitle="02 · Facturación Electrónica & Cumplimiento"
              title="Facturas & DIAN (UBL 2.1)"
              accentColor="text-blue-400"
              activeTab={facturasTab}
              onSelect={(id) => setFacturasTab(id as any)}
              tabs={[
                { id: 'emit', label: 'Emitir Factura UBL 2.1', icon: FileText },
                { id: 'verifier', label: 'Verificador CUFE & Reportes', icon: ShieldCheck },
                { id: 'fiscal', label: 'Panel Fiscal & GSE', icon: Landmark },
                { id: 'international', label: 'IRS 1120-RAD & Exportación', icon: Globe }
              ]}
            />
            {facturasTab === 'emit' && <LuminaDianElectronicInvoicing />}
            {facturasTab === 'verifier' && <LuminaDianSpecificReportsAndCfe />}
            {facturasTab === 'fiscal' && <LuminaDianFiscalDashboard />}
            {facturasTab === 'international' && (
              <div className="space-y-8">
                <LuminaIrs1120RadComplianceReport />
                <ExportInvoiceBorrador />
              </div>
            )}
          </motion.div>
        )}

        {/* 3. LIBRO MAYOR, PROVEEDORES E INVENTARIO */}
        {activeHub === 'contabilidad' && (
          <motion.div
            key="contabilidad-hub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <UnifiedLedgerSuppliersHub />
          </motion.div>
        )}

        {/* 4. MODELOS DE NEGOCIO & ALCANCE CONTRACTUAL */}
        {activeHub === 'negocios' && (
          <motion.div
            key="negocios-hub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <HubSubNav
              subtitle="04 · Proyección SaaS/Tech & Aislamiento de Riesgos"
              title="Modelos de Negocio & Contratos"
              accentColor="text-amber-400"
              activeTab={negociosTab}
              onSelect={(id) => setNegociosTab(id as any)}
              tabs={[
                { id: 'simulator', label: 'Simulador SaaS & ROI', icon: TrendingUp },
                { id: 'trade', label: 'Contratos & Exclusión (Cero Agro/INVIMA)', icon: ShieldCheck },
                { id: 'validator', label: 'Auditoría IA & Determinismo', icon: Terminal },
                { id: 'rwa', label: 'Marco Conceptual RWA', icon: Coins },
                { id: 'anm-spv', label: 'ANM, RUCOM & Reciclaje SPV', icon: Leaf }
              ]}
            />
            {negociosTab === 'simulator' && <LuminaOracleBusinessModelSimulator />}
            {negociosTab === 'trade' && <ContractScopeExclusionAudit />}
            {negociosTab === 'validator' && <DeterministicValidatorAuditHub />}
            {negociosTab === 'rwa' && (
              <div className="space-y-8">
                <LuminaRwaMarketTimingGate />
                <LuminaOfSolHub />
                <LuminaRwaExchangeRegulatoryHub />
              </div>
            )}
            {negociosTab === 'anm-spv' && <LuminaAnmEnvironmentalSpvHub />}
          </motion.div>
        )}

        {/* 5. GOBERNANZA S.A.S. & ACTAS */}
        {activeHub === 'corporativo' && (
          <motion.div
            key="corporativo-hub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <HubSubNav
              subtitle="05 · Estructura Unipersonal & Cámara de Comercio"
              title="Gobernanza S.A.S. & Actas"
              accentColor="text-violet-400"
              activeTab={corpTab}
              onSelect={(id) => setCorpTab(id as any)}
              tabs={[
                { id: 'actas', label: 'Actas SPV & Liquidación', icon: FileSignature },
                { id: 'env-rumco', label: 'Licencias, Reciclaje & RUMCO', icon: Leaf },
                { id: 'sanitation', label: 'Saneamiento Patrimonial', icon: Building2 },
                { id: 'project', label: 'Gestión de Proyecto', icon: FolderKanban },
                { id: 'plan2027', label: 'Plan 2027 & Blindaje PIE', icon: Compass },
                { id: 'bot-assistant', label: 'Bot Institucional & Minutas', icon: Bot }
              ]}
            />
            {corpTab === 'actas' && (
              <div className="space-y-8">
                <ActasPendientesWidget onOpenEnvRumco={() => setCorpTab('env-rumco')} />
                <LuminaSurgicalLiquidationHub />
              </div>
            )}
            {corpTab === 'env-rumco' && <ChamberEnvironmentalRumcoPanel />}
            {corpTab === 'sanitation' && <LuminaPatrimonialSanitationHub />}
            {corpTab === 'project' && <ProjectManagementDashboard />}
            {corpTab === 'plan2027' && (
              <div className="space-y-8">
                <LuminaStrategicPlan2027 />
                <LuminaCrossBorderShieldPIE />
              </div>
            )}
            {corpTab === 'bot-assistant' && <LuminaInstitutionalBotAssistant />}
          </motion.div>
        )}
      </AnimatePresence>
    </Suspense>
  );
};

export default ModuleLayout;
