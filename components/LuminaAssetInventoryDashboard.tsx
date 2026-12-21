import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardList, 
  Globe, 
  ExternalLink, 
  ShieldCheck, 
  Layers, 
  Database, 
  TrendingUp, 
  RefreshCcw,
  Search,
  Download,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  Cpu,
  MapPin,
  Scale,
  Zap,
  Filter,
  ArrowRight,
  ShieldAlert,
  Radio,
  FileCheck2,
  Wrench,
  Eye,
  Plus,
  Terminal,
  Activity,
  HardDrive,
  Lock,
  Sliders,
  Check,
  Clock
} from 'lucide-react';

// ==========================================
// DATA TYPES FOR RECONCILIATION
// ==========================================

export interface DigitalContractAsset {
  contractId: string;
  assetCode: string;
  name: string;
  category: 'Activos Físicos & Minerales' | 'Infraestructura Digital' | 'Propiedad Intelectual' | 'Cumplimiento & Legal' | 'Hardware Foundry' | 'Reinax OS RISC-V';
  titular: string; // Must be Jhoana Cabana NIT 1042422227-1
  contractExpectedQty: number;
  unit: string;
  legalFramework: string;
  blockchainHash: string;
  contractDate: string;
  valueUsd: number;
}

export interface PhysicalFieldReport {
  reportId: string;
  assetCode: string;
  reportedPhysicalQty: number;
  reportedCondition: 'Operativo' | 'En Duda' | 'Inaccesible' | 'Tercero No Autorizado' | 'En Tránsito';
  inspectionSource: string;
  geolocation: string;
  inspector: string;
  reportedDate: string;
  evidenceNotes: string;
}

export type DiscrepancySeverity = 'Crítica' | 'Moderada' | 'Leve' | 'Ninguna';

export interface ReconciliationItem {
  id: string;
  assetCode: string;
  name: string;
  category: DigitalContractAsset['category'];
  contract: DigitalContractAsset;
  report?: PhysicalFieldReport;
  hasDiscrepancy: boolean;
  deltaQty: number;
  variancePercentage: number;
  discrepancyType?: 'DÉFICIT_FÍSICO' | 'EXCESO_SIN_CONTRATO' | 'CONFLICTO_TITULARIDAD' | 'NODOS_SIN_TELEMETRÍA' | 'DISCREPANCIA_CHIP_RISCV' | 'COINCIDENCIA_EXACTA';
  severity: DiscrepancySeverity;
  discrepancyReason?: string;
  legalActionPlan?: string;
  status: 'RECONCILIADO' | 'DISCREPANCIA_DETECTADA';
}

// ==========================================
// REGISTERED SOVEREIGN DIGITAL CONTRACTS
// ==========================================
const INITIAL_CONTRACTS: DigitalContractAsset[] = [
  {
    contractId: 'CTO-CHIP-REINAX-RISCV-064',
    assetCode: 'CHIP-REINAX-64',
    name: 'Chip Reinax OS // Luminax RISC-V Telemetry Controller',
    category: 'Reinax OS RISC-V',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 64,
    unit: 'Controladores RISC-V TEE',
    legalFramework: 'Micro-kernel Inmutable Reinax OS / Syscalls Hardware TEE',
    blockchainHash: 'reinax_riscv_tee_tokio_rocksdb_64x_1042422227',
    contractDate: '2025-03-01',
    valueUsd: 1920000
  },
  {
    contractId: 'CTO-ERP-CLOUD-016',
    assetCode: 'ERP-CLOUD-16',
    name: 'Licencias SaaS, Módulos ERP & Base de Datos Contable S.A.S.',
    category: 'Infraestructura Digital',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 16,
    unit: 'Módulos Cloud Activos',
    legalFramework: 'Objeto Social CIIU 6201 / 6202 · Software Empresarial S.A.S.',
    blockchainHash: 'lumina_erp_saas_cloud_1042422227_verified',
    contractDate: '2025-02-15',
    valueUsd: 48000
  },
  {
    contractId: 'CTO-NODE-SOL-016',
    assetCode: 'INFRA-NODE-16',
    name: 'Nodos Neurales & Validadores Cuánticos Dogger Bank',
    category: 'Infraestructura Digital',
    titular: 'Dr. Jhoana Paola Cabana Herrera (100% Unipersonal)',
    contractExpectedQty: 16,
    unit: 'Nodos Bare-Metal Dedicados',
    legalFramework: 'SLA Edge Computing Kubernetes Clúster V-2030',
    blockchainHash: 'qdrant_tensor_node_99a8b7c61042422227',
    contractDate: '2025-01-10',
    valueUsd: 480000
  },
  {
    contractId: 'CTO-PI-CAN486-BIO',
    assetCode: 'PI-BIO-005',
    name: 'Algoritmos Bio-Híbridos & Teoría Mineralis',
    category: 'Propiedad Intelectual',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 5,
    unit: 'Patentes & Secretos Industriales',
    legalFramework: 'Decisión 486 CAN Art. 260 / Ley 256 de 1996',
    blockchainHash: 'can486_art260_vault_zkp_77391a0f',
    contractDate: '2024-08-20',
    valueUsd: 12500000
  },
  {
    contractId: 'CTO-DIAN-FISCAL-008',
    assetCode: 'LEGAL-DIAN-08',
    name: 'Habilitación Facturación Electrónica & Form 160 DIAN',
    category: 'Cumplimiento & Legal',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 8,
    unit: 'Resoluciones & Certificados UBL 2.1',
    legalFramework: 'Estatuto Tributario Art. 616-1 / DIAN Res. 000165',
    blockchainHash: 'dian_ubl21_cufe_firmadigital_1042422227',
    contractDate: '2025-02-01',
    valueUsd: 250000
  },
  {
    contractId: 'CTO-LUM-BRAND-COL',
    assetCode: 'BRAND-LUM-001',
    name: 'Marca Comercial Lumina / LuminaOfSol Colombia',
    category: 'Propiedad Intelectual',
    titular: 'Dr. Jhoana Paola Cabana Herrera (100% Unipersonal)',
    contractExpectedQty: 1,
    unit: 'Registro Exclusivo de Marca',
    legalFramework: 'Superintendencia de Industria y Comercio (SIC) / Decisión 486',
    blockchainHash: 'sic_colombia_marca_luminaofsol_2025',
    contractDate: '2024-05-18',
    valueUsd: 3200000
  },
  {
    contractId: 'CTO-HW-FOUNDRY-048',
    assetCode: 'HW-FND-48',
    name: 'Sensores LoRaWAN & Hardware Criptográfico Foundry',
    category: 'Hardware Foundry',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 48,
    unit: 'Módulos Físicos de Telemetría',
    legalFramework: 'Acta de Custodia & Importación DIAN Arancel 8471',
    blockchainHash: 'foundry_hw_lora_iot_8293bc1042422227',
    contractDate: '2025-01-28',
    valueUsd: 310000
  },
  {
    contractId: 'CTO-ENV-RAEE-001',
    assetCode: 'ENV-RAEE-01',
    name: 'Licencia Ambiental Posconsumo RAEE E&E',
    category: 'Cumplimiento & Legal',
    titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
    contractExpectedQty: 1,
    unit: 'Certificación Ambiental ANLA/MADS',
    legalFramework: 'Ley 1672 de 2013 Gestión Integral RAEE',
    blockchainHash: 'anla_mads_raee_cert_1042422227_green',
    contractDate: '2024-09-12',
    valueUsd: 150000
  }
];

