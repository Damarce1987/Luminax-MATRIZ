/**
 * Utility module for generating electronic invoicing hashes and codes for the DIAN (Colombia).
 * Implements FIPS 180-4 SHA-384 hashing (Web Crypto + deterministic RFC 6234 pure-JS fallback),
 * CUFE / CUNE / CUDS concatenation under DIAN UBL 2.1 (Anexo Técnico 1.8 / 1.9),
 * SoftwareSecurityCode (SHA-384(SoftwareID + PIN + NumFac)),
 * and strict validation diagnostics for SoftwareID, PIN, TestSetId, ClTec, and TipoAmb.
 */

export const DIAN_SOFTWARE_PROPIO_CONFIG = {
    issuerName: 'JHOANA PAOLA CABANA HERRERA',
    nit: '1042422227',
    dv: '1',
    fullNit: '1042422227-1',
    matriculaMercantil: '0440-332709',
    softwareIdSavedRaw: '',
    softwareIdUserPrompt: '',
    softwareIdNormalized: '',
    pin: '',
    testSetIdUserPrompt: '',
    testSetIdNomina: 'c600faf5-6f24-4731-bd5a-ad4f70cc2574',
    nominaSetTestDetailsUrl: 'https://catalogo-vpfe-hab.dian.gov.co/OthersElectronicDocAssociated/SetTestDetails',
    nominaTestSetSnapshot: [
        { category: 'Nomina Electrónica', required: 10, minAccepted: 4, received: 0, accepted: 0, rejected: 0 },
        { category: 'Nomina Electrónica de Ajuste', required: 10, minAccepted: 4, received: 0, accepted: 0, rejected: 0 }
    ],
    wsdlHabilitacion: 'https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc?wsdl',
    wsdlProduccion: 'https://vpfe.dian.gov.co/WcfDianCustomerServices.svc?wsdl',
    authProviderNit: '800197268'
} as const;

export interface CUFEParams {
    numFac: string;          // Número de factura (e.g., 'SEV-1001' o 'SETT1')
    fecFac: string;          // Fecha de la factura (AAAA-MM-DD)
    horFac: string;          // Hora de la factura (HH:MM:SS-05:00)
    valFac: number;          // Valor neto de la factura (antes de impuestos)
    nitOfe: string;          // NIT del Emisor (sin dígito de verificación)
    nitAdq: string;          // Número de documento / NIT del Adquiriente (sin DV)
    clTec: string;           // Clave Técnica del rango de numeración DIAN (64 hex chars)
    tipoAmb: '1' | '2';      // Tipo de ambiente: '1' (Producción), '2' (Pruebas / Habilitación)
    valImp1?: number;        // IVA - Impuesto Código '01'
    valImp2?: number;        // INC - Impuesto Código '04'
    valImp3?: number;        // ICA - Impuesto Código '03'
    valTot?: number;         // Total acumulado (con impuestos)
}

export interface CUNEParams {
    numNE: string;           // Número de nómina (ej. 'NOM-2026-001')
    fecNE: string;           // Fecha de emisión (AAAA-MM-DD)
    horNE: string;           // Hora de emisión (HH:MM:SS-05:00)
    valDev: number;          // Total Devengado
    valDed: number;          // Total Deducciones
    valTolNE?: number;       // Total Comprobante (Devengado - Deducciones)
    nitEmisor: string;       // NIT del Empleador (sin DV)
    docEmp: string;          // Documento de Identificación del Empleado (sin DV)
    softwarePin?: string;    // Software-PIN DIAN de Nómina Electrónica (Res. 000013/2021)
    clTec?: string;          // Alias heredado (usar softwarePin en Nómina Electrónica)
    tipoAmb: '1' | '2';      // Ambiente: '1' Producción, '2' Habilitación / Pruebas
}

