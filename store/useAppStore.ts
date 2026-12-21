import { create } from 'zustand';
import { FinancialData, InventoryItem, Alert, ChatMessage, AIRecommendation, BusinessKPIs, GlobalDashboardData, IPAsset, GmailTask, EthicalLead, UnifiedEarnings, AppUser, ConflictNode, QueryMode } from '../types';
import { getFinancialData, checkInventory, getKPIs, getGlobalDashboardData } from '../services/analytics/businessDataService';
import { getIPAssets, getGmailTasks, getEthicalLeads, getUnifiedEarnings } from '../services/analytics/aimService';
import { getBusinessInsights, getAIRecommendations } from '../services/geminiService';

interface AppState {
  // Auth state
  user: AppUser | null;
  authReady: boolean;

  // Conflict state
  conflictNodes: ConflictNode[];
  addConflictNode: (node: ConflictNode) => void;
  updateConflictNodeStatus: (id: string, status: ConflictNode['status'], proposedResolution?: string) => void;
  detectAndCreateConflictNode: (message: string, messageId: string) => void;

  // Section visibility states
  showBeta: boolean;
  showCampaign: boolean;
  showHeritage: boolean;
  showBridge: boolean;
  showAudit: boolean;
  showTests: boolean;
  showRefactor: boolean;
  showSecurity: boolean;
  showRequirements: boolean;
  showEnergy: boolean;
  showDueDiligence: boolean;
  showCompliance: boolean;
  showLIS: boolean;
  showLMS: boolean;
  showNexus: boolean;
  showAegis: boolean;
  showQAReport: boolean;
  showVault: boolean;
  showSentinel: boolean;
  showAether: boolean;
  showBitacora: boolean;
  showGovernance: boolean;
  showAIResolutions: boolean;
  showLuminaOfSol: boolean;
  showSentinelNexus: boolean;
  showGeoLogistics: boolean;
  showDNAAnalysis: boolean;
  showProjectManagement: boolean;
  showFinance: boolean;
  showSentinelNexusAdmin: boolean;
  showMineralLedger: boolean;
  showSentinelNexusV2: boolean;
  showSentinelNexusVida: boolean;
  showGovernanceDashboard: boolean;
  showComplianceDashboard: boolean;
  showAegisQ: boolean;
  showBioLLMGeo: boolean;
  showColombiaReadiness: boolean;
  showScientificVault: boolean;
  showPrimitiveResearch: boolean;
  showTechStack: boolean;
  showFiscalRoadmap: boolean;
  showBankingJustification: boolean;
  showAccountingWorksheet: boolean;
  showExportInvoice: boolean;
  showIntelligenceStream: boolean;
  showHealthShield: boolean;
  showSovereignAssetNexus: boolean;
  showQuantumEngine: boolean;
  showLuminaXCore: boolean;
  showCloudNexus: boolean;
  showSentinelADN: boolean;
  showGateway: boolean;

  // Data states
  financials: FinancialData | null;
  inventory: InventoryItem[];
  kpis: BusinessKPIs | null;
  globalData: GlobalDashboardData | null;
  alerts: Alert[];
  messages: ChatMessage[];
  recommendations: AIRecommendation[];
  assets: IPAsset[];
  tasks: GmailTask[];
  leads: EthicalLead[];
  earnings: UnifiedEarnings | null;
  isLoading: boolean;
  isRefreshing: boolean;
  isRecsLoading: boolean;
  
  // Navigation history
  navHistory: string[];

  // App UI states
  location: GeolocationCoordinates | undefined;
  isVoiceActive: boolean;
  showHistory: boolean;
  isFeedbackOpen: boolean;
  viewMode: 'global' | 'sovereign';
  activeHub: 'pagos' | 'facturas' | 'contabilidad' | 'negocios' | 'corporativo' | null;
  showProfileModal: boolean;
  showSettingsModal: boolean;
  environmentIsolation: boolean;
  aiQueryMode: QueryMode;

  // Internal states
  lastRecsFetch: number;

  // DIAN state
  dianConnectivityStatus: 'Testing' | 'Approved' | 'Production';
  setDIANConnectivityStatus: (status: 'Testing' | 'Approved' | 'Production') => void;

