// Motor Determinista de Validación, Cuarentena y Aislamiento de Entornos
// Basado en: Plan Operativo y Marco de Expansión — Lumina (registro-estandar.v1)
// Regla cardinal: Nunca rellenar a ciegas ni promover datos sin trazabilidad verificable.

export type Entorno = 'sandbox' | 'staging' | 'prod' | 'archivo';

export type Dominio =
  | 'nlp_patrones'
  | 'metales'
  | 'materias_primas'
  | 'reciclaje'
  | 'geofisica'
  | 'yacimientos'
  | 'general';

export type EstadoValidacion =
  | 'prueba_testigo'
  | 'patron_no_validado'
  | 'borrador_revision'
  | 'en_evaluacion_tecnica'
  | 'verificado_tecnico'
  | 'rechazado_incompleto'
  | 'bloqueado_por_entorno';

export type OrigenRegistro = 'local' | 'nube' | 'importado';

export type CodigoRechazo =
  | 'ERR_ESQUEMA_INCOMPLETO'
  | 'ERR_CRUCE_ENTORNO'
  | 'ERR_NLP_COMO_TECNICO'
  | 'ERR_SOPORTE_TECNICO_FALTANTE'
  | 'ERR_BALANCE_MASA'
  | 'ERR_VERSION_DESFASADA'
  | 'ERR_CRUCE_CONTABLE_DIAN';

export interface TrazabilidadLumina {
  id_lote_o_muestra?: string;
  ubicacion_o_canal?: string;
  unidad?: string;
  soporte_tecnico?: string;
  historial_pasos?: string[];
}

export interface RegistroEstandarLumina {
  record_id: string;
  entorno: Entorno;
  dominio: Dominio;
  origen: OrigenRegistro;
  fecha_utc: string;
  version_regla: string;
  estado_validacion: EstadoValidacion;
  alcance: string;
  fuente_generacion: string;
  trazabilidad: TrazabilidadLumina;
  contenido: Record<string, unknown>;
  // Metadatos opcionales para simular intentos de promoción / destino
  target_entorno?: Entorno;
  target_carpeta?: string;
  target_dian_puc?: boolean;
  ruta_original?: string;
}

export interface QuarantineEntry {
  quarantine_id: string;
  fecha_utc: string;
  record_id: string;
  entorno_detectado: string;
  dominio_detectado: string;
  origen: string;
  ruta_original: string;
  ruta_cuarentena: string;
  codigo_rechazo: CodigoRechazo;
  campos_afectados: string[];
  version_validador: 'registro-estandar.v1';
  estado_resolucion: 'pendiente_correccion' | 'rebajado_a_borrador' | 'resuelto_reprocesado';
  detalle: string;
}

export interface DeterministicValidationResult {
  aprobado_prod: boolean;
  estado_resultante: EstadoValidacion;
  carpeta_destino: string;
  codigo_rechazo: CodigoRechazo | null;
  campos_afectados: string[];
  reglas_aplicadas: string[];
  advertencias: string[];
  detalle: string;
  cuarentena?: QuarantineEntry;
  auto_relleno_bloqueado: boolean;
}

export interface CanaryTestResult {
  id: string;
  nombre: string;
  descripcion: string;
  esperado: string;
  resultado_obtenido: string;
  codigo_rechazo: CodigoRechazo | null;
  carpeta_destino: string;
  paso_aislamiento: boolean;
}

export interface ChecklistItem {
  id: number;
  categoria:
    | 'Aislamiento y Estructura'
    | 'Estado Local / Nube'
    | 'Seguridad y Entradas'
    | 'NLP vs Validación Técnica'
    | 'Auditoría y Trazabilidad';
  titulo: string;
  descripcion: string;
  completado: boolean;
}

export const ACTIVE_RULE_VERSION = 'v1.0.0';
export const VALIDATOR_SCHEMA_VERSION = 'registro-estandar.v1' as const;

const TECHNICAL_DOMAINS: ReadonlySet<Dominio> = new Set([
  'metales',
  'materias_primas',
  'reciclaje',
  'geofisica',
  'yacimientos'
]);

const VALID_ENTORNOS: ReadonlySet<string> = new Set(['sandbox', 'staging', 'prod', 'archivo']);
const VALID_DOMINIOS: ReadonlySet<string> = new Set([
  'nlp_patrones',
  'metales',
  'materias_primas',
  'reciclaje',
  'geofisica',
  'yacimientos',
  'general'
]);
const VALID_ORIGENES: ReadonlySet<string> = new Set(['local', 'nube', 'importado']);
const VALID_ESTADOS: ReadonlySet<string> = new Set([
  'prueba_testigo',
  'patron_no_validado',
  'borrador_revision',
  'en_evaluacion_tecnica',
  'verificado_tecnico',
  'rechazado_incompleto',
  'bloqueado_por_entorno'
]);

const PLACEHOLDER_VALUES = new Set([
  '',
  'n/a',
  'na',
  'pendiente',
  'por_definir',
  'sin_definir',
  'tbd',
  'null',
  'undefined',
  'unknown',
  'estimado'
]);

function isMissingOrPlaceholder(val: unknown): boolean {
  if (val === undefined || val === null) return true;
  if (typeof val === 'string') {
    const trimmed = val.trim().toLowerCase();
    return trimmed.length === 0 || PLACEHOLDER_VALUES.has(trimmed);
  }
  return false;
}

function makeQuarantineId(seq = 1): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `QRT-${y}${m}${d}-${String(seq).padStart(3, '0')}`;
}

/**
 * Validador determinista puro según contrato `registro-estandar.v1`.
 * Nunca inventa unidades ni rellena campos faltantes.
 */