export interface CUDSParams {
    numDS: string;           // Número del Documento Soporte (ej. 'DS-10001')
    fecDS: string;           // Fecha de generación (AAAA-MM-DD)
    horDS: string;           // Hora de generación (HH:MM:SS-05:00)
    valDS: number;           // Valor antes de impuestos o retenciones
    nitAdq: string;          // NIT del Adquiriente (sin DV)
    docPro: string;          // Documento del Proveedor / Prestador independiente (sin DV)
    clTec: string;           // Clave Técnica autorizada DIAN
    tipoAmb: '1' | '2';      // Ambiente: '1' Producción, '2' Pruebas
    codImp1?: string;        // Código impuesto (ej. '01' IVA)
    valImp1?: number;        // Valor impuesto
    valTot?: number;         // Total del documento soporte
}

export interface DianUuidValidationResult {
    raw: string;
    isValidCanonical: boolean;
    canAutoNormalize: boolean;
    normalizedUuid: string;
    hexLength: number;
    segmentCount: number;
    segmentLengths: number[];
    expectedSegmentLengths: [8, 4, 4, 4, 12];
    hasNonHexChars: boolean;
    diagnosis: string;
}

export interface DianDiagnosticIssue {
    id: string;
    field: string;
    severity: 'error' | 'warning' | 'ok';
    title: string;
    detail: string;
    fix: string;
}

/**
 * Validates and inspects a DIAN UUID v4 string (SoftwareID or TestSetId).
 * Detects misplaced extra hyphens (e.g. `e3d958-f293c8`) as well as missing/truncated hex characters.
 */
export const validateDianUuid = (rawInput: string): DianUuidValidationResult => {
    const raw = (rawInput || '').trim();
    const canonicalRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const segments = raw.length > 0 ? raw.split('-') : [];
    const segmentLengths = segments.map((s) => s.length);
    const nonHyphen = raw.replace(/-/g, '');
    const hexOnly = raw.replace(/[^0-9a-f]/gi, '').toLowerCase();
    const hasNonHexChars = nonHyphen.length !== hexOnly.length;

    const isValidCanonical = canonicalRegex.test(raw);
    const canAutoNormalize = hexOnly.length === 32 && !hasNonHexChars;
    const normalizedUuid = canAutoNormalize
        ? `${hexOnly.slice(0, 8)}-${hexOnly.slice(8, 12)}-${hexOnly.slice(12, 16)}-${hexOnly.slice(16, 20)}-${hexOnly.slice(20, 32)}`
        : '';

    let diagnosis = '';
    if (!raw) {
        diagnosis = 'Campo vacío. Se requiere UUID v4 estándar de 36 caracteres (formato 8-4-4-4-12).';
    } else if (isValidCanonical) {
        diagnosis = 'UUID v4 válido con estructura exacta 8-4-4-4-12 (36 caracteres).';
    } else if (hasNonHexChars) {
        diagnosis = `Contiene caracteres no hexadecimales fuera de 0-9 / a-f (${nonHyphen.length - hexOnly.length} inválido(s)).`;
    } else if (canAutoNormalize) {
        diagnosis = `Tiene los 32 dígitos hexadecimales completos, pero ${segments.length} segmentos [${segmentLengths.join('-')}] en lugar de 5 segmentos [8-4-4-4-12]. Corregible a: ${normalizedUuid}`;
    } else if (hexOnly.length < 32) {
        const missing = 32 - hexOnly.length;
        diagnosis = `UUID INCOMPLETO/TRUNCADO: solo tiene ${hexOnly.length} caracteres hexadecimales (faltan ${missing}). Estructura recibida [${segmentLengths.join('-')}] vs requerida [8-4-4-4-12]. Verifica en DIAN Habilitación.`;
    } else {
        diagnosis = `Excede la longitud UUID estándar (${hexOnly.length} hex chars en lugar de 32).`;
    }

    return {
        raw,
        isValidCanonical,
        canAutoNormalize,
        normalizedUuid,
        hexLength: hexOnly.length,
        segmentCount: segments.length,
        segmentLengths,
        expectedSegmentLengths: [8, 4, 4, 4, 12],
        hasNonHexChars,
        diagnosis
    };
};

