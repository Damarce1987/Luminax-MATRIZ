/**
 * Real-time UBL 2.1 Pre-Signing Validator (DIAN Anexo Técnico 1.8 / 1.9).
 * Performs deterministic XML syntax & tag-stack verification, required DIAN namespace checks,
 * structural node validation, UUID 8-4-4-4-12 checks, and CUFE/CUDE SHA-384 validation
 * prior to XMLDSig/XAdES-EPES signing or official dispatch.
 */

export type PreSignCategory =
  | 'XML_SYNTAX'
  | 'NAMESPACE'
  | 'DIAN_EXTENSIONS'
  | 'UBL_CORE'
  | 'XADES_PRECHECK';

export interface PreSignCheckItem {
  id: string;
  category: PreSignCategory;
  label: string;
  expected: string;
  observed: string;
  status: 'PASS' | 'WARN' | 'FAIL';
  severity: 'blocking' | 'advisory';
}

export interface UblPreSignReport {
  passedStructureAndNamespaces: boolean;
  readyForXmlSigning: boolean;
  rootElement: string | null;
  documentId: string | null;
  profileExecutionId: string | null;
  cufeHex: string | null;
  softwareId: string | null;
  checks: PreSignCheckItem[];
  blockingErrors: string[];
  warnings: string[];
}

export interface XmlSyntaxCheckResult {
  valid: boolean;
  rootElement: string | null;
  error?: string;
}

const SUPPORTED_ROOT_ELEMENTS = new Set([
  'Invoice',
  'CreditNote',
  'DebitNote',
  'ExportInvoice'
]);

const EXPECTED_ROOT_NS: Record<string, string> = {
  Invoice: 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2',
  ExportInvoice: 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2',
  CreditNote: 'urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2',
  DebitNote: 'urn:oasis:names:specification:ubl:schema:xsd:DebitNote-2'
};

