/**
 * Deterministic Entity Framework `nameOrConnectionString` Diagnostic Utility.
 * Mirrors `System.Data.Entity.Utilities.Check.NotEmpty` and `DbContext..ctor(string)`
 * configuration guards in-browser (strictly ephemeral — never stores or transmits secrets).
 */

export type EfConnectionKind =
  | 'EMPTY_OR_WHITESPACE'
  | 'EF_EDMX_ENTITY_CLIENT'
  | 'KEY_VALUE_CONNECTION_STRING'
  | 'CONFIG_NAME_REFERENCE'
  | 'UNRECOGNIZED';

export type DiagnosticStatus = 'PASS' | 'WARN' | 'FAIL';

export interface EfCheckItem {
  id: string;
  label: string;
  status: DiagnosticStatus;
  detail: string;
  remediation?: string;
}

export interface ParsedWebConfigEntry {
  name: string;
  providerName: string;
  hasEmptyConnectionString: boolean;
  redactedPreview: string;
  entryStatus: DiagnosticStatus;
  note: string;
}

export interface EfDiagnosticReport {
  checkedAtUtc: string;
  wouldThrowArgumentException: boolean;
  detectedKind: EfConnectionKind;
  overallStatus: DiagnosticStatus;
  redactedInput: string;
  hasPlaintextSecret: boolean;
  parsedPairs: Array<{ key: string; value: string; redacted: boolean }>;
  webConfigEntries: ParsedWebConfigEntry[];
  checks: EfCheckItem[];
  safeGuardSnippetCSharp: string;
  safeWebConfigTemplate: string;
  summaryMessage: string;
}

const SECRET_KEYS = new Set(['password', 'pwd', 'pass', 'secret', 'accountkey', 'accesskey']);
const SERVER_KEYS = ['data source', 'server', 'address', 'addr', 'network address', 'host'];
const DATABASE_KEYS = ['initial catalog', 'database', 'attachdbfilename'];
const USER_KEYS = ['user id', 'uid', 'user', 'username'];
const INTEGRATED_KEYS = ['integrated security', 'trusted_connection'];

/**
 * Redacts sensitive credential segments in any connection string preview.
 */