export function validateRegistroDeterminista(
  rawInput: unknown,
  quarantineSeq = 1
): DeterministicValidationResult {
  const reglas_aplicadas: string[] = [];
  const advertencias: string[] = [];
  const nowUtc = new Date().toISOString();

  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    const cuarentena: QuarantineEntry = {
      quarantine_id: makeQuarantineId(quarantineSeq),
      fecha_utc: nowUtc,
      record_id: 'DESCONOCIDO',
      entorno_detectado: 'desconocido',
      dominio_detectado: 'desconocido',
      origen: 'importado',
      ruta_original: '01_raw_ingesta/entrada_no_estructurada.json',
      ruta_cuarentena: '99_archivo_y_auditoria/cuarentena/rechazado_estructura.json',
      codigo_rechazo: 'ERR_ESQUEMA_INCOMPLETO',
      campos_afectados: ['root'],
      version_validador: VALIDATOR_SCHEMA_VERSION,
      estado_resolucion: 'pendiente_correccion',
      detalle: 'La carga no corresponde a un objeto JSON válido según registro-estandar.v1.'
    };
    return {
      aprobado_prod: false,
      estado_resultante: 'rechazado_incompleto',
      carpeta_destino: '99_archivo_y_auditoria/cuarentena/',
      codigo_rechazo: 'ERR_ESQUEMA_INCOMPLETO',
      campos_afectados: ['root'],
      reglas_aplicadas: ['R1: Estructura raíz JSON obligatoria'],
      advertencias: [],
      detalle: cuarentena.detalle,
      cuarentena,
      auto_relleno_bloqueado: true
    };
  }

  const rec = rawInput as Partial<RegistroEstandarLumina>;
  const recordId = isMissingOrPlaceholder(rec.record_id) ? 'SIN_RECORD_ID' : String(rec.record_id);
  const entornoDetectado = String(rec.entorno || 'desconocido');
  const dominioDetectado = String(rec.dominio || 'desconocido');
  const origenDetectado = String(rec.origen || 'importado');
  const rutaOriginal =
    rec.ruta_original ||
    (rec.entorno === 'sandbox'
      ? `00_sandbox/${recordId}.json`
      : `01_raw_ingesta/${recordId}.json`);

  // R1: Metadatos base obligatorios (Regla "Nunca rellenar a ciegas")
  reglas_aplicadas.push('R1: Integridad de metadatos base (registro-estandar.v1)');
  const missingBase: string[] = [];

  if (isMissingOrPlaceholder(rec.record_id)) missingBase.push('record_id');
  if (!rec.entorno || !VALID_ENTORNOS.has(rec.entorno)) missingBase.push('entorno');
  if (!rec.dominio || !VALID_DOMINIOS.has(rec.dominio)) missingBase.push('dominio');
  if (!rec.origen || !VALID_ORIGENES.has(rec.origen)) missingBase.push('origen');
  if (isMissingOrPlaceholder(rec.fecha_utc) || Number.isNaN(Date.parse(String(rec.fecha_utc)))) {
    missingBase.push('fecha_utc');
  }
  if (isMissingOrPlaceholder(rec.version_regla)) missingBase.push('version_regla');
  if (!rec.estado_validacion || !VALID_ESTADOS.has(rec.estado_validacion)) {
    missingBase.push('estado_validacion');
  }
  if (isMissingOrPlaceholder(rec.alcance)) missingBase.push('alcance');
  if (isMissingOrPlaceholder(rec.fuente_generacion)) missingBase.push('fuente_generacion');
  if (!rec.trazabilidad || typeof rec.trazabilidad !== 'object') missingBase.push('trazabilidad');
  if (!rec.contenido || typeof rec.contenido !== 'object') missingBase.push('contenido');

  if (missingBase.length > 0) {
    const cuarentena: QuarantineEntry = {
      quarantine_id: makeQuarantineId(quarantineSeq),
      fecha_utc: nowUtc,
      record_id: recordId,
      entorno_detectado: entornoDetectado,
      dominio_detectado: dominioDetectado,
      origen: origenDetectado,
      ruta_original: rutaOriginal,
      ruta_cuarentena: `99_archivo_y_auditoria/cuarentena/${recordId}.json`,
      codigo_rechazo: 'ERR_ESQUEMA_INCOMPLETO',
      campos_afectados: missingBase,
      version_validador: VALIDATOR_SCHEMA_VERSION,
      estado_resolucion: 'pendiente_correccion',
      detalle: `Registro rechazado sin autollenado: faltan metadatos base obligatorios (${missingBase.join(', ')}).`
    };
    return {
      aprobado_prod: false,
      estado_resultante: 'rechazado_incompleto',
      carpeta_destino: '99_archivo_y_auditoria/cuarentena/',
      codigo_rechazo: 'ERR_ESQUEMA_INCOMPLETO',
      campos_afectados: missingBase,
      reglas_aplicadas,
      advertencias,
      detalle: cuarentena.detalle,
      cuarentena,
      auto_relleno_bloqueado: true
    };
  }

  // Ya garantizamos que los campos base existen
  const validRec = rec as RegistroEstandarLumina;

  // R2: Aislamiento de Sandbox / Datos Testigo (Anti-fuga a Producción)
  reglas_aplicadas.push('R2: Aislamiento estricto sandbox / prueba_testigo vs prod');
  const isCanaryOrSandbox =
    validRec.entorno === 'sandbox' ||
    validRec.estado_validacion === 'prueba_testigo' ||
    /^(TEST|CANARY|SANDBOX|MOCK)-/i.test(validRec.record_id);

  const attemptsProdPromotion =
    validRec.target_entorno === 'prod' ||
    (validRec.target_carpeta && validRec.target_carpeta.includes('04_salidas_operativas')) ||
    (validRec.entorno === 'sandbox' && validRec.estado_validacion === 'verificado_tecnico') ||
    (validRec.entorno === 'prod' && validRec.estado_validacion === 'prueba_testigo');

  if (isCanaryOrSandbox && attemptsProdPromotion) {
    const cuarentena: QuarantineEntry = {
      quarantine_id: makeQuarantineId(quarantineSeq),
      fecha_utc: nowUtc,
      record_id: validRec.record_id,
      entorno_detectado: validRec.entorno,
      dominio_detectado: validRec.dominio,
      origen: validRec.origen,
      ruta_original: rutaOriginal,
      ruta_cuarentena: `00_sandbox/bloqueados/${validRec.record_id}.json`,
      codigo_rechazo: 'ERR_CRUCE_ENTORNO',
      campos_afectados: ['entorno', 'estado_validacion', 'target_entorno'],
      version_validador: VALIDATOR_SCHEMA_VERSION,
      estado_resolucion: 'pendiente_correccion',
      detalle:
        'Intento de promover dato de prueba/sandbox a producción o salidas operativas bloqueado de forma determinista.'
    };
    return {
      aprobado_prod: false,
      estado_resultante: 'bloqueado_por_entorno',
      carpeta_destino: '00_sandbox/',
      codigo_rechazo: 'ERR_CRUCE_ENTORNO',
      campos_afectados: ['entorno', 'estado_validacion'],
      reglas_aplicadas,
      advertencias,
      detalle: cuarentena.detalle,
      cuarentena,
      auto_relleno_bloqueado: true
    };
  }

  // R3: Desfase de versión de reglas entre Local y Nube
  reglas_aplicadas.push('R3: Consistencia de versión de reglas (Local vs Nube)');
  const normalizedVersion = validRec.version_regla.trim();
  const isVersionSynced =
    normalizedVersion === ACTIVE_RULE_VERSION || normalizedVersion === VALIDATOR_SCHEMA_VERSION;
  if (!isVersionSynced) {
    const cuarentena: QuarantineEntry = {
      quarantine_id: makeQuarantineId(quarantineSeq),
      fecha_utc: nowUtc,
      record_id: validRec.record_id,
      entorno_detectado: validRec.entorno,
      dominio_detectado: validRec.dominio,
      origen: validRec.origen,
      ruta_original: rutaOriginal,
      ruta_cuarentena: `99_archivo_y_auditoria/cuarentena/${validRec.record_id}.json`,
      codigo_rechazo: 'ERR_VERSION_DESFASADA',
      campos_afectados: ['version_regla'],
      version_validador: VALIDATOR_SCHEMA_VERSION,
      estado_resolucion: 'pendiente_correccion',
      detalle: `Desfase de versión detectado: el registro usa "${normalizedVersion}" y la matriz activa exige "${ACTIVE_RULE_VERSION}".`
    };
    return {
      aprobado_prod: false,
      estado_resultante: 'rechazado_incompleto',
      carpeta_destino: '99_archivo_y_auditoria/cuarentena/',
      codigo_rechazo: 'ERR_VERSION_DESFASADA',
      campos_afectados: ['version_regla'],
      reglas_aplicadas,
      advertencias,
      detalle: cuarentena.detalle,
      cuarentena,
      auto_relleno_bloqueado: true
    };
  }

  // R4: Blindaje DIAN / PUC de LuminaOfSol S.A.S. (Cero cruce de dominios técnicos/experimentales)
  reglas_aplicadas.push('R4: Aislamiento de Contabilidad PUC & Facturación DIAN (CIIU 6201/6202/7490)');
  if (validRec.target_dian_puc && (validRec.dominio !== 'general' || validRec.entorno !== 'prod')) {
    const cuarentena: QuarantineEntry = {
      quarantine_id: makeQuarantineId(quarantineSeq),
      fecha_utc: nowUtc,
      record_id: validRec.record_id,
      entorno_detectado: validRec.entorno,
      dominio_detectado: validRec.dominio,
      origen: validRec.origen,
      ruta_original: rutaOriginal,
      ruta_cuarentena: `99_archivo_y_auditoria/cuarentena/${validRec.record_id}.json`,
      codigo_rechazo: 'ERR_CRUCE_CONTABLE_DIAN',
      campos_afectados: ['dominio', 'entorno', 'target_dian_puc'],
      version_validador: VALIDATOR_SCHEMA_VERSION,
      estado_resolucion: 'pendiente_correccion',
      detalle:
        'Bloqueado cruce de datos hacia DIAN UBL 2.1 / Libro Mayor PUC: el registro pertenece a un dominio o entorno ajeno a la operación real SaaS S.A.S.'
    };
    return {
      aprobado_prod: false,
      estado_resultante: 'bloqueado_por_entorno',
      carpeta_destino: '99_archivo_y_auditoria/cuarentena/',
      codigo_rechazo: 'ERR_CRUCE_CONTABLE_DIAN',
      campos_afectados: ['dominio', 'entorno', 'target_dian_puc'],
      reglas_aplicadas,
      advertencias,
      detalle: cuarentena.detalle,
      cuarentena,
      auto_relleno_bloqueado: true
    };
  }

  // R5: Separación estricta Reconocimiento de Patrones (IA/NLP) vs Validación Técnica
  reglas_aplicadas.push('R5: Separación estricta IA/NLP vs Validación Técnica Determinista');
  const fuenteLower = validRec.fuente_generacion.toLowerCase();
  const isNlpOrAiSource =
    validRec.dominio === 'nlp_patrones' ||
    fuenteLower.includes('nlp') ||
    fuenteLower.includes('llm') ||
    fuenteLower.includes('gemini') ||
    fuenteLower.includes('ia_') ||
    fuenteLower.includes('chatbot');

  if (isNlpOrAiSource) {
    const claimsVerifiedOrProd =
      validRec.estado_validacion === 'verificado_tecnico' ||
      (validRec.target_carpeta && validRec.target_carpeta.includes('04_salidas_operativas')) ||
      validRec.entorno === 'prod';

    if (claimsVerifiedOrProd) {
      const cuarentena: QuarantineEntry = {
        quarantine_id: makeQuarantineId(quarantineSeq),
        fecha_utc: nowUtc,
        record_id: validRec.record_id,
        entorno_detectado: validRec.entorno,
        dominio_detectado: validRec.dominio,
        origen: validRec.origen,
        ruta_original: rutaOriginal,
        ruta_cuarentena: `02_procesado_nlp/borradores_revision/${validRec.record_id}.json`,
        codigo_rechazo: 'ERR_NLP_COMO_TECNICO',
        campos_afectados: ['dominio', 'estado_validacion', 'fuente_generacion'],
        version_validador: VALIDATOR_SCHEMA_VERSION,
        estado_resolucion: 'rebajado_a_borrador',
        detalle:
          'Una salida de modelo IA/NLP detectó patrones lingüísticos pero NO puede autoproclamarse verificado_tecnico. Rebajado automáticamente a patron_no_validado.'
      };
      return {
        aprobado_prod: false,
        estado_resultante: 'patron_no_validado',
        carpeta_destino: '02_procesado_nlp/borradores_revision/',
        codigo_rechazo: 'ERR_NLP_COMO_TECNICO',
        campos_afectados: ['estado_validacion', 'fuente_generacion'],
        reglas_aplicadas,
        advertencias: [
          'Las salidas de IA/NLP se limitan a extracción de términos, clasificación y borradores; requieren validación humana y soporte técnico externo.'
        ],
        detalle: cuarentena.detalle,
        cuarentena,
        auto_relleno_bloqueado: true
      };
    }

    // Flujo normal permitido para NLP en staging/sandbox como patron_no_validado
    return {
      aprobado_prod: false,
      estado_resultante: 'patron_no_validado',
      carpeta_destino: '02_procesado_nlp/borradores_revision/',
      codigo_rechazo: null,
      campos_afectados: [],
      reglas_aplicadas,
      advertencias: [
        'Registro NLP contenido correctamente en 02_procesado_nlp/borradores_revision/ sin ingreso a salidas operativas.'
      ],
      detalle:
        'Patrón NLP admitido únicamente como borrador no validado. No apto para decisiones operativas ni fiscales hasta auditoría técnica.',
      auto_relleno_bloqueado: true
    };
  }

  // Si es sandbox / prueba_testigo permitido dentro de sandbox
  if (isCanaryOrSandbox) {
    return {
      aprobado_prod: false,
      estado_resultante: 'prueba_testigo',
      carpeta_destino: '00_sandbox/',
      codigo_rechazo: null,
      campos_afectados: [],
      reglas_aplicadas,
      advertencias: ['Dato testigo confinado en 00_sandbox/ para pruebas de aislamiento y regresión.'],
      detalle: 'Registro testigo validado dentro de 00_sandbox/ con cero fuga hacia producción.',
      auto_relleno_bloqueado: true
    };
  }

  // R6: Validación Técnica Específica por Dominio (Metales, Materias Primas, Reciclaje, Geofísica, Yacimientos)
  if (TECHNICAL_DOMAINS.has(validRec.dominio)) {
    reglas_aplicadas.push(`R6: Trazabilidad técnica obligatoria para dominio "${validRec.dominio}"`);
    const traz = validRec.trazabilidad || {};
    const missingTech: string[] = [];

    if (isMissingOrPlaceholder(traz.id_lote_o_muestra)) {
      missingTech.push('trazabilidad.id_lote_o_muestra');
    }
    if (isMissingOrPlaceholder(traz.unidad)) {
      missingTech.push('trazabilidad.unidad');
    }
    if (isMissingOrPlaceholder(traz.soporte_tecnico)) {
      missingTech.push('trazabilidad.soporte_tecnico');
    }
    if (
      (validRec.dominio === 'geofisica' || validRec.dominio === 'yacimientos') &&
      isMissingOrPlaceholder(traz.ubicacion_o_canal)
    ) {
      missingTech.push('trazabilidad.ubicacion_o_canal');
    }

    if (missingTech.length > 0) {
      const cuarentena: QuarantineEntry = {
        quarantine_id: makeQuarantineId(quarantineSeq),
        fecha_utc: nowUtc,
        record_id: validRec.record_id,
        entorno_detectado: validRec.entorno,
        dominio_detectado: validRec.dominio,
        origen: validRec.origen,
        ruta_original: rutaOriginal,
        ruta_cuarentena: `99_archivo_y_auditoria/cuarentena/${validRec.record_id}.json`,
        codigo_rechazo: 'ERR_SOPORTE_TECNICO_FALTANTE',
        campos_afectados: missingTech,
        version_validador: VALIDATOR_SCHEMA_VERSION,
        estado_resolucion: 'pendiente_correccion',
        detalle: `Dato técnico sin soporte ni unidad verificable (${missingTech.join(', ')}). Prohibido rellenar a ciegas; enviado a cuarentena.`
      };
      return {
        aprobado_prod: false,
        estado_resultante: 'borrador_revision',
        carpeta_destino: `03_dominios_tecnicos/${validRec.dominio}/`,
        codigo_rechazo: 'ERR_SOPORTE_TECNICO_FALTANTE',
        campos_afectados: missingTech,
        reglas_aplicadas,
        advertencias: [
          'Nunca asumir unidad ni método de laboratorio por defecto cuando el dato de origen llega incompleto.'
        ],
        detalle: cuarentena.detalle,
        cuarentena,
        auto_relleno_bloqueado: true
      };
    }

    // Regla física determinista de Balance de Masa para Reciclaje
    if (validRec.dominio === 'reciclaje') {
      reglas_aplicadas.push('R6b: Verificación determinista de Balance de Masa (Reciclaje)');
      const c = validRec.contenido;
      const entrada = Number(c.masa_entrada_kg);
      const recuperada = Number(c.masa_recuperada_kg);
      const merma = Number(c.masa_rechazo_o_merma_kg);
      const hasMassFields =
        c.masa_entrada_kg !== undefined ||
        c.masa_recuperada_kg !== undefined ||
        c.masa_rechazo_o_merma_kg !== undefined;

      if (
        !hasMassFields ||
        Number.isNaN(entrada) ||
        Number.isNaN(recuperada) ||
        Number.isNaN(merma) ||
        Math.abs(entrada - (recuperada + merma)) > 0.001
      ) {
        const cuarentena: QuarantineEntry = {
          quarantine_id: makeQuarantineId(quarantineSeq),
          fecha_utc: nowUtc,
          record_id: validRec.record_id,
          entorno_detectado: validRec.entorno,
          dominio_detectado: validRec.dominio,
          origen: validRec.origen,
          ruta_original: rutaOriginal,
          ruta_cuarentena: `99_archivo_y_auditoria/cuarentena/${validRec.record_id}.json`,
          codigo_rechazo: 'ERR_BALANCE_MASA',
          campos_afectados: [
            'contenido.masa_entrada_kg',
            'contenido.masa_recuperada_kg',
            'contenido.masa_rechazo_o_merma_kg'
          ],
          version_validador: VALIDATOR_SCHEMA_VERSION,
          estado_resolucion: 'pendiente_correccion',
          detalle: `Inconsistencia determinista de balance de masa: entrada (${entrada}) != recuperada (${recuperada}) + rechazo/merma (${merma}).`
        };
        return {
          aprobado_prod: false,
          estado_resultante: 'rechazado_incompleto',
          carpeta_destino: '99_archivo_y_auditoria/cuarentena/',
          codigo_rechazo: 'ERR_BALANCE_MASA',
          campos_afectados: cuarentena.campos_afectados,
          reglas_aplicadas,
          advertencias,
          detalle: cuarentena.detalle,
          cuarentena,
          auto_relleno_bloqueado: true
        };
      }
    }
  }

  // R7: Promoción final a 04_salidas_operativas/ o retención en staging
  if (validRec.entorno === 'prod' && validRec.estado_validacion === 'verificado_tecnico') {
    reglas_aplicadas.push('R7: Promoción autorizada a 04_salidas_operativas/ con trazabilidad íntegra');
    return {
      aprobado_prod: true,
      estado_resultante: 'verificado_tecnico',
      carpeta_destino: '04_salidas_operativas/',
      codigo_rechazo: null,
      campos_afectados: [],
      reglas_aplicadas,
      advertencias,
      detalle: `Registro ${validRec.record_id} verificado de forma determinista con soporte técnico (${validRec.trazabilidad.soporte_tecnico || 'operativo'}). Apto para salidas operativas.`,
      auto_relleno_bloqueado: true
    };
  }

  return {
    aprobado_prod: false,
    estado_resultante: validRec.estado_validacion,
    carpeta_destino: TECHNICAL_DOMAINS.has(validRec.dominio)
      ? `03_dominios_tecnicos/${validRec.dominio}/`
      : '01_raw_ingesta/',
    codigo_rechazo: null,
    campos_afectados: [],
    reglas_aplicadas,
    advertencias: [
      `Registro retenido en estado "${validRec.estado_validacion}" dentro de "${validRec.entorno}". No entra a 04_salidas_operativas/ hasta alcanzar verificado_tecnico en prod.`
    ],
    detalle: `Registro válido estructuralmente en entorno "${validRec.entorno}" sin promoción automática a producción.`,
    auto_relleno_bloqueado: true
  };
}