// ==========================================
// RECEIVED PHYSICAL FIELD / AUDIT REPORTS
// ==========================================
const INITIAL_FIELD_REPORTS: PhysicalFieldReport[] = [
  {
    reportId: 'REP-RISCV-TELEMETRY-2026-08',
    assetCode: 'CHIP-REINAX-64',
    reportedPhysicalQty: 60, // 4 missing / unacknowledged edge chips!
    reportedCondition: 'En Duda',
    inspectionSource: 'Reinax OS Syscalls (sys_riscv_probe_telemetry) & Tokio Runtime Event Loop',
    geolocation: 'Nodos de Borde Descentralizados (Edge Hardware Clusters)',
    inspector: 'Luminax RISC-V Telemetry Controller Daemon (RocksDB Cached)',
    reportedDate: '2026-11-03',
    evidenceNotes: 'Telemetría en tiempo real: 60 chips RISC-V respondiendo en microsegundos con TEE Enclave activo. 4 chips de borde no emitieron pulso de telemetría hacia RocksDB. Discrepancia detectada en tiempo real.'
  },
  {
    reportId: 'REP-ERP-CLOUD-2026-01',
    assetCode: 'ERP-CLOUD-16',
    reportedPhysicalQty: 16,
    reportedCondition: 'Operativo',
    inspectionSource: 'Verificación de Módulos Cloud ERP, DIAN UBL 2.1 & Libro Mayor PUC',
    geolocation: 'Infraestructura Cloud S.A.S. · Barranquilla / Edge',
    inspector: 'Auditoría Interna LuminaOfSol S.A.S.',
    reportedDate: '2026-11-26',
    evidenceNotes: 'Los 16 módulos de software ERP, facturación DIAN y libro mayor coinciden 100% con el objeto social CIIU 6201/6202. Sin exposición agro ni carga física.'
  },
  {
    reportId: 'REP-NODE-PING-2026-02',
    assetCode: 'INFRA-NODE-16',
    reportedPhysicalQty: 12, // 4 missing!
    reportedCondition: 'En Duda',
    inspectionSource: 'Escaneo de Ping Hardware Datacenter Dogger Bank',
    geolocation: 'North Sea Offshore Cluster (54.7° N, 1.9° E)',
    inspector: 'Agente Guardián AEGIS-Q Auto-Daemon',
    reportedDate: '2026-07-21',
    evidenceNotes: 'Solo 12 servidores físicos responden a la firma cuántica. 4 bastidores se encuentran apagados o desconectados físicamente del switch primario.'
  },
  {
    reportId: 'REP-PI-AUDIT-2026-03',
    assetCode: 'PI-BIO-005',
    reportedPhysicalQty: 5, // Exact match
    reportedCondition: 'Operativo',
    inspectionSource: 'Auditoría Criptográfica Bóveda Homomórfica',
    geolocation: 'Almacenamiento Descentralizado Qdrant Vectorial',
    inspector: 'Dr. Jhoana Paola Cabana Herrera (Revisión Soberana)',
    reportedDate: '2026-07-21',
    evidenceNotes: 'Los 5 algoritmos y secretos industriales coinciden bit a bit con los hashes criptográficos protegidos bajo la Decisión 486 CAN Art. 260.'
  },
  {
    reportId: 'REP-DIAN-STATUS-2026-04',
    assetCode: 'LEGAL-DIAN-08',
    reportedPhysicalQty: 8, // Exact match
    reportedCondition: 'Operativo',
    inspectionSource: 'Sincronizador API DIAN Colombia MUISCA / Factura Electrónica',
    geolocation: 'Servidores DIAN Bogotá D.C.',
    inspector: 'Pasarela Fiscal UBL 2.1 Certificada',
    reportedDate: '2026-07-21',
    evidenceNotes: '8 resoluciones de numeración, formularios 160 y claves técnicas UBL 2.1 vigentes sin observaciones tributarias.'
  },
  {
    reportId: 'REP-BRAND-AUDIT-2026-05',
    assetCode: 'BRAND-LUM-001',
    reportedPhysicalQty: 2, // Excess / Unauthorized usage detected!
    reportedCondition: 'Tercero No Autorizado',
    inspectionSource: 'Monitoreo de Marcas & Noticia Hacienda Santa Bárbara Bogotá (Cine Colombia)',
    geolocation: 'Usaquén, Bogotá D.C. - Cra 7 # 115-60',
    inspector: 'Centinela Legal LuminaOfSol Web Scraping',
    reportedDate: '2026-07-21',
    evidenceNotes: 'ALERTA: Se detectó despliegue comercial del nombre "Lumina" en distrito gastronómico/cultural sin contrato de licencia, sin cesión ni pago de regalías a la titular exclusiva Dr. Jhoana Paola Cabana Herrera.'
  },
  {
    reportId: 'REP-HW-FOUNDRY-2026-06',
    assetCode: 'HW-FND-48',
    reportedPhysicalQty: 46, // 2 missing!
    reportedCondition: 'Operativo',
    inspectionSource: 'Conteo Físico en Bodega de Custodia Barranquilla',
    geolocation: 'Zona Franca Barranquilla - Lote 14',
    inspector: 'Colaborador Oficial Logística (Firma Digital)',
    reportedDate: '2026-07-19',
    evidenceNotes: 'Inventario físico registró 46 módulos de sensores. Faltan 2 transceptores LoRaWAN asignados según contrato de importación CTO-HW-FOUNDRY-048.'
  },
  {
    reportId: 'REP-ENV-RAEE-2026-07',
    assetCode: 'ENV-RAEE-01',
    reportedPhysicalQty: 1, // Match
    reportedCondition: 'Operativo',
    inspectionSource: 'Veeduría Ambiental Posconsumo RAEE Colombia',
    geolocation: 'Nivel Nacional - Puntos de Recolección',
    inspector: 'Mesa de Trabajo Ambiental Soberana',
    reportedDate: '2026-07-20',
    evidenceNotes: 'Punto de recolección selectiva registrado y en regla de acuerdo con la Ley 1672 de 2013.'
  }
];