/**
 * Ensures Colombian UTC-05:00 timezone offset on HorFac / HorNE / HorDS as required by DIAN UBL 2.1.
 */
export const ensureColombiaOffset = (timeStr: string): string => {
    const cleaned = (timeStr || '').replace(/\s+/g, '');
    if (!cleaned) return '12:00:00-05:00';
    if (/[+-]\d{2}:\d{2}$/.test(cleaned) || cleaned.endsWith('Z')) {
        return cleaned;
    }
    const parts = cleaned.split(':');
    if (parts.length === 2) {
        return `${cleaned}:00-05:00`;
    }
    return `${cleaned}-05:00`;
};

/**
 * Computes genuine FIPS 180-4 / RFC 6234 SHA-384 hex digest using SubtleCrypto first,
 * with a mathematically exact BigInt SHA-384 fallback for constrained/non-HTTPS environments.
 */
export const generateSHA384 = async (text: string): Promise<string> => {
    try {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);

        let subtleCrypto: SubtleCrypto | null = null;
        if (typeof globalThis !== 'undefined' && globalThis.crypto?.subtle) {
            subtleCrypto = globalThis.crypto.subtle;
        } else if (typeof window !== 'undefined' && window.crypto?.subtle) {
            subtleCrypto = window.crypto.subtle;
        }

        if (subtleCrypto) {
            const hashBuffer = await subtleCrypto.digest('SHA-384', data);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        }

        return computePureSha384Hex(text);
    } catch (e) {
        console.warn('[DIAN-CRYPTO] Fallback a motor puro SHA-384 FIPS 180-4:', e);
        return computePureSha384Hex(text);
    }
};

/**
 * Concatenates invoice fields in strict DIAN Anexo Técnico 1.8 / 1.9 order:
 * CUFE_Str = NumFac + FecFac + HorFac + ValFac + '01' + ValImp1 + '04' + ValImp2 + '03' + ValImp3 + ValTot + NitOfe + DocAdq + ClTec + TipoAmb
 */
export const buildCUFEConcatString = (params: CUFEParams): string => {
    const {
        numFac,
        fecFac,
        horFac,
        valFac,
        nitOfe,
        nitAdq,
        clTec,
        tipoAmb,
        valImp1 = 0,
        valImp2 = 0,
        valImp3 = 0,
        valTot
    } = params;

    const formatDianValue = (val: number): string => {
        const num = Number.isFinite(val) ? val : 0;
        return num.toFixed(2);
    };

    const codImp1 = '01'; // IVA
    const strValImp1 = formatDianValue(valImp1);

    const codImp2 = '04'; // INC
    const strValImp2 = formatDianValue(valImp2);

    const codImp3 = '03'; // ICA
    const strValImp3 = formatDianValue(valImp3);

    const calculatedTotal =
        valTot !== undefined ? valTot : valFac + valImp1 + valImp2 + valImp3;
    const strValTot = formatDianValue(calculatedTotal);
    const strValFac = formatDianValue(valFac);

    const cleanNumFac = (numFac || '').replace(/\s+/g, '');
    const cleanFecFac = (fecFac || '').replace(/\s+/g, '');
    const cleanHorFac = ensureColombiaOffset(horFac);
    const cleanNitOfe = (nitOfe || '').split('-')[0].replace(/[^0-9]/g, '');
    const cleanNitAdq = (nitAdq || '').replace(/\s+/g, '');
    const cleanClTec = (clTec || '').trim();

    return (
        cleanNumFac +
        cleanFecFac +
        cleanHorFac +
        strValFac +
        codImp1 +
        strValImp1 +
        codImp2 +
        strValImp2 +
        codImp3 +
        strValImp3 +
        strValTot +
        cleanNitOfe +
        cleanNitAdq +
        cleanClTec +
        tipoAmb
    );
};

/**
 * Calculates the final CUFE (Código Único de Facturación Electrónica) for UBL 2.1 invoices.
 */
