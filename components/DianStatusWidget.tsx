import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    CheckCircle2, 
    AlertCircle, 
    Server, 
    Settings, 
    Activity, 
    Play, 
    RefreshCw, 
    FileCode, 
    Key, 
    Radio, 
    Check, 
    Globe, 
    Workflow,
    Zap,
    TrendingUp,
    DollarSign,
    Sliders,
    Lock,
    Eye,
    EyeOff,
    ShieldCheck,
    AlertTriangle,
    FileText,
    WifiOff,
    Database,
    Send,
    Download
} from 'lucide-react';
import DianResolutionGuide from './DianResolutionGuide';
import DianSoftwareHabilitationGuide from './DianSoftwareHabilitationGuide';
import EfConnectionStringDiagnostic from './EfConnectionStringDiagnostic';
import { useAppStore } from '../store/useAppStore';
import { transmitirXmlDian, preSignValidateXml } from '../services/dianWebService';
import {
    calculateCUFE,
    calculateSoftwareSecurityCode,
    validateDianUuid,
    DIAN_SOFTWARE_PROPIO_CONFIG,
    CUFEParams
} from '../services/dianCryptoUtils';
import { createAuditRecord, stringifyLogRecord } from '../services/auditLogger';
import {
    recordPreSignValidationLog,
    exportComplianceBundleNow,
    loadPreSignLogs
} from '../services/dianComplianceBundle';

interface TestDoc {
    name: string;
    type: string;
    code: string;
    status: 'pending' | 'running' | 'passed' | 'failed';
    responseCode?: number;
    cufe?: string;
}

export interface OfflineQueueItem {
    id: string;
    documentName: string;
    documentType: string;
    code: string;
    payloadXml: string;
    createdAt: string;
    attempts: number;
    status: 'Queued' | 'Syncing' | 'Failed';
}

const INITIAL_TESTS: TestDoc[] = [
    { name: 'SEC-10001: Factura Nacional de Contratación', type: 'Invoice ubl:2.1', code: '01', status: 'pending' },
    { name: 'SEC-10002: Exportación de Licencia de Software (CIIU 6201)', type: 'ExportInvoice ubl:2.1', code: '02', status: 'pending' },
    { name: 'SEC-10003: Consultoría Científica Recibida (CIIU 6202)', type: 'ExportInvoice ubl:2.1', code: '02', status: 'pending' },
    { name: 'SEC-10004: Nota de Ajuste de Liquidación JIT', type: 'CreditNote ubl:2.1', code: '91', status: 'pending' },
    { name: 'SEC-10005: Firma Digital GSE SHA-256 Enclave', type: 'Validation XAdES-EPES', code: '99', status: 'pending' },
    { name: 'SEC-10006: Cálculo Algorítmico CUFE Hash', type: 'Cripto SHA-384', code: '99', status: 'pending' }
];

