/**
 * DIAN UBL 2.1 Pre-Signing Compliance Bundle & SHA-384 Verifiable Report Utility.
 * Captures real-time pre-signing validation logs (without storing private keys,
 * PINs, passwords, or ClTec secrets), computes NIST FIPS 180-4 SHA-384 digests,
 * and exports a self-verifying compliance report conforming to AGENTS.md rules.
 */

import { generateSHA384, DIAN_SOFTWARE_PROPIO_CONFIG } from './dianCryptoUtils';
import type { PreSignValidationApiResult } from './dianWebService';
import type { PreSignCheckItem } from './ublPreSignValidator';

export const PRESIGN_LOGS_STORAGE_KEY = 'lumina_dian_presign_logs_v1';
const MAX_STORED_LOGS = 100;

export type PreSignLogSource =
  | 'INSPECTOR_PRE_FIRMA'
  | 'EMISION_FACTURA_UBL'
  | 'TEST_SET_HABILITACION'
  | 'COLA_OFFLINE_SYNC';

export interface DianPreSignLogEntry {
  logId: string;
  recordedAtUtc: string;
  source: PreSignLogSource;
  documentId: string | null;
  rootElement: string | null;
  profileExecutionId: string | null;
  softwareId: string | null;
  latencyMs: number;
  passedStructureAndNamespaces: boolean;
  readyForXmlSigning: boolean;
  realityTag: 'REAL / VERIFICADO' | 'PLANTILLA / SIMULADO';
  externalFilingStatus: 'PENDIENTE EXTERNO';
  xmlByteLength: number;
  xmlSha256: string;
  xmlSha384: string;
  cufeSha384: string | null;
  softwareSecurityCodeSha384: string | null;
  checksPassed: number;
  checksWarn: number;
  checksFail: number;
  checksTotal: number;
  blockingErrors: string[];
  warnings: string[];
  signingReadiness: {
    nodeForgeInstalled: boolean;
    xmlCryptoInstalled: boolean;
    p12CertLoadedInEnv: boolean;
    message: string;
  };
  checks: PreSignCheckItem[];
}

export interface DianComplianceBundlePayload {
  schemaVersion: 'lumina-dian-ubl21-presign-compliance.v1';
  generatedAtUtc: string;
  entity: {
    legalName: string;
    nit: string;
    dv: string;
    matriculaMercantil: string;
    ciiuCodes: string[];
    scopeIsolation: string;
  };
  truthClassification: {
    realVerificado: string;
    plantillaSimulado: string;
    pendienteExterno: string;
  };
  summary: {
    totalLogs: number;
    passedLogs: number;
    blockedLogs: number;
    uniqueDocumentCount: number;
    totalChecksEvaluated: number;
    totalChecksPassed: number;
    totalChecksWarn: number;
    totalChecksFail: number;
    p12CertificateLoadedInEnv: boolean;
    officialDianRadicadoCount: number;
    bundleClassification: 'REAL / VERIFICADO (Pre-Firma Local)' | 'PLANTILLA / SIMULADO (Sin Logs)';
  };
  digestInventory: Array<{
    logId: string;
    recordedAtUtc: string;
    documentId: string | null;
    source: PreSignLogSource;
    passed: boolean;
    xmlSha384: string;
    xmlSha256: string;
    cufeSha384: string | null;
    softwareSecurityCodeSha384: string | null;
  }>;
  logs: DianPreSignLogEntry[];
}

export interface DianComplianceBundle {
  bundlePayload: DianComplianceBundlePayload;
  integritySeal: {
    algorithm: 'SHA-384 + SHA-256';
    canonicalization: 'UTF-8 JSON.stringify(bundlePayload) sin indentación';
    canonicalPayloadSha384: string;
    canonicalPayloadSha256: string;
    bundleByteLength: number;
    sealedAtUtc: string;
    verificationInstructions: string[];
  };
}

function extractTagValue(xml: string, tagName: string): string | null {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const m = xml.match(re);
  return m ? m[1].trim() : null;
}

async function computeSha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
    const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return 'sha256-unavailable-insecure-context';
}