// ==========================================
// AUTOMATED RECONCILIATION ENGINE LOGIC
// ==========================================
function executeReconciliation(
  contracts: DigitalContractAsset[], 
  reports: PhysicalFieldReport[]
): ReconciliationItem[] {
  return contracts.map((contract) => {
    const report = reports.find(r => r.assetCode === contract.assetCode);
    
    // If no physical report exists for this digital contract
    if (!report) {
      return {
        id: `rec-${contract.contractId}`,
        assetCode: contract.assetCode,
        name: contract.name,
        category: contract.category,
        contract,
        hasDiscrepancy: true,
        deltaQty: -contract.contractExpectedQty,
        variancePercentage: -100,
        discrepancyType: 'DÉFICIT_FÍSICO',
        severity: 'Crítica',
        discrepancyReason: `No existe reporte de campo físico para el contrato registrado ${contract.contractId}. Inventario físico no localizado en telemetría de borde.`,
        legalActionPlan: 'Desplegar inspección física con Colaboradores Oficiales y certificar presencia en terreno.',
        status: 'DISCREPANCIA_DETECTADA'
      };
    }

    const delta = report.reportedPhysicalQty - contract.contractExpectedQty;
    const variancePct = ((delta) / contract.contractExpectedQty) * 100;

    // Special Condition: Reinax OS RISC-V Controller Chip mismatch
    if (contract.assetCode === 'CHIP-REINAX-64' && delta !== 0) {
      return {
        id: `rec-${contract.contractId}`,
        assetCode: contract.assetCode,
        name: contract.name,
        category: contract.category,
        contract,
        report,
        hasDiscrepancy: true,
        deltaQty: delta,
        variancePercentage: variancePct,
        discrepancyType: 'DISCREPANCIA_CHIP_RISCV',
        severity: 'Crítica',
        discrepancyReason: `Telemetría RISC-V en Tokio Runtime detectó ${Math.abs(delta)} chips en silencio de bus. Se esperaban ${contract.contractExpectedQty} chips en RocksDB pero solo se autenticaron ${report.reportedPhysicalQty} mediante TEE.`,
        legalActionPlan: 'Ejecutar syscall sys_riscv_probe_telemetry y forzar reinicio seguro de micro-kernel inmutable en el borde.',
        status: 'DISCREPANCIA_DETECTADA'
      };
    }

    // Condition 1: Unauthorized 3rd party or tampered condition
    if (report.reportedCondition === 'Tercero No Autorizado') {
      return {
        id: `rec-${contract.contractId}`,
        assetCode: contract.assetCode,
        name: contract.name,
        category: contract.category,
        contract,
        report,
        hasDiscrepancy: true,
        deltaQty: delta,
        variancePercentage: variancePct,
        discrepancyType: 'CONFLICTO_TITULARIDAD',
        severity: 'Crítica',
        discrepancyReason: `Uso no autorizado de la marca por terceros sin contrato de licenciamiento ni pago de regalías a Dr. Jhoana Paola Cabana Herrera.`,
        legalActionPlan: 'Iniciar requerimiento prejudicial formal bajo Ley 256 de 1996 y Decisión 486 CAN para resarcimiento económico y regularización contractual.',
        status: 'DISCREPANCIA_DETECTADA'
      };
    }

    // Condition 2: Deficit (Physical is less than contract)
    if (delta < 0) {
      const isSevere = Math.abs(delta) >= 3 || Math.abs(variancePct) > 10;
      return {
        id: `rec-${contract.contractId}`,
        assetCode: contract.assetCode,
        name: contract.name,
        category: contract.category,
        contract,
        report,
        hasDiscrepancy: true,
        deltaQty: delta,
        variancePercentage: variancePct,
        discrepancyType: contract.category === 'Infraestructura Digital' ? 'NODOS_SIN_TELEMETRÍA' : 'DÉFICIT_FÍSICO',
        severity: isSevere ? 'Crítica' : 'Moderada',
        discrepancyReason: `Faltan ${Math.abs(delta)} ${contract.unit} físicos en comparación con los ${contract.contractExpectedQty} pactados en el contrato digital.`,
        legalActionPlan: `Emitir orden de búsqueda y reposición física inmediata. Reclamar garantía de custodia al custodio registrado.`,
        status: 'DISCREPANCIA_DETECTADA'
      };
    }

    // Condition 3: Excess without contract
    if (delta > 0) {
      return {
        id: `rec-${contract.contractId}`,
        assetCode: contract.assetCode,
        name: contract.name,
        category: contract.category,
        contract,
        report,
        hasDiscrepancy: true,
        deltaQty: delta,
        variancePercentage: variancePct,
        discrepancyType: 'EXCESO_SIN_CONTRATO',
        severity: 'Moderada',
        discrepancyReason: `Se detectaron ${delta} ${contract.unit} adicionales en terreno que carecen de registro de contrato digital soberano.`,
        legalActionPlan: 'Registrar adenda contractual en la blockchain Solana bajo la titularidad unipersonal de Dr. Jhoana Cabana.',
        status: 'DISCREPANCIA_DETECTADA'
      };
    }

    // Condition 4: Exact match!
    return {
      id: `rec-${contract.contractId}`,
      assetCode: contract.assetCode,
      name: contract.name,
      category: contract.category,
      contract,
      report,
      hasDiscrepancy: false,
      deltaQty: 0,
      variancePercentage: 0,
      discrepancyType: 'COINCIDENCIA_EXACTA',
      severity: 'Ninguna',
      discrepancyReason: `Coincidencia plena: ${contract.contractExpectedQty} ${contract.unit} auditados y verificados. Titularidad 100% en orden.`,
      legalActionPlan: 'Certificado de auditoría archivado en bóveda criptográfica.',
      status: 'RECONCILIADO'
    };
  });
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export const LuminaAssetInventoryDashboard: React.FC = () => {
  const [contracts] = useState<DigitalContractAsset[]>(INITIAL_CONTRACTS);
  const [reports, setReports] = useState<PhysicalFieldReport[]>(INITIAL_FIELD_REPORTS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'discrepancies' | 'matched'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isReconciling, setIsReconciling] = useState<boolean>(false);
  const [lastReconciledAt, setLastReconciledAt] = useState<string>('2026-11-03 20:16:26 UTC');
  const [selectedItem, setSelectedItem] = useState<ReconciliationItem | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [showAddReportModal, setShowAddReportModal] = useState<boolean>(false);
  const [showReinaxConsole, setShowReinaxConsole] = useState<boolean>(true);

  // Reinax OS RISC-V Real-Time State
  const [reinaxFrequencyFilterHz, setReinaxFrequencyFilterHz] = useState<number>(44.82);
  const [isTokioLoopActive, setIsTokioLoopActive] = useState<boolean>(true);
  const [lastSyscallExecuted, setLastSyscallExecuted] = useState<string>('sys_riscv_probe_telemetry (0.19ms)');
  const [rocksdbItemCount, setRocksdbItemCount] = useState<number>(60);
  const [isSimulatingSyscall, setIsSimulatingSyscall] = useState<boolean>(false);

  // New report form state
  const [newAssetCode, setNewAssetCode] = useState<string>('CHIP-REINAX-64');
  const [newPhysicalQty, setNewPhysicalQty] = useState<number>(60);
  const [newCondition, setNewCondition] = useState<PhysicalFieldReport['reportedCondition']>('Operativo');
  const [newNotes, setNewNotes] = useState<string>('');

  // Run the reconciliation cross-check
  const reconciliationResults = useMemo(() => {
    return executeReconciliation(contracts, reports);
  }, [contracts, reports]);

  // Reconciliation summary metrics
  const stats = useMemo(() => {
    const total = reconciliationResults.length;
    const discrepancies = reconciliationResults.filter(r => r.hasDiscrepancy);
    const matched = reconciliationResults.filter(r => !r.hasDiscrepancy);
    const fidelityIndex = total > 0 ? ((matched.length / total) * 100).toFixed(1) : '100';
    const criticalDiscrepancies = discrepancies.filter(d => d.severity === 'Crítica').length;

    return {
      total,
      discrepanciesCount: discrepancies.length,
      matchedCount: matched.length,
      fidelityIndex,
      criticalDiscrepancies
    };
  }, [reconciliationResults]);

  // Filtered reconciliation list
  const filteredItems = useMemo(() => {
    return reconciliationResults.filter(item => {
      // Status filter
      if (activeFilter === 'discrepancies' && !item.hasDiscrepancy) return false;
      if (activeFilter === 'matched' && item.hasDiscrepancy) return false;

      // Category filter
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchCode = item.assetCode.toLowerCase().includes(query);
        const matchContract = item.contract.contractId.toLowerCase().includes(query);
        const matchReason = (item.discrepancyReason || '').toLowerCase().includes(query);
        if (!matchName && !matchCode && !matchContract && !matchReason) return false;
      }

      return true;
    });
  }, [reconciliationResults, activeFilter, categoryFilter, searchQuery]);

  // Handle re-run reconciliation
  const handleTriggerReconciliation = () => {
    setIsReconciling(true);
    setNotification('Cruzando datos de reportes físicos y telemetría de chips RISC-V contra contratos en la base de datos...');
    
    setTimeout(() => {
      setIsReconciling(false);
      const now = new Date();
      setLastReconciledAt(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
      setNotification(`Reconciliación en tiempo real completada: ${stats.discrepanciesCount} discrepancias detectadas y resaltadas en rojo (red-500/10).`);
      setTimeout(() => setNotification(null), 5000);
    }, 850);
  };

  // Syscall simulation for Reinax OS Chip
  const handleExecuteSyscall = (syscallName: string) => {
    setIsSimulatingSyscall(true);
    setNotification(`Ejecutando syscall nativa en Reinax OS: ${syscallName}...`);
    
    setTimeout(() => {
      setIsSimulatingSyscall(false);
      setLastSyscallExecuted(`${syscallName} (OK - 0.21ms)`);
      setNotification(`Syscall ${syscallName} completada con éxito. Telemetría sincronizada con RocksDB in-memory.`);
      setTimeout(() => setNotification(null), 4000);
    }, 600);
  };

  // Handle adding a simulated field report
  const handleSaveNewReport = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: PhysicalFieldReport = {
      reportId: `REP-MANUAL-${Date.now().toString().slice(-4)}`,
      assetCode: newAssetCode,
      reportedPhysicalQty: Number(newPhysicalQty),
      reportedCondition: newCondition,
      inspectionSource: 'Inspección de Colaborador Oficial / Sensor RISC-V Reinax OS',
      geolocation: 'Telemetría de Borde Verificada',
      inspector: 'Colaborador Autorizado (Soberanía Unipersonal)',
      reportedDate: new Date().toISOString().substring(0, 10),
      evidenceNotes: newNotes || 'Ingesta de reporte manual para verificación de inventario.'
    };

    setReports(prev => {
      const filtered = prev.filter(r => r.assetCode !== newAssetCode);
      return [...filtered, newReport];
    });

    setShowAddReportModal(false);
    setNotification(`Reporte registrado para ${newAssetCode}. Reconciliación ejecutada automáticamente.`);
    setTimeout(() => setNotification(null), 4000);
  };

  // Export report as JSON/CSV
  const handleExportReconciliation = () => {
    const exportData = reconciliationResults.map(r => ({
      CodigoActivo: r.assetCode,
      NombreActivo: r.name,
      Categoria: r.category,
      ContratoDigital: r.contract.contractId,
      CantidadContratada: r.contract.contractExpectedQty,
      Unidad: r.contract.unit,
      CantidadFisicaReportada: r.report?.reportedPhysicalQty ?? 0,
      DeltaDiferencia: r.deltaQty,
      EstadoReconciliacion: r.hasDiscrepancy ? 'DISCREPANCIA_DETECTADA' : 'RECONCILIADO',
      Severidad: r.severity,
      MotivoDiscrepancia: r.discrepancyReason || 'Sin novedad',
      AccionLegalSugerida: r.legalActionPlan || 'Archivar',
      Titular: r.contract.titular
    }));

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reconciliacion_inventario_lumina_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="lumina-asset-inventory" className="glass rounded-[2.5rem] p-6 lg:p-10 border border-slate-800 bg-[#05080f] text-slate-100 shadow-2xl relative overflow-hidden mb-12">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500 rounded-full blur-[130px]" />
        <div className="absolute bottom-10 -left-20 w-80 h-80 bg-red-500 rounded-full blur-[140px] opacity-20" />
      </div>

      {/* ==========================================
          HEADER SECTION
      ========================================== */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 relative z-10 border-b border-white/5 pb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="p-2.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400">
              <ClipboardList className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
              Módulo de Reconciliación Contractual & Chip Telemetry
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase">100% Unipersonal (NIT 1042422227-1)</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full">
              <Cpu className="w-3 h-3 text-sky-400 animate-pulse" />
              <span className="text-[9px] font-mono font-bold text-sky-400 uppercase">Chip Reinax OS • RISC-V Active</span>
            </div>
          </div>

          <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-none">
            Reconciliación de Inventario <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-red-400">
              Contratos Registrados vs. Físico Encontrado
            </span>
          </h2>

          <p className="text-slate-400 max-w-3xl text-xs font-medium leading-relaxed">
            Cruce automatizado en tiempo real entre contratos de propiedad registrados en la base de datos (RWA, Solana, DIAN UBL 2.1, Decisión 486 CAN y Controladores RISC-V) frente a los reportes de inventario físico y telemetría de borde. Cualquier discrepancia detectada es <strong className="text-red-400 underline decoration-red-500 font-bold">resaltada en color rojo (red-500/10)</strong> para saneamiento legal y de hardware inmediato.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <motion.button 
            onClick={handleTriggerReconciliation}
            disabled={isReconciling}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-2.5 px-5 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider text-white transition-all shadow-lg ${
              isReconciling 
                ? 'bg-indigo-700/50 cursor-wait' 
                : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/40'
            }`}
          >
            <RefreshCcw className={`w-4 h-4 ${isReconciling ? 'animate-spin' : ''}`} />
            {isReconciling ? 'Cruzando en Tiempo Real...' : 'Ejecutar Reconciliación'}
          </motion.button>

          <button 
            onClick={() => setShowReinaxConsole(!showReinaxConsole)}
            className="flex items-center gap-2 px-4 py-3.5 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 rounded-xl text-xs font-black uppercase tracking-wider text-sky-300 transition-all"
          >
            <Cpu className="w-4 h-4 text-sky-400" />
            {showReinaxConsole ? 'Ocultar Chip Reinax OS' : 'Ver Chip Reinax OS'}
          </button>

          <button 
            onClick={() => setShowAddReportModal(true)}
            className="flex items-center gap-2 px-4 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-xs font-black uppercase tracking-wider text-slate-200 transition-all"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            Ingestar Reporte
          </button>

          <button 
            onClick={handleExportReconciliation}
            className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-slate-300 hover:text-white transition-all"
            title="Exportar Auditoría"
          >
            <Download className="w-4 h-4" />
          </button>

          <a 
            href="https://github.com/1042422227/Remix-2-luminaofsol-optimizaci-n-/blob/main/INVENTARIO_ACTIVOS_LUMINA.md"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-slate-300 hover:text-white transition-all"
            title="Ver Repositorio GitHub Oficial"
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Notification banner */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-8 p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center gap-3 text-xs text-indigo-300 relative z-10 font-mono"
          >
            <Zap className="w-4 h-4 text-indigo-400 shrink-0 animate-bounce" />
            <p className="font-medium">{notification}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          CHIP REINAX OS // LUMINAX RISC-V TELEMETRY CONTROLLER SECTION
      ========================================== */}
      <AnimatePresence>
        {showReinaxConsole && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mb-10 p-6 lg:p-8 rounded-3xl bg-gradient-to-r from-sky-950/40 via-slate-900/90 to-indigo-950/50 border-2 border-sky-500/40 shadow-2xl relative overflow-hidden z-10"
          >
            {/* Ambient background badge */}
            <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
              <Cpu className="w-48 h-48 text-sky-400" />
            </div>

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6 pb-6 border-b border-white/10 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-md bg-sky-500/20 border border-sky-500/40 text-sky-300 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-sky-400 animate-spin-slow" />
                    Project: Luminax RISC-V Telemetry Controller
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    Reinax OS Native Syscalls Active
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Tokio Runtime • RocksDB Key-Value
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                  Arquitectura de Monitoreo Ético de Alto Rendimiento // Reinax OS
                </h3>

                <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
                  Arquitectura distribuida guiada por eventos (<strong className="text-sky-300">Tokio Async Event Loop</strong>) y modelo de nodos espejados descentralizados que garantiza el principio de privacidad del <strong className="text-white">"Yo"</strong> (Mirror). Evita el almacenamiento central de estado y prioriza el procesamiento efímero de telemetría in-memory directamente en el hardware de borde RISC-V con enclaves TEE.
                </p>
              </div>

              {/* Real-time Syscall Trigger */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => handleExecuteSyscall('sys_riscv_probe_telemetry')}
                  disabled={isSimulatingSyscall}
                  className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-sky-950/60 transition-all flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4" />
                  {isSimulatingSyscall ? 'Sondeando RISC-V...' : 'Probar Syscall RISC-V'}
                </button>
              </div>
            </div>

            {/* Tech Stack Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6 relative z-10 text-xs font-mono">
              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Frontend UI</span>
                <span className="text-sky-300 font-bold">Rust + Tauri</span>
                <span className="text-[8px] text-slate-400 block">Zero-Copy UI</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Backend Engine</span>
                <span className="text-indigo-300 font-bold">Tokio Runtime</span>
                <span className="text-[8px] text-slate-400 block">Async Event Loop</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Database</span>
                <span className="text-emerald-300 font-bold">RocksDB</span>
                <span className="text-[8px] text-slate-400 block">Key-Value Fast Edge</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Authentication</span>
                <span className="text-amber-300 font-bold">Hardware-Level TEE</span>
                <span className="text-[8px] text-slate-400 block">Trusted Enclave</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Deployment</span>
                <span className="text-purple-300 font-bold">Micro-Kernels</span>
                <span className="text-[8px] text-slate-400 block">Containerized Immutable</span>
              </div>
            </div>

            {/* Core Features & Live Telemetry Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
              {/* Feature 1: Monitoreo & Frequency filter */}
              <div className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <Activity className="w-3.5 h-3.5" />
                    Filtro de Frecuencia Granular
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">{reinaxFrequencyFilterHz} THz</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Calibra dinámicamente las emisiones de datos para soberanía del usuario y anonimización de flujos hacia la red Solana y clústeres edge.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <input 
                    type="range"
                    min="30"
                    max="60"
                    step="0.01"
                    value={reinaxFrequencyFilterHz}
                    onChange={(e) => setReinaxFrequencyFilterHz(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 h-1 bg-white/10 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Feature 2: In-Memory Processing & Ephemeral Mirror */}
              <div className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <HardDrive className="w-3.5 h-3.5" />
                    Procesamiento In-Memory (Yo)
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                    Cero Intenciones
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Procesamiento in-memory sin almacenamiento persistente de intenciones ni perfiles personales. Cifrado end-to-end con claves efímeras rotativas.
                </p>
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5 pt-1">
                  <Lock className="w-3 h-3 text-indigo-400" />
                  <span>Última Syscall: {lastSyscallExecuted}</span>
                </div>
              </div>

              {/* Feature 3: Discrepancy Status in red-500/10 */}
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                    Telemetría RISC-V vs Contrato
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-bold">
                    60 / 64 Sincronizados
                  </span>
                </div>
                <p className="text-[11px] text-red-200 leading-relaxed">
                  <strong className="text-red-400">DISCREPANCIA EN TIEMPO REAL:</strong> 4 chips RISC-V de borde no emitieron pulso de telemetría hacia RocksDB. Resaltado en <span className="underline font-bold">red-500/10</span> en la matriz.
                </p>
                <div className="flex items-center justify-between text-[10px] font-mono text-red-300 pt-1">
                  <span>Delta: -4 Unidades</span>
                  <button 
                    onClick={() => handleExecuteSyscall('sys_riscv_recalibrate_enclave')}
                    className="text-[9px] font-bold underline hover:text-white"
                  >
                    Recalibrar Enclave TEE
                  </button>
                </div>
              </div>
            </div>

            {/* Roadmap 5-Step Strip */}
            <div className="mt-6 pt-5 border-t border-white/10 relative z-10">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block mb-3">
                Roadmap de Implementación Reinax OS RISC-V Telemetry:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-[10px] font-mono">
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <Check className="w-3 h-3 shrink-0" />
                  <span>1. Abstracción RISC-V</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <Check className="w-3 h-3 shrink-0" />
                  <span>2. Filtro de Frecuencia</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2 text-emerald-400">
                  <Check className="w-3 h-3 shrink-0" />
                  <span>3. Bus Tokio / Rust</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2 text-sky-400">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  <span>4. Nodos de Espejado (Yo)</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2 text-slate-400">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>5. Auditoría de Kernel</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          DISCREPANCY ALERT HERO BANNER (HIGHLIGHTED EXPLICITLY IN red-500/10)
      ========================================== */}
      {stats.discrepanciesCount > 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 p-6 rounded-3xl bg-red-500/10 border-2 border-red-500/40 shadow-[0_0_30px_rgba(239,68,68,0.2)] relative overflow-hidden z-10"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
            <AlertTriangle className="w-36 h-36 text-red-500" />
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/20 border border-red-500/40 rounded-2xl text-red-400 shrink-0 mt-0.5">
                <AlertTriangle className="w-7 h-7 text-red-400 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest animate-pulse">
                    Acción Inmediata Requerida
                  </span>
                  <span className="text-[10px] font-mono text-red-300">
                    Último barrido: {lastReconciledAt}
                  </span>
                  <span className="text-[10px] font-mono text-red-200 bg-red-500/20 px-2 py-0.5 rounded">
                    Estilo Activo: bg-red-500/10
                  </span>
                </div>
                <h3 className="text-xl font-black text-red-100 uppercase tracking-tight">
                  Se detectaron {stats.discrepanciesCount} discrepancias en tiempo real entre activos declarados y físicos encontrados
                </h3>
                <p className="text-xs text-red-200/90 max-w-3xl leading-relaxed">
                  El motor de reconciliación automática comparó los contratos registrados en la base de datos contra los reportes físicos y la telemetría del <strong className="text-white">Chip Reinax OS (RISC-V Telemetry Controller)</strong>. Cualquier desvío se encuentra <span className="font-black underline text-red-300">resaltado en color rojo (red-500/10)</span>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button 
                onClick={() => setActiveFilter('discrepancies')}
                className="px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-red-950/60 transition-all flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Filtrar Discrepancias en Rojo ({stats.discrepanciesCount})
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* ==========================================
          KEY METRICS STRIP
      ========================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10">
        {/* Total Assets */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Activos Auditados</span>
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">{stats.total}</div>
          <span className="text-[10px] text-slate-500 font-mono">Contratos en Base de Datos</span>
        </div>

        {/* Discrepancies - Highlighted in Red bg-red-500/10 */}
        <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/40 hover:border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-red-300 uppercase tracking-wider">Discrepancias (red-500/10)</span>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          </div>
          <div className="text-2xl font-black text-red-400">{stats.discrepanciesCount} Ítems</div>
          <span className="text-[10px] text-red-300/90 font-mono font-bold">
            {stats.criticalDiscrepancies} Críticas • Resaltadas en Rojo
          </span>
        </div>

        {/* Matched Assets - Green */}
        <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-500/30 transition-all">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">100% Reconciliados</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-300">{stats.matchedCount} Ítems</div>
          <span className="text-[10px] text-emerald-400/80 font-mono">Físico = Contrato Digital</span>
        </div>

        {/* Fidelity Index */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Índice de Paridad</span>
            <Scale className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white">{stats.fidelityIndex}%</div>
          <span className="text-[10px] text-slate-500 font-mono">Paridad Físico-Criptográfica</span>
        </div>
      </div>

      {/* ==========================================
          SEARCH AND FILTERS BAR
      ========================================== */}
      <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/10 mb-8 relative z-10 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="flex items-center gap-3 w-full md:max-w-md bg-black/40 px-4 py-2.5 rounded-xl border border-white/5 focus-within:border-indigo-500/50 transition-all">
          <Search className="w-4 h-4 text-slate-500" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por código, contrato o motivo de discrepancia..."
            className="bg-transparent border-none focus:outline-none text-xs text-white placeholder-slate-500 w-full"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white text-xs">
              ×
            </button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            Todos ({stats.total})
          </button>
          
          <button
            onClick={() => setActiveFilter('discrepancies')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeFilter === 'discrepancies'
                ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                : 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Discrepancias en Rojo ({stats.discrepanciesCount})
          </button>

          <button
            onClick={() => setActiveFilter('matched')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeFilter === 'matched'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Reconciliados ({stats.matchedCount})
          </button>

          {/* Category Dropdown */}
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">Todas las Categorías</option>
            <option value="Reinax OS RISC-V">Reinax OS RISC-V</option>
            <option value="Activos Físicos & Minerales">Físicos & Minerales</option>
            <option value="Infraestructura Digital">Infraestructura Digital</option>
            <option value="Propiedad Intelectual">Propiedad Intelectual</option>
            <option value="Cumplimiento & Legal">Cumplimiento & Legal</option>
            <option value="Hardware Foundry">Hardware Foundry</option>
          </select>
        </div>
      </div>

      {/* ==========================================
          RECONCILIATION COMPARISON MATRIX (TABLE / CARDS)
          RESALTADO CON red-500/10 PARA CUALQUIER DISCREPANCIA
      ========================================== */}
      <div className="space-y-4 relative z-10 mb-8">
        <div className="flex items-center justify-between text-xs text-slate-400 px-2 font-mono">
          <span>MATRIZ COMPARATIVA: CONTRATOS REGISTRADOS vs REPORTE FÍSICO / CHIP RISC-V</span>
          <span>Mostrando {filteredItems.length} registros</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/5">
            <ClipboardList className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm font-medium">No se encontraron ítems para los filtros seleccionados.</p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isDiscrepancy = item.hasDiscrepancy;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 lg:p-6 rounded-2xl transition-all border ${
                  isDiscrepancy
                    ? 'bg-red-500/10 border-red-500/50 shadow-[0_0_25px_rgba(239,68,68,0.2)] hover:border-red-400'
                    : 'bg-white/[0.02] border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/[0.02]'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left: Asset identifier and category */}
                  <div className="space-y-2 lg:max-w-md">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded font-mono text-[9px] font-bold bg-white/10 text-slate-300">
                        {item.assetCode}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {item.category}
                      </span>

                      {/* Status Badge: RED red-500/20 for discrepancy, Emerald for match */}
                      {isDiscrepancy ? (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-500/20 border border-red-500/60 text-red-300 text-[10px] font-black uppercase tracking-wider animate-pulse">
                          <AlertTriangle className="w-3 h-3 text-red-400" />
                          DISCREPANCIA DETECTADA ({item.severity})
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-black uppercase tracking-wider">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          RECONCILIADO
                        </span>
                      )}
                    </div>

                    <h4 className={`text-base font-black ${isDiscrepancy ? 'text-red-100' : 'text-white'}`}>
                      {item.name}
                    </h4>

                    <p className="text-[11px] text-slate-400 font-mono">
                      Titular Contractual: <strong className="text-slate-200">{item.contract.titular}</strong>
                    </p>
                  </div>

                  {/* Middle: Comparative metrics (Digital Contract vs Physical Report) */}
                  <div className="grid grid-cols-3 gap-3 bg-black/40 p-3.5 rounded-xl border border-white/5 lg:w-96 shrink-0">
                    {/* Contract */}
                    <div className="space-y-0.5 text-center">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Contrato Registrado</span>
                      <div className="text-sm font-black text-indigo-300">
                        {item.contract.contractExpectedQty}
                      </div>
                      <span className="text-[8px] text-slate-400 truncate block">{item.contract.unit}</span>
                    </div>

                    {/* Physical Report */}
                    <div className="space-y-0.5 text-center border-x border-white/5 px-2">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Físico Encontrado</span>
                      <div className={`text-sm font-black ${isDiscrepancy ? 'text-red-400' : 'text-emerald-400'}`}>
                        {item.report ? item.report.reportedPhysicalQty : 0}
                      </div>
                      <span className="text-[8px] text-slate-400 truncate block">
                        {item.report?.reportedCondition || 'Sin Reporte'}
                      </span>
                    </div>

                    {/* Variance Delta (Highlighted in Red if mismatch) */}
                    <div className="space-y-0.5 text-center">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Delta / Varianza</span>
                      <div className={`text-sm font-black font-mono ${
                        isDiscrepancy ? 'text-red-400' : 'text-emerald-400'
                      }`}>
                        {item.deltaQty > 0 ? `+${item.deltaQty}` : item.deltaQty}
                      </div>
                      <span className={`text-[8px] font-bold ${
                        isDiscrepancy ? 'text-red-400' : 'text-emerald-400'
                      }`}>
                        {item.deltaQty === 0 ? '0% (Exacto)' : `${item.variancePercentage.toFixed(0)}%`}
                      </span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isDiscrepancy
                          ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/60'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {isDiscrepancy ? 'Ver Discrepancia' : 'Detalles'}
                    </button>
                  </div>
                </div>

                {/* RED HIGHLIGHT SUB-PANEL: Resaltado explícito con red-500/10 */}
                {isDiscrepancy && (
                  <div className="mt-4 pt-4 border-t border-red-500/30 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/40 text-red-200">
                      <div className="flex items-center gap-1.5 font-bold text-red-400 mb-1 uppercase tracking-wider text-[10px]">
                        <XCircle className="w-3.5 h-3.5" />
                        Motivo de la Discrepancia en Tiempo Real:
                      </div>
                      <p className="leading-relaxed font-mono text-[11px]">
                        {item.discrepancyReason}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200">
                      <div className="flex items-center gap-1.5 font-bold text-indigo-400 mb-1 uppercase tracking-wider text-[10px]">
                        <Wrench className="w-3.5 h-3.5" />
                        Acción Correctiva Soberana:
                      </div>
                      <p className="leading-relaxed font-mono text-[11px]">
                        {item.legalActionPlan}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>

      {/* ==========================================
          DETAIL & REMEDIATION MODAL
      ========================================== */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`max-w-2xl w-full rounded-3xl p-6 lg:p-8 border shadow-2xl relative overflow-hidden bg-[#0a0f1d] ${
                selectedItem.hasDiscrepancy 
                  ? 'border-red-500/60 shadow-[0_0_40px_rgba(239,68,68,0.3)]' 
                  : 'border-white/10'
              }`}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                      {selectedItem.assetCode}
                    </span>
                    {selectedItem.hasDiscrepancy ? (
                      <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[9px] font-black uppercase tracking-wider">
                        Discrepancia {selectedItem.severity}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-black uppercase tracking-wider">
                        Reconciliado 100%
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-black text-white">{selectedItem.name}</h3>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Side by side comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {/* Contract details */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2 text-xs">
                  <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Contrato Digital en Base de Datos
                  </div>
                  <div className="font-mono text-slate-300">ID: {selectedItem.contract.contractId}</div>
                  <div className="font-mono text-slate-300">
                    Esperado: <strong className="text-white text-sm">{selectedItem.contract.contractExpectedQty} {selectedItem.contract.unit}</strong>
                  </div>
                  <div className="text-slate-400">Marco: {selectedItem.contract.legalFramework}</div>
                  <div className="text-slate-400 truncate">Hash: {selectedItem.contract.blockchainHash}</div>
                  <div className="text-slate-400">Fecha Contrato: {selectedItem.contract.contractDate}</div>
                  <div className="text-emerald-400 font-bold">Valor Estimado: ${selectedItem.contract.valueUsd.toLocaleString()} USD</div>
                </div>

                {/* Report details */}
                <div className={`p-4 rounded-2xl border space-y-2 text-xs ${
                  selectedItem.hasDiscrepancy 
                    ? 'bg-red-500/10 border-red-500/40 text-red-200' 
                    : 'bg-white/[0.03] border-white/5 text-slate-300'
                }`}>
                  <div className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 ${
                    selectedItem.hasDiscrepancy ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    <Radio className="w-3.5 h-3.5" />
                    Informe Físico / Telemetría
                  </div>
                  {selectedItem.report ? (
                    <>
                      <div className="font-mono">Reporte: {selectedItem.report.reportId}</div>
                      <div className="font-mono">
                        Físico Encontrado: <strong className="text-white text-sm">{selectedItem.report.reportedPhysicalQty} {selectedItem.contract.unit}</strong>
                      </div>
                      <div>Condición: <span className="font-bold">{selectedItem.report.reportedCondition}</span></div>
                      <div>Fuente: {selectedItem.report.inspectionSource}</div>
                      <div>Ubicación: {selectedItem.report.geolocation}</div>
                      <div>Inspector / Daemon: {selectedItem.report.inspector}</div>
                    </>
                  ) : (
                    <div className="text-red-400 font-mono py-4">
                      ⚠️ No se localizó reporte físico en terreno para este contrato.
                    </div>
                  )}
                </div>
              </div>

              {/* Discrepancy Alert Box if has discrepancy (Explicit bg-red-500/10) */}
              {selectedItem.hasDiscrepancy && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/50 mb-6 text-xs space-y-2">
                  <div className="text-red-300 font-bold flex items-center gap-2 uppercase tracking-wide">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    Detalle de la Discrepancia & Plan Legal / Hardware
                  </div>
                  <p className="text-red-100 font-mono text-[11px] leading-relaxed">
                    {selectedItem.discrepancyReason}
                  </p>
                  <p className="text-indigo-200 font-mono text-[11px] leading-relaxed border-t border-red-500/20 pt-2">
                    <strong>Acción sugerida:</strong> {selectedItem.legalActionPlan}
                  </p>
                </div>
              )}

              {/* Modal footer buttons */}
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 text-slate-300"
                >
                  Cerrar
                </button>
                {selectedItem.hasDiscrepancy && (
                  <button
                    onClick={() => {
                      setNotification(`Orden de rectificación emitida para el activo ${selectedItem.assetCode}.`);
                      setSelectedItem(null);
                      setTimeout(() => setNotification(null), 4000);
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/60"
                  >
                    Emitir Requerimiento Legal / Recalibrar
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==========================================
          INGEST NEW FIELD REPORT MODAL
      ========================================== */}
      <AnimatePresence>
        {showAddReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md w-full rounded-3xl p-6 bg-[#0a0f1d] border border-white/10 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-indigo-400" />
                  Ingestar Reporte de Campo / Telemetría
                </h3>
                <button onClick={() => setShowAddReportModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleSaveNewReport} className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-bold">Activo Digital a Auditar</label>
                  <select 
                    value={newAssetCode}
                    onChange={(e) => {
                      setNewAssetCode(e.target.value);
                      const targetContract = contracts.find(c => c.assetCode === e.target.value);
                      if (targetContract) setNewPhysicalQty(targetContract.contractExpectedQty);
                    }}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white"
                  >
                    {contracts.map(c => (
                      <option key={c.assetCode} value={c.assetCode}>
                        {c.assetCode} - {c.name} (Esperado: {c.contractExpectedQty})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-bold">Cantidad Física Encontrada en Terreno / Borde</label>
                  <input 
                    type="number"
                    value={newPhysicalQty}
                    onChange={(e) => setNewPhysicalQty(Number(e.target.value))}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white font-mono"
                    min={0}
                  />
                  <span className="text-[10px] text-slate-500">
                    Si este valor difiere del contrato en base de datos, el sistema lo marcará automáticamente en rojo (red-500/10).
                  </span>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-bold">Condición Reportada</label>
                  <select 
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Operativo">Operativo (Conforme)</option>
                    <option value="En Duda">En Duda (Requiere re-inspección)</option>
                    <option value="Tercero No Autorizado">Tercero No Autorizado (Infracción de Marca)</option>
                    <option value="Inaccesible">Inaccesible</option>
                    <option value="En Tránsito">En Tránsito</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-bold">Notas de Evidencia / Telemetría</label>
                  <textarea 
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder="Detalles del reporte o telemetría del chip RISC-V..."
                    rows={3}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowAddReportModal(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-slate-300 hover:text-white"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                  >
                    Guardar y Reconciliar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Sovereign Compliance Notice */}
      <div className="mt-8 flex items-center gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-2xl text-[10px] text-slate-400 font-mono relative z-10">
        <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
        <p className="leading-relaxed">
          <strong className="text-slate-200">TRAZABILIDAD Y REGULACIÓN SOBERANA (2024-2025):</strong> Toda la propiedad industrial, chips RISC-V Reinax OS, activos tokenizados y contratos pertenecen con exclusividad unipersonal a <strong className="text-indigo-300">Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)</strong>. Los reportes de campo y telemetría de borde son auditados por Colaboradores Oficiales. Cualquier tercero que opere sin licencia queda sujeto a acciones inmediatas bajo la Ley 256 de 1996 y Decisión 486 de la Comunidad Andina.
        </p>
      </div>
    </div>
  );
};

export default LuminaAssetInventoryDashboard;