export const calculateCUFE = async (
    params: CUFEParams
): Promise<{ rawString: string; cufeHex: string }> => {
    const rawString = buildCUFEConcatString(params);
    const cufeHex = await generateSHA384(rawString);
    return { rawString, cufeHex };
};

/**
 * Calculates DIAN SoftwareSecurityCode (required in <sts:DianExtensions><sts:SoftwareProvider>):
 * SoftwareSecurityCode = SHA-384(SoftwareID + PIN + NumFac)
 * Note: SoftwareID must be in canonical UUID 8-4-4-4-12 lowercase format.
 */
export const calculateSoftwareSecurityCode = async (
    softwareId: string,
    pin: string,
    numFac: string
): Promise<{
    normalizedSoftwareId: string;
    uuidValidation: DianUuidValidationResult;
    rawString: string;
    securityCodeHex: string;
}> => {
    const uuidValidation = validateDianUuid(softwareId);
    if (!uuidValidation.isValidCanonical) {
        throw new Error(
            `BLOQUEADO: SoftwareID inválido (${uuidValidation.diagnosis}). Se exige UUID canónico 8-4-4-4-12 (36 caracteres) para calcular SoftwareSecurityCode.`
        );
    }
    const cleanPin = (pin || '').replace(/\s+/g, '');
    const cleanNumFac = (numFac || '').replace(/\s+/g, '');
    if (!cleanPin) {
        throw new Error('BLOQUEADO: SoftwarePIN vacío. Ingresa el PIN oficial de DIAN en memoria para calcular SoftwareSecurityCode.');
    }
    if (!cleanNumFac) {
        throw new Error('BLOQUEADO: Número de documento (NumFac) vacío.');
    }
    const effectiveId = uuidValidation.normalizedUuid.toLowerCase();
    const rawString = `${effectiveId}${cleanPin}${cleanNumFac}`;
    const securityCodeHex = await generateSHA384(rawString);

    return {
        normalizedSoftwareId: effectiveId,
        uuidValidation,
        rawString,
        securityCodeHex
    };
};

/**
 * Audits CUFE inputs + Software Propio credentials and returns clear Spanish diagnostics
 * explaining why DIAN rejects a CUFE or Set de Pruebas transmission.
 */
