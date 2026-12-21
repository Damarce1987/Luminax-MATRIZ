import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Users,
  Package,
  ClipboardCheck,
  Plus,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Search,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Building2,
  FileText,
  Landmark,
  ShieldCheck,
  Filter
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import InventoryTable from './InventoryTable';
import AccountingWorksheet from './AccountingWorksheet';
import LuminaAssetInventoryDashboard from './LuminaAssetInventoryDashboard';

export interface LedgerEntry {
  id: string;
  date: string;
  pucCode: string;
  accountName: string;
  thirdParty: string;
  reference: string;
  description: string;
  debitCOP: number;
  creditCOP: number;
  category: 'Activo' | 'Pasivo' | 'Patrimonio' | 'Ingreso' | 'Gasto';
  status: 'Asentado' | 'Conciliado';
}

export interface SupplierInvoice {
  id: string;
  supplierName: string;
  nitOrTaxId: string;
  category: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  amountCOP: number;
  amountUSD: number;
  paymentMethod: 'PSE / ACH Colombia' | 'Stripe / Tarjeta Corp' | 'Transferencia Bancolombia' | 'Wire USD (Mercury)';
  status: 'Pendiente de Pago' | 'Pagado' | 'Programado';
  pucExpenseCode: string;
  pucExpenseName: string;
  paymentRef?: string;
}

const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'AS-2026-001',
    date: '2026-11-01',
    pucCode: '111005',
    accountName: 'Bancos Moneda Nacional / USD (Mercury & Bancolombia)',
    thirdParty: 'International Tech Group LLC',
    reference: 'SEV-1001',
    description: 'Ingreso por licenciamiento SaaS BioLLM (Exento IVA Art. 481 Lit. E)',
    debitCOP: 101303000,
    creditCOP: 0,
    category: 'Activo',
    status: 'Conciliado'
  },
  {
    id: 'AS-2026-002',
    date: '2026-11-01',
    pucCode: '415595',
    accountName: 'Ingresos Operacionales · Desarrollo de Software (CIIU 6201)',
    thirdParty: 'International Tech Group LLC',
    reference: 'SEV-1001',
    description: 'Contrapartida ingreso exportación de servicios tecnológicos',
    debitCOP: 0,
    creditCOP: 101303000,
    category: 'Ingreso',
    status: 'Conciliado'
  },
  {
    id: 'AS-2026-003',
    date: '2026-11-05',
    pucCode: '513520',
    accountName: 'Gastos de Procesamiento de Datos y Cloud',
    thirdParty: 'Vercel Inc. / Cloud Infra',
    reference: 'INV-VCL-2026',
    description: 'Infraestructura de despliegue serverless y edge network',
    debitCOP: 82000,
    creditCOP: 0,
    category: 'Gasto',
    status: 'Conciliado'
  },
  {
    id: 'AS-2026-004',
    date: '2026-11-05',
    pucCode: '111005',
    accountName: 'Bancos Moneda Nacional / USD (Mercury & Bancolombia)',
    thirdParty: 'Vercel Inc. / Cloud Infra',
    reference: 'INV-VCL-2026',
    description: 'Pago automático tarjeta corporativa ($20 USD)',
    debitCOP: 0,
    creditCOP: 82000,
    category: 'Activo',
    status: 'Conciliado'
  },
  {
    id: 'AS-2026-005',
    date: '2026-11-08',
    pucCode: '163505',
    accountName: 'Propiedad Intelectual & Patentes Registradas',
    thirdParty: 'LuminaOfSol S.A.S. Unipersonal',
    reference: 'ACTA-001-2026',
    description: 'Activación de activos intangibles y software propio DIAN',
    debitCOP: 250000000,
    creditCOP: 0,
    category: 'Activo',
    status: 'Asentado'
  },
  {
    id: 'AS-2026-006',
    date: '2026-11-08',
    pucCode: '321505',
    accountName: 'Superávit por Valorización de Intangibles',
    thirdParty: 'LuminaOfSol S.A.S. Unipersonal',
    reference: 'ACTA-001-2026',
    description: 'Consolidación patrimonial S.A.S. Unipersonal',
    debitCOP: 0,
    creditCOP: 250000000,
    category: 'Patrimonio',
    status: 'Asentado'
  }
];

