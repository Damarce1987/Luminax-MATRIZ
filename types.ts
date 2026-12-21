
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified: boolean;
  role?: 'admin' | 'user';
  phone?: string;
  address?: string;
  resumeUrl?: string;
  nationalId?: string;
  isProfileComplete?: boolean;
}

export interface KPIHistory {
  timestamp: string;
  value: number;
}

export interface RegionalMarketShare {
  region: string;
  industry: string;
  share: number;
}

export interface EconomicIndicator {
  name: string;
  value: number;
  trend: 'up' | 'down' | 'stable';
}

export interface GlobalDashboardData {
  salesTrends: KPIHistory[];
  marketShareByRegion: RegionalMarketShare[];
  economicIndicators: EconomicIndicator[];
}

export interface BusinessKPIs {
  salesTrends: KPIHistory[];
  marketShare: { name: string; value: number }[];
  customerAcquisitionCost: number;
  cacHistory: KPIHistory[];
  operationalEfficiency: number; // 0-100%
  efficiencyHistory: KPIHistory[];
}

export interface FinancialData {
  income: number;
  expenses: number;
  profit: number;
  burnRate?: number; // Added for AI analysis
  monthlyRevenue?: number; // Added for AI analysis
  commercialIncome: number; // Activity 6201/4791
  researchIPValue: number; // Activity 7210
  foundationDonations: number;
  royaltyRate: number;
  withdrawalLimit: number;
  history: { month: string; income: number; expenses: number; profit: number }[];
  fiscalHistory: { year: string; description: string; status: string; income: number; assetValue: number }[];
  leadGen?: {
    activeCampaigns: number;
    leadsToday: number;
    conversionRate: number;
    stripeAtlasStatus: string;
    llcJurisdiction: string;
  };
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  reorderPoint: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  suggestedReorderQty?: number;
  supplier: string;
  supplierContact: string;
  lastRestockDate: string;
  leadTime: number; // Days it takes to arrive
  dailyDemand: number; // Average units used/sold per day
}