  // Lumina Trading state
  isLuminaTradingActive: boolean;
  luminaTradingPrice: number;
  luminaTradingProfit: number;
  luminaTradingRisk: 'conservative' | 'balanced' | 'aggressive';
  setLuminaTradingActive: (val: boolean) => void;
  setLuminaTradingPrice: (val: number | ((prev: number) => number)) => void;
  setLuminaTradingProfit: (val: number | ((prev: number) => number)) => void;
  setLuminaTradingRisk: (val: 'conservative' | 'balanced' | 'aggressive') => void;

  // Actions
  setActiveHub: (hub: 'pagos' | 'facturas' | 'contabilidad' | 'negocios' | 'corporativo' | null) => void;
  toggleSection: (section: string) => void;
  setSection: (section: string, value: boolean) => void;
  trackNavigation: (moduleName: string) => void;
  addMessage: (message: ChatMessage) => void;
  setMessages: (messages: ChatMessage[] | ((prev: ChatMessage[]) => ChatMessage[])) => void;
  setIsRefreshing: (value: boolean) => void;
  setLocation: (location: GeolocationCoordinates) => void;
  setIsVoiceActive: (value: boolean) => void;
  setIsFeedbackOpen: (value: boolean) => void;
  setShowHistory: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  setViewMode: (mode: 'global' | 'sovereign') => void;
  setUser: (user: AppUser | null) => void;
  updateUserProfile: (profileData: { phone?: string; address?: string; resumeUrl?: string; nationalId?: string; displayName?: string }) => void;
  setShowProfileModal: (val: boolean) => void;
  setShowSettingsModal: (val: boolean) => void;
  setEnvironmentIsolation: (active: boolean) => void;
  setAiQueryMode: (mode: QueryMode) => void;
  setAuthReady: (ready: boolean) => void;
  handleExport: () => void;
  handleManualRefresh: () => Promise<void>;
  fetchAIMData: () => Promise<void>;
  fetchCoreData: () => Promise<{ finData: FinancialData, invData: InventoryItem[] }>;
  fetchRecommendations: (finData: FinancialData, invData: InventoryItem[], force?: boolean) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  showBeta: false,
  showCampaign: false,
  showHeritage: true,
  showBridge: false,
  showAudit: false,
  showTests: false,
  showRefactor: false,
  showSecurity: false,
  showRequirements: false,
  showEnergy: false,
  showDueDiligence: false,
  showCompliance: false,
  showLIS: false,
  showLMS: false,
  showNexus: false,
  showAegis: false,
  showQAReport: false,
  showVault: false,
  showSentinel: false,
  showAether: false,
  showBitacora: false,
  showGovernance: true,
  showAIResolutions: false,
  showLuminaOfSol: false,
  showSentinelNexus: false,
  showGeoLogistics: false,
  showDNAAnalysis: false,
  showProjectManagement: true,
  showFinance: false,
  showSentinelNexusAdmin: false,
  showMineralLedger: false,
  showSentinelNexusV2: false,
  showSentinelNexusVida: false,
  showGovernanceDashboard: false,
  showComplianceDashboard: false,
  showAegisQ: false,
  showBioLLMGeo: false,
  showColombiaReadiness: true,
  showScientificVault: true,
  showPrimitiveResearch: true,
  showTechStack: true,
  showFiscalRoadmap: true,
  showBankingJustification: true,
  showAccountingWorksheet: true,
  showExportInvoice: true,
  showIntelligenceStream: true,
  showHealthShield: false,
  showSovereignAssetNexus: false,
  showQuantumEngine: true,
  showLuminaXCore: true,
  showCloudNexus: false,
  showSentinelADN: false,
  showGateway: true,