const INITIAL_SUPPLIERS: SupplierInvoice[] = [
  {
    id: 'SUP-001',
    supplierName: 'GSE · Gestión de Seguridad Electrónica S.A.',
    nitOrTaxId: '900.204.272-8',
    category: 'Firma Digital & Certificados DIAN',
    invoiceNumber: 'GSE-FE-88412',
    issueDate: '2026-11-10',
    dueDate: '2026-11-30',
    amountCOP: 420000,
    amountUSD: 103,
    paymentMethod: 'PSE / ACH Colombia',
    status: 'Pendiente de Pago',
    pucExpenseCode: '511095',
    pucExpenseName: 'Honorarios y Certificaciones Digitales'
  },
  {
    id: 'SUP-002',
    supplierName: 'Cámara de Comercio de Bogotá (Registro Mercantil)',
    nitOrTaxId: '860.007.322-9',
    category: 'Derechos de Inscripción Actas SPV',
    invoiceNumber: 'CCB-REC-0440332',
    issueDate: '2026-11-12',
    dueDate: '2026-11-28',
    amountCOP: 295000,
    amountUSD: 73,
    paymentMethod: 'PSE / ACH Colombia',
    status: 'Pendiente de Pago',
    pucExpenseCode: '514005',
    pucExpenseName: 'Gastos Legales y Notariales'
  },
  {
    id: 'SUP-003',
    supplierName: 'Oxford PV Tech Hub',
    nitOrTaxId: 'GB-88412093',
    category: 'Proveedor Inventario · Celdas Perovskita',
    invoiceNumber: 'OXPV-2026-441',
    issueDate: '2026-11-15',
    dueDate: '2026-12-05',
    amountCOP: 4860000,
    amountUSD: 1200,
    paymentMethod: 'Wire USD (Mercury)',
    status: 'Pendiente de Pago',
    pucExpenseCode: '143505',
    pucExpenseName: 'Inventario de Hardware y Componentes'
  },
  {
    id: 'SUP-004',
    supplierName: 'LuminaOfSol Hardware Foundry',
    nitOrTaxId: '1042422227-1',
    category: 'Suministro Nodos RISC-V / Edge',
    invoiceNumber: 'FND-2026-019',
    issueDate: '2026-11-02',
    dueDate: '2026-11-18',
    amountCOP: 6480000,
    amountUSD: 1600,
    paymentMethod: 'Transferencia Bancolombia',
    status: 'Pagado',
    pucExpenseCode: '143505',
    pucExpenseName: 'Inventario de Hardware y Componentes',
    paymentRef: 'ACH-9920144'
  }
];