export const diagnoseCufeAndCredentials = (input: {
    softwareId: string;
    pin: string;
    testSetId: string;
    clTec: string;
    tipoAmb: '1' | '2';
    numFac: string;
    fecFac: string;
    horFac: string;
    valFac: number;
    valImp1: number;
    valImp2: number;
    valImp3: number;
    valTot: number;
    nitOfe: string;
    docAdq: string;
    xmlDocAdq?: string;
}): DianDiagnosticIssue[] => {
    const issues: DianDiagnosticIssue[] = [];

    // 1. SoftwareID check
    const swVal = validateDianUuid(input.softwareId);
    if (swVal.isValidCanonical) {
        issues.push({
            id: 'diag-sw-id',
            field: 'SoftwareID',
            severity: 'ok',
            title: 'SoftwareID con formato UUID válido (8-4-4-4-12)',
            detail: `SoftwareID "${swVal.raw}" tiene 36 caracteres estándar. Recuerda: va en <sts:SoftwareID> y SoftwareSecurityCode, NO en el CUFE.`,
            fix: 'Ninguna acción requerida en estructura UUID.'
        });
    } else if (swVal.canAutoNormalize) {
        issues.push({
            id: 'diag-sw-id',
            field: 'SoftwareID',
            severity: 'warning',
            title: 'SoftwareID con guion mal ubicado (reparable automáticamente)',
            detail: `${swVal.diagnosis}`,
            fix: `Reemplazar por "${swVal.normalizedUuid}" sin el guion extra antes de f293c8.`
        });
    } else {
        issues.push({
            id: 'diag-sw-id',
            field: 'SoftwareID',
            severity: 'error',
            title: 'SoftwareID incompleto o corrupto (no cumple UUID 8-4-4-4-12)',
            detail: swVal.diagnosis,
            fix: 'Copia el SoftwareID completo (UUID 8-4-4-4-12 de 36 caracteres) desde DIAN Habilitación -> Participantes -> Facturador -> Software Propio.'
        });
    }

    // 2. PIN check
    const cleanPin = (input.pin || '').trim();
    if (!/^\d{5}$/.test(cleanPin)) {
        issues.push({
            id: 'diag-pin',
            field: 'PIN Software Propio',
            severity: 'error',
            title: 'PIN inválido (deben ser 5 dígitos numéricos)',
            detail: `Valor actual "${cleanPin}" no cumple con 5 dígitos numéricos.`,
            fix: 'Ingresa el PIN exacto de 5 dígitos configurado al asociar tu Software Propio en DIAN.'
        });
    } else {
        issues.push({
            id: 'diag-pin',
            field: 'PIN Software Propio',
            severity: 'ok',
            title: `PIN ${cleanPin} válido para SoftwareSecurityCode`,
            detail: 'El PIN se usa únicamente junto con SoftwareID + NumFac para firmar <sts:SoftwareSecurityCode>. Nunca reemplaza la Clave Técnica del CUFE.',
            fix: 'Confirmado para cálculo SHA-384 de SoftwareSecurityCode.'
        });
    }

    // 3. TestSetId check
    const tsVal = validateDianUuid(input.testSetId);
    if (input.tipoAmb === '2') {
        if (tsVal.isValidCanonical) {
            issues.push({
                id: 'diag-testset',
                field: 'TestSetId (Set de Pruebas)',
                severity: 'ok',
                title: 'TestSetId válido para SendTestSetAsync',
                detail: `UUID "${tsVal.raw}" listo para consumir el método SOAP SendTestSetAsync en vpfe-hab.dian.gov.co.`,
                fix: 'Válido para transmisión en Habilitación.'
            });
        } else {
            issues.push({
                id: 'diag-testset',
                field: 'TestSetId (Set de Pruebas)',
                severity: 'error',
                title: 'TestSetId incompleto o mal formado (causa fallo en Set de Pruebas)',
                detail: tsVal.diagnosis,
                fix: 'Abre DIAN Habilitación -> Modos de Operación / Configurar Set de Pruebas y copia el TestSetId completo de 36 caracteres.'
            });
        }
    }

    // 4. Clave Técnica vs PIN / ID confusion check
    const cleanClTec = (input.clTec || '').trim();
    if (!cleanClTec) {
        issues.push({
            id: 'diag-cltec',
            field: 'Clave Técnica (ClTec)',
            severity: 'error',
            title: 'Falta Clave Técnica (ClTec) para calcular el CUFE',
            detail: 'Sin la Clave Técnica del rango de numeración autorizado por la DIAN, es matemáticamente imposible generar un CUFE válido.',
            fix: 'En DIAN Facturando Electrónicamente -> Rangos de Numeración (o rango SETT en pruebas), copia la Clave Técnica hexadecimal.'
        });
    } else if (
        cleanClTec === cleanPin ||
        cleanClTec === input.softwareId.trim() ||
        cleanClTec === input.testSetId.trim()
    ) {
        issues.push({
            id: 'diag-cltec',
            field: 'Clave Técnica (ClTec)',
            severity: 'error',
            title: 'Error crítico: estás usando el PIN, SoftwareID o TestSetId como Clave Técnica',
            detail: 'La fórmula del CUFE NO lleva el PIN ni el TestSetId. Exige la Clave Técnica del Rango de Numeración.',
            fix: 'Consulta la Clave Técnica en el detalle del Rango de Numeración asignado en Habilitación/Producción DIAN.'
        });
    } else if (!/^[0-9a-fA-F]{64}$/.test(cleanClTec)) {
        issues.push({
            id: 'diag-cltec',
            field: 'Clave Técnica (ClTec)',
            severity: 'warning',
            title: `Clave Técnica de ejemplo o incompleta (${cleanClTec.length} caracteres en lugar de 64 hex)`,
            detail: 'Las Claves Técnicas reales emitidas por la DIAN tienen exactamente 64 caracteres hexadecimales (256 bits). El valor por defecto del proyecto (56 chars) es solo ilustrativo y no coincidirá con tu rango en DIAN.',
            fix: 'Pega aquí los 64 caracteres reales de tu Clave Técnica desde el portal DIAN (o consulta GetNumberingRange SOAP con tu SoftwareID).'
        });
    } else {
        issues.push({
            id: 'diag-cltec',
            field: 'Clave Técnica (ClTec)',
            severity: 'ok',
            title: 'Clave Técnica de 64 caracteres hex válida',
            detail: 'Longitud y formato hexadecimal conformes al Anexo Técnico DIAN.',
            fix: 'Correcto.'
        });
    }

    // 5. TipoAmb check
    if (input.tipoAmb === '1' && input.testSetId.trim().length > 0) {
        issues.push({
            id: 'diag-amb',
            field: 'TipoAmb (Ambiente)',
            severity: 'warning',
            title: 'Ambiente en Producción ("1") mientras tienes un TestSetId cargado',
            detail: 'Si envías a Set de Pruebas (vpfe-hab.dian.gov.co) con TipoAmb = "1" en lugar de "2", el CUFE será rechazado por la regla FAU04/FAU02.',
            fix: 'Cambia TipoAmb a "2" (Pruebas / Habilitación) y asegúrate de incluir <cbc:ProfileExecutionID>2</cbc:ProfileExecutionID>.'
        });
    } else {
        issues.push({
            id: 'diag-amb',
            field: 'TipoAmb (Ambiente)',
            severity: 'ok',
            title: `TipoAmb = "${input.tipoAmb}" (${input.tipoAmb === '2' ? 'Habilitación / Set de Pruebas' : 'Producción'})`,
            detail: `Sincronizado con <cbc:ProfileExecutionID>${input.tipoAmb}</cbc:ProfileExecutionID> al final de la cadena CUFE.`,
            fix: 'Correcto.'
        });
    }

    // 6. HorFac timezone check
    const rawHor = (input.horFac || '').trim();
    if (!/[+-]\d{2}:\d{2}$/.test(rawHor)) {
        issues.push({
            id: 'diag-hor',
            field: 'HorFac (Hora)',
            severity: 'error',
            title: 'HorFac sin zona horaria obligatoria -05:00',
            detail: `La hora "${rawHor}" no incluye el desplazamiento UTC Colombia (-05:00). El servidor añadirá "-05:00" en el cálculo, pero el XML debe llevarlo idéntico.`,
            fix: `Formatear exactamente como HH:MM:SS-05:00 (ej. ${ensureColombiaOffset(rawHor)}).`
        });
    }

    // 7. NIT Emisor sin DV check
    if (input.nitOfe.includes('-')) {
        issues.push({
            id: 'diag-nit',
            field: 'NitOfe (NIT Emisor)',
            severity: 'error',
            title: 'NitOfe contiene guion / Dígito de Verificación',
            detail: `El NIT "${input.nitOfe}" incluye DV o guiones. En el CUFE debe ir solo el número base sin DV (1042422227).`,
            fix: 'Usar "1042422227" (el DV "1" solo va en schemeID="1" del XML).'
        });
    }

    // 8. Arithmetic coherence ValTot = ValFac + Taxes
    const expectedTot = Number(
        (input.valFac + input.valImp1 + input.valImp2 + input.valImp3).toFixed(2)
    );
    if (Math.abs(expectedTot - input.valTot) > 0.01) {
        issues.push({
            id: 'diag-tot',
            field: 'ValTot vs Impuestos',
            severity: 'error',
            title: 'Descuadre entre ValFac + Impuestos y ValTot',
            detail: `ValFac (${input.valFac.toFixed(2)}) + Impuestos (${(input.valImp1 + input.valImp2 + input.valImp3).toFixed(2)}) = ${expectedTot.toFixed(2)}, pero ValTot = ${input.valTot.toFixed(2)}.`,
            fix: 'Asegura que ValTot = ValFac + ValImp1 (01 IVA) + ValImp2 (04 INC) + ValImp3 (03 ICA) con exactamente 2 decimales.'
        });
    }

    // 9. DocAdq consistency between XML and CUFE string
    if (
        input.xmlDocAdq &&
        input.xmlDocAdq.trim() !== input.docAdq.trim()
    ) {
        issues.push({
            id: 'diag-docadq',
            field: 'DocAdq (Adquiriente)',
            severity: 'warning',
            title: 'Diferencia entre ID del adquiriente en XML y DocAdq del CUFE',
            detail: `El XML reporta "${input.xmlDocAdq}" mientras la cadena usa "${input.docAdq}". Cualquier discrepancia dispara rechazo Regla FAU04.`,
            fix: 'Usa exactamente el mismo número de identificación sin DV ni espacios tanto en <cac:AccountingCustomerParty> como en DocAdq.'
        });
    }

    return issues;
};

