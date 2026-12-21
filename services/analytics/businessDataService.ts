
import { FinancialData, InventoryItem, BusinessKPIs, KPIHistory, GlobalDashboardData } from '../../types';
import { sendInventoryAlert } from '../emailService';
import { validateTelemetry, validateHealthShield, validateSovereignAsset } from '../validationService';

let kpis: BusinessKPIs = {
  salesTrends: Array.from({ length: 20 }, (_, i) => ({
    timestamp: new Date(Date.now() - (20 - i) * 10000).toLocaleTimeString(),
    value: 5000 + Math.random() * 2000
  })),
  marketShare: [
    { name: 'LuminaOfSol', value: 35 },
    { name: 'Solaris', value: 25 },
    { name: 'EcoVolt', value: 20 },
    { name: 'Others', value: 20 },
  ],
  customerAcquisitionCost: 45.5,
  cacHistory: Array.from({ length: 20 }, (_, i) => ({
    timestamp: new Date(Date.now() - (20 - i) * 10000).toLocaleTimeString(),
    value: 40 + Math.random() * 10
  })),
  operationalEfficiency: 88.4,
  efficiencyHistory: Array.from({ length: 20 }, (_, i) => ({
    timestamp: new Date(Date.now() - (20 - i) * 10000).toLocaleTimeString(),
    value: 85 + Math.random() * 5
  })),
};

const globalDashboardData: GlobalDashboardData = {
  salesTrends: Array.from({ length: 12 }, (_, i) => ({
    timestamp: `2025-${(i + 1).toString().padStart(2, '0')}`,
    value: 10000 + Math.random() * 5000
  })),
  marketShareByRegion: [
    { region: 'North America', industry: 'Energy', share: 40 },
    { region: 'Europe', industry: 'Energy', share: 30 },
    { region: 'Asia', industry: 'Energy', share: 20 },
    { region: 'Latin America', industry: 'Energy', share: 10 },
  ],
  economicIndicators: [
    { name: 'GDP Growth', value: 2.5, trend: 'up' },
    { name: 'Inflation', value: 3.2, trend: 'down' },
    { name: 'Unemployment', value: 4.1, trend: 'stable' },
  ]
};

let financialData: FinancialData = {
  income: 125000,
  expenses: 78000,
  profit: 47000,
  commercialIncome: 95000, // SaaS/Hardware Sales (6201/4791)
  researchIPValue: 2500000, // Theoretical Discoveries / IP (7210)
  foundationDonations: 120000, // BioLLM Hybrid
  royaltyRate: 0.005, // Factor Mu
  withdrawalLimit: 25000000, // COP monthly limit
  history: [
    { month: 'Jan', income: 95000, expenses: 65000, profit: 30000 },
    { month: 'Feb', income: 110000, expenses: 72000, profit: 38000 },
    { month: 'Mar', income: 130000, expenses: 80000, profit: 50000 },
    { month: 'Apr', income: 120000, expenses: 75000, profit: 45000 },
    { month: 'May', income: 125000, expenses: 78000, profit: 47000 },
  ],
  fiscalHistory: [
    { year: '2023', description: 'Seed / R&D BioLLM', status: 'Completed', income: 10000, assetValue: 500000 },
    { year: '2024', description: 'IP Consolidation / Secreto Industrial', status: 'Completed', income: 45000, assetValue: 1200000 },
    { year: '2025', description: 'SaaS Scalability / Form 160', status: 'Active', income: 95000, assetValue: 2500000 },
    { year: '2026', description: 'Maturity / Monetization / LLC Global', status: 'Active', income: 125000, assetValue: 2500000 },
  ],
  leadGen: {
      activeCampaigns: 3,
      leadsToday: 112,
      conversionRate: 0.124,
      stripeAtlasStatus: 'In Progress (Legal Review)',
      llcJurisdiction: 'Delaware, USA / Wyoming'
  }
};

let commercialSales = [
    { id: 'SALE-001', productId: 'LMX-SaaS-ENT', category: 'Software License', amount: 45000, currency: 'USD', paymentMethod: 'Fiat', invoiceNumber: 'FE-2026-001', timestamp: '2026-05-10T10:00:00Z' },
    { id: 'SALE-002', productId: 'NODE-X1', category: 'Hardware Component', amount: 15000, currency: 'USD', paymentMethod: 'Crypto', invoiceNumber: 'FE-2026-002', timestamp: '2026-05-12T14:30:00Z' },
];

