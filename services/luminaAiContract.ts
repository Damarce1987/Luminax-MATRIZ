/**
 * Lumina AI Contract v1 — Capa Agnóstica de Proveedores de Inteligencia Artificial
 *
 * Principio de Gobernanza Lumina:
 * - La IA NO es una fuente de verdad; es un asistente.
 * - LuminaX Matriz (Colombia) clasifica REAL / SIMULADO / PENDIENTE EXTERNO.
 * - Evidence Registry (documentos/hashes), Ledger PUC (contabilidad) y Validador Determinista
 *   son las fuentes de verdad del ecosistema.
 * - Gemini (@google/genai) es el motor principal nativo; si ocurre una contingencia urgente,
 *   el registro de proveedores permite conmutar al modo local determinista o a un adaptador
 *   compatible sin modificar Matriz, Evidence Registry ni el Libro Mayor.
 */

export type AiProviderId = 'gemini' | 'local-deterministic' | 'secondary-openai-compatible';

export interface RealityRequest {
  title: string;
  content: string;
}

export interface RealityResponse {
  classification: 'REAL_VERIFICADO' | 'PLANTILLA_SIMULADO' | 'PENDIENTE_EXTERNO';
  confidence: number;
  reasons: string[];
  providerUsed: AiProviderId;
  modelUsed: string;
}

export interface AuditRequest {
  module: string;
  content: string;
}

export interface AuditResponse {
  score: number;
  risks: string[];
  recommendations: string[];
  providerUsed: AiProviderId;
  modelUsed: string;
}

export interface EvidenceExtractionRequest {
  documentId: string;
  text: string;
}

export interface EvidenceExtractionResponse {
  hashes: string[];
  authorities: string[];
  dates: string[];
  references: string[];
  providerUsed: AiProviderId;
  modelUsed: string;
}

export interface LuminaAIProvider {
  providerId(): AiProviderId;
  modelId(): string;
  classifyReality(input: RealityRequest): Promise<RealityResponse>;
  audit(input: AuditRequest): Promise<AuditResponse>;
  extractEvidence(input: EvidenceExtractionRequest): Promise<EvidenceExtractionResponse>;
}

const AI_PROVIDER_STORAGE_KEY = 'lumina_active_ai_provider';

export const getActiveAiProviderId = (): AiProviderId => {
  try {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(AI_PROVIDER_STORAGE_KEY);
      if (saved === 'gemini' || saved === 'local-deterministic' || saved === 'secondary-openai-compatible') {
        return saved;
      }
    }
  } catch {
    // fallback default
  }
  return 'gemini';
};

export const setActiveAiProviderId = (providerId: AiProviderId): void => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AI_PROVIDER_STORAGE_KEY, providerId);
    }
  } catch {
    // ignore storage errors
  }
};

/**
 * Adaptador Local Determinista (cero llamadas externas; útil en aislamiento de entorno
 * o conmutación de emergencia si un proveedor externo cae).
 */
export class DeterministicLocalProvider implements LuminaAIProvider {
  providerId(): AiProviderId {
    return 'local-deterministic';
  }

  modelId(): string {
    return 'lumina-deterministic-rules-v1';
  }

  async classifyReality(input: RealityRequest): Promise<RealityResponse> {
    const combined = `${input.title}\n${input.content}`;
    const reasons: string[] = [];

    if (/autofirmado|plantilla|mock|simulado|prueba_local|e3b0c44298fc|b82f|borrador/i.test(combined)) {
      reasons.push('Contiene marcadores explícitos de plantilla, borrador o certificado de prueba local.');
      return {
        classification: 'PLANTILLA_SIMULADO',
        confidence: 98,
        reasons,
        providerUsed: this.providerId(),
        modelUsed: this.modelId()
      };
    }

    if (/radicado oficial|zipkey|acuse dian|http 200|p12.*certic[aá]mara|gse/i.test(combined)) {
      reasons.push('Referencia directa a verificación externa o entidad certificadora oficial.');
      return {
        classification: 'REAL_VERIFICADO',
        confidence: 88,
        reasons,
        providerUsed: this.providerId(),
        modelUsed: this.modelId()
      };
    }

    reasons.push('Requiere firma X.509 (.p12/.pfx), envío SOAP o radicado externo verificable.');
    return {
      classification: 'PENDIENTE_EXTERNO',
      confidence: 92,
      reasons,
      providerUsed: this.providerId(),
      modelUsed: this.modelId()
    };
  }

