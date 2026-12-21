import { z } from 'zod';

/**
 * Separación arquitectónica oficial:
 * - LuminaX Matriz (Colombia): DIAN, Cámara de Comercio, RUT, SARLAFT, ANM/RUCOM, Contratos CO y PII fiscal.
 * - LuminaX Nexus-Core (Global): Recibe únicamente el SecureEvidencePackage mínimo sin datos personales tributarios.
 */

export type ArchitectureLayer = 'LUMINA_MATRIZ_CO' | 'LUMINA_NEXUS_CORE_GLOBAL';

export type EvidenceLifecycleState =
  | 'DRAFT'
  | 'RECEIVED'
  | 'HASHED'
  | 'VALIDATED'
  | 'VERIFIED'
  | 'EXPORTED'
  | 'ARCHIVED'
  | 'REJECTED'
  | 'EXPIRED';

export type DianDocumentState =
  | 'LOCAL_VALIDATION'
  | 'READY_FOR_SIGN'
  | 'SIGNED'
  | 'READY_FOR_SUBMISSION'
  | 'SUBMITTED'
  | 'ACCEPTED'
  | 'REJECTED';

export type EvidenceAuthority =
  | 'DIAN'
  | 'ANM'
  | 'RUCOM'
  | 'CAMARA_COMERCIO'
  | 'MINCIENCIAS'
  | 'CARPETA_CIUDADANA';

export type EvidenceType =
  | 'DIAN_CERTIFICATE'
  | 'INVOICE_UBL_2_1'
  | 'CERTIFICATE_SIGNATURE'
  | 'RUCOM_CERT'
  | 'CUSTODY_RECORD'
  | 'CORP_ACTA';

export const EvidenceExportSchema = z.object({
  evidenceId: z.string().min(3),
  correlationId: z.string().min(8),
  country: z.literal('CO'),
  authority: z.enum([
    'DIAN',
    'ANM',
    'RUCOM',
    'CAMARA_COMERCIO',
    'MINCIENCIAS',
    'CARPETA_CIUDADANA'
  ]),
  evidenceType: z.enum([
    'DIAN_CERTIFICATE',
    'INVOICE_UBL_2_1',
    'CERTIFICATE_SIGNATURE',
    'RUCOM_CERT',
    'CUSTODY_RECORD',
    'CORP_ACTA'
  ]),
  referenceNumber: z.string().min(1),
  documentHash: z.string().regex(/^[0-9a-f]{64}$/i, 'SHA-256 debe tener 64 caracteres hexadecimales'),
  status: z.enum(['VERIFIED', 'REJECTED', 'EXPIRED']),
  issuedAt: z.string(),
  realityTag: z.enum(['REAL_VERIFICADO', 'PLANTILLA_SIMULADO', 'PENDIENTE_EXTERNO']),
  metadata: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
});

export type SecureEvidencePackage = z.infer<typeof EvidenceExportSchema>;

export interface DianCertificateRecord {
  evidenceId: string;
  correlationId: string;
  fileName: string;
  sha256: string;
  serialNumber: string;
  subjectCommonName: string;
  subjectOrganization: string;
  issuerCommonName: string;
  issuerOrganization: string;
  validFromUtc: string;
  validToUtc: string;
  isExpired: boolean;
  isSelfSignedTest: boolean;
  daysRemaining: number;
  realityLabel: 'REAL / VERIFICADO' | 'PLANTILLA / SIMULADO';
  evidenceState: EvidenceLifecycleState;
  dianState: DianDocumentState;
  registeredAtUtc: string;
  keyAlgorithm: string;
}

export interface NexusExportReceipt {
  accepted: boolean;
  ledgerReference: string;
  eventReference: string;
  correlationId: string;
  evidenceId: string;
  exportedAtUtc: string;
  privacySanitized: boolean;
  omittedSensitiveFields: string[];
}