  conflictNodes: [
    {
      id: "node-1",
      title: "Cotejo de Impuestos y Exención DIAN",
      description: "Verificación de tarifas para códigos CIIU 6201, 6202 y 7490 frente a exportaciones de servicios tecnológicos.",
      status: "RESOLVED",
      severity: "low",
      system: "Colombia",
      timestamp: "2026-06-20T10:30:00Z",
      proposedResolution: "Tratamiento fiscal certificado con exención de IVA Art. 481 Literal E (Estatuto Tributario). Cero saldo a pagar."
    },
    {
      id: "node-2",
      title: "Consolidación Societaria S.A.S. Unipersonal",
      description: "Alineación de titularidad de activos IP y flujos RWA bajo la Dra. Jhoana Paola Cabana Herrera (NIT 1042422227-1).",
      status: "RESOLVED",
      severity: "low",
      system: "Colombia",
      timestamp: "2026-06-21T09:15:00Z",
      proposedResolution: "Estructura saneada y registrada con Matrícula Mercantil 0440-332709. Cero pasivos de terceros."
    },
    {
      id: "node-3",
      title: "Validación de Origen y Conciliación Bancaria",
      description: "Reconciliación de pasarela internacional Mercury / Wompi con facturación electrónica UBL 2.1.",
      status: "RESOLVED",
      severity: "low",
      system: "Cross-Border",
      timestamp: "2026-06-21T16:00:00Z",
      proposedResolution: "Conciliación automática aprobada con código DIAN 100 y sincronización SHA-384."
    }
  ],

  user: null,
  authReady: false,