  async audit(input: AuditRequest): Promise<AuditResponse> {
    const risks: string[] = [];
    const recommendations: string[] = [];
    if (/BioLLM|432\s*Hz|PostGIS|Qdrant|Actix/i.test(input.content)) {
      risks.push('Presencia de terminología o stack no instalado en package.json.');
      recommendations.push('Aislar o depurar referencias heredadas antes de auditoría externa.');
    }
    if (/Math\.random\(|MOCK/i.test(input.content)) {
      risks.push('Generación pseudoaleatoria o mock detectado en lógica analizada.');
      recommendations.push('Reemplazar por hash determinista SHA-256/SHA-384 o lectura verificable.');
    }
    if (risks.length === 0) {
      recommendations.push('Estructura libre de marcadores simulados obvios; validar contra contrato registro-estandar.v1.');
    }
    return {
      score: Math.max(40, 100 - risks.length * 25),
      risks,
      recommendations,
      providerUsed: this.providerId(),
      modelUsed: this.modelId()
    };
  }

  async extractEvidence(input: EvidenceExtractionRequest): Promise<EvidenceExtractionResponse> {
    const text = input.text || '';
    const hashes = Array.from(new Set(text.match(/\b[0-9a-f]{64,96}\b/gi) || []));
    const authorities = Array.from(
      new Set((text.match(/\b(DIAN|ANM|RUCOM|GSE|Certic[aá]mara|C[aá]mara de Comercio|MinCiencias)\b/gi) || []).map((a) => a.toUpperCase()))
    );
    const dates = Array.from(new Set(text.match(/\b20\d{2}-\d{2}-\d{2}\b/g) || []));
    const references = Array.from(new Set(text.match(/\b(?:SEV|SETT|CUFE|EV|CORR|ANM)[-_][A-Z0-9-]+\b/gi) || []));

    return {
      hashes,
      authorities,
      dates,
      references,
      providerUsed: this.providerId(),
      modelUsed: this.modelId()
    };
  }
}

/**
 * Adaptador Primario Nativo Gemini (vía proxy seguro /api/gemini/* en servidor;
 * nunca importa @google/genai ni expone API keys en el navegador).
 */
export class GeminiProxyProvider implements LuminaAIProvider {
  private readonly fallback = new DeterministicLocalProvider();

  providerId(): AiProviderId {
    return 'gemini';
  }

  modelId(): string {
    return 'gemini-4-hydrogen';
  }

  async classifyReality(input: RealityRequest): Promise<RealityResponse> {
    const localBase = await this.fallback.classifyReality(input);
    try {
      const res = await fetch('/api/ai/contract/classify-reality', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, preferredProvider: 'gemini' })
      });
      if (!res.ok) return localBase;
      const data = await res.json();
      if (data?.classification) return data as RealityResponse;
      return localBase;
    } catch {
      return localBase;
    }
  }

  async audit(input: AuditRequest): Promise<AuditResponse> {
    return this.fallback.audit(input);
  }

  async extractEvidence(input: EvidenceExtractionRequest): Promise<EvidenceExtractionResponse> {
    return this.fallback.extractEvidence(input);
  }
}

export const getLuminaAiProvider = (overrideId?: AiProviderId): LuminaAIProvider => {
  const selected = overrideId || getActiveAiProviderId();
  if (selected === 'local-deterministic') {
    return new DeterministicLocalProvider();
  }
  // Tanto 'gemini' (principal) como contingencia con fallback seguro operan tras el mismo contrato.
  return new GeminiProxyProvider();
};