export const MATRIZ_VS_NEXUS_PRIVACY_POLICY = {
  matrizProtectedData: [
    'Archivo binario .p12/.pfx y contraseña PKCS#12 (solo en RAM durante firma)',
    'Llave privada RSA / Ed25519',
    'NIT completo, dirección tributaria, teléfonos y datos KYC personales',
    'Clave Técnica DIAN y PIN de Software Propio'
  ],
  nexusExportedMinimalData: [
    'evidenceId',
    'correlationId (UUID)',
    'country ("CO")',
    'authority ("DIAN" | "ANM" | ...)',
    'evidenceType',
    'referenceNumber (serial o CUFE)',
    'documentHash (SHA-256)',
    'status & issuedAt'
  ]
} as const;

export const SIGNATURE_TEST_MATRIX_LEVELS = [
  {
    level: 'Nivel 1 · Certificado PKCS#12',
    cases: [
      { caseName: 'P12 válido y contraseña correcta', expected: 'OK (Subject, Serial, Vigencia extraídos)' },
      { caseName: 'P12 vencido (notAfter < hoy)', expected: 'ERROR (Bloqueado para firma oficial)' },
      { caseName: 'Contraseña incorrecta', expected: 'ERROR (Rechazo PKCS#12 MAC inválido)' },
      { caseName: 'Certificado autofirmado de laboratorio', expected: 'PLANTILLA / SIMULADO (Prohibido en DIAN Producción)' }
    ]
  },
  {
    level: 'Nivel 2 · XML UBL 2.1 & CUFE',
    cases: [
      { caseName: 'UBL válido con namespaces DIAN', expected: 'OK' },
      { caseName: 'Falta CUFE SHA-384 (96 hex)', expected: 'ERROR FAU04' },
      { caseName: 'XML mal formado o roto', expected: 'ERROR XML Parser' }
    ]
  },
  {
    level: 'Nivel 3 & 4 · Firma XMLDSig + XAdES-EPES',
    cases: [
      { caseName: 'Signature + SignedProperties + SigningTime', expected: 'OK (XMLDSig RSA-SHA256 verificable)' },
      { caseName: 'Alteración post-firma del XML', expected: 'ERROR (DigestValue inválido)' },
      { caseName: 'SignaturePolicy DIAN ausente', expected: 'PENDIENTE EXTERNO / Advertencia XAdES-EPES' }
    ]
  },
  {
    level: 'Nivel 5 & 6 · SOAP WS-Security & DIAN Oficial',
    cases: [
      { caseName: 'ZIP Base64 + SOAP SendTestSetAsync / SendBillSync', expected: 'ACCEPTED / ZipKey emitido por DIAN' },
      { caseName: 'SoftwareID / PIN / Clave Técnica inválidos', expected: 'REJECTED por vpfe-hab / vpfe' }
    ]
  }
] as const;

/**
 * Construye un SecureEvidencePackage verificando con Zod que no escapen datos sensibles
 * desde LuminaX Matriz (Colombia) hacia LuminaX Nexus-Core (Global).
 */
export function buildSanitizedEvidencePackage(cert: DianCertificateRecord): SecureEvidencePackage {
  const rawPackage: SecureEvidencePackage = {
    evidenceId: cert.evidenceId,
    correlationId: cert.correlationId,
    country: 'CO',
    authority: 'DIAN',
    evidenceType: 'DIAN_CERTIFICATE',
    referenceNumber: cert.serialNumber || 'SIN-SERIAL',
    documentHash: cert.sha256,
    status: cert.isExpired ? 'EXPIRED' : 'VERIFIED',
    issuedAt: cert.registeredAtUtc,
    realityTag: cert.isSelfSignedTest ? 'PLANTILLA_SIMULADO' : 'REAL_VERIFICADO',
    metadata: {
      issuerOrg: cert.issuerOrganization || cert.issuerCommonName,
      validToUtc: cert.validToUtc,
      keyAlgorithm: cert.keyAlgorithm,
      privacyBoundary: 'NO_PII_NO_PRIVATE_KEY'
    }
  };

  return EvidenceExportSchema.parse(rawPackage);
}