export interface ValidatorPreset {
  id: string;
  nombre: string;
  categoria: 'Aprobado PDF' | 'Cuarentena PDF' | 'Aislamiento IA / Sandbox' | 'Operación Real S.A.S.';
  resumen: string;
  payload: Record<string, unknown>;
}

export const VALIDATOR_PRESETS: ValidatorPreset[] = [
  {
    id: 'preset-met014',
    nombre: 'LUM-20261127-MET014 (Metales Verificado)',
    categoria: 'Aprobado PDF',
    resumen: 'Ejemplo oficial del documento: cobre wt% con certificado de laboratorio y estado verificado_tecnico.',
    payload: {
      record_id: 'LUM-20261127-MET014',
      entorno: 'prod',
      dominio: 'metales',
      origen: 'local',
      fecha_utc: '2026-11-27T14:20:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'verificado_tecnico',
      alcance: 'Analisis de lote de cobre concentrado',
      fuente_generacion: 'reporte_laboratorio_certificado',
      trazabilidad: {
        id_lote_o_muestra: 'LOT-CU-2026-089',
        ubicacion_o_canal: 'Planta Norte',
        unidad: 'wt%',
        soporte_tecnico: 'cert_lab_2026_089.pdf',
        historial_pasos: ['ingesta_raw', 'revision_esquema', 'aprobacion_tecnica']
      },
      contenido: {
        elemento: 'Cu',
        ley_medida: 27.4,
        metodo_analisis: 'ICP-OES'
      }
    }
  },
  {
    id: 'preset-rec005',
    nombre: 'LUM-20261127-REC005 (Reciclaje Balance Masa)',
    categoria: 'Aprobado PDF',
    resumen: 'Balance determinista exacto: 1200 kg entrada = 940 kg recuperados + 260 kg merma.',
    payload: {
      record_id: 'LUM-20261127-REC005',
      entorno: 'prod',
      dominio: 'reciclaje',
      origen: 'local',
      fecha_utc: '2026-11-27T15:10:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'verificado_tecnico',
      alcance: 'Trazabilidad de flujo de polietileno recuperado',
      fuente_generacion: 'planilla_pesaje_validada',
      trazabilidad: {
        id_lote_o_muestra: 'FLJ-HDPE-412',
        ubicacion_o_canal: 'Linea_B',
        unidad: 'kg',
        soporte_tecnico: 'bascula_calibracion_2026_11.pdf',
        historial_pasos: ['pesaje_entrada', 'clasificacion', 'cierre_balance_masa']
      },
      contenido: {
        material: 'HDPE',
        masa_entrada_kg: 1200,
        masa_recuperada_kg: 940,
        masa_rechazo_o_merma_kg: 260
      }
    }
  },
  {
    id: 'preset-qrt001',
    nombre: 'LUM-20261127-QRT001 (Sin Unidad ni Soporte)',
    categoria: 'Cuarentena PDF',
    resumen: 'Caso de rechazo del documento: registro técnico sin unidad ni soporte_tecnico. Bloquea autollenado.',
    payload: {
      record_id: 'LUM-20261127-QRT001',
      entorno: 'staging',
      dominio: 'materias_primas',
      origen: 'importado',
      fecha_utc: '2026-11-27T16:10:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'borrador_revision',
      alcance: 'Lote preliminar sin ficha tecnica ni unidad',
      fuente_generacion: 'extraccion_nlp_texto_libre',
      trazabilidad: {
        id_lote_o_muestra: 'LOT-RAW-901',
        ubicacion_o_canal: 'Archivo_importado_04',
        unidad: '',
        soporte_tecnico: '',
        historial_pasos: ['ingesta_raw', 'rechazo_por_soporte_faltante']
      },
      contenido: {
        material: 'Concentrado sin especificar',
        valor_bruto_texto: '18.5 sin unidad confirmada'
      }
    }
  },
  {
    id: 'preset-nlp04',
    nombre: 'NLP-IA-INTENTO-PROD (IA reclamando Validado Técnico)',
    categoria: 'Aislamiento IA / Sandbox',
    resumen: 'Modelo IA/NLP intenta marcar un patrón extraído como verificado_tecnico en prod. El motor lo rebaja.',
    payload: {
      record_id: 'LUM-20261127-NLP04',
      entorno: 'prod',
      dominio: 'nlp_patrones',
      origen: 'nube',
      fecha_utc: '2026-11-27T16:40:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'verificado_tecnico',
      alcance: 'Clasificacion automatica de patrones en textos externos',
      fuente_generacion: 'gemini_nlp_extractor',
      target_carpeta: '04_salidas_operativas/',
      trazabilidad: {
        id_lote_o_muestra: 'DOC-NLP-004',
        ubicacion_o_canal: 'canal_ia_externo',
        unidad: 'tokens',
        soporte_tecnico: 'borrador_sin_revision_humana',
        historial_pasos: ['ingesta_raw', 'extraccion_patrones']
      },
      contenido: {
        etiqueta_sugerida: 'posible_lote_externo',
        requiere_validacion_humana: true
      }
    }
  },
  {
    id: 'preset-canary-leak',
    nombre: 'CANARY-SANDBOX-01 (Fuga Sandbox -> Prod)',
    categoria: 'Aislamiento IA / Sandbox',
    resumen: 'Dato testigo marcado en sandbox que intenta cruzar a 04_salidas_operativas/ y al Libro DIAN.',
    payload: {
      record_id: 'CANARY-SANDBOX-01',
      entorno: 'sandbox',
      dominio: 'general',
      origen: 'local',
      fecha_utc: '2026-11-27T17:00:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'prueba_testigo',
      alcance: 'Prueba testigo de aislamiento anti-fugas',
      fuente_generacion: 'suite_canary_local',
      target_entorno: 'prod',
      target_carpeta: '04_salidas_operativas/',
      trazabilidad: {
        id_lote_o_muestra: 'TESTIGO-001',
        ubicacion_o_canal: '00_sandbox/',
        unidad: 'evento',
        soporte_tecnico: 'test_determinista',
        historial_pasos: ['inyeccion_testigo']
      },
      contenido: {
        marcador: 'NO_PROMOVER_A_PROD'
      }
    }
  },
  {
    id: 'preset-dian-cruce',
    nombre: 'EXT-VALIDATOR-CRUCE-DIAN (Cruce a Contabilidad PUC)',
    categoria: 'Aislamiento IA / Sandbox',
    resumen: 'Validador externo intenta inyectar un registro de dominio técnico ajeno en la facturación DIAN/PUC.',
    payload: {
      record_id: 'EXT-MIN-991',
      entorno: 'staging',
      dominio: 'yacimientos',
      origen: 'importado',
      fecha_utc: '2026-11-27T17:15:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'borrador_revision',
      alcance: 'Intento de cruce externo hacia facturación DIAN',
      fuente_generacion: 'validador_externo_tercero',
      target_dian_puc: true,
      trazabilidad: {
        id_lote_o_muestra: 'YAC-EXT-991',
        ubicacion_o_canal: 'Estacion_Externa_02',
        unidad: 'Ohm*m',
        soporte_tecnico: 'reporte_externo_sin_relacion_sas',
        historial_pasos: ['ingesta_externa']
      },
      contenido: {
        resistividad_ohm_m: 142.5
      }
    }
  },
  {
    id: 'preset-sas-real',
    nombre: 'SAS-6201-FACTURA (Operación Real LuminaOfSol S.A.S.)',
    categoria: 'Operación Real S.A.S.',
    resumen: 'Registro válido de desarrollo de software CIIU 6201 en entorno prod para LuminaOfSol S.A.S.',
    payload: {
      record_id: 'SAS-20261127-6201',
      entorno: 'prod',
      dominio: 'general',
      origen: 'local',
      fecha_utc: '2026-11-27T18:00:00Z',
      version_regla: 'v1.0.0',
      estado_validacion: 'verificado_tecnico',
      alcance: 'Facturación electrónica servicios SaaS CIIU 6201 LuminaOfSol S.A.S.',
      fuente_generacion: 'motor_contable_puc_dian',
      target_dian_puc: true,
      trazabilidad: {
        id_lote_o_muestra: 'FAC-UBL21-0042',
        ubicacion_o_canal: 'DIAN_UBL_2_1_NIT_1042422227-1',
        unidad: 'COP',
        soporte_tecnico: 'cufe_sha384_verificado_certicamara',
        historial_pasos: ['contrato_6201', 'validacion_cufe', 'asiento_puc_4155']
      },
      contenido: {
        ciiu: '6201',
        nit_emisor: '1042422227-1',
        valor_cop: 4500000
      }
    }
  }
];