function byteLengthUtf8(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function loadPreSignLogs(): DianPreSignLogEntry[] {
  try {
    const raw = localStorage.getItem(PRESIGN_LOGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DianPreSignLogEntry[]) : [];
  } catch {
    return [];
  }
}

export function savePreSignLogs(logs: DianPreSignLogEntry[]): void {
  try {
    localStorage.setItem(PRESIGN_LOGS_STORAGE_KEY, JSON.stringify(logs.slice(0, MAX_STORED_LOGS)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearPreSignLogs(): void {
  try {
    localStorage.removeItem(PRESIGN_LOGS_STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}

export async function recordPreSignValidationLog(input: {
  xmlContent: string;
  apiResult: PreSignValidationApiResult;
  source: PreSignLogSource;
  fallbackDocumentId?: string | null;
}): Promise<DianPreSignLogEntry> {
  const xml = input.xmlContent || '';
  const { apiResult } = input;
  const { report } = apiResult;

  const xmlSha384 = await generateSHA384(xml);
  const rawSsc = extractTagValue(xml, 'sts:SoftwareSecurityCode');
  const sscSha384 = rawSsc && /^[0-9a-f]{96}$/i.test(rawSsc) ? rawSsc.toLowerCase() : null;

  const checksPassed = report.checks.filter((c) => c.status === 'PASS').length;
  const checksWarn = report.checks.filter((c) => c.status === 'WARN').length;
  const checksFail = report.checks.filter((c) => c.status === 'FAIL').length;

  const entry: DianPreSignLogEntry = {
    logId: `PSL-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    recordedAtUtc: apiResult.checkedAtUtc || new Date().toISOString(),
    source: input.source,
    documentId: report.documentId || input.fallbackDocumentId || null,
    rootElement: report.rootElement,
    profileExecutionId: report.profileExecutionId,
    softwareId: report.softwareId,
    latencyMs: apiResult.latencyMs,
    passedStructureAndNamespaces: report.passedStructureAndNamespaces,
    readyForXmlSigning: report.readyForXmlSigning,
    realityTag: apiResult.realityTag,
    externalFilingStatus: 'PENDIENTE EXTERNO',
    xmlByteLength: byteLengthUtf8(xml),
    xmlSha256: apiResult.xmlSha256,
    xmlSha384,
    cufeSha384: report.cufeHex,
    softwareSecurityCodeSha384: sscSha384,
    checksPassed,
    checksWarn,
    checksFail,
    checksTotal: report.checks.length,
    blockingErrors: report.blockingErrors,
    warnings: report.warnings,
    signingReadiness: {
      nodeForgeInstalled: apiResult.signingReadiness.nodeForgeInstalled,
      xmlCryptoInstalled: apiResult.signingReadiness.xmlCryptoInstalled,
      p12CertLoadedInEnv: apiResult.signingReadiness.p12CertLoadedInEnv,
      message: apiResult.signingReadiness.message
    },
    checks: report.checks
  };

  const existing = loadPreSignLogs();
  const next = [entry, ...existing].slice(0, MAX_STORED_LOGS);
  savePreSignLogs(next);
  return entry;
}

export async function buildDianComplianceBundle(
  logsInput?: DianPreSignLogEntry[]
): Promise<DianComplianceBundle> {
  const logs = logsInput ?? loadPreSignLogs();
  const generatedAtUtc = new Date().toISOString();

  const passedLogs = logs.filter((l) => l.passedStructureAndNamespaces).length;
  const blockedLogs = logs.length - passedLogs;
  const uniqueDocSet = new Set(logs.map((l) => l.documentId).filter(Boolean));
  const totalChecksEvaluated = logs.reduce((acc, l) => acc + l.checksTotal, 0);
  const totalChecksPassed = logs.reduce((acc, l) => acc + l.checksPassed, 0);
  const totalChecksWarn = logs.reduce((acc, l) => acc + l.checksWarn, 0);
  const totalChecksFail = logs.reduce((acc, l) => acc + l.checksFail, 0);
  const p12Loaded = logs.some((l) => l.signingReadiness.p12CertLoadedInEnv);

  const bundlePayload: DianComplianceBundlePayload = {
    schemaVersion: 'lumina-dian-ubl21-presign-compliance.v1',
    generatedAtUtc,
    entity: {
      legalName: 'LuminaOfSol S.A.S. Unipersonal',
      nit: `${DIAN_SOFTWARE_PROPIO_CONFIG.nit}-${DIAN_SOFTWARE_PROPIO_CONFIG.dv}`,
      dv: DIAN_SOFTWARE_PROPIO_CONFIG.dv,
      matriculaMercantil: DIAN_SOFTWARE_PROPIO_CONFIG.matriculaMercantil,
      ciiuCodes: ['6201', '6202', '7490'],
      scopeIsolation:
        'Cero préstamos, cero hipotecas, sin llaves privadas (.p12/.pfx), sin contraseñas, sin SoftwarePIN ni Clave Técnica (ClTec) exportados.'
    },
    truthClassification: {
      realVerificado:
        'Resultados del parser UBL 2.1 (/api/dian/pre-sign-validate), verificación de namespaces y digests criptográficos SHA-384 / SHA-256 calculados sobre el XML real.',
      plantillaSimulado:
        'Documentos borrador o XML de prueba generados en el entorno local sin acuse oficial ZipKey de la DIAN.',
      pendienteExterno:
        'Firma digital X.509 (.p12/.pfx) XAdES-EPES, transmisión SOAP oficial hacia vpfe-hab.dian.gov.co / vpfe.dian.gov.co y radicado/acuse oficial emitido por la DIAN.'
    },
    summary: {
      totalLogs: logs.length,
      passedLogs,
      blockedLogs,
      uniqueDocumentCount: uniqueDocSet.size,
      totalChecksEvaluated,
      totalChecksPassed,
      totalChecksWarn,
      totalChecksFail,
      p12CertificateLoadedInEnv: p12Loaded,
      officialDianRadicadoCount: 0,
      bundleClassification:
        logs.length > 0
          ? 'REAL / VERIFICADO (Pre-Firma Local)'
          : 'PLANTILLA / SIMULADO (Sin Logs)'
    },
    digestInventory: logs.map((l) => ({
      logId: l.logId,
      recordedAtUtc: l.recordedAtUtc,
      documentId: l.documentId,
      source: l.source,
      passed: l.passedStructureAndNamespaces,
      xmlSha384: l.xmlSha384,
      xmlSha256: l.xmlSha256,
      cufeSha384: l.cufeSha384,
      softwareSecurityCodeSha384: l.softwareSecurityCodeSha384
    })),
    logs
  };

  const canonicalJson = JSON.stringify(bundlePayload);
  const [canonicalPayloadSha384, canonicalPayloadSha256] = await Promise.all([
    generateSHA384(canonicalJson),
    computeSha256Hex(canonicalJson)
  ]);

  return {
    bundlePayload,
    integritySeal: {
      algorithm: 'SHA-384 + SHA-256',
      canonicalization: 'UTF-8 JSON.stringify(bundlePayload) sin indentación',
      canonicalPayloadSha384,
      canonicalPayloadSha256,
      bundleByteLength: byteLengthUtf8(canonicalJson),
      sealedAtUtc: generatedAtUtc,
      verificationInstructions: [
        'Extraiga la propiedad "bundlePayload" del JSON exportado.',
        'Serialícela sin espacios ni saltos de línea: JSON.stringify(bundle.bundlePayload) en UTF-8.',
        'Ejecute SHA-384 (ej. node -e "const fs=require(\'fs\'),c=require(\'crypto\');const b=JSON.parse(fs.readFileSync(process.argv[1],\'utf8\'));console.log(c.createHash(\'sha384\').update(JSON.stringify(b.bundlePayload)).digest(\'hex\'));" archivo.json).',
        'Compare el resultado hex (96 chars) con integritySeal.canonicalPayloadSha384.',
        'Nota legal: Este sello verifica integridad de los logs de pre-firma local; NO reemplaza la firma X.509 (.p12) ni constituye radicación oficial DIAN.'
      ]
    }
  };
}

export async function verifyComplianceBundleIntegrity(bundle: DianComplianceBundle): Promise<{
  validSha384: boolean;
  validSha256: boolean;
  computedSha384: string;
  computedSha256: string;
}> {
  const canonicalJson = JSON.stringify(bundle.bundlePayload);
  const [computedSha384, computedSha256] = await Promise.all([
    generateSHA384(canonicalJson),
    computeSha256Hex(canonicalJson)
  ]);
  return {
    validSha384: computedSha384 === bundle.integritySeal.canonicalPayloadSha384,
    validSha256: computedSha256 === bundle.integritySeal.canonicalPayloadSha256,
    computedSha384,
    computedSha256
  };
}

function buildTimestampSlug(): string {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadComplianceBundleJson(bundle: DianComplianceBundle): string {
  const filename = `lumina-dian-presign-compliance-${buildTimestampSlug()}.json`;
  triggerFileDownload(JSON.stringify(bundle, null, 2), filename, 'application/json;charset=utf-8');
  return filename;
}

export function downloadComplianceManifestTxt(bundle: DianComplianceBundle): string {
  const { bundlePayload: p, integritySeal: s } = bundle;
  const lines: string[] = [
    '========================================================================',
    'LUMINAOFSOL S.A.S. UNIPERSONAL - REPORTE DE COMPLIANCE PRE-FIRMA DIAN',
    '========================================================================',
    `Esquema:        ${p.schemaVersion}`,
    `Generado (UTC): ${p.generatedAtUtc}`,
    `Entidad:        ${p.entity.legalName} | NIT ${p.entity.nit} | Matrícula ${p.entity.matriculaMercantil}`,
    `CIIU:           ${p.entity.ciiuCodes.join(', ')}`,
    `Clasificación:  [${p.summary.bundleClassification}]`,
    `Radicados DIAN: ${p.summary.officialDianRadicadoCount} ([PENDIENTE EXTERNO] firma .p12/.pfx y envío SOAP)`,
    '',
    '--- RESUMEN DE VALIDACIONES PRE-FIRMA UBL 2.1 ---',
    `Logs registrados:   ${p.summary.totalLogs} (${p.summary.passedLogs} aprobados / ${p.summary.blockedLogs} bloqueados)`,
    `Documentos únicos:  ${p.summary.uniqueDocumentCount}`,
    `Controles totales:  ${p.summary.totalChecksEvaluated} (PASS: ${p.summary.totalChecksPassed} | WARN: ${p.summary.totalChecksWarn} | FAIL: ${p.summary.totalChecksFail})`,
    `Certificado .p12:   ${p.summary.p12CertificateLoadedInEnv ? 'CARGADO EN ENTORNO' : 'PENDIENTE EXTERNO'}`,
    '',
    '--- SELLO DE INTEGRIDAD CRIPTOGRÁFICO (PAYLOAD CANÓNICO) ---',
    `SHA-384 (96 hex): ${s.canonicalPayloadSha384}`,
    `SHA-256 (64 hex): ${s.canonicalPayloadSha256}`,
    `Bytes canónicos:  ${s.bundleByteLength}`,
    '',
    '--- INVENTARIO DE DIGESTS POR LOG ---'
  ];

  if (p.digestInventory.length === 0) {
    lines.push('  (Sin logs de pre-firma registrados en esta sesión del navegador.)');
  } else {
    p.digestInventory.forEach((d, idx) => {
      lines.push(
        `  ${idx + 1}. [${d.passed ? 'PASS' : 'BLOCKED-422'}] ${d.documentId || 'SIN-ID'} | ${d.source} | ${d.recordedAtUtc}`
      );
      lines.push(`     XML SHA-384: ${d.xmlSha384}`);
      lines.push(`     XML SHA-256: ${d.xmlSha256}`);
      if (d.cufeSha384) lines.push(`     CUFE SHA-384: ${d.cufeSha384}`);
      if (d.softwareSecurityCodeSha384) {
        lines.push(`     SSC SHA-384:  ${d.softwareSecurityCodeSha384}`);
      }
    });
  }

  lines.push('');
  lines.push('--- SEPARACIÓN OBLIGATORIA DE ETAPA (AGENTS.md) ---');
  lines.push(`[REAL / VERIFICADO]:  ${p.truthClassification.realVerificado}`);
  lines.push(`[PLANTILLA / SIMULADO]: ${p.truthClassification.plantillaSimulado}`);
  lines.push(`[PENDIENTE EXTERNO]:  ${p.truthClassification.pendienteExterno}`);
  lines.push('========================================================================');

  const filename = `lumina-dian-presign-manifest-${buildTimestampSlug()}.txt`;
  triggerFileDownload(lines.join('\n'), filename, 'text/plain;charset=utf-8');
  return filename;
}

export async function exportComplianceBundleNow(
  format: 'json' | 'txt' = 'json',
  logsOverride?: DianPreSignLogEntry[]
): Promise<{ bundle: DianComplianceBundle; filename: string }> {
  const bundle = await buildDianComplianceBundle(logsOverride);
  const filename =
    format === 'txt'
      ? downloadComplianceManifestTxt(bundle)
      : downloadComplianceBundleJson(bundle);
  return { bundle, filename };
}
