export interface DianTransmissionResult {
    success: boolean;
    status: 'Testing' | 'Approved' | 'Production';
    cufe?: string;
    message: string;
    responseCode: number;
    xmlResponse?: string;
}

/**
 * Transmite un archivo XML con estándar UBL 2.1 al WebService oficial/simulado de la DIAN.
 * @param xmlContent El contenido XML firmado correspondiente a la factura.
 * @param testSetId El identificador del Test Set entregado por la DIAN para pruebas de habilitación.
 */
export const transmitXMLToDIAN = async (
    xmlContent: string, 
    testSetId: string
): Promise<DianTransmissionResult> => {
    return transmitirXmlDian(xmlContent, testSetId);
};

/**
 * Función oficial de transmisión XML UBL 2.1 para la DIAN con manejo de estados.
 */
export const transmitirXmlDian = async (
    xmlContent: string,
    testSetId: string
): Promise<DianTransmissionResult> => {
    try {
        const response = await fetch('/api/dian/transmit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ xmlContent, testSetId }),
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            const serverMsg =
                data?.message ||
                `DIAN WebService retornó un estatus HTTP ${response.status}.`;
            console.warn(`[DIAN-WS] Validación HTTP ${response.status}: ${serverMsg}`);
            return {
                success: false,
                status: data?.status || 'Testing',
                cufe: data?.cufe,
                message: serverMsg,
                responseCode: response.status,
                xmlResponse: data?.xmlResponse
            };
        }

        return {
            success: !!data?.success,
            status: data?.status || 'Testing',
            cufe: data?.cufe,
            message: data?.message || 'Transmisión procesada con éxito.',
            responseCode: response.status,
            xmlResponse: data?.xmlResponse
        };
    } catch (error: any) {
        console.warn("[DIAN-WS] Fallo de red transmitiendo hacia DIAN:", error?.message || error);
        return {
            success: false,
            status: 'Testing',
            message: error?.message || 'Fallo de conexión o tiempo de espera excedido en el WebService de la DIAN.',
            responseCode: 500
        };
    }
};

export interface PreSignValidationApiResult {
    success: boolean;
    checkedAtUtc: string;
    latencyMs: number;
    xmlSha256: string;
    realityTag: 'REAL / VERIFICADO' | 'PLANTILLA / SIMULADO';
    canOfficiallySignNow: boolean;
    report: import('./ublPreSignValidator').UblPreSignReport;
    signingReadiness: {
        nodeForgeInstalled: boolean;
        xmlCryptoInstalled: boolean;
        p12CertLoadedInEnv: boolean;
        message: string;
    };
}

/**
 * Ejecuta en tiempo real la validación pre-firma de XML UBL 2.1 en el backend Node.js
 * (sintaxis XML, namespaces DIAN, DianExtensions, CUFE SHA-384 y hash SHA-256).
 */
export const preSignValidateXml = async (xmlContent: string): Promise<PreSignValidationApiResult> => {
    const response = await fetch('/api/dian/pre-sign-validate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ xmlContent }),
    });

    const data = await response.json().catch(() => null);
    if (!data || !data.report) {
        throw new Error(`El validador pre-firma retornó una respuesta inesperada (HTTP ${response.status}).`);
    }

    return data as PreSignValidationApiResult;
};