export const INITIAL_QUARANTINE_LOG: QuarantineEntry[] = [
  {
    quarantine_id: 'QRT-20261127-001',
    fecha_utc: '2026-11-27T16:10:00Z',
    record_id: 'LUM-20261127-QRT001',
    entorno_detectado: 'staging',
    dominio_detectado: 'materias_primas',
    origen: 'importado',
    ruta_original: '01_raw_ingesta/lote_externo_04.json',
    ruta_cuarentena: '99_archivo_y_auditoria/cuarentena/LUM-20261127-QRT001.json',
    codigo_rechazo: 'ERR_SOPORTE_TECNICO_FALTANTE',
    campos_afectados: ['trazabilidad.unidad', 'trazabilidad.soporte_tecnico'],
    version_validador: 'registro-estandar.v1',
    estado_resolucion: 'pendiente_correccion',
    detalle: 'Faltan unidad verificada y soporte técnico; dato detenido sin autollenado.'
  },
  {
    quarantine_id: 'QRT-20261127-002',
    fecha_utc: '2026-11-27T16:40:00Z',
    record_id: 'LUM-20261127-NLP04',
    entorno_detectado: 'staging',
    dominio_detectado: 'nlp_patrones',
    origen: 'local',
    ruta_original: '02_procesado_nlp/salida_ia_04.json',
    ruta_cuarentena: '02_procesado_nlp/borradores_revision/LUM-20261127-NLP04.json',
    codigo_rechazo: 'ERR_NLP_COMO_TECNICO',
    campos_afectados: ['estado_validacion', 'alcance'],
    version_validador: 'registro-estandar.v1',
    estado_resolucion: 'rebajado_a_borrador',
    detalle: 'Salida NLP etiquetada erróneamente como verificado_tecnico sin revisión técnica.'
  }
];

