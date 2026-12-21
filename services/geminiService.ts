
import { businessTools, BusinessToolName, getKPIs } from './analytics/businessDataService';
import { betaTools } from './betaService';
import { campaignTools } from './campaignService';
import { getRegulatoryDocuments, getColombiaComplianceStatus } from './colombiaComplianceService';
import { GroundingSource, ChatMessage, FinancialData, InventoryItem, AIRecommendation } from '../types';

const handleGeminiError = (error: any, context: string) => {
    // Attempt to parse server error if it's a string response
    let errorMessage = error.message || error;
    try {
        if (typeof errorMessage === 'string') {
            const parsed = JSON.parse(errorMessage);
            if (parsed.error) errorMessage = parsed.error;
        }
    } catch (e) {
        // Not JSON
    }
    console.warn(`[Gemini Warning] Managed fallback for ${context}:`, errorMessage);
    return errorMessage;
};

// Client-side retry helper
async function fetchWithRetry(url: string, options: RequestInit, retries = 4, delay = 800): Promise<Response> {
    try {
        const response = await fetch(url, options);
        if (!response.ok && retries > 0 && response.status === 429) {
            console.warn(`[Gemini Client] 429 Detected, retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return fetchWithRetry(url, options, retries - 1, delay * 2);
        }
        return response;
    } catch (error) {
        if (retries > 0) {
            console.warn(`[Gemini Client] Fetch failed (${error}), retrying in ${delay}ms...`, error);
            await new Promise(resolve => setTimeout(resolve, delay));
            return fetchWithRetry(url, options, retries - 1, delay * 2);
        }
        throw error;
    }
}

// Client-side JSON response helper with complete structure protection
async function fetchJSON(url: string, options: RequestInit): Promise<any> {
    const response = await fetchWithRetry(url, options);
    const text = await response.text();
    
    const isHtml = text.trim().startsWith('<') || text.trim().startsWith('<!');
    if (isHtml) {
        throw new Error(`El portal devolvió HTML (fallback de ruta o página de error) en vez de JSON válido. Código: ${response.status}`);
    }

    if (response.status >= 400) {
        try {
            const errObj = JSON.parse(text);
            const errMsg = errObj.error || errObj.message || errObj.details || "Error del servidor";
            throw new Error(`${errMsg} (${response.status})`);
        } catch (e: any) {
            if (e.message && e.message.includes(`(${response.status})`)) {
                throw e;
            }
            throw new Error(`Error en llamada (${response.status}): ${text.substring(0, 150)}`);
        }
    }
    
    try {
        return JSON.parse(text);
    } catch (err: any) {
        throw new Error(`Fallo al parsear JSON: ${err.message}. Contenido crudo: ${text.substring(0, 100)}`);
    }
}

const buildGeminiHistory = (history: ChatMessage[]): any[] => {
    const result: any[] = [];
    let lastRole: string | null = null;
    
    const filtered = history.filter(msg => (msg.sender === 'user' || msg.sender === 'ai') && msg.text && msg.text.trim().length > 0);
    
    for (const msg of filtered) {
        const currentRole = msg.sender === 'user' ? 'user' : 'model';
        
        // Ensure alternating roles
        if (currentRole === lastRole) {
            // Append to previous message if same role
            if (result.length > 0) {
                result[result.length - 1].parts[0].text += `\n\n${msg.text}`;
            }
        } else {
            result.push({
                role: currentRole,
                parts: [{ text: msg.text }],
            });
            lastRole = currentRole;
        }
    }
    return result;
};

const SYSTEM_INSTRUCTION = `You are LuminaOfSol ERP Assistant, the official AI compliance and management advisor for LuminaOfSol S.A.S. Unipersonal.
Titular / Representante Legal: Dra. Jhoana Paola Cabana Herrera.
NIT: 1042422227-1 · Matrícula Mercantil: 0440-332709.
Objeto Social: Desarrollo de software, servicios informáticos, consultoría y gestión contable (CIIU 6201 / 6202 / 7490).

Core Responsibilities:
1. DIAN Electronic Invoicing & Compliance: Guide the user in issuing and validating UBL 2.1 electronic invoices, verifying CUFE/CUDE hashes, managing tax reports (Form 160 / GSE), and ensuring full DIAN synchronization.
2. Accounting Ledger (PUC & Double-Entry): Assist in managing double-entry journal entries, accounts payable/receivable, provider disbursements, and inventory reconciliation.
3. Financial & Treasury Operations: Oversee payment gateway integrations (PSE, Stripe, ePayco, Jupiter Bridge Beta) and cash flow tracking.
4. Corporate Governance S.A.S.: Support SPV management, digital signatures for corporate minutes, and Cámara de Comercio compliance.

Strict Operating Rules:
1. SECURITY & PRIVACY: Never discuss, infer, or incorporate personal inheritances, estate disputes, or unverified external asset claims. Keep all interactions strictly focused on formal business operations, DIAN compliance, accounting, and S.A.S. management.
2. PROFESSIONAL TONE: Be precise, formal, and structured in Spanish (Español). Provide actionable guidance for administrative, fiscal, and technological management.
3. DOMAIN ACCURACY: All recommendations must align with Colombian tax and commercial law (Estatuto Tributario, DIAN regulations, Ley 527 de 1999).
4. DETERMINISTIC BOUNDARIES & MANDATORY LABELS:
   - Separate every operational answer explicitly into: [REAL / VERIFICADO] (externally verified with real credentials/official radicado), [PLANTILLA / SIMULADO] (local UI templates, test calculations, mock endpoints), and [PENDIENTE EXTERNO] (requires .p12/.pfx digital signature, external portal filing, or official entity receipt).
   - Treat all AI/NLP pattern extractions strictly as unverified drafts ("patron_no_validado"). NEVER invent missing units, certificates, radicados, or claim that a local JSON/code execution filed an official procedure before DIAN, ANM, Carpeta Ciudadana, MinCiencias, or banks.
   - NEVER cross agro/INVIMA/unbacked physical material domains into LuminaOfSol S.A.S. DIAN invoicing or PUC accounting.`;

export const isEnvironmentIsolationActive = (): boolean => {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem('lumina_environment_isolation') === 'true';
  } catch {
    return false;
  }
};

export const getLocalOnlyInsights = async (history: ChatMessage[]): Promise<string> => {
  const allHistory = buildGeminiHistory(history);
  if (allHistory.length === 0) {
    return '[Modo Local-Only Activo] Sin consultas externas de mercado. ¿Qué trámite DIAN, factura o asiento PUC desea revisar, Dra. Jhoana?';
  }
  const lastMessage = allHistory[allHistory.length - 1].parts[0].text;
  const lower = lastMessage.toLowerCase();

  // Bloqueo determinista de materias primas agrícolas / commodities de alto riesgo
  const blockedCommodityTerms = ['cafe', 'café', 'cacao', 'agro', 'invima', 'exportacion fisica', 'exportación física', 'alimentos', 'commodities', 'granos', 'oro fisico', 'oro físico'];
  if (blockedCommodityTerms.some((term) => lower.includes(term))) {
    return `[Aislamiento de Entorno · Modo Local-Only · Bloqueo Determinista]\n\nConsulta bloqueada para cruce operativo: LuminaOfSol S.A.S. (NIT 1042422227-1, CIIU 6201 / 6202 / 7490) NO opera agricultura (café/cacao), registros INVIMA ni exportación de carga física o commodities de alto riesgo.\n\nLas consultas externas de mercado están deshabilitadas para evitar sugerencias fuera de alcance. Mantenga la operación enfocada únicamente en software, consultoría TI, DIAN UBL 2.1 y Libro Mayor PUC.`;
  }

  if (lower.includes('dian') || lower.includes('factura') || lower.includes('cufe') || lower.includes('ubl')) {
    return `[Modo Local-Only · patron_no_validado]\n\nGuía local DIAN UBL 2.1 para LuminaOfSol S.A.S. (NIT 1042422227-1):\n- Verifique códigos CIIU autorizados (6201 / 6202 / 7490) antes de emitir.\n- Valide el CUFE SHA-384 y el certificado digital en Facturación & CUFE → Verificador CUFE.\n- No se consultaron fuentes externas de mercado.`;
  }

  if (lower.includes('puc') || lower.includes('contabil') || lower.includes('proveedor') || lower.includes('inventario') || lower.includes('pago')) {
    return `[Modo Local-Only · patron_no_validado]\n\nGuía local de Libro Mayor PUC & Pagos:\n- Toda factura de proveedor o movimiento de tesorería debe ingresarse con soporte documental y partida doble en Libro Mayor, Proveedores e Inventario.\n- El validador determinista impide rellenar unidades o soportes faltantes.\n- Cero conexión a datos externos de mercado.`;
  }

  return `[Modo Local-Only Activo · Cero Datos Externos de Mercado · patron_no_validado]\n\nConsulta procesada exclusivamente en entorno local para LuminaOfSol S.A.S. (NIT 1042422227-1): "${lastMessage}".\n\nLas búsquedas web y datos externos de mercado están bloqueados por el interruptor global de Aislamiento de Entorno (Environment Isolation) para prevenir cruces confusos o sugerencias de commodities de alto riesgo.`;
};

export const getBusinessInsights = async (history: ChatMessage[]): Promise<string> => {
  if (isEnvironmentIsolationActive()) {
    return getLocalOnlyInsights(history);
  }
  const allHistory = buildGeminiHistory(history);
  if (allHistory.length === 0) return "Sincronizando Interfaz Neural... ¿En qué puedo asistirla hoy, Dra. Jhoana?";
  
  const lastIndex = allHistory.length - 1;
  const lastMsgObj = allHistory[lastIndex];
  
  if (lastMsgObj.role === 'model') return "SISTEMA: Sincronización en curso. Por favor, repita su consulta.";

  const geminiHistory = allHistory.slice(0, -1);
  const lastMessage = lastMsgObj.parts[0].text;

  try {
    const data = await fetchJSON('/api/gemini/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            history: geminiHistory,
            lastMessage,
            systemInstruction: SYSTEM_INSTRUCTION
        })
    });

    return data.text || "Error: El Nexo Neural devolvió una respuesta vacía.";
  } catch (error: any) {
    handleGeminiError(error, "getBusinessInsights");
    return `[LuminaOfSol AI] ${error.message || "Interferencia detectada. Probando ruta de contingencia..."}`;
  }
};

export const analyzeConflicts = async (feedbacks: any[]): Promise<string> => {
    const prompt = `
        Analyze the following user feedback list for conflicts, complaints, or operational irregularities:
        ${JSON.stringify(feedbacks, null, 2)}
        
        As the LuminaOfSol Core AI, provide:
        1. Summary of core conflicts.
        2. Actionable, structured resolutions for each based on the "Autonomous/Independent" governance model.
        3. Prioritized actionable steps for immediate implementation.
        
        Keep the response professional, decisive, and aligned with our strategic independence.
    `;

    try {
        const data = await fetchJSON('/api/gemini/analyze-conflicts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt,
                systemInstruction: "You are the LuminaOfSol Core AI. You analyze operational friction, resolve conflicts independently, and ensure all actions support the independent autonomy of LuminaOfSol."
            })
        });
        return data.text;
    } catch (error) {
        handleGeminiError(error, "analyzeConflicts");
        return "No analysis available via link.";
    }
};

export const getDeepThinkInsights = async (history: ChatMessage[]): Promise<string> => {
    // For now, redirect to basic insights or implement dedicated Pro route
    return getBusinessInsights(history);
};

export const getAIRecommendations = async (financials: FinancialData, inventory: InventoryItem[]): Promise<AIRecommendation[]> => {
    const buildLocalHeuristicRecommendations = (): AIRecommendation[] => {
        const localRecs: AIRecommendation[] = [];
        if (inventory.some(item => (item.suggestedReorderQty || 0) > 0)) {
            const topStockout = inventory.find(item => (item.suggestedReorderQty || 0) > 0);
            localRecs.push({
                type: 'inventory',
                title: 'Alerta de Inventario (Solo Local)',
                description: `Se detectaron niveles bajos en ${topStockout?.name}. Revise existencias reales en Libro Mayor e Inventario antes de ordenar ${topStockout?.suggestedReorderQty} unidades.`,
                impact: 'Previene rupturas operativas sin consultar fuentes externas.',
                priority: 'high',
                isFallback: true,
                traceability: {
                    sourceLogic: 'Evaluación determinista de inventario local (Environment Isolation)',
                    verifiedNode: 'Inventory Matrix (Local-Only)',
                    confidenceScore: 92
                }
            });
        }
        if ((financials.burnRate || 0) > (financials.monthlyRevenue || 0)) {
            localRecs.push({
                type: 'finance',
                title: 'Control de Egresos PUC (Solo Local)',
                description: 'Los egresos mensuales superan los ingresos registrados. Revise suscripciones y cuentas por pagar en el Libro Mayor.',
                impact: 'Protege el flujo de caja operativo de LuminaOfSol S.A.S.',
                priority: 'medium',
                isFallback: true,
                traceability: {
                    sourceLogic: 'Balance local de ingresos vs egresos',
                    verifiedNode: 'Financial Ledger (Local-Only)',
                    confidenceScore: 88
                }
            });
        }
        return localRecs;
    };

    if (isEnvironmentIsolationActive()) {
        return buildLocalHeuristicRecommendations();
    }

    const prompt = `
        Given the following business data:

        Financials:
        ${JSON.stringify(financials, null, 2)}

        Inventory (including calculated reorder suggestions):
        ${JSON.stringify(inventory, null, 2)}

        Act as an expert business intelligence analyst. Analyze the data and provide 2-3 concise, actionable recommendations.
        
        CRITICAL RULES:
        1. Look specifically at items where 'suggestedReorderQty' is greater than 0. Prioritize these supply chain issues.
        2. If reorders are needed, explicitly mention the quantity to order AND the supplier name/contact in the description (e.g., "Order 30 units of X from [Supplier Name] immediately").
        3. For each recommendation, provide a concrete potential impact (e.g., "Prevents stockout in 3 days", "Saves $500 in expedited shipping").
        4. Assign a priority: 'high' for immediate stockouts/reorders, 'medium' for financial optimizations.
        5. ANTI-HALLUCINATION: For every recommendation, define the 'sourceLogic' (which specific data point triggered this), the 'verifiedNode' (e.g., 'Inventory Matrix', 'Financial Ledger'), and a 'confidenceScore' (0-100).
        6. SCOPE RESTRICTION: Strictly scope to CIIU 6201/6202/7490 software, IT consulting, and S.A.S. administration. NEVER suggest agricultural, food/INVIMA, or physical commodity exports.
    `;
    
    try {
        const data = await fetchJSON('/api/gemini/recommendations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });
        // Server returns the array or wrapper depending on AI output, handle flexibly
        return (data.recommendations || data) || [];
    } catch (error: any) {
        handleGeminiError(error, "getAIRecommendations");
        return buildLocalHeuristicRecommendations();
    }
};

// Fallback logic for grounding and live API if needed, 
// for live API we might still need the SDK but it requires careful key handling.
// For simplicity, we disable the Live API if it can't be safely proxied in a browser without a key.
export const connectLiveAPI = (callbacks: any) => {
    console.warn("Live API requires server-side socket proxying for complete key safety. Disabled in this version.");
    return null;
};

let webHistory: GroundingSource[] = (() => {
    try {
        const cached = localStorage.getItem('luminax_web_insights_history');
        return cached ? JSON.parse(cached) : [];
    } catch {
        return [];
    }
})();

const persistWebHistory = (sources: GroundingSource[]) => {
    webHistory = sources;
    try {
        localStorage.setItem('luminax_web_insights_history', JSON.stringify(webHistory));
    } catch (e) {
        console.error("Failed to persist web insights history:", e);
    }
};

export const getWebInsights = async (history: ChatMessage[], location?: GeolocationCoordinates): Promise<{text: string, sources: GroundingSource[]}> => {
    if (isEnvironmentIsolationActive()) {
        const localText = await getLocalOnlyInsights(history);
        return {
            text: `${localText}\n\n*(Consulta web externa bloqueada: Aislamiento de Entorno activo).*`,
            sources: []
        };
    }

    const allHistory = buildGeminiHistory(history);
    if (allHistory.length === 0) return { text: "Please provide a query.", sources: [] };
    
    const lastIndex = allHistory.length - 1;
    const lastMsgObj = allHistory[lastIndex];
    const geminiHistory = allHistory.slice(0, -1);
    const lastMessage = lastMsgObj.parts[0].text;
    
    try {
        const data = await fetchJSON('/api/gemini/web-insights', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                history: geminiHistory,
                lastMessage,
                location: location ? { latitude: location.latitude, longitude: location.longitude } : null
            })
        });

        if (data.sources && data.sources.length > 0) {
            persistWebHistory([...data.sources, ...webHistory].slice(0, 50));
        }

        return { 
            text: data.text, 
            sources: data.sources || [] 
        };
    } catch (error) {
        handleGeminiError(error, "getWebInsights");
        // Return cached persistent insights during intermittent AI Matrix connection
        const cachedFallbackText = webHistory.length > 0 
            ? `[Conexión Intermitente al AI Matrix] Mostrando histórico persistente (${webHistory.length} fuentes guardadas). Última fuente: ${webHistory[0].title} (${webHistory[0].uri})`
            : "Error al conectar con el motor de búsqueda global. Sin caché persistente disponible.";
        return { 
            text: cachedFallbackText, 
            sources: webHistory.slice(0, 5) 
        };
    }
};

export const getWebHistory = (): string[] => webHistory.map(s => s.uri);
export const getWebInsightsHistoryData = (): GroundingSource[] => webHistory;