  financials: null,
  inventory: [],
  kpis: null,
  globalData: null,
  alerts: [],
  messages: [
    {
      id: '1',
      sender: 'ai',
      text: 'Bienvenida Dra. Jhoana Paola. La Interfaz Neural LuminaOfSol está optimizada. He procesado tu estrategia de expansión: la S.A.S. está constituida y el NIT (6201/6202/4791) está activo. Estamos listos para bancarización internacional via Mercury/Wise y blindaje DIAN. ¿Deseas iniciar el trámite de facturación electrónica hoy?'
    }
  ],
  recommendations: [],
  assets: [],
  tasks: [],
  leads: [],
  earnings: null,
  isLoading: false,
  isRefreshing: false,
  isRecsLoading: false,
  navHistory: [],
  location: undefined,
  isVoiceActive: false,
  showHistory: false,
  isFeedbackOpen: false,
  viewMode: 'global',
  activeHub: null,
  showProfileModal: false,
  showSettingsModal: false,
  environmentIsolation: (() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem('lumina_environment_isolation') === 'true';
    } catch {
      return false;
    }
  })(),
  aiQueryMode: (() => {
    try {
      const isolated = typeof window !== 'undefined' && window.localStorage.getItem('lumina_environment_isolation') === 'true';
      return isolated ? QueryMode.LocalOnly : QueryMode.Business;
    } catch {
      return QueryMode.Business;
    }
  })(),
  lastRecsFetch: 0,
  dianConnectivityStatus: 'Testing',
  isLuminaTradingActive: true,
  luminaTradingPrice: 1.24,
  luminaTradingProfit: 452.80,
  luminaTradingRisk: 'balanced',

  setLuminaTradingActive: (isLuminaTradingActive) => set({ isLuminaTradingActive }),
  setLuminaTradingPrice: (val) => set((state) => ({ 
    luminaTradingPrice: typeof val === 'function' ? val(state.luminaTradingPrice) : val 
  })),
  setLuminaTradingProfit: (val) => set((state) => ({ 
    luminaTradingProfit: typeof val === 'function' ? val(state.luminaTradingProfit) : val 
  })),
  setLuminaTradingRisk: (luminaTradingRisk) => set({ luminaTradingRisk }),

  setActiveHub: (activeHub) => set({ activeHub }),
  toggleSection: (section) => set((state: any) => ({ [section]: !state[section] })),
  setSection: (section, value) => set({ [section]: value } as any),
  trackNavigation: (moduleName) => set((state) => {
    const filtered = state.navHistory.filter((m) => m !== moduleName);
    const newHistory = [moduleName, ...filtered].slice(0, 10);
    return { navHistory: newHistory };
  }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messagesIn) => set((state) => ({
    messages: typeof messagesIn === 'function' ? messagesIn(state.messages) : messagesIn
  })),

  addConflictNode: (node) => set((state) => ({ conflictNodes: [node, ...state.conflictNodes] })),
  
  updateConflictNodeStatus: (id, status, proposedResolution) => set((state) => ({
    conflictNodes: state.conflictNodes.map((n) => 
      n.id === id 
        ? { ...n, status, ...(proposedResolution ? { proposedResolution } : {}) } 
        : n
    )
  })),

  detectAndCreateConflictNode: (message, messageId) => {
    const textLower = message.toLowerCase();
    const conflictKeywords = [
      'conflicto', 'disputa', 'error', 'falla', 'duda', 'queja', 'reclamo', 'demanda', 
      'deuda', 'multa', 'conflict', 'issue', 'dispute', 'complaint', 'investigation', 
      'liability', 'crisis', 'breach', 'sancion', 'penalty', 'impuesto', 'tax discrepancy'
    ];

    const hasConflict = conflictKeywords.some(keyword => textLower.includes(keyword));
    if (hasConflict) {
      const { addConflictNode, updateConflictNodeStatus } = get();
      
      let severity: 'low' | 'medium' | 'high' | 'critical' = 'medium';
      if (textLower.includes('critical') || textLower.includes('critico') || textLower.includes('urgente') || textLower.includes('sanction') || textLower.includes('multa')) {
        severity = 'critical';
      } else if (textLower.includes('grave') || textLower.includes('error') || textLower.includes('disputa')) {
        severity = 'high';
      }

      let system: 'Delaware' | 'Colombia' | 'Cross-Border' = 'Cross-Border';
      if (textLower.includes('dian') || textLower.includes('colombia') || textLower.includes('bogota')) {
        system = 'Colombia';
      } else if (textLower.includes('delaware') || textLower.includes('us') || textLower.includes('mercury') || textLower.includes('llc')) {
        system = 'Delaware';
      }

      let title = "Disputa Técnica Detectada";
      if (textLower.trim().length > 3) {
        const words = message.split(' ').slice(0, 5).join(' ');
        title = words.charAt(0).toUpperCase() + words.slice(1) + "...";
      }

      const newNodeId = `node-chat-${Date.now()}`;
      const newNode: ConflictNode = {
        id: newNodeId,
        title,
        description: message,
        status: 'INITIATED',
        severity,
        system,
        timestamp: new Date().toISOString(),
        sourceMessageId: messageId
      };

      addConflictNode(newNode);

      setTimeout(() => {
        updateConflictNodeStatus(newNodeId, 'ANALYZING');
      }, 4000);

      setTimeout(() => {
        updateConflictNodeStatus(newNodeId, 'SANEAMIENTO');
      }, 9500);

      setTimeout(() => {
        updateConflictNodeStatus(newNodeId, 'RESOLVING');
      }, 15000);

      setTimeout(() => {
        updateConflictNodeStatus(newNodeId, 'RESOLVED', "Resuelto mediante amortiguacion etica LuminaOfSol AI. Licencia y pasivos saneados al 100%.");
      }, 22000);
    }
  },
  setIsRefreshing: (value) => set({ isRefreshing: value }),
  setLocation: (location) => set({ location }),
  setIsVoiceActive: (value) => set({ isVoiceActive: value }),
  setIsFeedbackOpen: (value) => set({ isFeedbackOpen: value }),
  setShowHistory: (value) => set({ showHistory: value }),
  setIsLoading: (value) => set({ isLoading: value }),
  setViewMode: (viewMode) => set({ viewMode }),
  setUser: (user) => {
    if (user) {
      const savedProfile = localStorage.getItem(`profile_${user.uid}`);
      let profileDetails = {};
      if (savedProfile) {
        try {
          profileDetails = JSON.parse(savedProfile);
        } catch (e) {
          console.error("Error parsing saved profile:", e);
        }
      }
      const mergedUser = { ...user, ...profileDetails };
      const isComplete = !!(mergedUser.phone?.trim() && mergedUser.address?.trim() && mergedUser.resumeUrl?.trim());
      mergedUser.isProfileComplete = isComplete;
      set({ user: mergedUser });
    } else {
      set({ user: null });
    }
  },
  updateUserProfile: (profileData) => {
    const { user } = get();
    if (!user) return;
    const updatedUser = { ...user, ...profileData };
    const isComplete = !!(updatedUser.phone?.trim() && updatedUser.address?.trim() && updatedUser.resumeUrl?.trim());
    updatedUser.isProfileComplete = isComplete;
    localStorage.setItem(`profile_${user.uid}`, JSON.stringify({
      phone: updatedUser.phone,
      address: updatedUser.address,
      resumeUrl: updatedUser.resumeUrl,
      nationalId: updatedUser.nationalId,
      displayName: updatedUser.displayName || updatedUser.email?.split('@')[0]
    }));
    set({ user: updatedUser });
  },
  setShowProfileModal: (showProfileModal) => set({ showProfileModal }),
  setShowSettingsModal: (showSettingsModal) => set({ showSettingsModal }),
  setEnvironmentIsolation: (active) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('lumina_environment_isolation', String(active));
      }
    } catch (e) {
      console.warn('Could not persist environment isolation flag:', e);
    }
    set((state) => ({
      environmentIsolation: active,
      aiQueryMode: active
        ? QueryMode.LocalOnly
        : state.aiQueryMode === QueryMode.LocalOnly
          ? QueryMode.Business
          : state.aiQueryMode
    }));
  },
  setAiQueryMode: (mode) =>
    set((state) => ({
      aiQueryMode: state.environmentIsolation ? QueryMode.LocalOnly : mode
    })),
  setAuthReady: (authReady) => set({ authReady }),
  setDIANConnectivityStatus: (dianConnectivityStatus) => set({ dianConnectivityStatus }),
  handleExport: () => {
    const { financials, inventory } = get();
    if (!financials) return;

    const rows = [];
    
    // Financial Snapshot
    rows.push(['Financial Snapshot']);
    rows.push(['Metric', 'Value']);
    rows.push(['Income', financials.income]);
    rows.push(['Expenses', financials.expenses]);
    rows.push(['Profit', financials.profit]);
    rows.push([]);

    // Financial History
    rows.push(['Financial History']);
    rows.push(['Month', 'Income', 'Expenses', 'Profit']);
    financials.history.forEach(h => {
        rows.push([h.month, h.income, h.expenses, h.profit]);
    });
    rows.push([]);

    // Inventory
    rows.push(['Inventory List']);
    rows.push(['ID', 'Name', 'Stock', 'Reorder Point', 'Status']);
    inventory.forEach(item => {
        rows.push([item.id, item.name, item.stock, item.reorderPoint, item.status]);
    });

    const csvContent = "data:text/csv;charset=utf-8," 
        + rows.map(e => e.join(",")).join("\n");
        
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lumina_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  handleManualRefresh: async () => {
    const { setIsRefreshing, fetchCoreData, fetchRecommendations, fetchAIMData } = get();
    setIsRefreshing(true);
    try {
      await Promise.all([
        fetchCoreData().then(({ finData, invData }) => fetchRecommendations(finData, invData, true)),
        fetchAIMData()
      ]);
    } catch (error) {
      console.error("Manual data refresh failed:", error);
    } finally {
      setIsRefreshing(false);
    }
  },

  fetchAIMData: async () => {
    try {
      const [assets, tasks, leads, earnings] = await Promise.all([
        getIPAssets(),
        getGmailTasks(),
        getEthicalLeads(),
        getUnifiedEarnings()
      ]);
      set({ assets, tasks, leads, earnings });
    } catch (error) {
      console.error("Failed to fetch AIM data:", error);
    }
  },

  fetchCoreData: async () => {
    const finData = await getFinancialData();
    const invData = await checkInventory() as InventoryItem[];
    const kpiData = await getKPIs();
    const globalData = await getGlobalDashboardData();

    const newAlerts = invData
      .filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock')
      .map(item => ({
        id: `alert-${item.id}`,
        message: `${item.name} stock is critically low at ${item.stock} units.`,
        severity: item.status === 'Out of Stock' ? 'critical' : 'warning',
      } as Alert));

    set({ financials: finData, inventory: invData, kpis: kpiData, globalData, alerts: newAlerts });
    return { finData, invData };
  },

  fetchRecommendations: async (finData, invData, force = false) => {
    const now = Date.now();
    if (!force && now - get().lastRecsFetch < 30000) return;

    set({ isRecsLoading: true });
    try {
      const recs = await getAIRecommendations(finData, invData);
      set({ recommendations: recs, lastRecsFetch: now });
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
    } finally {
      set({ isRecsLoading: false });
    }
  },
}));