/**
 * Concatenates fields for CUNE (Nómina Electrónica) per DIAN Resolution 000013/2021:
 * CUNE_Str = NumNE + FecNE + HorNE + ValDev + ValDed + ValTolNE + NitEmisor + DocEmp + SoftwarePIN + TipoAmb
 */
export const buildCUNEConcatString = (params: CUNEParams): string => {
    const {
        numNE,
        fecNE,
        horNE,
        valDev,
        valDed,
        nitEmisor,
        docEmp,
        softwarePin,
        clTec,
        tipoAmb,
        valTolNE
    } = params;

    const formatVal = (v: number) => v.toFixed(2);
    const calculatedTotal = valTolNE !== undefined ? valTolNE : valDev - valDed;

    const cleanNum = numNE.replace(/\s+/g, '');
    const cleanFec = fecNE.replace(/\s+/g, '');
    const cleanHor = ensureColombiaOffset(horNE);
    const cleanNit = nitEmisor.split('-')[0].replace(/[^0-9]/g, '');
    const cleanDoc = docEmp.split('-')[0].replace(/[^0-9]/g, '');
    const pinOrAlias = (softwarePin ?? clTec ?? '').trim();

    return (
        cleanNum +
        cleanFec +
        cleanHor +
        formatVal(valDev) +
        formatVal(valDed) +
        formatVal(calculatedTotal) +
        cleanNit +
        cleanDoc +
        pinOrAlias +
        tipoAmb
    );
};