let scientificFindings = [
    { id: 'FIND-001', title: 'Yacimiento de Coltan Teórico - Zona Norte', discoveryType: 'Mineral Deposit Theory', encryptionHash: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2', legalStatus: 'Industrial Secret', jurisdiction: 'Colombia', vibrationalFrequency: 528.4, createdAt: '2026-05-11T09:00:00Z' },
];

let inventory: InventoryItem[] = [
  { 
    id: 'CLD-NODE-X1', 
    name: 'LuminaOfSol Cloud Neural Node', 
    stock: 24, 
    reorderPoint: 10, 
    status: 'In Stock',
    supplier: 'LuminaOfSol Hardware Foundry',
    supplierContact: 'hardware@luminaofsol.cloud',
    lastRestockDate: '2023-12-15',
    leadTime: 30,
    dailyDemand: 0.5
  },
  { 
    id: 'BIO-HYB-001', 
    name: 'Quantum Bio-Hybrid Processor', 
    stock: 8, 
    reorderPoint: 5, 
    status: 'In Stock',
    supplier: 'OmniPulse Core Labs',
    supplierContact: 'core@omnipulse.tech',
    lastRestockDate: '2023-11-20',
    leadTime: 45,
    dailyDemand: 0.2
  },
  { 
    id: 'OX-2023-PV', 
    name: 'Oxford Silicon-Perovskite Cells', 
    stock: 12, 
    reorderPoint: 10, 
    status: 'Low Stock',
    supplier: 'Oxford PV Tech Hub',
    supplierContact: 'logistics@oxfordpv.com',
    lastRestockDate: '2023-11-05',
    leadTime: 21,
    dailyDemand: 2
  },
  { 
    id: 'DB-2023-WND', 
    name: 'Dogger Bank Haliade-X Sensors', 
    stock: 150, 
    reorderPoint: 50, 
    status: 'In Stock',
    supplier: 'GE Offshore Energy',
    supplierContact: 'support.ge@doggerbank.com',
    lastRestockDate: '2023-10-28',
    leadTime: 14,
    dailyDemand: 12
  },
  {
    id: 'CLD-SNS-01',
    name: 'Neural Atmospheric Sensor',
    stock: 45,
    reorderPoint: 15,
    status: 'In Stock',
    supplier: 'LuminaOfSol Sensors',
    supplierContact: 'jhoanacabana16@gmail.com',
    lastRestockDate: '2024-01-10',
    leadTime: 10,
    dailyDemand: 1.2
  },
  {
    id: 'CLD-NODE-Y2',
    name: 'Edge Matrix Relay-Y',
    stock: 12,
    reorderPoint: 10,
    status: 'In Stock',
    supplier: 'LuminaOfSol Cloud',
    supplierContact: 'jcabanaherrera@gmail.com',
    lastRestockDate: '2024-02-05',
    leadTime: 25,
    dailyDemand: 0.8
  }
];

const sentAlerts = new Set<string>();

const calculateReorderSuggestions = (items: InventoryItem[]) => {
    items.forEach(item => {
        // Dynamic Reorder Logic
        // 1. Calculate demand during lead time (how much we sell while waiting for shipment)
        const demandDuringLeadTime = item.dailyDemand * item.leadTime;
        
        // 2. Add a safety buffer (e.g., 20% variance coverage)
        const safetyBuffer = Math.ceil(demandDuringLeadTime * 0.2);

        // 3. The effective reorder trigger. 
        // We use the higher of: The calculated dynamic need OR the manual safety stock 'reorderPoint'
        const dynamicTriggerPoint = Math.max(item.reorderPoint, demandDuringLeadTime + safetyBuffer);

        if (item.stock <= dynamicTriggerPoint) {
            // Suggest ordering enough for 30 days of sales + covering the lead time deficit
            const targetStockLevel = (item.dailyDemand * 30) + demandDuringLeadTime;
            item.suggestedReorderQty = Math.max(0, Math.ceil(targetStockLevel - item.stock));
        } else {
            item.suggestedReorderQty = 0;
        }

        // Status updates based on severity
        if (item.stock === 0) {
            item.status = 'Out of Stock';
        } else if (item.stock <= dynamicTriggerPoint) {
            item.status = 'Low Stock'; // Triggers even if above 0, based on lead time risk
        } else {
            item.status = 'In Stock';
        }

        // Logic for email alerts
        if (item.status === 'Low Stock' || item.status === 'Out of Stock') {
            if (!sentAlerts.has(item.id)) {
                sendInventoryAlert(item).catch(console.error);
                sentAlerts.add(item.id);
            }
        } else {
            sentAlerts.delete(item.id); // Reset tracking if restocked
        }
    });
};

// Initial calculation
calculateReorderSuggestions(inventory);

// Simulate data fluctuations
setInterval(() => {
  financialData.income += Math.floor(Math.random() * 1000) - 400;
  financialData.expenses += Math.floor(Math.random() * 800) - 350;
  financialData.profit = financialData.income - financialData.expenses;

  inventory.forEach(item => {
    // Simulate sales based on daily demand with some noise
    const salesNoise = Math.floor(Math.random() * 3) - 1; // -1 to +1 variation
    const actualSales = Math.max(0, Math.round((item.dailyDemand / 5) + salesNoise)); // Scaled for the 5s interval (very roughly)
    
    item.stock = Math.max(0, item.stock - actualSales);
  });
  
  calculateReorderSuggestions(inventory);

  // Update KPIs
  const now = new Date().toLocaleTimeString();
  
  // Sales Trend update
  const lastSales = kpis.salesTrends[kpis.salesTrends.length - 1].value;
  kpis.salesTrends.push({
    timestamp: now,
    value: Math.max(0, lastSales + (Math.random() * 400 - 200))
  });
  if (kpis.salesTrends.length > 30) kpis.salesTrends.shift();

  // CAC update
  const lastCAC = kpis.cacHistory[kpis.cacHistory.length - 1].value;
  kpis.cacHistory.push({
    timestamp: now,
    value: Math.max(10, lastCAC + (Math.random() * 2 - 1))
  });
  kpis.customerAcquisitionCost = kpis.cacHistory[kpis.cacHistory.length - 1].value;
  if (kpis.cacHistory.length > 30) kpis.cacHistory.shift();

  // Efficiency update
  const lastEff = kpis.efficiencyHistory[kpis.efficiencyHistory.length - 1].value;
  kpis.efficiencyHistory.push({
    timestamp: now,
    value: Math.min(100, Math.max(50, lastEff + (Math.random() * 1 - 0.5)))
  });
  kpis.operationalEfficiency = kpis.efficiencyHistory[kpis.efficiencyHistory.length - 1].value;
  if (kpis.efficiencyHistory.length > 30) kpis.efficiencyHistory.shift();

  // Market Share slight drift
  kpis.marketShare = kpis.marketShare.map(item => ({
    ...item,
    value: Math.max(5, item.value + (Math.random() * 0.4 - 0.2))
  }));
  const total = kpis.marketShare.reduce((acc, curr) => acc + curr.value, 0);
  kpis.marketShare = kpis.marketShare.map(item => ({
    ...item,
    value: (item.value / total) * 100
  }));

}, 5000);

export const getKPIs = async (): Promise<BusinessKPIs> => {
  return Promise.resolve(JSON.parse(JSON.stringify(kpis)));
};

export const getGlobalDashboardData = async (): Promise<GlobalDashboardData> => {
  return Promise.resolve(JSON.parse(JSON.stringify(globalDashboardData)));
};


export const getFinancialData = async (): Promise<FinancialData> => {
  console.log('Fetching financial data...');
  return Promise.resolve(JSON.parse(JSON.stringify(financialData))); // Deep copy
};

export const checkInventory = async (productName?: string): Promise<InventoryItem[] | InventoryItem> => {
    console.log(`Checking inventory for: ${productName || 'all products'}`);
    if (productName) {
        const item = inventory.find(i => i.name.toLowerCase().includes(productName.toLowerCase()));
        if (!item) {
            throw new Error(`Product '${productName}' not found.`);
        }
        return Promise.resolve(JSON.parse(JSON.stringify(item)));
    }
    return Promise.resolve(JSON.parse(JSON.stringify(inventory)));
};

export const addInventoryItem = async (newItem: Omit<InventoryItem, 'id' | 'status' | 'suggestedReorderQty'>): Promise<InventoryItem> => {
    const id = `JC-${Math.floor(1000 + Math.random() * 9000)}`; // Jhoana Cabana ID prefix
    const item: InventoryItem = {
        id,
        ...newItem,
        status: newItem.stock === 0 ? 'Out of Stock' : (newItem.stock <= newItem.reorderPoint ? 'Low Stock' : 'In Stock'),
        suggestedReorderQty: 0
    };
    
    inventory.push(item);
    calculateReorderSuggestions(inventory);
    return Promise.resolve(item);
}

export const getCommercialSales = async () => {
    return Promise.resolve(JSON.parse(JSON.stringify(commercialSales)));
};

export const getScientificFindings = async () => {
    return Promise.resolve(JSON.parse(JSON.stringify(scientificFindings)));
};

export const getIntelligenceStream = async () => {
    return Promise.resolve([
        {
            id: 'STRM-004',
            type: 'Alerta Geopolítica',
            title: 'Neural Matrix: Reorden Crítico',
            items: [
                { name: 'Ubicación Dogger Bank', qty: 1, code: 'SEC-SHLD', supplier: 'LuminaOfSol Sovereign' }
            ],
            status: 'Crítico',
            impact: 'Cierre de brechas de filtración mediante Edge Matrix Relay-Y (41 unidades requeridas).',
            confidence: 99.9
        },
        {
            id: 'STRM-001',
            type: 'Abastecimiento Inmediato',
            title: 'Componentes Energéticos de Alta Demanda',
            items: [
                { name: 'Celdas de Silicio-Perovskita Oxford', qty: 102, code: 'OX-2023-PV', supplier: 'Oxford PV Tech Hub' },
                { name: 'Sensores Haliade-X de Dogger Bank', qty: 487, code: 'DB-2023-WND', supplier: 'GE Offshore Energy' }
            ],
            status: 'Procesando',
            impact: 'Resuelve el desabastecimiento inmediato y previene el agotamiento de sensores en 3.4 días.',
            confidence: 98.5
        },
        {
            id: 'STRM-002',
            type: 'Adquisición de Emergencia',
            title: 'Unidades de Procesamiento Especializadas',
            items: [
                { name: 'Procesador Bio-Híbrido Cuántico', qty: 15, code: 'BIO-HYB-001', supplier: 'OmniPulse Core Labs' },
                { name: 'Relé de Matriz de Borde Y', qty: 41, code: 'CLD-NODE-Y2', supplier: 'LuminaOfSol Cloud' }
            ],
            status: 'Autorizado',
            impact: 'Restaura las capacidades críticas de procesamiento bio-híbrido y redes de borde.',
            confidence: 100
        },
        {
            id: 'STRM-003',
            type: 'Reinversión de Capital',
            title: 'Reabastecimiento de Nodos Neurales',
            items: [
                { name: 'Nodo Neural LuminaOfSol Cloud', qty: 21, code: 'CLD-NODE-X1', supplier: 'LuminaOfSol Hardware Foundry' }
            ],
            status: 'En Cola',
            impact: 'Mantiene la continuidad de la infraestructura; previene el desabastecimiento previsto en 18 días.',
            confidence: 95
        }
    ]);
};

export const get_dogger_bank_telemetry = async () => {
    const rawData = {
        project: 'LuminaOfSol Aetheris',
        lastSync: new Date().toISOString(),
        paleoTechArrays: [
            { id: 'AZ-GEO-001', site: 'Acre, Brazil', type: 'Terra Preta Antenna', conductivity: 'High (Graphene-like)', function: 'Atmospheric Modulation' },
            { id: 'DRU-78-01', site: 'Sarsen Megaliths', type: 'Infrasonic Resonator', resonance: '111Hz', function: 'Cognitive Interface' },
            { id: 'CAN-CRIS-01', site: 'Canyon Array', type: 'Silica Neural Relay', throughput: 'Massive', function: 'Planetary Interface' }
        ],
        sensors: [
            { id: 'BIO-01', type: 'Conductividad Suelo (Terra Preta)', value: 12.5, unit: 'mS/cm', status: 'Optimal', detail: 'Matriz de carbono activada (Redox activo).' },
            { id: 'ION-44', type: 'Acoplamiento Ionosférico', value: 88.4, unit: '%', status: 'Stable', detail: 'Flujo de electrones ionosfera-corteza sincronizado.' },
            { id: 'INF-RES', type: 'Resonancia Infrasónica', value: 111.0, unit: 'Hz', status: 'High Yield', detail: 'Patrón de onda sarsen estable detectado.' }
        ],
        efficiency: 99.9,
        bioElectricMapping: {
            atmosphericModulation: 'Active',
            carbonIntelligence: 'Detected',
            biomassPyrolysis: 'Controlled (230-275°C)',
            soilSubstrateAnalysis: 'Semi-conductor Matrix'
        },
        resonantSimulations: {
            ionosphereInteraction: 'Syncronous',
            geooglyphPatternResonance: 'Active',
            infrasonicTomography: 'Aligned'
        },
        sovereignShield: {
            status: 'Aetheris - Shield Active',
            edgeComputing: 'Paleo-Tech Pattern Decoding',
            legalStatus: 'Privacidad absoluta del Yo',
            hardwareArch: 'Global Kubernetes Edge Mesh',
            neutralityProtocol: 'Ethics Mirror Cognitive Filter',
            encryption: 'Homomorphic'
        },
        roadmap: [
            { step: 1, task: 'Ingesta: Datos multiespectrales y Tomografía', status: 'Done' },
            { step: 2, task: 'Normalización: Firmas Bio-eléctricas y Mapeo', status: 'Done' },
            { step: 3, task: 'Simulación: Resonancia Geoglifos-Ionósfera', status: 'Active' },
            { step: 4, task: 'Despliegue: Motor de Ecos de Pensamiento', status: 'Active' },
            { step: 5, task: 'Visualización: Interfaz Planetaria', status: 'Pending' }
        ],
        infrastructure: {
            stack: 'Next.js 14 / FastAPI / PostgreSQL-PostGIS / Pinecone',
            bus: 'Microservices Event-Driven',
            security: 'DID (Sovereign Identity) / Homomorphic'
        },
        operationalStatus: 'LuminaOfSol Aetheris (v2.0)'
    };
    
    return Promise.resolve(validateTelemetry(rawData));
};

export const get_health_shield_telemetry = async () => {
    const rawData = {
        project: 'HealthShield LuminaOfSol',
        tagline: 'Salvaguarda de integridad clínica y soberanía de datos personales',
        auditStatus: {
            epsEndpointsMapped: 142,
            activeLeaksDetected: 8,
            integrityScore: 92.4,
        },
        biomedicalIoT: [
            { deviceId: 'HS-IOT-01', subject: 'Core Family Alpha', heartRate: 72, oxygenSaturation: 98, status: 'Optimal' },
            { deviceId: 'HS-IOT-02', subject: 'Core Family Beta', heartRate: 68, oxygenSaturation: 99, status: 'Stable' },
        ],
        privacyEnclave: {
            confidentialComputing: 'AWS Confidential Enclaves - Active',
            ephemeralEchos: 'Zero-Persistence Edge Sync',
            sovereignIdentity: 'OIDC + BiometricDID',
        },
        roadmap: [
            { step: 1, task: 'Descubrimiento: Mapeo de EPS y Entidades', status: 'Done' },
            { step: 2, task: 'Configuración: Filtro de Frecuencia Usuario', status: 'Active' },
            { step: 3, task: 'Integridad: Auditoría de Fugas Históricas', status: 'Active' },
            { step: 4, task: 'Bio-Monitoreo: Despliegue de Nodo IoT Familiar', status: 'Pending' },
            { step: 5, task: 'Consolidación: Historial Clínico Soberano', status: 'Pending' }
        ],
    };
    
    return Promise.resolve(validateHealthShield(rawData));
};

export const get_sovereign_asset_telemetry = async () => {
    const rawData = {
        project: 'LuminaOfSol Sovereign Asset Nexus',
        tagline: 'Orquestación de activos globales y cumplimiento aduanero con soberanía digital.',
        assetAudit: {
            cryptoAssets: 1542000,
            hardwareValue: 850000,
            mineralReserves: 24500000,
            ledgerStatus: 'Hyperledger Fabric - Synced',
        },
        customsCompliance: {
            ocrProcessing: 'Active (OCR-V4)',
            manualDocsOrchestrated: 423,
            jurisdiction: 'Colombia (DIAN Compliant)',
        },
        royaltyEngine: {
            activeSmartContracts: 12,
            nextReinvestmentDate: '2026-06-01',
            projectedYield2026: '+14.2%',
        },
        globalJurisdiction: {
            llcStatus: 'Entity Formation Active',
            provider: 'Stripe Atlas / Firstbase',
            taxCompliance: 'US-COL Treaty Parallel',
        },
        privacyStatus: {
            homomorphicEncryption: 'Active',
            zeroKnowledgeProofs: 'ZKP-DID Unified',
            edgeProcessing: 'AWS Confidental Enclaves',
        },
        roadmap: [
            { step: 1, task: 'Blindaje: Encriptación Homomórfica Nube', status: 'Done' },
            { step: 2, task: 'Aduanas: OCR Trámites Manuales Col', status: 'Active' },
            { step: 3, task: 'Activos: Sincronización Ledger Global', status: 'Active' },
            { step: 4, task: 'Regalías: Motor Lógica Financiera 2026', status: 'Pending' },
            { step: 5, task: 'Resiliencia: Auditoría Estabilidad Jun 2026', status: 'Pending' }
        ],
    };
    
    return Promise.resolve(validateSovereignAsset(rawData));
};

export const businessTools = {
    get_financial_data: getFinancialData,
    check_inventory: checkInventory,
    get_commercial_sales: getCommercialSales,
    get_scientific_findings: getScientificFindings,
    get_intelligence_stream: getIntelligenceStream,
    get_dogger_bank_telemetry,
    get_health_shield_telemetry,
    get_sovereign_asset_telemetry
}

export type BusinessToolName = keyof typeof businessTools;