export function redactConnectionStringSecrets(raw: string): {
  redacted: string;
  foundSecret: boolean;
} {
  let foundSecret = false;
  const redacted = (raw || '').replace(
    /((?:password|pwd|pass|secret|accountkey|accesskey)\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^;\s"']*))/gi,
    (_full, prefix: string, dq?: string, sq?: string, bare?: string) => {
      const val = dq ?? sq ?? bare ?? '';
      if (val.length > 0 && val !== '***') {
        foundSecret = true;
      }
      if (dq !== undefined) return `${prefix}"[REDACTADO]"`;
      if (sq !== undefined) return `${prefix}'[REDACTADO]'`;
      return `${prefix}[REDACTADO]`;
    }
  );
  return { redacted, foundSecret };
}

function parseKeyValuePairs(connStr: string): Array<{ key: string; value: string; redacted: boolean }> {
  const result: Array<{ key: string; value: string; redacted: boolean }> = [];
  let current = '';
  let quoteChar: '"' | "'" | null = null;

  const tokens: string[] = [];
  for (let i = 0; i < connStr.length; i++) {
    const ch = connStr[i];
    if ((ch === '"' || ch === "'") && (!quoteChar || quoteChar === ch)) {
      quoteChar = quoteChar ? null : ch;
      current += ch;
    } else if (ch === ';' && !quoteChar) {
      if (current.trim()) tokens.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) tokens.push(current.trim());

  for (const token of tokens) {
    const eqIdx = token.indexOf('=');
    if (eqIdx === -1) continue;
    const rawKey = token.slice(0, eqIdx).trim();
    const rawVal = token.slice(eqIdx + 1).trim();
    const unquoted =
      (rawVal.startsWith('"') && rawVal.endsWith('"')) ||
      (rawVal.startsWith("'") && rawVal.endsWith("'"))
        ? rawVal.slice(1, -1)
        : rawVal;
    const isSecret = SECRET_KEYS.has(rawKey.toLowerCase());
    result.push({
      key: rawKey,
      value: isSecret && unquoted.length > 0 ? '[REDACTADO]' : unquoted,
      redacted: isSecret && unquoted.length > 0
    });
  }

  return result;
}

function parseWebConfigXml(xmlText: string): {
  isXml: boolean;
  parseError?: string;
  entries: ParsedWebConfigEntry[];
} {
  const trimmed = (xmlText || '').trim();
  if (!trimmed.startsWith('<')) {
    return { isXml: false, entries: [] };
  }

  if (typeof DOMParser === 'undefined') {
    return {
      isXml: true,
      parseError: 'DOMParser no disponible en este entorno.',
      entries: []
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(trimmed, 'application/xml');
  const parserError = doc.querySelector('parsererror');
  if (parserError) {
    return {
      isXml: true,
      parseError: 'XML de configuración mal formado (revisa etiquetas de cierre en <connectionStrings>).',
      entries: []
    };
  }

  const addNodes = Array.from(doc.getElementsByTagName('add'));
  const entries: ParsedWebConfigEntry[] = addNodes.map((node) => {
    const name = (node.getAttribute('name') || '').trim();
    const conn = node.getAttribute('connectionString') || '';
    const provider = (node.getAttribute('providerName') || '').trim();
    const hasEmpty = conn.trim().length === 0;
    const { redacted } = redactConnectionStringSecrets(conn);

    if (!name) {
      return {
        name: '(sin atributo name)',
        providerName: provider || 'No especificado',
        hasEmptyConnectionString: hasEmpty,
        redactedPreview: hasEmpty ? '(vacío)' : redacted,
        entryStatus: 'FAIL',
        note: 'Falta el atributo "name" en <add>; Unity/EF no podrá resolverlo.'
      };
    }

    if (hasEmpty) {
      return {
        name,
        providerName: provider || 'No especificado',
        hasEmptyConnectionString: true,
        redactedPreview: '(vacío o solo espacios)',
        entryStatus: 'FAIL',
        note: 'Dispara System.ArgumentException en DbContext..ctor(nameOrConnectionString).'
      };
    }

    return {
      name,
      providerName: provider || 'No especificado',
      hasEmptyConnectionString: false,
      redactedPreview: redacted,
      entryStatus: provider ? 'PASS' : 'WARN',
      note: provider
        ? 'Cadena presente y proveedor declarado.'
        : 'Cadena presente, pero falta providerName (recomendado System.Data.SqlClient).'
    };
  });

  return { isXml: true, entries };
}

function buildSafeGuardSnippet(nameHint: string): string {
  const safeName = nameHint.replace(/[^A-Za-z0-9_.-]/g, '') || 'DefaultConnection';
  return `// Guardia preventiva antes de new DbContext(nameOrConnectionString)
var connStr = ConfigurationManager.ConnectionStrings["${safeName}"]?.ConnectionString;
if (string.IsNullOrWhiteSpace(connStr))
{
    throw new InvalidOperationException(
        "Falta la cadena de conexión '${safeName}' en Web.config (<connectionStrings>).");
}
// En Unity DI, valide al iniciar la app (Global.asax / Startup.cs) antes de resolver controladores.`;
}

function buildSafeWebConfigTemplate(nameHint: string): string {
  const safeName = nameHint.replace(/[^A-Za-z0-9_.-]/g, '') || 'DefaultConnection';
  return `<configuration>
  <connectionStrings>
    <add name="${safeName}"
         connectionString="Server=TU_SERVIDOR;Database=TU_BASE;Integrated Security=True;Encrypt=True;"
         providerName="System.Data.SqlClient" />
  </connectionStrings>
</configuration>`;
}

export function diagnoseEfConnectionString(
  rawInput: string,
  optionalWebConfigXml = ''
): EfDiagnosticReport {
  const checks: EfCheckItem[] = [];
  const raw = rawInput ?? '';
  const trimmed = raw.trim();
  const { redacted: redactedInput, foundSecret } = redactConnectionStringSecrets(raw);

  // Parse optional Web.config snippet
  const xmlResult = parseWebConfigXml(optionalWebConfigXml);
  let targetNameHint = 'DefaultConnection';

  // EF-01: System.Data.Entity.Utilities.Check.NotEmpty guard
  const isEmptyOrWhitespace = trimmed.length === 0;
  if (isEmptyOrWhitespace) {
    checks.push({
      id: 'EF-01',
      label: 'Check.NotEmpty(nameOrConnectionString)',
      status: 'FAIL',
      detail:
        'Valor nulo, vacío o solo espacios. Reproduce exactamente System.ArgumentException en DbContext..ctor(string).',
      remediation:
        'Define la clave en <connectionStrings> de Web.config o pasa una cadena válida no vacía mediante variable de entorno.'
    });
  } else {
    checks.push({
      id: 'EF-01',
      label: 'Check.NotEmpty(nameOrConnectionString)',
      status: 'PASS',
      detail: `Cadena no vacía (${trimmed.length} caracteres). Supera la guardia inicial Check.NotEmpty.`
    });
  }

  // EF-02: Classify format
  let detectedKind: EfConnectionKind = 'UNRECOGNIZED';
  let parsedPairs: Array<{ key: string; value: string; redacted: boolean }> = [];

  if (isEmptyOrWhitespace) {
    detectedKind = 'EMPTY_OR_WHITESPACE';
  } else if (/^metadata\s*=/i.test(trimmed) && /provider\s+connection\s+string\s*=/i.test(trimmed)) {
    detectedKind = 'EF_EDMX_ENTITY_CLIENT';
    parsedPairs = parseKeyValuePairs(trimmed);
  } else if (trimmed.includes('=') && !/^name\s*=/i.test(trimmed)) {
    detectedKind = 'KEY_VALUE_CONNECTION_STRING';
    parsedPairs = parseKeyValuePairs(trimmed);
  } else if (/^name\s*=\s*\S+/i.test(trimmed) || /^[A-Za-z_][A-Za-z0-9_.-]*$/.test(trimmed)) {
    detectedKind = 'CONFIG_NAME_REFERENCE';
    targetNameHint = trimmed.replace(/^name\s*=\s*/i, '').trim() || 'DefaultConnection';
  } else {
    detectedKind = 'UNRECOGNIZED';
  }

  const kindLabelMap: Record<EfConnectionKind, string> = {
    EMPTY_OR_WHITESPACE: 'Vacío / Solo espacios (error garantizado)',
    EF_EDMX_ENTITY_CLIENT: 'Entity Framework EDMX (EntityClient)',
    KEY_VALUE_CONNECTION_STRING: 'Cadena clave=valor directa (ADO.NET / SQL)',
    CONFIG_NAME_REFERENCE: 'Referencia por nombre a <connectionStrings>',
    UNRECOGNIZED: 'Formato no reconocido'
  };

  checks.push({
    id: 'EF-02',
    label: 'Clasificación de formato nameOrConnectionString',
    status:
      detectedKind === 'EMPTY_OR_WHITESPACE' || detectedKind === 'UNRECOGNIZED'
        ? 'FAIL'
        : 'PASS',
    detail: kindLabelMap[detectedKind],
    remediation:
      detectedKind === 'UNRECOGNIZED'
        ? 'Usa un nombre registrado en <connectionStrings>, "name=MiConexion", o una cadena "Server=...;Database=...;".'
        : undefined
  });

  // EF-03: Key structure or Web.config lookup
  if (detectedKind === 'CONFIG_NAME_REFERENCE') {
    const matched = xmlResult.entries.find(
      (e) => e.name.toLowerCase() === targetNameHint.toLowerCase()
    );
    if (xmlResult.entries.length > 0) {
      if (!matched) {
        checks.push({
          id: 'EF-03',
          label: `Resolución "${targetNameHint}" en <connectionStrings>`,
          status: 'FAIL',
          detail: `La clave "${targetNameHint}" no existe en el bloque Web.config pegado.`,
          remediation: `Agrega <add name="${targetNameHint}" connectionString="..." providerName="System.Data.SqlClient" />.`
        });
      } else if (matched.hasEmptyConnectionString) {
        checks.push({
          id: 'EF-03',
          label: `Resolución "${targetNameHint}" en <connectionStrings>`,
          status: 'FAIL',
          detail: `La clave "${targetNameHint}" existe pero su connectionString está vacío.`,
          remediation: 'Asigna una cadena real en el servidor IIS/Azure o Web.config.'
        });
      } else {
        checks.push({
          id: 'EF-03',
          label: `Resolución "${targetNameHint}" en <connectionStrings>`,
          status: 'PASS',
          detail: `Encontrada "${matched.name}" (providerName: ${matched.providerName}).`
        });
      }
    } else {
      checks.push({
        id: 'EF-03',
        label: `Referencia "${targetNameHint}" requiere verificación en Web.config`,
        status: 'WARN',
        detail:
          'El nombre es sintácticamente válido, pero sin pegar <connectionStrings> no se puede confirmar que exista en el servidor.',
        remediation:
          'Pega la sección <connectionStrings> (con contraseñas redactadas) en el campo opcional para verificarla.'
      });
    }
  } else if (
    detectedKind === 'KEY_VALUE_CONNECTION_STRING' ||
    detectedKind === 'EF_EDMX_ENTITY_CLIENT'
  ) {
    let inspectPairs = parsedPairs;
    if (detectedKind === 'EF_EDMX_ENTITY_CLIENT') {
      const inner = parsedPairs.find((p) => p.key.toLowerCase() === 'provider connection string');
      if (inner && inner.value) {
        inspectPairs = parseKeyValuePairs(inner.value);
      }
    }
    const lowerMap = new Map(inspectPairs.map((p) => [p.key.toLowerCase(), p.value]));
    const hasServer = SERVER_KEYS.some((k) => Boolean(lowerMap.get(k)));
    const hasDb = DATABASE_KEYS.some((k) => Boolean(lowerMap.get(k)));
    const hasIntegrated = INTEGRATED_KEYS.some((k) => {
      const v = (lowerMap.get(k) || '').toLowerCase();
      return v === 'true' || v === 'sspi' || v === 'yes';
    });
    const hasUser = USER_KEYS.some((k) => Boolean(lowerMap.get(k)));
    const hasPass = ['password', 'pwd', 'pass'].some((k) => Boolean(lowerMap.get(k)));

    checks.push({
      id: 'EF-03',
      label: 'Nodos requeridos (Server / Database / Autenticación)',
      status: hasServer && hasDb && (hasIntegrated || (hasUser && hasPass)) ? 'PASS' : 'WARN',
      detail: `Server: ${hasServer ? 'OK' : 'Falta'} · Database: ${hasDb ? 'OK' : 'Falta'} · Auth: ${
        hasIntegrated ? 'Integrada' : hasUser && hasPass ? 'Usuario/Clave' : 'Incompleta'
      }`,
      remediation:
        hasServer && hasDb
          ? undefined
          : 'Asegúrate de incluir Server/Data Source, Database/Initial Catalog y modo de autenticación.'
    });

    const encryptVal = (lowerMap.get('encrypt') || '').toLowerCase();
    const trustVal = (lowerMap.get('trustservercertificate') || '').toLowerCase();
    checks.push({
      id: 'EF-04',
      label: 'Higiene TLS y secretos en memoria',
      status: foundSecret || encryptVal === 'false' || trustVal === 'true' ? 'WARN' : 'PASS',
      detail: [
        foundSecret ? 'Credencial detectada y redactada en pantalla.' : 'Sin contraseñas en texto plano.',
        encryptVal === 'true'
          ? 'Encrypt=True activo.'
          : encryptVal === 'false'
            ? 'Encrypt=False (riesgo de tráfico sin cifrar).'
            : 'Encrypt no especificado.',
        trustVal === 'true' ? 'TrustServerCertificate=True (solo pruebas).' : ''
      ]
        .filter(Boolean)
        .join(' '),
      remediation:
        foundSecret || encryptVal !== 'true'
          ? 'Habilita Encrypt=True y almacena credenciales en Key Vault / variables de entorno, nunca en código.'
          : undefined
    });
  }

  // EF-05: Web.config XML syntax & empty-entry scan
  if (xmlResult.isXml) {
    if (xmlResult.parseError) {
      checks.push({
        id: 'EF-05',
        label: 'Validación XML de <connectionStrings>',
        status: 'FAIL',
        detail: xmlResult.parseError,
        remediation: 'Corrige etiquetas sin cerrar o comillas faltantes en el archivo Web.config.'
      });
    } else {
      const brokenCount = xmlResult.entries.filter((e) => e.entryStatus === 'FAIL').length;
      const duplicateNames = xmlResult.entries
        .map((e) => e.name.toLowerCase())
        .filter((n, i, arr) => n && arr.indexOf(n) !== i);
      checks.push({
        id: 'EF-05',
        label: 'Escaneo de entradas <add> en Web.config',
        status: brokenCount > 0 || duplicateNames.length > 0 ? 'FAIL' : xmlResult.entries.length > 0 ? 'PASS' : 'WARN',
        detail: `${xmlResult.entries.length} entrada(s) detectada(s) · ${brokenCount} con error${
          duplicateNames.length > 0 ? ` · duplicado(s): ${[...new Set(duplicateNames)].join(', ')}` : ''
        }.`,
        remediation:
          brokenCount > 0
            ? 'Completa los atributos name y connectionString vacíos antes de desplegar.'
            : undefined
      });
    }
  }

  const hasFail = checks.some((c) => c.status === 'FAIL');
  const hasWarn = checks.some((c) => c.status === 'WARN');
  const overallStatus: DiagnosticStatus = hasFail ? 'FAIL' : hasWarn ? 'WARN' : 'PASS';
  const wouldThrowArgumentException =
    isEmptyOrWhitespace ||
    xmlResult.entries.some(
      (e) =>
        detectedKind === 'CONFIG_NAME_REFERENCE' &&
        e.name.toLowerCase() === targetNameHint.toLowerCase() &&
        e.hasEmptyConnectionString
    );

  const summaryMessage = wouldThrowArgumentException
    ? 'Riesgo crítico: esta configuración dispararía System.ArgumentException (nameOrConnectionString vacío/nulo) dentro de DbContext..ctor.'
    : hasFail
      ? `Diagnóstico detectó ${checks.filter((c) => c.status === 'FAIL').length} error(es) de configuración.`
      : hasWarn
        ? 'Sintaxis básica válida, pero hay advertencias por revisar antes de desplegar.'
        : 'La configuración supera la validación estructural local de Entity Framework (sin probar conexión de red SQL real).';

  return {
    checkedAtUtc: new Date().toISOString(),
    wouldThrowArgumentException,
    detectedKind,
    overallStatus,
    redactedInput,
    hasPlaintextSecret: foundSecret,
    parsedPairs,
    webConfigEntries: xmlResult.entries,
    checks,
    safeGuardSnippetCSharp: buildSafeGuardSnippet(targetNameHint),
    safeWebConfigTemplate: buildSafeWebConfigTemplate(targetNameHint),
    summaryMessage
  };
}