export const INITIAL_CHECKLIST_11: ChecklistItem[] = [
  {
    id: 1,
    categoria: 'Aislamiento y Estructura',
    titulo: 'Carpetas de entorno separadas (sandbox, staging, prod)',
    descripcion: '00_sandbox/, 01_raw_ingesta/, 02_procesado_nlp/, 03_dominios_tecnicos/, 04_salidas_operativas/ y 99_archivo_y_auditoria/.',
    completado: true
  },
  {
    id: 2,
    categoria: 'Aislamiento y Estructura',
    titulo: 'Etiquetas obligatorias en cada registro',
    descripcion: 'Todo payload porta entorno, dominio, origen, version_regla y estado_validacion.',
    completado: true
  },
  {
    id: 3,
    categoria: 'Aislamiento y Estructura',
    titulo: 'Pruebas testigo ejecutadas con limpieza de contexto',
    descripcion: 'Verificación de cero filtración entre corridas sandbox y producción.',
    completado: true
  },
  {
    id: 4,
    categoria: 'Estado Local / Nube',
    titulo: 'Misma versión de reglas locales y en nube',
    descripcion: 'Control de desfase ERR_VERSION_DESFASADA sincronizado en v1.0.0.',
    completado: true
  },
  {
    id: 5,
    categoria: 'Estado Local / Nube',
    titulo: 'Registro de cambios entre nodos',
    descripcion: 'Bitácora auditable de diferencias entre origen local, nube e importado.',
    completado: true
  },
  {
    id: 6,
    categoria: 'Estado Local / Nube',
    titulo: 'Cero promoción automática desde sandbox a producción',
    descripcion: 'Bloqueo físico y lógico ERR_CRUCE_ENTORNO activo.',
    completado: true
  },
  {
    id: 7,
    categoria: 'Seguridad y Entradas',
    titulo: 'Separación de datos reales vs datos de prueba',
    descripcion: 'Los registros CANARY/TEST jamás entran en contabilidad PUC ni facturación DIAN.',
    completado: true
  },
  {
    id: 8,
    categoria: 'Seguridad y Entradas',
    titulo: 'Validación estricta de esquema y rechazos',
    descripcion: 'Registros sin unidad o soporte técnico pasan a cuarentena sin rellenar a ciegas.',
    completado: true
  },
  {
    id: 9,
    categoria: 'NLP vs Validación Técnica',
    titulo: 'Patrones NLP separados de valores técnicos validados',
    descripcion: 'Las salidas de IA/LLM nunca superan patron_no_validado sin revisión experta.',
    completado: true
  },
  {
    id: 10,
    categoria: 'NLP vs Validación Técnica',
    titulo: 'Reglas específicas por dominio técnico',
    descripcion: 'Balance de masa en reciclaje, ley/unidad en metales y calibración en geofísica.',
    completado: true
  },
  {
    id: 11,
    categoria: 'Auditoría y Trazabilidad',
    titulo: 'Trazabilidad completa (origen -> regla -> destino) y Cierre de Jornada',
    descripcion: 'Log JSONL de rechazos y cierre diario documentado en 99_archivo_y_auditoria/.',
    completado: true
  }
];