const REQUIRED_UBL_NAMESPACES: Array<{ prefix: string; uri: string; severity: 'blocking' | 'advisory' }> = [
  { prefix: 'xmlns:cac', uri: 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2', severity: 'blocking' },
  { prefix: 'xmlns:cbc', uri: 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2', severity: 'blocking' },
  { prefix: 'xmlns:ext', uri: 'urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2', severity: 'blocking' },
  { prefix: 'xmlns:sts', uri: 'dian:gov:co:facturaelectronica:Structures-2-1', severity: 'blocking' },
  { prefix: 'xmlns:ds', uri: 'http://www.w3.org/2000/09/xmldsig#', severity: 'advisory' },
  { prefix: 'xmlns:xades', uri: 'http://uri.etsi.org/01903/v1.3.2#', severity: 'advisory' }
];

/**
 * Deterministic XML tokenizer & tag-stack validator.
 * Rejects unclosed tags, mismatched closing tags, stray angle brackets, or missing root element.
 */
export function verifyXmlWellFormedness(rawXml: string): XmlSyntaxCheckResult {
  const xml = (rawXml || '').trim();
  if (!xml) {
    return { valid: false, rootElement: null, error: 'El documento XML está vacío.' };
  }

  // Strip comments and CDATA carefully while validating structure
  let cleaned = xml
    .replace(/^\uFEFF/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');

  // Validate XML processing instructions <?...?>
  if (cleaned.startsWith('<?')) {
    const endPi = cleaned.indexOf('?>');
    if (endPi === -1) {
      return { valid: false, rootElement: null, error: 'Declaración XML <?xml ...?> sin cierre ?>.' };
    }
    cleaned = cleaned.slice(endPi + 2).trim();
  }

  if (!cleaned.startsWith('<')) {
    return { valid: false, rootElement: null, error: 'El XML no inicia con un elemento raíz válido (<Invoice ...>).' };
  }

  const stack: string[] = [];
  let rootElement: string | null = null;
  let rootCount = 0;

  const tagRegex = /<\/?([A-Za-z_][\w:.-]*)(?:\s+(?:[^"'<>]|"[^"]*"|'[^']*')*)?\s*(\/?)>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(cleaned)) !== null) {
    const textBetween = cleaned.slice(lastIndex, match.index);
    if (textBetween.includes('<') || textBetween.includes('>')) {
      return {
        valid: false,
        rootElement,
        error: 'Sintaxis XML corrupta: carácter "<" o ">" sin escapar fuera de etiqueta.'
      };
    }
    if (stack.length === 0 && textBetween.trim().length > 0) {
      return {
        valid: false,
        rootElement,
        error: 'Contenido de texto fuera del elemento raíz XML.'
      };
    }

    const fullMatch = match[0];
    const tagName = match[1];
    const isClosing = fullMatch.startsWith('</');
    const isSelfClosing = match[2] === '/';

    if (isClosing) {
      if (stack.length === 0) {
        return {
          valid: false,
          rootElement,
          error: `Etiqueta de cierre inesperada </${tagName}> sin apertura previa.`
        };
      }
      const expected = stack.pop()!;
      if (expected !== tagName) {
        return {
          valid: false,
          rootElement,
          error: `Etiqueta desbalanceada: se esperaba </${expected}> pero se encontró </${tagName}>.`
        };
      }
    } else {
      if (stack.length === 0) {
        rootCount += 1;
        if (rootCount > 1) {
          return {
            valid: false,
            rootElement,
            error: `Múltiples elementos raíz detectados (<${tagName}> después de <${rootElement}>).`
          };
        }
        rootElement = tagName;
      }
      if (!isSelfClosing) {
        stack.push(tagName);
      }
    }

    lastIndex = tagRegex.lastIndex;
  }

  const trailing = cleaned.slice(lastIndex).trim();
  if (trailing.length > 0) {
    return {
      valid: false,
      rootElement,
      error: `Contenido o etiqueta sin cerrar al final del XML: "${trailing.slice(0, 60)}"`
    };
  }

  if (stack.length > 0) {
    return {
      valid: false,
      rootElement,
      error: `Etiqueta(s) sin cerrar en el XML: <${stack.join('>, <')}>.`
    };
  }

  if (!rootElement) {
    return { valid: false, rootElement: null, error: 'No se encontró ningún elemento raíz XML.' };
  }

  return { valid: true, rootElement };
}

function extractTagText(xml: string, tagName: string): string | null {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const m = xml.match(re);
  return m ? m[1].trim() : null;
}

export function validateUblPreSigning(rawXml: string): UblPreSignReport {
  const checks: PreSignCheckItem[] = [];
  const xml = (rawXml || '').trim();

  // 1. XML Syntax well-formedness
  const syntax = verifyXmlWellFormedness(xml);
  checks.push({
    id: 'XML-01',
    category: 'XML_SYNTAX',
    label: 'Sintaxis XML bien formada y etiquetas balanceadas',
    expected: 'Árbol XML válido con único elemento raíz cerrado',
    observed: syntax.valid ? `Válido (raíz <${syntax.rootElement}>)` : syntax.error || 'Error de sintaxis',
    status: syntax.valid ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  // 2. Supported DIAN Root Element
  const rootName = syntax.rootElement;
  const isSupportedRoot = Boolean(rootName && SUPPORTED_ROOT_ELEMENTS.has(rootName));
  checks.push({
    id: 'XML-02',
    category: 'XML_SYNTAX',
    label: 'Elemento raíz UBL 2.1 soportado por DIAN',
    expected: 'Invoice | CreditNote | DebitNote | ExportInvoice',
    observed: rootName || 'Ausente',
    status: isSupportedRoot ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  // Extract root opening tag attributes for namespace checks
  const rootOpenMatch = rootName
    ? xml.match(new RegExp(`<${rootName}(\\s+[\\s\\S]*?)?>`))
    : null;
  const rootTagHeader = rootOpenMatch ? rootOpenMatch[0] : '';

  // 3. Default xmlns on root element
  const expectedDefaultNs = rootName ? EXPECTED_ROOT_NS[rootName] || EXPECTED_ROOT_NS.Invoice : EXPECTED_ROOT_NS.Invoice;
  const defaultNsMatch = rootTagHeader.match(/\sxmlns="([^"]+)"/);
  const observedDefaultNs = defaultNsMatch ? defaultNsMatch[1] : 'Ausente';
  const defaultNsOk = observedDefaultNs === expectedDefaultNs;
  checks.push({
    id: 'NS-00',
    category: 'NAMESPACE',
    label: 'Namespace principal UBL 2.1 (xmlns)',
    expected: expectedDefaultNs,
    observed: observedDefaultNs,
    status: defaultNsOk ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  // 4. Required DIAN Prefixed Namespaces
  REQUIRED_UBL_NAMESPACES.forEach((ns, idx) => {
    const attrName = ns.prefix.replace(':', '\\:');
    const match = rootTagHeader.match(new RegExp(`\\s${attrName}="([^"]+)"`));
    const observed = match ? match[1] : 'Ausente';
    const matchesUri = observed === ns.uri;
    checks.push({
      id: `NS-0${idx + 1}`,
      category: 'NAMESPACE',
      label: `Namespace ${ns.prefix}`,
      expected: ns.uri,
      observed,
      status: matchesUri ? 'PASS' : ns.severity === 'blocking' ? 'FAIL' : 'WARN',
      severity: ns.severity
    });
  });

  // 5. DIAN Extensions & SoftwareSecurityCode
  const hasUblExtensions = /<ext:UBLExtensions>[\s\S]*?<ext:UBLExtension>[\s\S]*?<ext:ExtensionContent>[\s\S]*?<sts:DianExtensions>/i.test(xml);
  checks.push({
    id: 'EXT-01',
    category: 'DIAN_EXTENSIONS',
    label: 'Contenedor <ext:UBLExtensions> -> <sts:DianExtensions>',
    expected: 'Presente antes de nodos UBL',
    observed: hasUblExtensions ? 'Presente' : 'Faltante o incompleto',
    status: hasUblExtensions ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const softwareId = extractTagText(xml, 'sts:SoftwareID');
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const softwareIdOk = Boolean(softwareId && uuidRegex.test(softwareId));
  checks.push({
    id: 'EXT-02',
    category: 'DIAN_EXTENSIONS',
    label: '<sts:SoftwareID> en formato UUID (8-4-4-4-12)',
    expected: 'UUID v4 estándar de 36 caracteres',
    observed: softwareId || 'Ausente',
    status: softwareIdOk ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const ssc = extractTagText(xml, 'sts:SoftwareSecurityCode');
  const sscOk = Boolean(ssc && /^[0-9a-f]{96}$/i.test(ssc));
  checks.push({
    id: 'EXT-03',
    category: 'DIAN_EXTENSIONS',
    label: '<sts:SoftwareSecurityCode> SHA-384 (96 hex)',
    expected: 'Digest SHA-384 de 96 caracteres hex',
    observed: ssc ? `${ssc.length} chars (${ssc.slice(0, 12)}...)` : 'Ausente',
    status: sscOk ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  // 6. Core UBL 2.1 Fields
  const ublVersion = extractTagText(xml, 'cbc:UBLVersionID');
  checks.push({
    id: 'UBL-01',
    category: 'UBL_CORE',
    label: '<cbc:UBLVersionID>',
    expected: 'UBL 2.1',
    observed: ublVersion || 'Ausente',
    status: ublVersion === 'UBL 2.1' ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const profileExec = extractTagText(xml, 'cbc:ProfileExecutionID');
  const profileExecOk = profileExec === '1' || profileExec === '2';
  checks.push({
    id: 'UBL-02',
    category: 'UBL_CORE',
    label: '<cbc:ProfileExecutionID> (Ambiente 1=Prod, 2=Pruebas)',
    expected: '"1" o "2"',
    observed: profileExec || 'Ausente',
    status: profileExecOk ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const documentId = extractTagText(xml, 'cbc:ID');
  checks.push({
    id: 'UBL-03',
    category: 'UBL_CORE',
    label: '<cbc:ID> (Consecutivo / Número de Documento)',
    expected: 'Prefijo + consecutivo no vacío',
    observed: documentId || 'Ausente',
    status: documentId ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const cufeMatch = xml.match(/<cbc:UUID[^>]*schemeName="(?:CUFE-SHA384|CUDE-SHA384)"[^>]*>([0-9a-fA-F]{96})<\/cbc:UUID>/);
  const cufeHex = cufeMatch ? cufeMatch[1].toLowerCase() : null;
  checks.push({
    id: 'UBL-04',
    category: 'UBL_CORE',
    label: '<cbc:UUID schemeName="CUFE-SHA384"> (96 hex)',
    expected: 'SHA-384 de 96 hexadecimales conforme Anexo 1.9',
    observed: cufeHex ? `${cufeHex.slice(0, 16)}... (96 hex)` : 'Ausente o inválido',
    status: cufeHex ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const issueDate = extractTagText(xml, 'cbc:IssueDate');
  const issueTime = extractTagText(xml, 'cbc:IssueTime');
  const dateOk = Boolean(issueDate && /^\d{4}-\d{2}-\d{2}$/.test(issueDate));
  const timeOk = Boolean(issueTime && /^\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(issueTime));
  checks.push({
    id: 'UBL-05',
    category: 'UBL_CORE',
    label: '<cbc:IssueDate> y <cbc:IssueTime> (UTC-05:00)',
    expected: 'AAAA-MM-DD y HH:MM:SS-05:00',
    observed: `${issueDate || 'N/A'} · ${issueTime || 'N/A'}`,
    status: dateOk && timeOk ? 'PASS' : 'FAIL',
    severity: 'blocking'
  });

  const hasParties =
    /<cac:AccountingSupplierParty>[\s\S]*?<\/cac:AccountingSupplierParty>/i.test(xml) &&
    /<cac:AccountingCustomerParty>[\s\S]*?<\/cac:AccountingCustomerParty>/i.test(xml);
  const hasMonetaryTotal = /<cac:LegalMonetaryTotal>[\s\S]*?<\/cac:LegalMonetaryTotal>/i.test(xml);
  checks.push({
    id: 'UBL-06',
    category: 'UBL_CORE',
    label: 'Nodos comerciales (<cac:AccountingSupplierParty>, <cac:AccountingCustomerParty>, <cac:LegalMonetaryTotal>)',
    expected: 'Presentes para factura electrónica completa',
    observed: hasParties && hasMonetaryTotal ? 'Presentes' : 'Incompletos (requeridos para radicación real)',
    status: hasParties && hasMonetaryTotal ? 'PASS' : 'WARN',
    severity: 'advisory'
  });

  // 7. XAdES / XMLDSig Pre-Signing Readiness Check
  const hasSignatureSlot = /<ds:Signature[\s\S]*?<\/ds:Signature>/i.test(xml);
  const hasPlaceholderSig = /0xLUMINA_SOVEREIGN_EXCHANGE|GSE-COL-1042422227-LX/i.test(xml);
  checks.push({
    id: 'XAD-01',
    category: 'XADES_PRECHECK',
    label: 'Estado de firma XMLDSig / XAdES-EPES en el XML',
    expected: 'Bloque limpio listo para firma real .p12/.pfx',
    observed: hasPlaceholderSig
      ? 'Contiene firma de plantilla local (debe reemplazarse por firma X.509 .p12 real antes de DIAN)'
      : hasSignatureSlot
        ? 'Nodo ds:Signature detectado'
        : 'Sin firma aún (listo para paso de firmado .p12)',
    status: hasPlaceholderSig ? 'WARN' : 'PASS',
    severity: 'advisory'
  });

  const blockingErrors = checks
    .filter((c) => c.status === 'FAIL' && c.severity === 'blocking')
    .map((c) => `${c.id} (${c.label}): esperado "${c.expected}", encontrado "${c.observed}"`);

  const warnings = checks
    .filter((c) => c.status === 'WARN')
    .map((c) => `${c.id} (${c.label}): ${c.observed}`);

  const passedStructureAndNamespaces = blockingErrors.length === 0;

  return {
    passedStructureAndNamespaces,
    readyForXmlSigning: passedStructureAndNamespaces,
    rootElement: rootName,
    documentId,
    profileExecutionId: profileExec,
    cufeHex,
    softwareId,
    checks,
    blockingErrors,
    warnings
  };
}