export const UnifiedLedgerSuppliersHub: React.FC = () => {
  const { inventory, fetchCoreData, isRefreshing } = useAppStore();
  const [activeTab, setActiveTab] = useState<'ledger' | 'suppliers' | 'inventory' | 'reconciliation'>('ledger');

  // Libro Mayor State (synced with Jupiter Bridge & Payments via localStorage)
  const [ledgerEntries, setLedgerEntries] = useState<LedgerEntry[]>(() => {
    try {
      const saved = localStorage.getItem('lumina_puc_ledger_entries');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback to initial
    }
    return INITIAL_LEDGER;
  });

  useEffect(() => {
    try {
      localStorage.setItem('lumina_puc_ledger_entries', JSON.stringify(ledgerEntries));
    } catch {
      // ignore quota errors
    }
  }, [ledgerEntries]);

  const [ledgerSearch, setLedgerSearch] = useState('');
  const [ledgerCategoryFilter, setLedgerCategoryFilter] = useState<string>('ALL');
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);
  const [newEntry, setNewEntry] = useState({
    pucCode: '513520',
    accountName: 'Gastos Operacionales / Servicios',
    thirdParty: '',
    reference: '',
    description: '',
    amountCOP: 0,
    entryType: 'DEBIT' as 'DEBIT' | 'CREDIT',
    category: 'Gasto' as LedgerEntry['category']
  });

  // Proveedores & CxP State
  const [suppliers, setSuppliers] = useState<SupplierInvoice[]>(INITIAL_SUPPLIERS);
  const [supplierFilter, setSupplierFilter] = useState<'ALL' | 'Pendiente de Pago' | 'Pagado'>('ALL');
  const [payingId, setPayingId] = useState<string | null>(null);
  const [showNewBillModal, setShowNewBillModal] = useState(false);
  const [newBill, setNewBill] = useState({
    supplierName: '',
    nitOrTaxId: '',
    category: 'Servicios Operativos',
    invoiceNumber: '',
    dueDate: new Date().toISOString().split('T')[0],
    amountCOP: 0,
    paymentMethod: 'PSE / ACH Colombia' as SupplierInvoice['paymentMethod'],
    pucExpenseCode: '513595',
    pucExpenseName: 'Servicios Generales y Tecnología'
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  // Totals for Libro Mayor
  const ledgerTotals = useMemo(() => {
    const totalDebits = ledgerEntries.reduce((sum, e) => sum + e.debitCOP, 0);
    const totalCredits = ledgerEntries.reduce((sum, e) => sum + e.creditCOP, 0);
    const pendingPayablesCOP = suppliers
      .filter((s) => s.status === 'Pendiente de Pago')
      .reduce((sum, s) => sum + s.amountCOP, 0);
    const paidSuppliersCOP = suppliers
      .filter((s) => s.status === 'Pagado')
      .reduce((sum, s) => sum + s.amountCOP, 0);
    return {
      totalDebits,
      totalCredits,
      difference: totalDebits - totalCredits,
      pendingPayablesCOP,
      paidSuppliersCOP
    };
  }, [ledgerEntries, suppliers]);

  const filteredLedger = useMemo(() => {
    return ledgerEntries.filter((e) => {
      const matchesCat = ledgerCategoryFilter === 'ALL' || e.category === ledgerCategoryFilter;
      const q = ledgerSearch.toLowerCase();
      const matchesQ =
        !q ||
        e.pucCode.toLowerCase().includes(q) ||
        e.accountName.toLowerCase().includes(q) ||
        e.thirdParty.toLowerCase().includes(q) ||
        e.reference.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [ledgerEntries, ledgerCategoryFilter, ledgerSearch]);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((s) => supplierFilter === 'ALL' || s.status === supplierFilter);
  }, [suppliers, supplierFilter]);

  const handlePaySupplier = (inv: SupplierInvoice) => {
    setPayingId(inv.id);
    setTimeout(() => {
      const refCode = `PAG-${Math.floor(100000 + Math.random() * 900000)}`;
      const today = new Date().toISOString().split('T')[0];

      // 1. Mark invoice as paid
      setSuppliers((prev) =>
        prev.map((s) => (s.id === inv.id ? { ...s, status: 'Pagado', paymentRef: refCode } : s))
      );

      // 2. Automatically post double-entry to Libro Mayor
      const debitEntry: LedgerEntry = {
        id: `AS-${Date.now()}-D`,
        date: today,
        pucCode: inv.pucExpenseCode,
        accountName: inv.pucExpenseName,
        thirdParty: inv.supplierName,
        reference: `${inv.invoiceNumber} (${refCode})`,
        description: `Pago factura proveedor ${inv.supplierName} vía ${inv.paymentMethod}`,
        debitCOP: inv.amountCOP,
        creditCOP: 0,
        category: inv.pucExpenseCode.startsWith('1') ? 'Activo' : 'Gasto',
        status: 'Conciliado'
      };
      const creditEntry: LedgerEntry = {
        id: `AS-${Date.now()}-C`,
        date: today,
        pucCode: '111005',
        accountName: 'Bancos Moneda Nacional / USD (Mercury & Bancolombia)',
        thirdParty: inv.supplierName,
        reference: `${inv.invoiceNumber} (${refCode})`,
        description: `Egreso bancario por pago a ${inv.supplierName}`,
        debitCOP: 0,
        creditCOP: inv.amountCOP,
        category: 'Activo',
        status: 'Conciliado'
      };

      setLedgerEntries((prev) => [debitEntry, creditEntry, ...prev]);
      setPayingId(null);
      triggerToast(
        `Pago ejecutado (${refCode}) por $${inv.amountCOP.toLocaleString('es-CO')} COP y contabilizado en el Libro Mayor (Partida Doble).`
      );
    }, 900);
  };

  const handleAddLedgerEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.thirdParty.trim() || newEntry.amountCOP <= 0) return;

    const today = new Date().toISOString().split('T')[0];
    const mainEntry: LedgerEntry = {
      id: `AS-${Date.now()}-1`,
      date: today,
      pucCode: newEntry.pucCode,
      accountName: newEntry.accountName,
      thirdParty: newEntry.thirdParty,
      reference: newEntry.reference || `MAN-${Math.floor(1000 + Math.random() * 9000)}`,
      description: newEntry.description || 'Registro contable manual PUC',
      debitCOP: newEntry.entryType === 'DEBIT' ? newEntry.amountCOP : 0,
      creditCOP: newEntry.entryType === 'CREDIT' ? newEntry.amountCOP : 0,
      category: newEntry.category,
      status: 'Asentado'
    };

    // Counterpart to keep double-entry balanced
    const counterpartEntry: LedgerEntry = {
      id: `AS-${Date.now()}-2`,
      date: today,
      pucCode: '111005',
      accountName: 'Bancos / Caja General (Contrapartida)',
      thirdParty: newEntry.thirdParty,
      reference: mainEntry.reference,
      description: `Contrapartida automática: ${mainEntry.description}`,
      debitCOP: newEntry.entryType === 'CREDIT' ? newEntry.amountCOP : 0,
      creditCOP: newEntry.entryType === 'DEBIT' ? newEntry.amountCOP : 0,
      category: 'Activo',
      status: 'Asentado'
    };

    setLedgerEntries((prev) => [mainEntry, counterpartEntry, ...prev]);
    setShowNewEntryModal(false);
    setNewEntry({
      pucCode: '513520',
      accountName: 'Gastos Operacionales / Servicios',
      thirdParty: '',
      reference: '',
      description: '',
      amountCOP: 0,
      entryType: 'DEBIT',
      category: 'Gasto'
    });
    triggerToast('Asiento de partida doble registrado en el Libro Mayor.');
  };

  const handleCreateSupplierBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBill.supplierName.trim() || newBill.amountCOP <= 0) return;

    const created: SupplierInvoice = {
      id: `SUP-${Date.now()}`,
      supplierName: newBill.supplierName,
      nitOrTaxId: newBill.nitOrTaxId || 'Por Validar',
      category: newBill.category,
      invoiceNumber: newBill.invoiceNumber || `FAC-${Math.floor(1000 + Math.random() * 9000)}`,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: newBill.dueDate,
      amountCOP: newBill.amountCOP,
      amountUSD: Math.round(newBill.amountCOP / 4050),
      paymentMethod: newBill.paymentMethod,
      status: 'Pendiente de Pago',
      pucExpenseCode: newBill.pucExpenseCode,
      pucExpenseName: newBill.pucExpenseName
    };

    setSuppliers((prev) => [created, ...prev]);
    setShowNewBillModal(false);
    setNewBill({
      supplierName: '',
      nitOrTaxId: '',
      category: 'Servicios Operativos',
      invoiceNumber: '',
      dueDate: new Date().toISOString().split('T')[0],
      amountCOP: 0,
      paymentMethod: 'PSE / ACH Colombia',
      pucExpenseCode: '513595',
      pucExpenseName: 'Servicios Generales y Tecnología'
    });
    triggerToast(`Factura de proveedor ${created.invoiceNumber} agregada a Cuentas por Pagar.`);
  };

  const handleExportLedgerCSV = () => {
    const headers = ['ID', 'Fecha', 'Codigo PUC', 'Cuenta', 'Tercero', 'Referencia', 'Descripcion', 'Debito COP', 'Credito COP', 'Categoria', 'Estado'];
    const rows = ledgerEntries.map((r) => [
      r.id,
      r.date,
      r.pucCode,
      `"${r.accountName}"`,
      `"${r.thirdParty}"`,
      r.reference,
      `"${r.description}"`,
      r.debitCOP,
      r.creditCOP,
      r.category,
      r.status
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `libro_mayor_luminaofsol_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Unified Header Banner */}
      <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
              <BookOpen className="w-4 h-4" />
              <span>ERP Operativo Unificado · LuminaOfSol S.A.S. Unipersonal (NIT 1042422227-1)</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Libro Mayor, Proveedores e Inventario
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Control contable por partida doble (PUC Colombia), gestión y pago directo a proveedores (CxP), inventario en stock y auditoría de activos.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-black/40 p-1.5 rounded-2xl border border-slate-800">
            {[
              { id: 'ledger', label: 'Libro Mayor (PUC)', icon: BookOpen },
              { id: 'suppliers', label: 'Proveedores y Pagos', icon: Users },
              { id: 'inventory', label: 'Inventario Operativo', icon: Package },
              { id: 'reconciliation', label: 'Auditoría Activos', icon: ClipboardCheck }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl bg-[#070B14] border border-slate-800 p-4">
            <span className="text-[10px] font-mono uppercase text-slate-400">Total Débitos (Libro Mayor)</span>
            <p className="text-xl font-black font-mono text-emerald-400 mt-1">
              ${ledgerTotals.totalDebits.toLocaleString('es-CO')} COP
            </p>
            <span className="text-[10px] text-slate-500">Partida Doble Verificada</span>
          </div>
          <div className="rounded-2xl bg-[#070B14] border border-slate-800 p-4">
            <span className="text-[10px] font-mono uppercase text-slate-400">Total Créditos (Libro Mayor)</span>
            <p className="text-xl font-black font-mono text-sky-400 mt-1">
              ${ledgerTotals.totalCredits.toLocaleString('es-CO')} COP
            </p>
            <span className="text-[10px] text-emerald-400 font-mono">
              {ledgerTotals.difference === 0 ? '✓ Balance Cuadrado ($0)' : `Diferencia: $${ledgerTotals.difference.toLocaleString('es-CO')}`}
            </span>
          </div>
          <div className="rounded-2xl bg-[#070B14] border border-slate-800 p-4">
            <span className="text-[10px] font-mono uppercase text-slate-400">Por Pagar a Proveedores</span>
            <p className="text-xl font-black font-mono text-amber-400 mt-1">
              ${ledgerTotals.pendingPayablesCOP.toLocaleString('es-CO')} COP
            </p>
            <span className="text-[10px] text-slate-500">
              {suppliers.filter((s) => s.status === 'Pendiente de Pago').length} facturas pendientes
            </span>
          </div>
          <div className="rounded-2xl bg-[#070B14] border border-slate-800 p-4">
            <span className="text-[10px] font-mono uppercase text-slate-400">Ítems en Inventario</span>
            <p className="text-xl font-black font-mono text-white mt-1">
              {inventory.length} SKU Activos
            </p>
            <span className="text-[10px] text-amber-400 font-mono">
              {inventory.filter((i) => i.status !== 'In Stock').length} alertas de reorden
            </span>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-emerald-300 text-xs font-mono"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB 1: LIBRO MAYOR (PUC) */}
      {activeTab === 'ledger' && (
        <div className="space-y-8">
          <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-tight">
                  Asientos Contables · Libro Mayor PUC
                </h3>
                <p className="text-xs text-slate-400">
                  Cada pago a proveedor o asiento manual actualiza automáticamente el balance en partida doble.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowNewEntryModal(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Registrar Asiento
                </button>
                <button
                  onClick={handleExportLedgerCSV}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  Exportar CSV
                </button>
              </div>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={ledgerSearch}
                  onChange={(e) => setLedgerSearch(e.target.value)}
                  placeholder="Buscar por código PUC, cuenta, tercero o factura..."
                  className="w-full bg-black/40 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {['ALL', 'Activo', 'Pasivo', 'Patrimonio', 'Ingreso', 'Gasto'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLedgerCategoryFilter(cat)}
                    className={`px-3 py-2 rounded-xl text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                      ledgerCategoryFilter === cat
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-black/30 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {cat === 'ALL' ? 'Todas' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-black/30">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-white/5 text-[10px] font-mono uppercase text-slate-400">
                    <th className="py-3 px-4">Fecha / Ref</th>
                    <th className="py-3 px-4">Código PUC & Cuenta</th>
                    <th className="py-3 px-4">Tercero / Detalle</th>
                    <th className="py-3 px-4 text-right">Débito (COP)</th>
                    <th className="py-3 px-4 text-right">Crédito (COP)</th>
                    <th className="py-3 px-4 text-center">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-xs">
                  {filteredLedger.map((entry) => (
                    <tr key={entry.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 px-4 font-mono">
                        <div className="text-white font-semibold">{entry.date}</div>
                        <div className="text-[10px] text-slate-500">{entry.reference}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded font-mono text-[10px] font-bold">
                            {entry.pucCode}
                          </span>
                          <span className="text-[10px] text-slate-500 uppercase">{entry.category}</span>
                        </div>
                        <div className="text-white font-semibold mt-1">{entry.accountName}</div>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="text-slate-200 font-medium">{entry.thirdParty}</div>
                        <div className="text-[11px] text-slate-400 truncate" title={entry.description}>
                          {entry.description}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-400">
                        {entry.debitCOP > 0 ? `$${entry.debitCOP.toLocaleString('es-CO')}` : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-sky-400">
                        {entry.creditCOP > 0 ? `$${entry.creditCOP.toLocaleString('es-CO')}` : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Integrated Accounting Worksheet (Regalías & Umbral Bancario) */}
          <AccountingWorksheet />
        </div>
      )}

      {/* TAB 2: PROVEEDORES Y PAGOS (CxP) */}
      {activeTab === 'suppliers' && (
        <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">
                Directorio de Proveedores y Cuentas por Pagar
              </h3>
              <p className="text-xs text-slate-400">
                Ejecuta pagos a proveedores locales (PSE/ACH) e internacionales (Mercury/Stripe) con asiento contable automático.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex bg-black/40 p-1 rounded-xl border border-slate-800">
                {(['ALL', 'Pendiente de Pago', 'Pagado'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setSupplierFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                      supplierFilter === st ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {st === 'ALL' ? 'Todos' : st}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowNewBillModal(true)}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Nueva Factura Proveedor
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-black/30">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-white/5 text-[10px] font-mono uppercase text-slate-400">
                  <th className="py-3 px-4">Proveedor / NIT</th>
                  <th className="py-3 px-4">Factura / Vencimiento</th>
                  <th className="py-3 px-4">Cuenta PUC & Método</th>
                  <th className="py-3 px-4 text-right">Valor a Pagar</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-right">Acción de Pago</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-xs">
                {filteredSuppliers.map((sup) => (
                  <tr key={sup.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-bold text-white">{sup.supplierName}</div>
                      <div className="text-[10px] font-mono text-slate-400">
                        ID/NIT: {sup.nitOrTaxId} · {sup.category}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono">
                      <div className="text-indigo-300 font-semibold">{sup.invoiceNumber}</div>
                      <div className="text-[10px] text-slate-500">Vence: {sup.dueDate}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-slate-300 font-medium">{sup.paymentMethod}</div>
                      <div className="text-[10px] font-mono text-slate-500">
                        PUC {sup.pucExpenseCode} · {sup.pucExpenseName}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono">
                      <div className="text-white font-bold">${sup.amountCOP.toLocaleString('es-CO')} COP</div>
                      <div className="text-[10px] text-slate-400">≈ ${sup.amountUSD.toLocaleString()} USD</div>
                    </td>
                    <td className="py-4 px-4">
                      {sup.status === 'Pagado' ? (
                        <div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" />
                            Pagado
                          </span>
                          {sup.paymentRef && (
                            <div className="text-[9px] font-mono text-slate-500 mt-1">Ref: {sup.paymentRef}</div>
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                          <Clock className="w-3 h-3" />
                          Pendiente de Pago
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      {sup.status !== 'Pagado' ? (
                        <button
                          onClick={() => handlePaySupplier(sup)}
                          disabled={payingId === sup.id}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[11px] font-mono font-bold transition-all shadow-lg shadow-emerald-600/20 inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          {payingId === sup.id ? 'Procesando...' : 'Pagar & Asentar'}
                        </button>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500">Contabilizado en Libro Mayor</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: INVENTARIO OPERATIVO */}
      {activeTab === 'inventory' && (
        <div className="rounded-3xl bg-[#0C1220] border border-slate-800 p-6 md:p-8 shadow-xl">
          <div className="mb-6">
            <h3 className="text-lg font-black text-white uppercase tracking-tight">
              Control de Inventario y Puntos de Reorden
            </h3>
            <p className="text-xs text-slate-400">
              Gestión en vivo de existencias, proveedores asociados, tiempos de entrega (lead time) y demanda diaria.
            </p>
          </div>
          <InventoryTable items={inventory} onItemAdded={() => fetchCoreData()} isLoading={isRefreshing} />
        </div>
      )}

      {/* TAB 4: AUDITORÍA DE ACTIVOS Y CONTRATOS */}
      {activeTab === 'reconciliation' && (
        <LuminaAssetInventoryDashboard />
      )}

      {/* Modal: Nuevo Asiento Contable */}
      <AnimatePresence>
        {showNewEntryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0C1220] border border-slate-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h4 className="text-lg font-black text-white">Nuevo Asiento en Libro Mayor</h4>
                <button onClick={() => setShowNewEntryModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>
              <form onSubmit={handleAddLedgerEntry} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Código PUC</label>
                    <input
                      type="text"
                      required
                      value={newEntry.pucCode}
                      onChange={(e) => setNewEntry({ ...newEntry, pucCode: e.target.value })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Naturaleza</label>
                    <select
                      value={newEntry.entryType}
                      onChange={(e) => setNewEntry({ ...newEntry, entryType: e.target.value as 'DEBIT' | 'CREDIT' })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    >
                      <option value="DEBIT">Débito (Gasto / Activo)</option>
                      <option value="CREDIT">Crédito (Ingreso / Pasivo)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Nombre de Cuenta PUC</label>
                  <input
                    type="text"
                    required
                    value={newEntry.accountName}
                    onChange={(e) => setNewEntry({ ...newEntry, accountName: e.target.value })}
                    className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Tercero / Proveedor / Cliente</label>
                    <input
                      type="text"
                      required
                      value={newEntry.thirdParty}
                      onChange={(e) => setNewEntry({ ...newEntry, thirdParty: e.target.value })}
                      placeholder="Ej. AWS / DIAN / Cliente"
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Valor (COP)</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={newEntry.amountCOP || ''}
                      onChange={(e) => setNewEntry({ ...newEntry, amountCOP: Number(e.target.value) })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Descripción / Concepto</label>
                  <input
                    type="text"
                    value={newEntry.description}
                    onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                    placeholder="Detalle del movimiento contable..."
                    className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowNewEntryModal(false)} className="px-4 py-2 bg-white/5 rounded-xl text-slate-300">
                    Cancelar
                  </button>
                  <button type="submit" className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl">
                    Guardar Asiento
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Nueva Factura de Proveedor */}
      <AnimatePresence>
        {showNewBillModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0C1220] border border-slate-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h4 className="text-lg font-black text-white">Registrar Factura de Proveedor (CxP)</h4>
                <button onClick={() => setShowNewBillModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>
              <form onSubmit={handleCreateSupplierBill} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Nombre Proveedor</label>
                    <input
                      type="text"
                      required
                      value={newBill.supplierName}
                      onChange={(e) => setNewBill({ ...newBill, supplierName: e.target.value })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">NIT / Tax ID</label>
                    <input
                      type="text"
                      value={newBill.nitOrTaxId}
                      onChange={(e) => setNewBill({ ...newBill, nitOrTaxId: e.target.value })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">N.º Factura</label>
                    <input
                      type="text"
                      value={newBill.invoiceNumber}
                      onChange={(e) => setNewBill({ ...newBill, invoiceNumber: e.target.value })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Valor COP</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={newBill.amountCOP || ''}
                      onChange={(e) => setNewBill({ ...newBill, amountCOP: Number(e.target.value) })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Método de Pago</label>
                    <select
                      value={newBill.paymentMethod}
                      onChange={(e) => setNewBill({ ...newBill, paymentMethod: e.target.value as any })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    >
                      <option value="PSE / ACH Colombia">PSE / ACH Colombia</option>
                      <option value="Stripe / Tarjeta Corp">Stripe / Tarjeta Corp</option>
                      <option value="Transferencia Bancolombia">Transferencia Bancolombia</option>
                      <option value="Wire USD (Mercury)">Wire USD (Mercury)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Fecha Vencimiento</label>
                    <input
                      type="date"
                      value={newBill.dueDate}
                      onChange={(e) => setNewBill({ ...newBill, dueDate: e.target.value })}
                      className="w-full bg-black/40 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowNewBillModal(false)} className="px-4 py-2 bg-white/5 rounded-xl text-slate-300">
                    Cancelar
                  </button>
                  <button type="submit" className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl">
                    Agregar Cuenta por Pagar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UnifiedLedgerSuppliersHub;