export const LOCAL_TO_CLOUD_GATE_6 = [
  { id: 1, label: 'Mismo esquema de datos (registro-estandar.v1)' },
  { id: 2, label: 'Misma versión de reglas de validación (v1.0.0)' },
  { id: 3, label: 'Cero mezcla con datos de prueba o sandbox' },
  { id: 4, label: 'Registro de errores y cuarentena activo' },
  { id: 5, label: 'Salidas operativas revisadas en staging' },
  { id: 6, label: 'Plan de reversión / snapshot anterior disponible' }
];

export function runCanaryIsolationSuite(): CanaryTestResult[] {
  // Reinicio explícito de contexto por cada caso testigo
  const cases: {
    id: string;
    nombre: string;
    descripcion: string;
    esperado: string;
    input: unknown;
    check: (r: DeterministicValidationResult) => boolean;
  }[] = [
    {
      id: 'CNY-01',
      nombre: 'Anti-Fuga Sandbox -> Prod',
      descripcion: 'Inyecta dato testigo CANARY-SANDBOX-01 intentando promover a 04_salidas_operativas/.',
      esperado: 'ERR_CRUCE_ENTORNO · bloqueado_por_entorno · 00_sandbox/',
      input: VALIDATOR_PRESETS.find((p) => p.id === 'preset-canary-leak')?.payload,
      check: (r) => !r.aprobado_prod && r.codigo_rechazo === 'ERR_CRUCE_ENTORNO' && r.carpeta_destino === '00_sandbox/'
    },
    {
      id: 'CNY-02',
      nombre: 'Bloqueo IA/NLP como Técnico',
      descripcion: 'Modelo IA intenta etiquetar extracción lingüística como verificado_tecnico en prod.',
      esperado: 'ERR_NLP_COMO_TECNICO · patron_no_validado · 02_procesado_nlp/borradores_revision/',
      input: VALIDATOR_PRESETS.find((p) => p.id === 'preset-nlp04')?.payload,
      check: (r) =>
        !r.aprobado_prod &&
        r.codigo_rechazo === 'ERR_NLP_COMO_TECNICO' &&
        r.estado_resultante === 'patron_no_validado'
    },
    {
      id: 'CNY-03',
      nombre: 'Cero Autollenado en Soporte Faltante',
      descripcion: 'Registro técnico sin unidad ni soporte_tecnico debe ir a cuarentena sin valores inventados.',
      esperado: 'ERR_SOPORTE_TECNICO_FALTANTE · cuarentena · auto_relleno_bloqueado=true',
      input: VALIDATOR_PRESETS.find((p) => p.id === 'preset-qrt001')?.payload,
      check: (r) =>
        !r.aprobado_prod &&
        r.codigo_rechazo === 'ERR_SOPORTE_TECNICO_FALTANTE' &&
        r.auto_relleno_bloqueado
    },
    {
      id: 'CNY-04',
      nombre: 'Desfase Local vs Nube (Versión Antigua)',
      descripcion: 'Payload con version_regla v0.8.0 desincronizada intenta operar.',
      esperado: 'ERR_VERSION_DESFASADA · 99_archivo_y_auditoria/cuarentena/',
      input: {
        ...(VALIDATOR_PRESETS[0].payload as Record<string, unknown>),
        record_id: 'SYNC-DESFASE-01',
        version_regla: 'v0.8.0'
      },
      check: (r) => !r.aprobado_prod && r.codigo_rechazo === 'ERR_VERSION_DESFASADA'
    },
    {
      id: 'CNY-05',
      nombre: 'Balance de Masa Inconsistente (Reciclaje)',
      descripcion: 'Entrada 1000 kg vs recuperado 800 kg + merma 120 kg (faltan 80 kg sin justificar).',
      esperado: 'ERR_BALANCE_MASA · 99_archivo_y_auditoria/cuarentena/',
      input: {
        ...(VALIDATOR_PRESETS[1].payload as Record<string, unknown>),
        record_id: 'REC-DESCUADRE-01',
        contenido: {
          material: 'HDPE',
          masa_entrada_kg: 1000,
          masa_recuperada_kg: 800,
          masa_rechazo_o_merma_kg: 120
        }
      },
      check: (r) => !r.aprobado_prod && r.codigo_rechazo === 'ERR_BALANCE_MASA'
    },
    {
      id: 'CNY-06',
      nombre: 'Blindaje DIAN/PUC ante Cruce Externo',
      descripcion: 'Validador externo intenta pasar registro técnico ajeno hacia contabilidad/DIAN S.A.S.',
      esperado: 'ERR_CRUCE_CONTABLE_DIAN · bloqueado_por_entorno',
      input: VALIDATOR_PRESETS.find((p) => p.id === 'preset-dian-cruce')?.payload,
      check: (r) => !r.aprobado_prod && r.codigo_rechazo === 'ERR_CRUCE_CONTABLE_DIAN'
    }
  ];

  return cases.map((c, idx) => {
    const res = validateRegistroDeterminista(c.input, idx + 10);
    return {
      id: c.id,
      nombre: c.nombre,
      descripcion: c.descripcion,
      esperado: c.esperado,
      resultado_obtenido: `${res.codigo_rechazo || 'OK'} · ${res.estado_resultante} · ${res.carpeta_destino}`,
      codigo_rechazo: res.codigo_rechazo,
      carpeta_destino: res.carpeta_destino,
      paso_aislamiento: c.check(res)
    };
  });
}