export const calculateCUNE = async (
    params: CUNEParams
): Promise<{ rawString: string; cuneHex: string }> => {
    const rawString = buildCUNEConcatString(params);
    const cuneHex = await generateSHA384(rawString);
    return { rawString, cuneHex };
};

/**
 * Concatenates fields for CUDS (Documento Soporte Electrónico con no obligados) per DIAN:
 * CUDS_Str = NumDS + FecDS + HorDS + ValDS + CodImp1 + ValImp1 + ValTot + NitAdq + DocPro + ClTec + TipoAmb
 */
export const buildCUDSConcatString = (params: CUDSParams): string => {
    const {
        numDS,
        fecDS,
        horDS,
        valDS,
        nitAdq,
        docPro,
        clTec,
        tipoAmb,
        codImp1 = '01',
        valImp1 = 0,
        valTot
    } = params;

    const formatVal = (v: number) => v.toFixed(2);
    const calculatedTot = valTot !== undefined ? valTot : valDS + valImp1;

    const cleanNum = numDS.replace(/\s+/g, '');
    const cleanFec = fecDS.replace(/\s+/g, '');
    const cleanHor = ensureColombiaOffset(horDS);
    const cleanNit = nitAdq.split('-')[0].replace(/[^0-9]/g, '');
    const cleanDoc = docPro.split('-')[0].replace(/[^0-9]/g, '');

    return (
        cleanNum +
        cleanFec +
        cleanHor +
        formatVal(valDS) +
        codImp1 +
        formatVal(valImp1) +
        formatVal(calculatedTot) +
        cleanNit +
        cleanDoc +
        clTec +
        tipoAmb
    );
};