export interface Alert {
  id: string;
  message: string;
  severity: 'critical' | 'warning' | 'info';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  sources?: GroundingSource[];
  timestamp?: Date;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export enum QueryMode {
  Business = 'Business',
  Web = 'Web',
  DeepThink = 'DeepThink',
  LocalOnly = 'LocalOnly',
}

export interface AIRecommendation {
  type?: 'inventory' | 'finance' | 'legal' | 'tech' | 'other'; // Added type property
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact?: string; // Standardized with usage
  potentialImpact?: string;
  isFallback?: boolean;
  traceability?: {
    sourceLogic: string;
    verifiedNode: string;
    confidenceScore: number;
  };
}

// --- BETA MODULE TYPES ---

export interface BetaProcedure {
  name: string;
  status: 'Pending' | 'In Progress' | 'Approved';
}

export interface BetaLicense {
  name: string;
  expiryDate: string;
}

export interface BetaIPProject {
  title: string;
  description: string; // Explanation of the project
  status: 'Filed' | 'Granted' | 'R&D';
}

export interface BioMetric {
  id: string;
  name: string; // Lab/Facility Name
  metric: string;
  value: number;
  unit: string;
  status: 'stable' | 'optimizing' | 'unstable';
  procedures: BetaProcedure[];
  licenses: BetaLicense[];
  ipProjects: BetaIPProject[];
}

export interface GeoSpatialPoint {
  id: string;
  region: string;
  coordinates: [number, number];
  activityLevel: 'low' | 'medium' | 'high'; 
  procedures: BetaProcedure[]; // Trámites/Gestiones
  licenses: BetaLicense[];     // Licencias/Permisos
  ipProjects: BetaIPProject[]; // Propiedad Intelectual
}

export interface GenoCorrelation {
  id: string;
  sourceNode: string;
  targetNode: string;
  strength: number; // 0 to 1
  type: 'enzyme' | 'substrate' | 'market_link';
}

export interface QuantumState {
    id: string;
    status: 'Online' | 'Calibration' | 'Offline';
    activeQubits: number;
    coherenceTime: string;
    currentTask: string;
    load: number; // 0-100%
    owner: string; // "Jhoana Cabana"
}

// --- CAMPAIGN & TRADING TYPES ---

export interface TradingPlatformStatus {
    platformName: string; // "LuminaOfSol"
    dailyVolume: number;
    activeTraders: number;
    netProfit: number;
    charityAllocationPercentage: number; // % going to the campaign
    marketStatus: 'Open' | 'Closed' | 'Volatile';
}

export interface CampaignTransaction {
    id: string;
    date: string;
    type: 'Income' | 'Expense';
    category: 'Trading Yield' | 'Donation' | 'Logistics' | 'Medical Supplies' | 'Legal/Foundation' | 'Administrative';
    amount: number;
    description: string;
    location: 'Global' | 'Colombia' | 'USA';
}

export interface FoundationEntity {
    country: 'Colombia' | 'USA';
    status: 'Active' | 'Setup Phase';
    fundsAllocated: number;
    activeProjects: string[];
    director: string;
}

export interface Collaborator {
    id: string;
    name: string;
    role: string;
    organization: string;
    type: 'Official' | 'Partner';
    status: 'Nominated' | 'Active';
}

export interface CampaignProcedure {
    id: string;
    name: string;
    cost: number;
    status: 'Pending Payment' | 'Paid';
    description: string;
}

// --- AIM (Asset & Intelligence Matrix) TYPES ---

export interface IPAsset {
    id: string;
    name: string;
    type: string;
    status: string;
    filingDate?: string;
    valuation: number;
    description: string;
    originJustification: string;
    ancestralPermission: 'Pending' | 'Granted' | 'Denied' | 'Not-Required';
}

export interface GmailTask {
    id: string;
    sender: string;
    subject: string;
    priority: 'low' | 'medium' | 'high';
    resolved: boolean;
    aiSummary: string;
    receivedAt: string;
}

export interface EthicalLead {
    id: string;
    name: string;
    potential: number; // 0-100
    echoMatching: number; // 0-100
    status: 'Cold' | 'Echoing' | 'Aligned';
    industry: string;
}

export interface UnifiedEarnings {
    software: number;
    hardware: number;
    trading: number;
    total: number;
    history: { date: string; amount: number }[];
}

// --- HERITAGE & LEGAL TYPES ---

export interface HeritageAsset {
    id: string;
    name: string;
    type: 'Shares' | 'Real Estate' | 'Intellectual Property';
    status: 'Title Validation' | 'Notarial Processing' | 'Claimed';
    associatedEntity: string; 
    description: string;
    lastActionDate: string;
}

export interface LegalAction {
    id: string;
    date: string;
    action: string;
    status: 'Pending' | 'In Progress' | 'Completed';
    notes: string;
}

// --- CODE AUDIT & QA TYPES ---

export interface CodeObservation {
    line: number;
    original: string;
    observation: string;
    severity: 'low' | 'medium' | 'high';
}

export interface CodeAuditReport {
    timestamp: string;
    language: 'python' | 'javascript' | 'typescript';
    errorCount: number;
    complianceScore: number;
    criticality: 'Clean' | 'Minor' | 'Critical';
    observations: CodeObservation[];
    optimizedCode: string;
}

export interface UnitTestSuite {
    timestamp: string;
    language: string;
    testFramework: string;
    testCode: string;
    coverageEstimate: number;
    assertions: string[];
}

export interface DependencyRisk {
    name: string;
    version: string;
    latestStable: string;
    risk: 'Critical' | 'High' | 'Medium' | 'Low';
    vulnerability: string;
    actionPlan: string;
}

export interface SecurityAuditReport {
    timestamp: string;
    totalVulnerabilities: number;
    riskMatrix: DependencyRisk[];
    summary: string;
}

export interface CodeRefactorReport {
    timestamp: string;
    language: string;
    originalLines: number;
    refactoredLines: number;
    savingsPercentage: number;
    improvements: string[];
    refactoredCode: string;
    benefitsSummary: string;
}

export interface CodeIntegrityReport {
    complexityHotspots: { area: string; issue: string; severity: 'low' | 'medium' | 'high' }[];
    refactorPathways: { pathway: string; benefit: string }[];
    timestamp: string;
}

export interface UserStory {
    id: string;
    role: string;
    action: string;
    benefit: string;
}

export interface TechnicalSpec {
    endpoints: string[];
    dataModels: string[];
    businessLogic: string[];
}

export interface TechnicalRisk {
    area: string;
    risk: string;
    mitigation: string;
}

export interface RequirementAnalysis {
    timestamp: string;
    originalDescription: string;
    userStories: UserStory[];
    techSpecs: TechnicalSpec;
    techStack: string[];
    securityProtocols: string[];
    scalabilityPlan: string;
    risks: TechnicalRisk[];
}

export interface Finding {
    id: string;
    date: string;
    category: 'Contractual' | 'Financial' | 'Operational' | 'Regulatory';
    description: string;
    confidentialityLevel: 'High' | 'Extremely High';
    status: 'Verified' | 'Unverified' | 'Flagged';
    jurisdiction: string;
}

export interface DueDiligenceFramework {
    jurisdiction: 'Saudi Arabia' | 'UK' | 'Asia' | 'Colombia (Nacional/Regional)';
    status: 'In Progress' | 'Complete' | 'Flagged' | 'Bajo Observación' | 'Validado/Asegurado' | 'Riesgo Crítico' | 'Cuarentena Legal';
    redFlags: number;
    findings: Finding[];
}

export interface ComplianceAlert {
    id: string;
    entityName: string;
    region: string;
    type: 'Financial' | 'Contractual' | 'Regulatory';
    severity: 'critical' | 'warning' | 'info';
    detectedAt: string;
    status: 'pending-investigation' | 'investigating' | 'resolved';
}

export interface PreliminaryInvestigation {
    id: string;
    alertId: string;
    details: string;
    findings: string[];
    status: 'open' | 'closed';
}


export interface AssetTracking {
    id: string;
    assetName: string;
    type: 'Mineral' | 'Financial' | 'Technological' | 'Inmaterial';
    location: string;
    status: 'In Transit' | 'Secure' | 'At Risk' | 'Patented';
    lastVerified: string;
    activityCode?: '6201' | '7210' | '4791';
}

export interface CommercialSale {
    id: string;
    productId: string;
    category: 'Software License' | 'Hardware Component' | 'SaaS Access' | 'Tech Support';
    amount: number;
    currency: string;
    paymentMethod: 'Fiat' | 'Crypto' | 'Token';
    invoiceNumber: string;
    timestamp: string;
}

export interface ScientificFinding {
    id: string;
    title: string;
    discoveryType: 'Mineral Deposit Theory' | 'Ancestral Map' | 'Predictive Coordinate' | 'Algorithmic Pattern';
    encryptionHash: string;
    legalStatus: 'Industrial Secret' | 'Copyrighted' | 'Draft' | 'Proprietary';
    jurisdiction: string;
    vibrationalFrequency: number;
    createdAt: string;
}

export interface InvestigationEntry {
    id: string;
    linkedAlertId: string;
    date: string;
    investigatorId: string;
    findingsDescription: string;
    confidentiality: 'High' | 'Extreme';
    status: 'Open' | 'In Progress' | 'Closed';
}

export interface BridgeNode {
    id: string;
    location: string;
    status: 'Active' | 'Synchronizing' | 'Standby';
    latency: number;
    resonanceFilter: number; // 0-100%
}

export interface HybridTransaction {
    id: string;
    date: string;
    type: 'Fiat' | 'Digital Asset' | 'Service Token';
    amount: number;
    currency: string;
    description: string;
    status: 'Settled' | 'Pending' | 'Canceled';
}

export interface PrivacyVaultAsset {
    id: string;
    name: string;
    category: 'Cognitive' | 'Technological' | 'Financial';
    encryptionLevel: 'Zero-Knowledge' | 'Quantum-Resistant';
    lastAccess: string;
}

// --- COLOMBIAN REGULATORY COMPLIANCE ---

export interface RegulatoryDocument {
    id: string;
    name: string;
    entity: 'SIC' | 'DIAN' | 'ANI' | 'ANE' | 'SFC' | 'SuperSociedades' | 'Cámara de Comercio' | 'Global Expansion' | 'Other';
    status: 'Ready' | 'In Progress' | 'Expiring' | 'Action Needed';
    expiryDate?: string;
    predictiveRiskScore: number; // 0-100 (higher means more likely to have issues)
    recommendedObservation: string;
}

export interface ColombiaComplianceStatus {
    overallReadiness: number; // 0-100%
    predictiveAuditResult: 'Secure' | 'Observational' | 'Critical';
    pendingActions: string[];
    lastSyncWithSIC: string;
    taxComplianceLevel: 'High' | 'Medium' | 'Low';
}

// --- SCIENTIFIC & BIO-CHEMICAL ASSETS ---

export interface ScientificFormula {
    id: string;
    title: string;
    category: 'Chemical' | 'Biological' | 'Material' | 'Quantum-Chemical';
    complexity: 'Alpha' | 'Beta' | 'Gamma' | 'Omega';
    status: 'Stable' | 'Testing' | 'Optimizing' | 'Locked';
    lastUpdated: string;
    aiVerificationScore: number; // 0-100
    securityLevel: 'Secret' | 'Top Secret' | 'Quantum-Encrypted';
    ingredients: string[];
    potentialApplications: string[];
    originJustification: string;
    ancestralPermission?: 'Pending' | 'Granted' | 'Not-Required';
}

export interface ChemicalReport {
    id: string;
    studyName: string;
    date: string;
    author: string;
    summary: string;
    purityLevel: number; // 0-100
    riskAssessment: 'Low' | 'Moderate' | 'Hazardous';
    attachmentFingerprint: string; // Hash of the document
}

export interface ScientificVaultState {
    totalFormulaCount: number;
    activeResearchThreads: number;
    globalPatentAlignment: number; // 0-100%
    lastAuditTimestamp: string;
}

// --- PRIMITIVE RESEARCH & MINERAL ORIGINS ---

export interface PrimitiveDiscovery {
    id: string;
    era: 'Pre-Adamic' | 'Post-Adamic' | 'Modern-Anomaly';
    civilizationName: string;
    culturalContext: string;
    region: 'South America' | 'North America' | 'Europe' | 'Asia' | 'Africa' | 'Global';
    location: string;
    title: string;
    description: string;
    evidenceData: string[]; // How we evidence it (logs, isotopes, etc.)
    discoveryMethod: string; // How it was found
    associatedMinerals: string[];
}

export interface ResearchMilestone {
    year: string;
    event: string;
    details: string;
    status: 'Verified' | 'Experimental' | 'Nexus-Aligned';
}

export interface RareMineral {
    id: string;
    name: string;
    region: 'Caribbean' | 'Andean' | 'Amazonian' | 'Pacific';
    department: string; // State/Department in Colombia
    rarityScore: number; // 0-100
    atomicResonance: number; // Hz
    commercialValue: string;
    industrialApplications: string[];
    justification: string;
    ancestralPermission?: 'Pending' | 'Granted' | 'Not-Required';
}

export interface DeepResearchMatrix {
    activeExcavations: number;
    dataPointDensity: number;
    historicalAlignment: number; // 0-100%
}

// --- TECADN & AGENTIC MESH TYPES ---

export enum AgentFunctionalDNA {
    GENESIS = 'TEC-ADN-G1-NEXUS',     // Agentes de creación y orquestación base
    SENTINEL = 'TEC-ADN-S1-AEGIS',    // Agentes de seguridad y cumplimiento
    ORACLE = 'TEC-ADN-O1-INSIGHT',    // Agentes de inteligencia predictiva
    BRIDGE = 'TEC-ADN-B1-RESONANCE'   // Agentes de comunicación inter-nerval
}

export interface NeuralMeshConfig {
    resonanceThreshold: number;       // Umbral de activación neural
    latencyBuffer: number;            // Margen de maniobra ante cuellos de botella
    sovereigntyLevel: 1 | 2 | 3;      // 1: Privado, 2: Híbrido, 3: Público (Lumina Gateway)
}

export interface QuantumTrace {
    id: string;
    dnaSignature: AgentFunctionalDNA;
    impact: 'HIGH' | 'MEDIUM' | 'LOW';
    ephemeral: boolean;               // Si el procesamiento es puramente en memoria
    timestamp: Date;
}

export interface ResilienceGatewayState {
    activeModel: string;
    rotationHistory: string[];
    isThrottled: boolean;
    recoveryTimeEstimate: number; // en ms
}

export interface ConflictNode {
    id: string;
    title: string;
    description: string;
    status: 'INITIATED' | 'ANALYZING' | 'SANEAMIENTO' | 'RESOLVING' | 'RESOLVED';
    severity: 'low' | 'medium' | 'high' | 'critical';
    system: 'Delaware' | 'Colombia' | 'Cross-Border';
    timestamp: string;
    sourceMessageId?: string;
    proposedResolution?: string;
}