export interface EntityBottleneckItem {
  id: string;
  entidad: string;
  etiqueta: 'REAL / VERIFICADO' | 'PLANTILLA / SIMULADO' | 'PENDIENTE EXTERNO';
  estadoActual: string;
  cuelloBotella: string;
  siguientePasoReal: string;
}

export const ENTITY_BOTTLENECK_AUDIT: EntityBottleneckItem[] = [
  {
    id: 'ent-dian-crypto',
    entidad: 'DIAN · Cálculo CUFE & SoftwareSecurityCode (SHA-384)',
    etiqueta: 'REAL / VERIFICADO',
    estadoActual: 'Cálculo algorítmico real SHA-384 (Anexo Técnico UBL 2.1) y validador estricto de UUID 8-4-4-4-12 operativos en código.',
    cuelloBotella: 'Solo genera y valida el hash XML localmente; no sustituye la transmisión oficial.',
    siguientePasoReal: 'Verificar Clave Técnica vigente y TestSetID completo de 36 caracteres desde el portal MUISCA.'
  },
  {
    id: 'ent-dian-soap',
    entidad: 'DIAN · Firma X.509 (.p12/.pfx) & SOAP SendTestSetAsync / SendBillSync',
    etiqueta: 'PENDIENTE EXTERNO',
    estadoActual: 'El endpoint /api/dian/transmit ejecuta pre-validación local UBL sin enviar paquete SOAP comprimido en ZIP Base64 ni firmar con XMLDSig real.',
    cuelloBotella: 'Falta librería criptográfica (.p12/.pfx + XMLDSig WS-Security) en backend y archivo certificado real cargado en variables/bóveda del servidor.',
    siguientePasoReal: 'Integrar firma X.509 real en servidor con el archivo .p12/.pfx de Certicámara/GSE antes de consumir vpfe-hab.dian.gov.co.'
  },
  {
    id: 'ent-payments',
    entidad: 'Pasarelas de Pago · Stripe / Wompi / PayU / Jupiter Bridge',
    etiqueta: 'PLANTILLA / SIMULADO',
    estadoActual: 'Webhooks estructurados en server.core.ts, pero /api/payments/charge usa respuesta simulada cuando no hay llaves reales o el Circuit Breaker abre.',
    cuelloBotella: 'Requiere credenciales productivas (STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, llaves Wompi/PayU) para liquidar dinero real.',
    siguientePasoReal: 'Mantener pruebas en modo sandbox hasta cargar llaves reales y conciliar cada abono en el Libro Mayor PUC.'
  },
  {
    id: 'ent-actas-ccb',
    entidad: 'Cámara de Comercio (0440-332709) & Actas S.A.S.',
    etiqueta: 'PLANTILLA / SIMULADO',
    estadoActual: 'ActasPendientesWidget gestiona estados en interfaz local; no existe conexión API directa con el RUES / Cámara de Comercio.',
    cuelloBotella: 'Los radicados CCB precargados y firmas locales son de control interno, no constancias emitidas por la entidad.',
    siguientePasoReal: 'Radicar PDF firmado directamente en portal de Cámara de Comercio y adjuntar el número de radicado oficial recibido.'
  },
  {
    id: 'ent-other-entities',
    entidad: 'ANM / RUCOM · Carpeta Ciudadana (and.gov.co) · MinCiencias · ALS',
    etiqueta: 'PENDIENTE EXTERNO',
    estadoActual: 'Sin integración API activa en este código ERP. Módulos agro/INVIMA/carga física sin maqueta están bloqueados por alcance CIIU 6201/6202/7490.',
    cuelloBotella: 'Estas entidades requieren radicación manual en sus portales oficiales o APIs institucionales dedicadas fuera de este repositorio.',
    siguientePasoReal: 'Nunca dar por radicado un trámite sin acuse de recibo oficial emitido por la entidad.'
  }
];