export const calculateCUDS = async (
    params: CUDSParams
): Promise<{ rawString: string; cudsHex: string }> => {
    const rawString = buildCUDSConcatString(params);
    const cudsHex = await generateSHA384(rawString);
    return { rawString, cudsHex };
};

// ---------------------------------------------------------------------------
// Pure FIPS 180-4 SHA-384 Fallback (used only if SubtleCrypto is unavailable)
// ---------------------------------------------------------------------------
const MASK64 = 0xffffffffffffffffn;

const rotr64 = (x: bigint, n: bigint): bigint =>
    ((x >> n) | (x << (64n - n))) & MASK64;

const SHA512_K: readonly bigint[] = [
    0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
    0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
    0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
    0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
    0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
    0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
    0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
    0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
    0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
    0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n
];

const computePureSha384Hex = (text: string): string => {
    const bytes = new TextEncoder().encode(text);
    const bitLen = BigInt(bytes.length) * 8n;

    // Pad message to multiple of 128 bytes (1024 bits)
    const zeroPadLen = (112 - ((bytes.length + 1) % 128) + 128) % 128;
    const padded = new Uint8Array(bytes.length + 1 + zeroPadLen + 16);
    padded.set(bytes, 0);
    padded[bytes.length] = 0x80;
    // Append 128-bit big-endian bit length (upper 64 bits 0, lower 64 bits bitLen)
    const dv = new DataView(padded.buffer);
    dv.setBigUint64(padded.length - 8, bitLen, false);

    // SHA-384 initial hash values (NIST FIPS 180-4 Section 5.3.4)
    const H: bigint[] = [
        0xcbbb9d5dc1059ed8n,
        0x629a292a367cd507n,
        0x9159015a3070dd17n,
        0x152fecd8f70e5939n,
        0x67332667ffc00b31n,
        0x8eb44a8768581511n,
        0xdb0c2e0d64f98fa7n,
        0x47b5481dbefa4fa4n
    ];

    const W = new Array<bigint>(80).fill(0n);

    for (let offset = 0; offset < padded.length; offset += 128) {
        for (let t = 0; t < 16; t++) {
            W[t] = dv.getBigUint64(offset + t * 8, false);
        }
        for (let t = 16; t < 80; t++) {
            const s0 = rotr64(W[t - 15], 1n) ^ rotr64(W[t - 15], 8n) ^ (W[t - 15] >> 7n);
            const s1 = rotr64(W[t - 2], 19n) ^ rotr64(W[t - 2], 61n) ^ (W[t - 2] >> 6n);
            W[t] = (W[t - 16] + s0 + W[t - 7] + s1) & MASK64;
        }

        let [a, b, c, d, e, f, g, h] = H;

        for (let t = 0; t < 80; t++) {
            const S1 = rotr64(e, 14n) ^ rotr64(e, 18n) ^ rotr64(e, 41n);
            const ch = (e & f) ^ (~e & g);
            const temp1 = (h + S1 + ch + SHA512_K[t] + W[t]) & MASK64;
            const S0 = rotr64(a, 28n) ^ rotr64(a, 34n) ^ rotr64(a, 39n);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) & MASK64;

            h = g;
            g = f;
            f = e;
            e = (d + temp1) & MASK64;
            d = c;
            c = b;
            b = a;
            a = (temp1 + temp2) & MASK64;
        }

        H[0] = (H[0] + a) & MASK64;
        H[1] = (H[1] + b) & MASK64;
        H[2] = (H[2] + c) & MASK64;
        H[3] = (H[3] + d) & MASK64;
        H[4] = (H[4] + e) & MASK64;
        H[5] = (H[5] + f) & MASK64;
        H[6] = (H[6] + g) & MASK64;
        H[7] = (H[7] + h) & MASK64;
    }

    // SHA-384 outputs first 6 64-bit words = 48 bytes = 96 hex chars
    return H.slice(0, 6)
        .map((w) => w.toString(16).padStart(16, '0'))
        .join('');
};