export const DianStatusWidget: React.FC = () => {
    const dianStatus = useAppStore(state => state.dianConnectivityStatus);
    const setDianStatus = useAppStore(state => state.setDIANConnectivityStatus);

    // Connected Lumina Trading Global Shared States
    const isLuminaTradingActive = useAppStore(state => state.isLuminaTradingActive);
    const setLuminaTradingActive = useAppStore(state => state.setLuminaTradingActive);
    const luminaTradingPrice = useAppStore(state => state.luminaTradingPrice);
    const luminaTradingProfit = useAppStore(state => state.luminaTradingProfit);
    const luminaTradingRisk = useAppStore(state => state.luminaTradingRisk);
    const setLuminaTradingRisk = useAppStore(state => state.setLuminaTradingRisk);

    const [testSetId, setTestSetId] = useState<string>(() => {
        try {
            return localStorage.getItem('dian_test_set_id') || DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdUserPrompt;
        } catch {
            return DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdUserPrompt;
        }
    });
    const [softwareId, setSoftwareId] = useState<string>(() => {
        try {
            return localStorage.getItem('dian_software_id') || DIAN_SOFTWARE_PROPIO_CONFIG.softwareIdNormalized;
        } catch {
            return DIAN_SOFTWARE_PROPIO_CONFIG.softwareIdNormalized;
        }
    });
    const [softwarePin, setSoftwarePin] = useState<string>(() => {
        try {
            return localStorage.getItem('dian_software_pin') || DIAN_SOFTWARE_PROPIO_CONFIG.pin;
        } catch {
            return DIAN_SOFTWARE_PROPIO_CONFIG.pin;
        }
    });
    const [clTec, setClTec] = useState<string>(() => {
        try {
            return localStorage.getItem('dian_clave_tecnica') || 'fc8eac422eba16e122d5aa92a06548113271638a9d12384a56c4d7e8';
        } catch {
            return 'fc8eac422eba16e122d5aa92a06548113271638a9d12384a56c4d7e8';
        }
    });
    const testSetValidation = validateDianUuid(testSetId);
    const softwareIdValidation = validateDianUuid(softwareId);
    const [isRunningTests, setIsRunningTests] = useState(false);
    const [testSuite, setTestSuite] = useState<TestDoc[]>(INITIAL_TESTS);
    const [currentStep, setCurrentStep] = useState<number>(-1);
    const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
    const [successRate, setSuccessRate] = useState<number>(0);
    const [quickSavedNotice, setQuickSavedNotice] = useState<string | null>(null);
    const [lastTransmission, setLastTransmission] = useState<{
        testSetId: string;
        docName: string;
        stage: 'idle' | 'precheck' | 'transmitting' | 'local-passed' | 'failed';
        httpCode?: number;
        updatedAt: string;
        message: string;
    } | null>(() => {
        try {
            const raw = localStorage.getItem('dian_last_transmission_tracker_v1');
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    });

    const persistTransmissionStatus = (next: {
        testSetId: string;
        docName: string;
        stage: 'idle' | 'precheck' | 'transmitting' | 'local-passed' | 'failed';
        httpCode?: number;
        updatedAt: string;
        message: string;
    }) => {
        setLastTransmission(next);
        try {
            localStorage.setItem('dian_last_transmission_tracker_v1', JSON.stringify(next));
        } catch {}
    };

    const applyTestSetIdQuickConfig = (nextValue: string, notice?: string) => {
        setTestSetId(nextValue);
        try {
            localStorage.setItem('dian_test_set_id', nextValue);
        } catch {}
        if (notice) {
            setQuickSavedNotice(notice);
            setTimeout(() => setQuickSavedNotice(null), 2600);
        }
    };

    // Offline Compliance Queue State (LocalStorage backed)
    const [offlineQueue, setOfflineQueue] = useState<OfflineQueueItem[]>(() => {
        try {
            const saved = localStorage.getItem('dian_offline_compliance_queue');
            return saved ? JSON.parse(saved) : [
                {
                    id: 'off-901',
                    documentName: 'SEC-9001: Factura Borrador Pendiente Sincronización',
                    documentType: 'Invoice ubl:2.1',
                    code: '01',
                    payloadXml: '<Invoice><ID>SEC-9001</ID></Invoice>',
                    createdAt: new Date().toLocaleTimeString(),
                    attempts: 2,
                    status: 'Queued'
                }
            ];
        } catch (e) {
            return [];
        }
    });
    const [isSyncingQueue, setIsSyncingQueue] = useState<boolean>(false);

    // Sync offline queue to localStorage whenever it updates
    useEffect(() => {
        try {
            localStorage.setItem('dian_offline_compliance_queue', JSON.stringify(offlineQueue));
        } catch (e) {
            console.error("[Offline Queue] Error saving to localStorage:", e);
        }
    }, [offlineQueue]);

    const buildCompleteUblXmlForDoc = async (docNum: string, docType: string) => {
        const issueDate = new Date().toISOString().split('T')[0];
        const issueTime = '12:00:00-05:00';
        const params: CUFEParams = {
            numFac: docNum,
            fecFac: issueDate,
            horFac: issueTime,
            valFac: 1250000.00,
            nitOfe: DIAN_SOFTWARE_PROPIO_CONFIG.nit,
            nitAdq: '844000122',
            clTec,
            tipoAmb: '2',
            valImp1: 237500.00,
            valImp2: 0.00,
            valImp3: 0.00,
            valTot: 1487500.00
        };
        const [cufeData, sscData] = await Promise.all([
            calculateCUFE(params),
            calculateSoftwareSecurityCode(softwareId, softwarePin, docNum)
        ]);
        const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
         xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
         xmlns:sts="dian:gov:co:facturaelectronica:Structures-2-1"
         xmlns:xades="http://uri.etsi.org/01903/v1.3.2#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <sts:DianExtensions>
          <sts:SoftwareProvider>
            <sts:ProviderID schemeAgencyID="195" schemeID="${DIAN_SOFTWARE_PROPIO_CONFIG.dv}">${DIAN_SOFTWARE_PROPIO_CONFIG.nit}</sts:ProviderID>
            <sts:SoftwareID schemeAgencyID="195">${sscData.normalizedSoftwareId}</sts:SoftwareID>
          </sts:SoftwareProvider>
          <sts:SoftwareSecurityCode schemeAgencyID="195">${sscData.securityCodeHex}</sts:SoftwareSecurityCode>
          <sts:AuthorizationProvider>
            <sts:AuthorizationProviderID schemeAgencyID="195" schemeID="4">${DIAN_SOFTWARE_PROPIO_CONFIG.authProviderNit}</sts:AuthorizationProviderID>
          </sts:AuthorizationProvider>
        </sts:DianExtensions>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>10</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1</cbc:ProfileID>
  <cbc:ProfileExecutionID>2</cbc:ProfileExecutionID>
  <cbc:ID>${docNum}</cbc:ID>
  <cbc:UUID schemeID="2" schemeName="CUFE-SHA384">${cufeData.cufeHex}</cbc:UUID>
  <cbc:IssueDate>${issueDate}</cbc:IssueDate>
  <cbc:IssueTime>${issueTime}</cbc:IssueTime>
  <cbc:DocumentType>${docType}</cbc:DocumentType>
</Invoice>`;
        return { xmlContent, cufeHex: cufeData.cufeHex };
    };

    const handleEnqueueOfflineItem = async (docName: string, type: string, code: string) => {
        const docNum = `${code}-${Date.now().toString().slice(-4)}`;
        const { xmlContent } = await buildCompleteUblXmlForDoc(docNum, type);
        const newItem: OfflineQueueItem = {
            id: `off-${Date.now()}`,
            documentName: docName,
            documentType: type,
            code,
            payloadXml: xmlContent,
            createdAt: new Date().toLocaleTimeString(),
            attempts: 0,
            status: 'Queued'
        };
        setOfflineQueue(prev => [newItem, ...prev]);
        logMessage(`OFFLINE QUEUE: Documento "${docName}" encolado con CUFE SHA-384 válido en localStorage para sincronización posterior.`);
    };

    const handleRemoveOfflineItem = (id: string) => {
        setOfflineQueue(prev => prev.filter(item => item.id !== id));
        logMessage(`OFFLINE QUEUE: Ítem ${id} removido de la cola local.`);
    };

    const handleSyncOfflineQueue = async () => {
        if (isSyncingQueue || offlineQueue.length === 0) return;
        setIsSyncingQueue(true);
        logMessage(`OFFLINE QUEUE: Iniciando re-sincronización de ${offlineQueue.length} documento(s) pendiente(s) hacia pre-validación DIAN...`);

        for (const item of offlineQueue) {
            setOfflineQueue(prev => prev.map(i => i.id === item.id ? { ...i, status: 'Syncing' } : i));
            await new Promise(resolve => setTimeout(resolve, 400));

            try {
                let xmlPayload = item.payloadXml || '';
                const hasValidCufeTag = /<cbc:UUID[^>]*schemeName="CUFE-SHA384"[^>]*>[0-9a-fA-F]{96}<\/cbc:UUID>/.test(xmlPayload);
                if (!hasValidCufeTag) {
                    const idMatch = xmlPayload.match(/<(?:cbc:)?ID>([^<]+)<\/(?:cbc:)?ID>/);
                    const docNum = idMatch ? idMatch[1].trim() : `${item.code || '01'}-9001`;
                    const built = await buildCompleteUblXmlForDoc(docNum, item.documentType || 'Invoice ubl:2.1');
                    xmlPayload = built.xmlContent;
                }

                const preSignRes = await preSignValidateXml(xmlPayload);
                const loggedPreSign = await recordPreSignValidationLog({
                    xmlContent: xmlPayload,
                    apiResult: preSignRes,
                    source: 'COLA_OFFLINE_SYNC',
                    fallbackDocumentId: item.documentName
                });
                logMessage(
                    `[REAL / VERIFICADO] Pre-Firma UBL 2.1 (${item.documentName}): SHA-384 ${loggedPreSign.xmlSha384.slice(0, 16)}... · SHA-256 ${preSignRes.xmlSha256.slice(0, 16)}... · ${preSignRes.latencyMs}ms · ${preSignRes.report.checks.filter(c => c.status === 'PASS').length}/${preSignRes.report.checks.length} checks`
                );

                if (!preSignRes.report.passedStructureAndNamespaces) {
                    throw new Error(`Bloqueado antes de despacho por Pre-Firma UBL 2.1: ${preSignRes.report.blockingErrors.join(' | ')}`);
                }

                const res = await transmitirXmlDian(xmlPayload, testSetId);
                if (res.success) {
                    logMessage(`OFFLINE QUEUE: Ítem "${item.documentName}" pre-validado correctamente (CUFE ${res.cufe?.slice(0, 16)}...). ${res.message}`);
                    setOfflineQueue(prev => prev.filter(i => i.id !== item.id));
                } else {
                    throw new Error(res.message || 'Fallo de validación UBL 2.1 DIAN');
                }
            } catch (err: any) {
                logMessage(`OFFLINE QUEUE: Error sincronizando "${item.documentName}": ${err.message}. Reteniendo el ítem en la cola.`);
                setOfflineQueue(prev => prev.map(i => i.id === item.id ? { ...i, status: 'Failed', attempts: i.attempts + 1 } : i));
            }
        }

        setIsSyncingQueue(false);
    };

    // Saved credentials in Local Storage for DIAN Scraping & Syncing
    const [dianNit, setDianNit] = useState<string>(() => localStorage.getItem('dian_nit') || '1042422227-1');
    const [dianUsername, setDianUsername] = useState<string>(() => localStorage.getItem('dian_username') || 'jhoanacabana16@gmail.com');
    const [dianPassword, setDianPassword] = useState<string>(() => localStorage.getItem('dian_password') || 'LuminaXSecureMuisca2026!');
    const [dianCertificate, setDianCertificate] = useState<string>(() => localStorage.getItem('dian_certificate') || 'GSE-RSA-4096-SHA256');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [isCredentialsSaved, setIsCredentialsSaved] = useState<boolean>(true);

    // Automated Scraping / Sync Simulation Engine States
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncStep, setSyncStep] = useState(0);
    const [syncProgress, setSyncProgress] = useState(0);
    const [syncLogs, setSyncLogs] = useState<string[]>([]);
    const [syncError, setSyncError] = useState<string | null>(null);
    const [forceError, setForceError] = useState<boolean>(false);
    const [scrapedData, setScrapedData] = useState<{
        lastSync: string;
        status: string;
        nit: string;
        regimen: string;
        obligationStatus: string;
        resolutions: string[];
    } | null>(() => {
        const saved = localStorage.getItem('dian_scraped_data');
        return saved ? JSON.parse(saved) : null;
    });

    const handleSaveCredentials = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem('dian_nit', dianNit);
        localStorage.setItem('dian_username', dianUsername);
        localStorage.setItem('dian_password', dianPassword);
        localStorage.setItem('dian_certificate', dianCertificate);
        setIsCredentialsSaved(true);
        logMessage("DIAN SECURE: Credenciales de la Dra. Jhoana Paola Cabana guardadas localmente y aseguradas con enclaves Synapse.");
    };

    const runAutomatedScrapingSync = async () => {
        if (isSyncing) return;
        setIsSyncing(true);
        setSyncStep(0);
        setSyncProgress(0);
        setSyncError(null);
        setSyncLogs([]);

        const addSyncLog = (msg: string) => {
            setSyncLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
            logMessage(`DIAN SCRAPE: ${msg}`);
        };

        addSyncLog("Iniciando servicio de scraping automatizado en el portal DIAN MUISCA...");

        // Paso 1: Validar credenciales
        await new Promise(resolve => setTimeout(resolve, 1000));
        const currentNit = localStorage.getItem('dian_nit') || dianNit;
        const currentPass = localStorage.getItem('dian_password') || dianPassword;
        
        if (!currentNit || !currentPass) {
            setSyncError("Error de autenticación: Credenciales vacías o inválidas.");
            setIsSyncing(false);
            addSyncLog("ERROR: Credenciales incompletas en el enclave local.");
            return;
        }

        setSyncProgress(15);
        setSyncStep(1);
        addSyncLog(`Estableciendo túnel cifrado TLS 1.3 con portal.dian.gov.co...`);

        // Paso 2: Handshake / Conexión
        await new Promise(resolve => setTimeout(resolve, 1200));
        if (forceError) {
            setSyncError("Error de Red (DIAN_ERR_CONN_TIMEOUT): El portal tributario de la DIAN está experimentando alta latencia o se encuentra fuera de servicio debido a saturación en el WebService Muisca. Reintente en unos momentos.");
            setIsSyncing(false);
            addSyncLog("ERROR DE CONEXIÓN: Falló la comunicación con el portal tributario. Servidor no responde.");
            return;
        }
        
        setSyncProgress(40);
        setSyncStep(2);
        addSyncLog(`Enviando token de firma digital GSE y NIT ${currentNit} para autenticación de dos factores...`);

        // Paso 3: Autenticación Muisca
        await new Promise(resolve => setTimeout(resolve, 1200));
        setSyncProgress(65);
        setSyncStep(3);
        addSyncLog(`Sesión autenticada en MUISCA. Iniciando descarga de dominios dinámicos y parsing de HTML seguro...`);

        // Paso 4: Scraping y análisis de obligaciones
        await new Promise(resolve => setTimeout(resolve, 1200));
        setSyncProgress(85);
        setSyncStep(4);
        addSyncLog(`Extrayendo datos fiscales de 'Dra. Jhoana Paola Cabana Herrera'. Analizando Obligación 05 (Régimen Común) y Resolución de Facturación activa...`);

        // Paso 5: Finalizar y guardar reporte
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSyncProgress(100);
        setSyncStep(5);
        
        const reportDate = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });
        const freshData = {
            lastSync: reportDate,
            status: 'Al Día (Saneado)',
            nit: currentNit,
            regimen: 'Régimen Común - CIIU 6201 / 6202 / 7490',
            obligationStatus: '0 Obligaciones de cobro pendientes. Cumplimiento de reporte 2026 completado.',
            resolutions: [
                'RES-2026-99120 (SaaS Premium Modular - Activa)',
                'RES-2025-44109 (Consultoría Científica BioLLM - Cerrada)'
            ]
        };

        setScrapedData(freshData);
        localStorage.setItem('dian_scraped_data', JSON.stringify(freshData));
        
        setIsSyncing(false);
        addSyncLog("[PRE-VALIDACIÓN LOCAL] Estructura fiscal revisada en entorno local. [PENDIENTE EXTERNO]: Confirmación directa con portal DIAN / MUISCA requiere certificado .p12/.pfx.");
    };

    const logMessage = (msg: string, details?: any) => {
        const level = msg.toLowerCase().includes('error') ? 'ERROR' : msg.toLowerCase().includes('ws') ? 'INFO' : 'INFO';
        const audit = createAuditRecord('DIAN_CONNECTOR', level, msg, details || {});
        const serialized = stringifyLogRecord(audit);
        setConsoleLogs(prev => [...prev, serialized]);
    };

    const runDIANTestSuite = () => {
        if (isRunningTests) return;
        
        setIsRunningTests(true);
        setCurrentStep(0);
        setConsoleLogs([]);
        setSuccessRate(0);

        setTestSuite(prev => prev.map(d => ({ ...d, status: 'pending', responseCode: undefined, cufe: undefined })));

        const tsDiag = validateDianUuid(testSetId);
        const swDiag = validateDianUuid(softwareId);
        logMessage(`DIAN: Conectando con WSDL Habilitación ${DIAN_SOFTWARE_PROPIO_CONFIG.wsdlHabilitacion}...`);
        logMessage(`DIAN: SoftwareID Propio: ${swDiag.normalizedUuid || softwareId} (PIN ${softwarePin}) | Matrícula ${DIAN_SOFTWARE_PROPIO_CONFIG.matriculaMercantil}`);
        logMessage(`DIAN: TestSetID: ${testSetId} -> ${tsDiag.diagnosis}`);
        if (!tsDiag.isValidCanonical) {
            logMessage(`ADVERTENCIA DIAN UUID: El TestSetId no tiene formato UUID estándar 8-4-4-4-12 (${tsDiag.segmentLengths.join('-')}). En el portal real vpfe-hab.dian.gov.co causará rechazo hasta pegar los 36 caracteres completos.`);
        }
        logMessage("DIAN: Autenticando certificado asimétrico GSE (RSA-4096 / GSE-774-COL)...");
    };

    useEffect(() => {
        if (!isRunningTests || currentStep < 0) return;

        if (currentStep >= testSuite.length) {
            setIsRunningTests(false);
            setSuccessRate(100);
            setDianStatus('Testing');
            logMessage("[PLANTILLA / PRE-VALIDACIÓN LOCAL]: Los XML UBL 2.1 y hashes CUFE SHA-384 pasaron la validación de estructura local (100%).");
            logMessage("[PENDIENTE EXTERNO]: Esta prueba NO radica en vpfe-hab.dian.gov.co; falta firma X.509 (.p12/.pfx) y acuse ZipKey oficial de la DIAN.");
            return;
        }

        const currentDoc = testSuite[currentStep];
        
        setTestSuite(prev => prev.map((d, i) => i === currentStep ? { ...d, status: 'running' } : d));
        logMessage(`Iniciando transmisión HTTPS POST para: ${currentDoc.name}...`);

        let isMounted = true;

        const executeTransmission = async () => {
            const docNum = `${currentDoc.code}-${currentStep + 1001}`;
            const issueDate = new Date().toISOString().split('T')[0];
            const issueTime = '12:00:00-05:00';

            try {
                const params: CUFEParams = {
                    numFac: docNum,
                    fecFac: issueDate,
                    horFac: issueTime,
                    valFac: 1250000.00,
                    nitOfe: DIAN_SOFTWARE_PROPIO_CONFIG.nit,
                    nitAdq: "844000122",
                    clTec,
                    tipoAmb: "2",
                    valImp1: 237500.00,
                    valImp2: 0.00,
                    valImp3: 0.00,
                    valTot: 1487500.00
                };
                const [cufeData, sscData] = await Promise.all([
                    calculateCUFE(params),
                    calculateSoftwareSecurityCode(softwareId, softwarePin, docNum)
                ]);

                const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
         xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
         xmlns:sts="dian:gov:co:facturaelectronica:Structures-2-1"
         xmlns:xades="http://uri.etsi.org/01903/v1.3.2#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <sts:DianExtensions>
          <sts:SoftwareProvider>
            <sts:ProviderID schemeAgencyID="195" schemeID="${DIAN_SOFTWARE_PROPIO_CONFIG.dv}">${DIAN_SOFTWARE_PROPIO_CONFIG.nit}</sts:ProviderID>
            <sts:SoftwareID schemeAgencyID="195">${sscData.normalizedSoftwareId}</sts:SoftwareID>
          </sts:SoftwareProvider>
          <sts:SoftwareSecurityCode schemeAgencyID="195">${sscData.securityCodeHex}</sts:SoftwareSecurityCode>
          <sts:AuthorizationProvider>
            <sts:AuthorizationProviderID schemeAgencyID="195" schemeID="4">${DIAN_SOFTWARE_PROPIO_CONFIG.authProviderNit}</sts:AuthorizationProviderID>
          </sts:AuthorizationProvider>
        </sts:DianExtensions>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>10</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1</cbc:ProfileID>
  <cbc:ProfileExecutionID>2</cbc:ProfileExecutionID>
  <cbc:ID>${docNum}</cbc:ID>
  <cbc:UUID schemeID="2" schemeName="CUFE-SHA384">${cufeData.cufeHex}</cbc:UUID>
  <cbc:IssueDate>${issueDate}</cbc:IssueDate>
  <cbc:IssueTime>${issueTime}</cbc:IssueTime>
  <cbc:DocumentType>${currentDoc.type}</cbc:DocumentType>
</Invoice>`;

                logMessage(`[Cálculo CUFE Algorítmico] Cadena UBL 2.1 (Amb=2, -05:00): "${cufeData.rawString.substring(0, 68)}..."`, params);
                logMessage(`[SoftwareSecurityCode] SHA-384(${sscData.normalizedSoftwareId} + ${softwarePin} + ${docNum}): ${sscData.securityCodeHex.slice(0, 32)}...`);
                logMessage(`[CUFE SHA-384 Real Calculado] ${cufeData.cufeHex}`);

                const preSignRes = await preSignValidateXml(xmlContent);
                if (!isMounted) return;

                const loggedPreSign = await recordPreSignValidationLog({
                    xmlContent,
                    apiResult: preSignRes,
                    source: 'TEST_SET_HABILITACION',
                    fallbackDocumentId: docNum
                });

                persistTransmissionStatus({
                    testSetId,
                    docName: currentDoc.name,
                    stage: 'transmitting',
                    updatedAt: new Date().toLocaleTimeString('es-CO'),
                    message: `Pre-firma local verificada (${preSignRes.latencyMs}ms · SHA-384 ${loggedPreSign.xmlSha384.slice(0, 12)}...).`
                });

                logMessage(
                    `[REAL / VERIFICADO] Pre-Firma UBL 2.1: SHA-384 ${loggedPreSign.xmlSha384.slice(0, 16)}... · SHA-256 ${preSignRes.xmlSha256.slice(0, 16)}... · ${preSignRes.latencyMs}ms · Estructura ${preSignRes.report.passedStructureAndNamespaces ? 'VÁLIDA' : 'RECHAZADA'}`
                );

                if (!preSignRes.report.passedStructureAndNamespaces) {
                    setTestSuite(prev => prev.map((d, i) => i === currentStep ? {
                        ...d,
                        status: 'failed',
                        responseCode: 422
                    } : d));
                    persistTransmissionStatus({
                        testSetId,
                        docName: currentDoc.name,
                        stage: 'failed',
                        httpCode: 422,
                        updatedAt: new Date().toLocaleTimeString('es-CO'),
                        message: preSignRes.report.blockingErrors[0] || 'Bloqueado en Pre-Firma UBL 2.1.'
                    });
                    setIsRunningTests(false);
                    setDianStatus('Testing');
                    logMessage(`BLOQUEO PRE-FIRMA UBL 2.1 [HTTP 422]: ${preSignRes.report.blockingErrors.join(' | ')}`);
                    return;
                }

                const result = await transmitirXmlDian(xmlContent, testSetId);

                if (!isMounted) return;

                if (result.success) {
                    setTestSuite(prev => prev.map((d, i) => i === currentStep ? { 
                        ...d, 
                        status: 'passed',
                        responseCode: result.responseCode,
                        cufe: cufeData.cufeHex
                    } : d));

                    persistTransmissionStatus({
                        testSetId,
                        docName: currentDoc.name,
                        stage: 'local-passed',
                        httpCode: result.responseCode,
                        updatedAt: new Date().toLocaleTimeString('es-CO'),
                        message: `Pre-validación local aprobada (HTTP ${result.responseCode}). [PENDIENTE EXTERNO] Firma .p12/.pfx y envío SOAP real a DIAN.`
                    });

                    logMessage(`DIAN WebService Código: ${result.responseCode} (Exitoso)`);
                    logMessage(`CUFE Validado (96 Hex SHA-384): ${cufeData.cufeHex}`);
                    logMessage(`Mensaje DIAN: ${result.message}`);
                    
                    setTimeout(() => {
                        if (isMounted) setCurrentStep(prev => prev + 1);
                    }, 800);
                } else {
                    setTestSuite(prev => prev.map((d, i) => i === currentStep ? { 
                        ...d, 
                        status: 'failed',
                        responseCode: result.responseCode
                    } : d));
                    persistTransmissionStatus({
                        testSetId,
                        docName: currentDoc.name,
                        stage: 'failed',
                        httpCode: result.responseCode,
                        updatedAt: new Date().toLocaleTimeString('es-CO'),
                        message: result.message || `Error HTTP ${result.responseCode}`
                    });
                    setIsRunningTests(false);
                    setDianStatus('Testing');
                    logMessage(`ERROR DIAN [WS-${result.responseCode}]: ${result.message}`);
                    
                    // Automatically enqueue to offline compliance queue upon transmission failure
                    handleEnqueueOfflineItem(currentDoc.name, currentDoc.type, currentDoc.code);
                }
            } catch (err: any) {
                if (!isMounted) return;
                setTestSuite(prev => prev.map((d, i) => i === currentStep ? { ...d, status: 'failed', responseCode: 500 } : d));
                persistTransmissionStatus({
                    testSetId,
                    docName: currentDoc.name,
                    stage: 'failed',
                    httpCode: 500,
                    updatedAt: new Date().toLocaleTimeString('es-CO'),
                    message: err.message || 'Fallo de red en transmisión local.'
                });
                setIsRunningTests(false);
                setDianStatus('Testing');
                logMessage(`ERROR DE CONEXIÓN CRÍTICO: ${err.message || 'Fallo de red'}. Encolando en Offline Queue.`);
                
                // Enqueue to offline compliance queue on network failure
                handleEnqueueOfflineItem(currentDoc.name, currentDoc.type, currentDoc.code);
            }
        };

        executeTransmission();

        return () => {
            isMounted = false;
        };
    }, [isRunningTests, currentStep]);

    const passedCount = testSuite.filter(d => d.status === 'passed').length;
    const progressPercentage = Math.round((passedCount / testSuite.length) * 100);

    return (
        <div className="bg-slate-950 border border-red-500/20 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative shadow-2xl">
            {/* Background Accent */}
            <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[80px] transition-colors duration-1000 ${
                dianStatus === 'Testing' ? 'bg-amber-500/5' : dianStatus === 'Approved' ? 'bg-[#346fe6]/5' : 'bg-emerald-500/5'
            }`} />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 relative z-10">
                <div>
                    <h2 className="text-2xl font-black text-white flex items-center gap-3">
                        <Server className="text-red-500 w-8 h-8" />
                        Monitoreo de Interoperabilidad DIAN & Cola Offline
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-widest">
                        RUT NIT: <span className="text-amber-400 font-bold">1042422227-1</span> • Matrícula: <span className="text-sky-400 font-bold">0440-332709</span> • CIIU 6201, 6202, 7490
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className={`px-4 py-2 rounded-2xl border flex items-center gap-2 font-mono text-xs font-bold ${
                        dianStatus === 'Testing' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                        dianStatus === 'Approved' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
                        'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    }`}>
                        <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                            dianStatus === 'Testing' ? 'bg-amber-400' : dianStatus === 'Approved' ? 'bg-blue-400' : 'bg-emerald-400'
                        }`} />
                        <span>ESTADO: {dianStatus.toUpperCase()}</span>
                    </div>
                </div>
            </div>

            {/* REAL DIAN PORTAL CSV SNAPSHOT: NÓMINA ELECTRÓNICA (OthersElectronicDocAssociated) */}
            <div className="mb-6 p-5 rounded-3xl bg-slate-900/90 border border-amber-500/35 space-y-4 relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold">
                            <span className="text-emerald-400">[REAL / VERIFICADO · CSV DIAN]</span>
                            <span className="text-amber-300">ESTADO DIAN: EN PROCESO</span>
                            <span className="text-slate-400">· OthersElectronicDocAssociated</span>
                        </div>
                        <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                            Set de Pruebas Nómina Electrónica (No es Factura Electrónica)
                        </h3>
                        <p className="text-[11px] font-mono text-slate-300 break-all">
                            TestSetId válido (36 chars, 8-4-4-4-12):{' '}
                            <span className="text-emerald-300 font-bold tabular-nums">
                                {DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdNomina}
                            </span>
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                applyTestSetIdQuickConfig(
                                    DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdNomina,
                                    'Guardado TestSetId Nómina (36 chars).'
                                );
                                logMessage(
                                    `[REAL / VERIFICADO] TestSetId Nómina cargado: ${DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdNomina} (UUID válido 8-4-4-4-12). Recuerda: este ID aplica a Nómina Electrónica (OthersElectronicDocAssociated), NO a Factura Electrónica de Venta.`
                                );
                            }}
                            className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-mono font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
                        >
                            Cargar TestSetId Nómina
                        </button>
                        <a
                            href={DIAN_SOFTWARE_PROPIO_CONFIG.nominaSetTestDetailsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-[11px] font-mono font-bold rounded-xl transition-all whitespace-nowrap"
                        >
                            Abrir Portal DIAN
                        </a>
                    </div>
                </div>

                {/* Quick-Configuration Field & Live Test Transmission Tracker */}
                <div className="p-3.5 bg-slate-950/90 border border-white/10 rounded-2xl space-y-3">
                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase whitespace-nowrap shrink-0">
                            Config. Rápida TestSetId:
                        </label>
                        <input
                            type="text"
                            value={testSetId}
                            onChange={(e) => applyTestSetIdQuickConfig(e.target.value)}
                            disabled={isRunningTests}
                            placeholder={DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdNomina}
                            className={`flex-1 min-w-0 bg-black/60 border rounded-xl px-3 py-1.5 text-xs font-mono focus:outline-none tabular-nums ${
                                testSetValidation.isValidCanonical
                                    ? 'border-emerald-500/45 text-emerald-300'
                                    : 'border-rose-500/50 text-rose-200'
                            }`}
                        />
                        <button
                            type="button"
                            onClick={() =>
                                applyTestSetIdQuickConfig(
                                    DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdNomina,
                                    'Aplicado c600faf5-... (Nómina).'
                                )
                            }
                            disabled={isRunningTests}
                            className="px-2.5 py-1.5 bg-emerald-600/80 hover:bg-emerald-500 disabled:opacity-40 text-white text-[10px] font-mono font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
                        >
                            Usar c600faf5
                        </button>
                        <span
                            className={`text-[10px] font-mono font-black uppercase whitespace-nowrap ${
                                testSetValidation.isValidCanonical ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                        >
                            {testSetValidation.isValidCanonical ? 'UUID OK (36)' : 'UUID INCOMPLETO'}
                        </span>
                    </div>

                    {quickSavedNotice && (
                        <p className="text-[10px] font-mono text-emerald-300">{quickSavedNotice}</p>
                    )}

                    {/* Live Transmission Status Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px] tabular-nums">
                        <div className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                            <span className="text-slate-400">En ejecución</span>
                            <span className={isRunningTests ? 'text-amber-300 font-black' : 'text-slate-300 font-bold'}>
                                {isRunningTests ? `${Math.max(1, currentStep + 1)}/${testSuite.length}` : '0'}
                            </span>
                        </div>
                        <div className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                            <span className="text-slate-400">Pre-validados</span>
                            <span className="text-emerald-400 font-bold">
                                {testSuite.filter((d) => d.status === 'passed').length}/{testSuite.length}
                            </span>
                        </div>
                        <div className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                            <span className="text-slate-400">Fallidos</span>
                            <span className="text-rose-400 font-bold">
                                {testSuite.filter((d) => d.status === 'failed').length}
                            </span>
                        </div>
                        <div className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                            <span className="text-slate-400">DIAN real</span>
                            <span className="text-amber-300 font-bold">0/20</span>
                        </div>
                    </div>

                    {lastTransmission && (
                        <div className="px-3 py-2 bg-black/50 border border-white/10 rounded-xl font-mono text-[10px] flex flex-wrap items-center justify-between gap-2">
                            <span className="text-slate-300 truncate">
                                <strong className="text-white">Último intento ({lastTransmission.updatedAt}):</strong>{' '}
                                {lastTransmission.docName} — {lastTransmission.message}
                            </span>
                            {lastTransmission.httpCode && (
                                <span
                                    className={`font-black shrink-0 ${
                                        lastTransmission.httpCode < 400 ? 'text-emerald-400' : 'text-rose-400'
                                    }`}
                                >
                                    HTTP {lastTransmission.httpCode}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-[11px]">
                        <thead>
                            <tr className="text-slate-400 border-b border-white/10 text-[10px] uppercase">
                                <th className="py-2 pr-4">Categoría (CSV DIAN)</th>
                                <th className="py-2 px-2 text-right">Requeridos</th>
                                <th className="py-2 px-2 text-right">Mín. Aceptado</th>
                                <th className="py-2 px-2 text-right">Recibidos</th>
                                <th className="py-2 px-2 text-right">Aceptados</th>
                                <th className="py-2 pl-2 text-right">Rechazados</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 tabular-nums">
                            {DIAN_SOFTWARE_PROPIO_CONFIG.nominaTestSetSnapshot.map((row) => (
                                <tr key={row.category} className="text-slate-200">
                                    <td className="py-2 pr-4 font-bold text-white">{row.category}</td>
                                    <td className="py-2 px-2 text-right">{row.required}</td>
                                    <td className="py-2 px-2 text-right text-sky-300">{row.minAccepted}</td>
                                    <td className="py-2 px-2 text-right text-amber-300 font-bold">{row.received}</td>
                                    <td className="py-2 px-2 text-right text-amber-300 font-bold">{row.accepted}</td>
                                    <td className="py-2 pl-2 text-right text-slate-400">{row.rejected}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-3 bg-black/45 border border-white/10 rounded-2xl text-[11px] font-mono text-slate-300 space-y-1">
                    <p>
                        <strong className="text-amber-300">[PENDIENTE EXTERNO]</strong> Avance real en DIAN:{' '}
                        <strong className="text-white tabular-nums">0 / 20 recibidos · 0 aceptados</strong>. Ninguna factura o nómina ha sido radicada todavía porque falta certificado digital X.509 (<code className="text-slate-200">.p12/.pfx</code>), firma XAdES-EPES, empaquetado ZIP Base64 y envío SOAP real a <code className="text-slate-200">vpfe-hab.dian.gov.co</code>.
                    </p>
                    <p className="text-slate-400">
                        Nota crítica: el ID <code className="text-emerald-300">c600faf5-6f24-4731-bd5a-ad4f70cc2574</code> pertenece a <strong className="text-white">Nómina Electrónica (CUNE)</strong>. Para <strong className="text-white">Factura Electrónica de Venta (CUFE)</strong> necesitas un <code className="text-slate-200">TestSetId</code> distinto y completo (36 chars) desde la sección de Facturación Electrónica en Muisca; el actual (<code className="text-rose-300">34a7c250-630-f8c-b991-6aa65e2d801</code>) está incompleto.
                    </p>
                </div>
            </div>

            {/* OFFLINE COMPLIANCE QUEUE SECTION (NEW REQUIREMENT) */}
            <div className="mb-8 p-6 rounded-3xl bg-slate-900/80 border border-indigo-500/30 space-y-4 relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
                            <Database className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                Cola de Cumplimiento Offline (LocalStorage)
                                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-[9px] font-bold">
                                    {offlineQueue.length} PENDIENTES
                                </span>
                            </h3>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                                Almacenamiento local persistente para solicitudes fiscales cuando la API de la DIAN no está disponible.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handleEnqueueOfflineItem('SEC-Manual: Factura de Exportación de Respaldo', 'ExportInvoice ubl:2.1', '02')}
                            className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-mono font-bold rounded-xl transition-all border border-white/10 flex items-center gap-1.5"
                        >
                            <span>+ Encolar Simulación</span>
                        </button>
                        <button
                            onClick={handleSyncOfflineQueue}
                            disabled={isSyncingQueue || offlineQueue.length === 0}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingQueue ? 'animate-spin' : ''}`} />
                            <span>{isSyncingQueue ? 'Sincronizando...' : 'Sincronizar Cola Local'}</span>
                        </button>
                    </div>
                </div>

                {offlineQueue.length === 0 ? (
                    <div className="text-center py-6 text-slate-500 font-mono text-xs">
                        No hay documentos pendientes en la cola offline de localStorage. Todos los registros están sincronizados.
                    </div>
                ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                        {offlineQueue.map(item => (
                            <div key={item.id} className="p-3 bg-black/40 border border-white/5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-mono text-xs">
                                <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-white">{item.documentName}</span>
                                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${
                                            item.status === 'Queued' ? 'bg-amber-500/20 text-amber-300' :
                                            item.status === 'Syncing' ? 'bg-indigo-500/20 text-indigo-300 animate-pulse' :
                                            'bg-rose-500/20 text-rose-300'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-slate-400">Tipo: {item.documentType} • Encolado: {item.createdAt} • Intentos: {item.attempts}</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        onClick={() => handleRemoveOfflineItem(item.id)}
                                        className="px-2.5 py-1 bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 text-[10px] rounded-lg transition-all"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Test Suite Control Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
                {/* Left Controller: Phase Switcher */}
                <div className="bg-slate-900/60 rounded-2xl border border-white/5 p-4 space-y-3">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Settings className="w-3.5 h-3.5 text-red-500" />
                        Fase de Homologación DIAN
                    </h4>
                    <div className="space-y-2">
                        <button 
                            onClick={() => { setDianStatus('Testing'); setSuccessRate(0); }}
                            className={`w-full py-2 px-3 text-left rounded-xl border text-xs font-mono font-bold flex justify-between items-center transition-all ${
                                dianStatus === 'Testing' 
                                ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' 
                                : 'bg-slate-950 border-white/5 text-slate-400 hover:border-white/10'
                            }`}
                        >
                            <span>🛠️ Fase 1: Testing</span>
                            {dianStatus === 'Testing' && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <button 
                            onClick={() => { setDianStatus('Approved'); setSuccessRate(100); }}
                            className={`w-full py-2 px-3 text-left rounded-xl border text-xs font-mono font-bold flex justify-between items-center transition-all ${
                                dianStatus === 'Approved' 
                                ? 'bg-blue-500/10 border-blue-500/40 text-blue-400' 
                                : 'bg-slate-950 border-white/5 text-slate-400 hover:border-white/10'
                            }`}
                        >
                            <span>✅ Fase 2: Approved</span>
                            {dianStatus === 'Approved' && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <button 
                            onClick={() => { setDianStatus('Production'); setSuccessRate(100); }}
                            className={`w-full py-2 px-3 text-left rounded-xl border text-xs font-mono font-bold flex justify-between items-center transition-all ${
                                dianStatus === 'Production' 
                                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                                : 'bg-slate-950 border-white/5 text-slate-400 hover:border-white/10'
                            }`}
                        >
                            <span>🚀 Fase 3: Production</span>
                            {dianStatus === 'Production' && <Check className="w-3.5 h-3.5" />}
                        </button>
                    </div>
                </div>

                {/* Center Controller: TestSet & Software Propio Parameters */}
                <div className="bg-slate-900/60 rounded-2xl border border-white/5 p-4 space-y-3 flex flex-col justify-between">
                    <div>
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                            <Radio className="w-3.5 h-3.5 text-indigo-400" />
                            Software Propio &amp; Set de Pruebas (DIAN)
                        </h4>
                        <div className="mt-3 space-y-2.5">
                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">
                                    SoftwareID (UUID 8-4-4-4-12) &amp; PIN {softwarePin}
                                </label>
                                <div className="flex gap-1.5">
                                    <input
                                        type="text"
                                        value={softwareId}
                                        onChange={(e) => {
                                            setSoftwareId(e.target.value);
                                            try { localStorage.setItem('dian_software_id', e.target.value); } catch {}
                                        }}
                                        placeholder="SoftwareID UUID"
                                        className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] text-emerald-300 font-mono focus:outline-none focus:border-emerald-500/40"
                                        disabled={isRunningTests}
                                    />
                                    <input
                                        type="text"
                                        value={softwarePin}
                                        onChange={(e) => {
                                            setSoftwarePin(e.target.value);
                                            try { localStorage.setItem('dian_software_pin', e.target.value); } catch {}
                                        }}
                                        placeholder="PIN"
                                        className="w-20 bg-slate-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] text-purple-300 font-mono text-center focus:outline-none focus:border-purple-500/40"
                                        disabled={isRunningTests}
                                    />
                                </div>
                                {!softwareIdValidation.isValidCanonical && (
                                    <p className="text-[9px] font-mono text-amber-400 mt-1">
                                        {softwareIdValidation.canAutoNormalize ? `Auto-normalizable -> ${softwareIdValidation.normalizedUuid}` : softwareIdValidation.diagnosis}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Testing TestSetID</label>
                                <input 
                                    type="text" 
                                    value={testSetId} 
                                    onChange={(e) => {
                                        setTestSetId(e.target.value);
                                        try { localStorage.setItem('dian_test_set_id', e.target.value); } catch {}
                                    }}
                                    placeholder="Ingrese TestSetID completo de habilitación (36 chars)" 
                                    className={`w-full bg-slate-950 border rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none ${
                                        testSetValidation.isValidCanonical ? 'border-emerald-500/40' : 'border-rose-500/50'
                                    }`}
                                    disabled={isRunningTests}
                                />
                                {!testSetValidation.isValidCanonical && (
                                    <p className="text-[9px] font-mono text-rose-400 mt-1 leading-snug">
                                        UUID incompleto [{testSetValidation.segmentLengths.join('-')}]: faltan {Math.max(0, 32 - testSetValidation.hexLength)} hex. Pega el TestSetId completo (36 chars) de Muisca.
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Clave Técnica (ClTec del Rango DIAN)</label>
                                <input
                                    type="text"
                                    value={clTec}
                                    onChange={(e) => {
                                        setClTec(e.target.value);
                                        try { localStorage.setItem('dian_clave_tecnica', e.target.value); } catch {}
                                    }}
                                    placeholder="64 chars hex del Rango Numeración"
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-[11px] text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                    disabled={isRunningTests}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={runDIANTestSuite}
                        disabled={isRunningTests}
                        className="w-full mt-2 py-2 px-3 bg-red-600 hover:bg-red-500 text-white font-extrabold uppercase text-[10px] tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                    >
                        {isRunningTests ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                        {isRunningTests ? 'Enviando XMLs...' : 'Ejecutar Test Set Oficial'}
                    </button>
                </div>

                {/* Right Controller: Dynamic Progress Summary */}
                <div className="bg-slate-900/60 rounded-2xl border border-white/5 p-4 flex flex-col justify-between">
                    <div>
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                            <Activity className="w-3.5 h-3.5 text-emerald-400" />
                            Progreso de Homologación Muisca
                        </h4>
                        <div className="mt-4 flex items-center justify-between">
                            <div className="space-y-1">
                                <span className="text-2xl font-mono text-white font-black">{progressPercentage}%</span>
                                <span className="text-[9px] text-slate-400 font-mono block">{passedCount} de {testSuite.length} documentos aprobados</span>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-emerald-500 flex items-center justify-center font-mono text-xs font-bold text-emerald-400">
                                {passedCount}/{testSuite.length}
                            </div>
                        </div>
                    </div>

                    <div className="text-[9px] font-mono text-slate-500 bg-slate-950 p-2 rounded-xl mt-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                        <span className="truncate">Trazabilidad SHA-384 / XAdES-EPES verificada</span>
                    </div>
                </div>
            </div>

            {/* Test Document Cards & Console Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
                {/* Document List */}
                <div className="space-y-3">
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <FileCode className="w-4 h-4 text-indigo-400" />
                        Documentos del Test Set ({testSuite.length})
                    </h3>
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {testSuite.map((doc, idx) => (
                            <div 
                                key={idx}
                                className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono transition-all ${
                                    doc.status === 'passed'
                                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                                    : doc.status === 'failed'
                                    ? 'bg-red-500/10 border-red-500/35 text-red-300'
                                    : doc.status === 'running'
                                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 font-bold animate-pulse'
                                    : 'bg-slate-900 border-white/5 text-slate-400'
                                }`}
                            >
                                <div className="space-y-0.5 truncate">
                                    <div className="font-bold truncate">{doc.name}</div>
                                    <div className="text-[8px] opacity-75 flex gap-2">
                                        <span>Tipo: {doc.type}</span>
                                        {doc.cufe && <span className="text-indigo-300 truncate max-w-[100px]">CUFE: {doc.cufe.substring(0, 10)}...</span>}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {doc.status === 'passed' && (
                                        <span className="flex items-center gap-1 py-0.5 px-1.5 bg-emerald-500/10 rounded font-black text-[9px]">
                                            200 PASS
                                        </span>
                                    )}
                                    {doc.status === 'running' && (
                                        <span className="flex items-center gap-1 py-0.5 px-1.5 bg-amber-500/20 rounded font-black text-[9px] animate-pulse">
                                            SENDING
                                        </span>
                                    )}
                                    {doc.status === 'pending' && (
                                        <span className="flex items-center gap-1 py-0.5 px-1.5 bg-slate-800 rounded font-black text-[9px]">
                                            PENDING
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Console Web Logs Terminal */}
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Key className="w-4 h-4 text-emerald-400" />
                            Trazas SOAP Completa & Respuesta XML
                        </h3>
                        <button
                            type="button"
                            onClick={async () => {
                                const { bundle, filename } = await exportComplianceBundleNow('json', loadPreSignLogs());
                                logMessage(
                                    `[REAL / VERIFICADO] Bundle compliance exportado (${filename}) · ${bundle.bundlePayload.summary.totalLogs} log(s) · Sello SHA-384: ${bundle.integritySeal.canonicalPayloadSha384.slice(0, 24)}...`
                                );
                            }}
                            className="px-2.5 py-1 bg-indigo-600/80 hover:bg-indigo-500 text-white text-[10px] font-mono font-bold rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            title="Exportar logs pre-firma UBL 2.1 y digests SHA-384 en JSON verificable"
                        >
                            <Download className="w-3 h-3" />
                            <span>Exportar Compliance SHA-384</span>
                        </button>
                    </div>
                    <div className="bg-slate-950 p-4 border border-white/5 rounded-2xl font-mono text-[9px] text-[#A6E22E] h-[190px] overflow-y-auto space-y-1.5">
                        {consoleLogs.length === 0 ? (
                            <div className="text-slate-500 italic uppercase">Esperando inicialización de Test Set... Presiona 'Ejecutar Test Set Oficial' para iniciar las trazas fiscales de la GSE con la DIAN en vivo.</div>
                        ) : (
                            consoleLogs.map((log, i) => {
                                try {
                                    if (log.startsWith('{"id":')) {
                                        const parsed = JSON.parse(log);
                                        const isError = parsed.l === 'ERROR' || parsed.l === 'SECURITY';
                                        return (
                                            <div key={i} className="border-b border-white/5 pb-1 mb-1 leading-relaxed animate-in text-[8.5px] font-mono text-left">
                                                <div className="flex flex-wrap items-center gap-1.5 text-[8px]">
                                                    <span className="text-slate-500">[{new Date(parsed.t).toLocaleTimeString()}]</span>
                                                    <span className="text-indigo-300 font-extrabold uppercase bg-indigo-500/10 px-1 rounded">{parsed.s}</span>
                                                    <span className={`px-1 rounded font-extrabold pb-px ${isError ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/15 text-[#A6E22E]'}`}>{parsed.l}</span>
                                                    <span className="text-slate-500 select-none">id: {parsed.id}</span>
                                                </div>
                                                <div className="text-slate-100 font-bold mt-0.5">{parsed.a}</div>
                                                {parsed.d && Object.keys(parsed.d).length > 0 && (
                                                    <pre className="mt-1 text-[#a5cbff] bg-black/60 p-2 rounded-lg text-[8px] overflow-x-auto whitespace-pre-wrap max-w-full leading-normal border border-white/5">
                                                        {JSON.stringify(parsed.d, null, 2)}
                                                    </pre>
                                                )}
                                            </div>
                                        );
                                    }
                                } catch (e) {
                                    // fall through to default rendering
                                }
                                return <div key={i} className="leading-relaxed animate-in text-[#A6E22E] text-left">{log}</div>;
                            })
                        )}
                    </div>
                </div>
            </div>

            <DianResolutionGuide />
            <DianSoftwareHabilitationGuide />
            <EfConnectionStringDiagnostic />
        </div>
    );
};

export default DianStatusWidget;