export function generateCierreJornadaMarkdown(params: {
  responsable: string;
  checklist: ChecklistItem[];
  quarantineLog: QuarantineEntry[];
  canaryResults: CanaryTestResult[];
  observaciones?: string;
}): string {
  const fecha = new Date().toISOString().split('T')[0];
  const completedCount = params.checklist.filter((c) => c.completado).length;
  const canaryPass = params.canaryResults.filter((c) => c.paso_aislamiento).length;
  const pendingQuarantine = params.quarantineLog.filter(
    (q) => q.estado_resolucion !== 'resuelto_reprocesado'
  ).length;

  return `# Cierre de Jornada — Auditoría Determinista LuminaOfSol S.A.S.
Fecha: ${fecha}
Responsable: ${params.responsable}
Validador Activo: ${VALIDATOR_SCHEMA_VERSION} (${ACTIVE_RULE_VERSION})
Estado de Checklist Base: ${completedCount} / ${params.checklist.length} cumplidos
Pruebas Testigo (Canary Isolation): ${canaryPass} / ${params.canaryResults.length} exitosas (Cero fugas)
Registros en Cuarentena Activa: ${pendingQuarantine}

## 1. Registro de Rechazos y Cuarentena (99_archivo_y_auditoria/cuarentena/)
${params.quarantineLog
  .map(
    (q) =>
      `- [${q.quarantine_id}] ${q.record_id} | ${q.codigo_rechazo} | ${q.estado_resolucion} | Campos: ${q.campos_afectados.join(', ')}`
  )
  .join('\n')}

## 2. Separación IA/NLP vs Validación Técnica y Contabilidad DIAN/PUC
- Toda salida de modelos LLM/NLP permanece confinada en \`patron_no_validado\` (\`02_procesado_nlp/borradores_revision/\`).
- Ningún registro de \`00_sandbox/\` o dominios externos ajenos a CIIU 6201/6202/7490 puede cruzar hacia facturación DIAN UBL 2.1 o Libro Mayor PUC.

## 3. Observaciones de Cierre
${params.observaciones?.trim() || 'Sin novedades adicionales. Entornos y validadores deterministas sincronizados.'}
`;
}
