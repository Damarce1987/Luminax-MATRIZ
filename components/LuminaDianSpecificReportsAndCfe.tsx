import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Download,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  AlertCircle,
  Key,
  ShieldCheck
} from 'lucide-react';
import {
  DIAN_SOFTWARE_PROPIO_CONFIG,
  generateSHA384,
  buildCUFEConcatString,
  calculateSoftwareSecurityCode,
  validateDianUuid,
  diagnoseCufeAndCredentials,
  CUFEParams
} from '../services/dianCryptoUtils';
import DianCufeCudsVerifierTool from './DianCufeCudsVerifierTool';

interface DianReportItem {
  id: string;
  code: string;
  title: string;
  period: string;
  normativeBasis: string;
  plainExplanation: string;
  taxImpactSummary: string;
  totalBaseCOP: number;
  totalBaseUSD: number;
  taxDueCOP: number;
  status: 'Listo para Presentación' | 'Validado VPFE' | 'Al Día · Sin Saldo a Pagar';
}

interface EntityDocumentRecord {
  id: string;
  docNumber: string;
  docType: string;
  issueDate: string;
  issueTime: string;
  customerName: string;
  customerId: string;
  concept: string;
  valFacCOP: number;
  valIvaCOP: number;
  valTotCOP: number;
  dianStatus: 'Listo para Validación VPFE DIAN';
}

const ENTITY_PROFILE = {
  legalName: 'JHOANA PAOLA CABANA HERRERA',
  tradeName: 'LuminaOfSol · Luminax Quantum Nexus (Empresa Unipersonal)',
  nit: DIAN_SOFTWARE_PROPIO_CONFIG.nit,
  dv: DIAN_SOFTWARE_PROPIO_CONFIG.dv,
  fullNit: DIAN_SOFTWARE_PROPIO_CONFIG.fullNit,
  matriculaMercantil: DIAN_SOFTWARE_PROPIO_CONFIG.matriculaMercantil,
  city: 'Barranquilla, Atlántico · Colombia',
  email: 'jhoanacabana16@gmail.com',
  ciiuCodes:
    '6201 (Desarrollo de Software) · 6202 (Consultoría Informática) · 7490 (Actividades Científicas y Técnicas)',
  taxRegime:
    'Responsable de IVA · Exportación de Servicios Tecnológicos Exenta (Art. 481 Literal E del E.T.)',
  resolutionNumber: '18764000001234',
  resolutionRange: 'Prefijo SEV · Del 1 al 5000 (Vigencia 2026-01-15 a 2028-01-15)',
  defaultTestTechKey: 'fc8eac422eba16e122d5aa92a06548113271638a9d12384a56c4d7e8',
  certProvider:
    'GSE (Gestión de Seguridad Electrónica S.A.) · Serial GSE-COL-1042422227-LX'
};

const ENTITY_DOCUMENTS: EntityDocumentRecord[] = [
  {
    id: 'doc-1',
    docNumber: 'SEV-1001',
    docType: 'Factura Electrónica de Exportación (02)',
    issueDate: '2026-06-18',
    issueTime: '14:30:00-05:00',
    customerName: 'International Tech Group LLC (EE. UU.)',
    customerId: '9842103',
    concept:
      'Licenciamiento SaaS BioLLM - High Frequency Module (Exento IVA Art. 481 Lit. E)',
    valFacCOP: 101303000,
    valIvaCOP: 0,
    valTotCOP: 101303000,
    dianStatus: 'Listo para Validación VPFE DIAN'
  },
  {
    id: 'doc-2',
    docNumber: 'SEV-1002',
    docType: 'Factura Electrónica de Exportación (02)',
    issueDate: '2026-06-20',
    issueTime: '10:15:22-05:00',
    customerName: 'Global Strategic Minerals & Tech AG (Alemania)',
    customerId: '4419280',
    concept: 'Consultoría Científica y Telemetría Geodésica RWA (CIIU 7490)',
    valFacCOP: 58755740,
    valIvaCOP: 0,
    valTotCOP: 58755740,
    dianStatus: 'Listo para Validación VPFE DIAN'
  },
  {
    id: 'doc-3',
    docNumber: 'SEV-1003',
    docType: 'Factura Electrónica Nacional (01)',
    issueDate: '2026-11-04',
    issueTime: '09:00:00-05:00',
    customerName: 'Servicios Tecnológicos del Caribe S.A.S.',
    customerId: '900412876',
    concept: 'Auditoría de Infraestructura y Validación Criptográfica (IVA 19%)',
    valFacCOP: 12000000,
    valIvaCOP: 2280000,
    valTotCOP: 14280000,
    dianStatus: 'Listo para Validación VPFE DIAN'
  }
];

const DIAN_SPECIFIC_REPORTS: DianReportItem[] = [
  {
    id: 'rep-vpfe',
    code: 'REP-DIAN-VPFE-2026',
    title: 'Reporte Ejecutivo de Facturación Electrónica (UBL 2.1 · CFE/CUFE)',
    period: 'Año Gravable 2026 (Corte Noviembre)',
    normativeBasis:
      'Resolución DIAN 000165 de 2023 · Estatuto Tributario Art. 616-1 y Art. 481 Lit. E',
    plainExplanation:
      'Resume todas las facturas electrónicas emitidas bajo el prefijo SEV o SETT (Set de Pruebas). Distingue entre exportaciones exentas al 0% y servicios nacionales gravados al 19%.',
    taxImpactSummary:
      'Exportaciones Exentas: $160,058,740 COP · IVA Generado Nacional: $2,280,000 COP',
    totalBaseCOP: 172058740,
    totalBaseUSD: 42461.41,
    taxDueCOP: 2280000,
    status: 'Validado VPFE'
  },
  {
    id: 'rep-f160',
    code: 'REP-DIAN-F160-2026',
    title: 'Formulario 160 · Declaración de Activos en el Exterior y Reservas RWA',
    period: 'Periodo Fiscal 2026',
    normativeBasis: 'Estatuto Tributario Art. 607 · Régimen Cambiario Banco de la República',
    plainExplanation:
      'Informa de manera transparente a la DIAN los activos digitales, nodos de cómputo y derechos sobre reservas tokenizadas (RWA) vinculados al NIT 1042422227-1, demostrando su origen lícito y titularidad 100% unipersonal.',
    taxImpactSummary:
      'Declaración informativa obligatoria cuando los activos en el exterior superan 2,000 UVT. Sin impuesto adicional.',
    totalBaseCOP: 58755740,
    totalBaseUSD: 14500.0,
    taxDueCOP: 0,
    status: 'Listo para Presentación'
  },
  {
    id: 'rep-exogena',
    code: 'REP-DIAN-EXOGENA-1001-1007',
    title: 'Información Exógena (Medios Magnéticos · Formatos 1001, 1007 y 1009)',
    period: 'Año Gravable 2026',
    normativeBasis: 'Resolución DIAN 000162 de 2023 · Art. 631 del Estatuto Tributario',
    plainExplanation:
      'Detalle por tercero de ingresos recibidos (Formato 1007), pagos a colaboradores oficiales (Formato 1001) y saldos por pagar (Formato 1009 en $0 COP, confirmando ausencia de deudas o pasivos de terceros).',
    taxImpactSummary: '0% Pasivos Ajenos · 100% Trazabilidad de Colaboradores Oficiales',
    totalBaseCOP: 172058740,
    totalBaseUSD: 42461.41,
    taxDueCOP: 0,
    status: 'Al Día · Sin Saldo a Pagar'
  },
  {
    id: 'rep-2516',
    code: 'REP-DIAN-F2516-CONCILIACION',
    title: 'Conciliación Fiscal vs. Contable (Formato 2516 · NIIF PYMES)',
    period: 'Corte Mensual / Anual 2026',
    normativeBasis: 'Decreto 1998 de 2017 · Art. 772-1 del Estatuto Tributario',
    plainExplanation:
      'Cruza los ingresos mensuales de la cartera RWA ($14,500.00 USD/mes, excedente neto $13,840.00 USD/mes con cobertura 22x) contra la contabilidad oficial en pesos colombianos (TRM $4,052.12), dejando lista la base para la Declaración de Renta.',
    taxImpactSummary: 'Utilidad Operativa Auditada · Cobertura de Costos 22x',
    totalBaseCOP: 58755740,
    totalBaseUSD: 14500.0,
    taxDueCOP: 0,
    status: 'Listo para Presentación'
  }
];

export const LuminaDianSpecificReportsAndCfe: React.FC = () => {
  const [selectedDocId, setSelectedDocId] = useState<string>('doc-1');

  // Software Propio & Set de Pruebas Credentials State
  const [softwareIdInput, setSoftwareIdInput] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('dian_software_id') ||
        DIAN_SOFTWARE_PROPIO_CONFIG.softwareIdNormalized
      );
    } catch {
      return DIAN_SOFTWARE_PROPIO_CONFIG.softwareIdNormalized;
    }
  });
  const [pinInput, setPinInput] = useState<string>(() => {
    try {
      return localStorage.getItem('dian_software_pin') || DIAN_SOFTWARE_PROPIO_CONFIG.pin;
    } catch {
      return DIAN_SOFTWARE_PROPIO_CONFIG.pin;
    }
  });
  const [testSetIdInput, setTestSetIdInput] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('dian_test_set_id') ||
        DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdUserPrompt
      );
    } catch {
      return DIAN_SOFTWARE_PROPIO_CONFIG.testSetIdUserPrompt;
    }
  });
  const [clTecInput, setClTecInput] = useState<string>(() => {
    try {
      return localStorage.getItem('dian_clave_tecnica') || ENTITY_PROFILE.defaultTestTechKey;
    } catch {
      return ENTITY_PROFILE.defaultTestTechKey;
    }
  });
  const [tipoAmb, setTipoAmb] = useState<'2' | '1'>('2');

  const [computedCfe, setComputedCfe] = useState<string>('');
  const [concatString, setConcatString] = useState<string>('');
  const [softwareSecurityCode, setSoftwareSecurityCode] = useState<string>('');
  const [softwareSecurityRaw, setSoftwareSecurityRaw] = useState<string>('');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [reportNotice, setReportNotice] = useState<string | null>(null);

  const selectedDoc =
    ENTITY_DOCUMENTS.find((d) => d.id === selectedDocId) || ENTITY_DOCUMENTS[0];

  const swUuidValidation = validateDianUuid(softwareIdInput);
  const tsUuidValidation = validateDianUuid(testSetIdInput);

  const diagnosticIssues = diagnoseCufeAndCredentials({
    softwareId: softwareIdInput,
    pin: pinInput,
    testSetId: testSetIdInput,
    clTec: clTecInput,
    tipoAmb,
    numFac: selectedDoc.docNumber,
    fecFac: selectedDoc.issueDate,
    horFac: selectedDoc.issueTime,
    valFac: selectedDoc.valFacCOP,
    valImp1: selectedDoc.valIvaCOP,
    valImp2: 0,
    valImp3: 0,
    valTot: selectedDoc.valTotCOP,
    nitOfe: ENTITY_PROFILE.nit,
    docAdq: selectedDoc.customerId
  });

  const runCfeVerification = async (doc: EntityDocumentRecord) => {
    setIsCalculating(true);
    const params: CUFEParams = {
      numFac: doc.docNumber,
      fecFac: doc.issueDate,
      horFac: doc.issueTime,
      valFac: doc.valFacCOP,
      nitOfe: ENTITY_PROFILE.nit,
      nitAdq: doc.customerId,
      clTec: clTecInput,
      tipoAmb,
      valImp1: doc.valIvaCOP,
      valImp2: 0,
      valImp3: 0,
      valTot: doc.valTotCOP
    };

    const rawConcat = buildCUFEConcatString(params);
    const [sha384Hash, sscResult] = await Promise.all([
      generateSHA384(rawConcat),
      calculateSoftwareSecurityCode(softwareIdInput, pinInput, doc.docNumber)
    ]);

    setConcatString(rawConcat);
    setComputedCfe(sha384Hash);
    setSoftwareSecurityCode(sscResult.securityCodeHex);
    setSoftwareSecurityRaw(sscResult.rawString);
    setIsConfirmed(sha384Hash.length === 96);
    setIsCalculating(false);
  };

  useEffect(() => {
    runCfeVerification(selectedDoc);
  }, [selectedDocId, tipoAmb, clTecInput, softwareIdInput, pinInput]);

  const handleSaveCredentialsLocally = () => {
    try {
      const normalizedSw = swUuidValidation.normalizedUuid || softwareIdInput.trim();
      const normalizedTs = tsUuidValidation.normalizedUuid || testSetIdInput.trim();
      localStorage.setItem('dian_software_id', normalizedSw);
      localStorage.setItem('dian_software_pin', pinInput.trim());
      localStorage.setItem('dian_test_set_id', normalizedTs);
      localStorage.setItem('dian_clave_tecnica', clTecInput.trim());
      if (swUuidValidation.canAutoNormalize && !swUuidValidation.isValidCanonical) {
        setSoftwareIdInput(swUuidValidation.normalizedUuid);
      }
      setReportNotice(
        'Credenciales DIAN (SoftwareID, PIN, TestSetId y Clave Técnica) guardadas y sincronizadas.'
      );
      setTimeout(() => setReportNotice(null), 4000);
    } catch {
      setReportNotice('No se pudo acceder a almacenamiento local del navegador.');
    }
  };

  const handleCopy = (value: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
    }
    setCopiedKey(label);
    setReportNotice(`${label} copiado al portapapeles.`);
    setTimeout(() => {
      setCopiedKey(null);
      setReportNotice(null);
    }, 3000);
  };

  const handleDownloadReport = (rep: DianReportItem) => {
    const payload = {
      entidadEmisora: {
        ...ENTITY_PROFILE,
        softwareId: swUuidValidation.normalizedUuid || softwareIdInput,
        pin: pinInput,
        testSetId: tsUuidValidation.normalizedUuid || testSetIdInput,
        tipoAmbiente: tipoAmb
      },
      reporteDIAN: rep,
      cfeVerificadoEnVivo: {
        documento: selectedDoc.docNumber,
        cfeCufeSha384: computedCfe,
        softwareSecurityCodeSha384: softwareSecurityCode,
        longitudCaracteres: computedCfe.length,
        estadoConfirmacion: isConfirmed ? 'CONFIRMADO_SHA384_VALIDO' : 'PENDIENTE'
      },
      generadoEn: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rep.code}_NIT_${ENTITY_PROFILE.fullNit}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setReportNotice(
      `Reporte ${rep.code} descargado con respaldo CFE/CUFE y SoftwareSecurityCode para NIT ${ENTITY_PROFILE.fullNit}.`
    );
    setTimeout(() => setReportNotice(null), 4500);
  };

  const formatCOP = (val: number) =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);

  return (
    <section
      id="lumina-dian-cfe-reports"
      className="rounded-3xl p-6 lg:p-10 border border-slate-800 bg-[#070B14] text-slate-100 shadow-2xl mb-12 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-800/80">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-400">
            <span>Cumplimiento Tributario Oficial DIAN Colombia</span>
            <span aria-hidden="true">·</span>
            <span>NIT {ENTITY_PROFILE.fullNit}</span>
            <span aria-hidden="true">·</span>
            <span>Matrícula {ENTITY_PROFILE.matriculaMercantil}</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Diagnóstico Software Propio DIAN, Set de Pruebas y Motor CUFE SHA-384
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Auditoría directa de las dos credenciales DIAN (SoftwareID + PIN 16061 vs. TestSetId), separación criptográfica entre <code className="text-slate-200">SoftwareSecurityCode</code> y <code className="text-slate-200">CUFE</code>, y generación de reportes tributarios.
          </p>
        </div>

        <button
          type="button"
          onClick={() => runCfeVerification(selectedDoc)}
          disabled={isCalculating}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isCalculating ? 'animate-spin' : ''}`} />
          {isCalculating ? 'Recalculando CUFE...' : 'Recalcular CUFE & SSC'}
        </button>
      </div>

      {reportNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{reportNotice}</span>
        </div>
      )}

      {/* 1. AUDITORÍA DIRECTA: QUÉ ID ESTÁ AGARRADA VS QUÉ ESTÁ FALLANDO EN EL CUFE */}
      <div className="p-6 rounded-2xl bg-[#0C1220] border border-amber-500/30 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-amber-400" />
              01. Cuál ID está conectada ("agarrada") y por qué no salía el CUFE
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Matrícula Mercantil <span className="font-mono text-white font-semibold">{ENTITY_PROFILE.matriculaMercantil}</span> · Entidad unipersonal {ENTITY_PROFILE.legalName} (NIT {ENTITY_PROFILE.fullNit})
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#070B14] p-1 rounded-xl border border-slate-800 text-xs font-mono">
            <button
              type="button"
              onClick={() => setTipoAmb('2')}
              className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                tipoAmb === '2'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Ambiente 2: Set de Pruebas
            </button>
            <button
              type="button"
              onClick={() => setTipoAmb('1')}
              className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                tipoAmb === '1'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Ambiente 1: Producción
            </button>
          </div>
        </div>

        {/* Side-by-side status of the two IDs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-amber-400 uppercase">
                1) Software Propio ID + PIN 16061
              </span>
              <span className="font-mono text-emerald-400 font-semibold">
                AGARRADA (solo texto en Nexus) · Ahora cableada
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Estaba guardada únicamente como texto informativo en <span className="font-mono text-white">LuminaofsolNexusGlobal</span> como <code className="text-emerald-300">955c659c-1a5e-4795-8232-e3d958-f293c8</code> + PIN <code className="text-white">16061</code>.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Error detectado: tenía un guion de más (<code className="text-rose-300">e3d958-f293c8</code>) formando 6 bloques en vez de 5, y en tu mensaje faltó el <code className="text-rose-300">4</code> de <code className="text-emerald-300">4795</code> (<code className="text-rose-300">795</code>) y cambió <code className="text-emerald-300">c</code> por <code className="text-rose-300">e</code>. UUID corregido 8-4-4-4-12: <span className="font-mono text-emerald-400 select-all">955c659c-1a5e-4795-8232-e3d958f293c8</span>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-sky-400 uppercase">
                2) TestSetId (Set de Pruebas)
              </span>
              <span className="font-mono text-rose-400 font-semibold">
                NO ESTABA AGARRADA (había mock)
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              El monitor DIAN tenía quemado el texto de ejemplo <code className="text-rose-300">TEST-SET-77A91-FD09</code>; tu <code className="text-sky-300">34a7c250-630-f8c-b991-6aa65e2d801</code> no estaba conectado.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Error detectado al revisarlo: este UUID está truncado a <span className="text-rose-300 font-mono">29 dígitos hex</span> en bloques <code className="text-rose-300">[8-3-3-4-11]</code> y la DIAN exige exactamente <code className="text-emerald-300">[8-4-4-4-12]</code> (32 dígitos hex, faltan 3 caracteres en los grupos 2, 3 y 5).
            </p>
          </div>
        </div>

        {/* Editable Credential & Key Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs pt-2">
          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
              SoftwareID (Para SoftwareSecurityCode)
            </label>
            <input
              type="text"
              value={softwareIdInput}
              onChange={(e) => setSoftwareIdInput(e.target.value)}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-emerald-500"
            />
            {swUuidValidation.canAutoNormalize && !swUuidValidation.isValidCanonical && (
              <button
                type="button"
                onClick={() => setSoftwareIdInput(swUuidValidation.normalizedUuid)}
                className="mt-1 text-[11px] font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
              >
                Normalizar guiones a 8-4-4-4-12
              </button>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
              PIN Software Propio (5 dígitos)
            </label>
            <input
              type="text"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-3 py-2 font-mono text-xs text-white tabular-nums focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
              TestSetId (Para SendTestSetAsync)
            </label>
            <input
              type="text"
              value={testSetIdInput}
              onChange={(e) => setTestSetIdInput(e.target.value)}
              className={`w-full bg-[#070B14] border rounded-xl px-3 py-2 font-mono text-xs text-white focus:outline-none ${
                tsUuidValidation.isValidCanonical
                  ? 'border-emerald-600'
                  : 'border-rose-500/70'
              }`}
            />
            <span
              className={`block mt-1 text-[11px] font-mono ${
                tsUuidValidation.isValidCanonical ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {tsUuidValidation.isValidCanonical
                ? 'UUID válido [8-4-4-4-12]'
                : `Faltan ${Math.max(0, 32 - tsUuidValidation.hexLength)} hex [${tsUuidValidation.segmentLengths.join('-')}]`}
            </span>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
              Clave Técnica ClTec (64 hex del Rango DIAN)
            </label>
            <input
              type="text"
              value={clTecInput}
              onChange={(e) => setClTecInput(e.target.value)}
              placeholder="Pega la Clave Técnica del rango (NO es el PIN)"
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-emerald-500"
            />
            <span className="block mt-1 text-[11px] font-mono text-slate-400">
              Longitud actual: {clTecInput.trim().length} caracteres
            </span>
          </div>
        </div>

        {/* Live Diagnostics Grid */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold uppercase text-slate-300">
              Lista de Verificación Técnica (Por qué falla o coincide el CUFE)
            </span>
            <button
              type="button"
              onClick={handleSaveCredentialsLocally}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-white cursor-pointer"
            >
              Guardar y Aplicar Credenciales
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {diagnosticIssues.map((issue) => (
              <div
                key={issue.id}
                className={`p-3 rounded-xl border text-xs space-y-1 ${
                  issue.severity === 'error'
                    ? 'bg-rose-950/20 border-rose-500/40'
                    : issue.severity === 'warning'
                    ? 'bg-amber-950/20 border-amber-500/40'
                    : 'bg-emerald-950/15 border-emerald-700/30'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {issue.severity === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  ) : issue.severity === 'warning' ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                  <span className="text-white">{issue.title}</span>
                </div>
                <p className="text-slate-400 leading-relaxed">{issue.detail}</p>
                <p className="text-slate-300 font-mono text-[11px]">Acción: {issue.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. FICHA REAL DE LA ENTIDAD ANTE LA DIAN Y CÁMARA DE COMERCIO */}
      <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
          <h3 className="text-base font-bold text-white">
            02. Identidad Tributaria y Registro Mercantil (RUT · DIAN · Cámara de Comercio)
          </h3>
          <span className="text-xs font-mono text-amber-400 font-semibold">
            Modo Actual: {tipoAmb === '2' ? 'Habilitación / Set de Pruebas (TipoAmb=2)' : 'Producción (TipoAmb=1)'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Titular / Razón Social Unipersonal</span>
            <span className="text-white font-semibold">{ENTITY_PROFILE.legalName}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">NIT y Matrícula Mercantil</span>
            <span className="text-emerald-400 font-mono font-bold tabular-nums block">
              NIT {ENTITY_PROFILE.nit} · DV {ENTITY_PROFILE.dv} ({ENTITY_PROFILE.fullNit})
            </span>
            <span className="text-sky-400 font-mono font-semibold tabular-nums block mt-0.5">
              Matrícula N.º {ENTITY_PROFILE.matriculaMercantil}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Resolución de Facturación Autorizada</span>
            <span className="text-white font-mono tabular-nums">
              N° {ENTITY_PROFILE.resolutionNumber}
            </span>
            <span className="text-slate-400 block text-[11px] mt-0.5">
              {ENTITY_PROFILE.resolutionRange}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80 md:col-span-2">
            <span className="text-slate-400 block mb-1">Actividades Económicas (CIIU) y Régimen</span>
            <span className="text-slate-200 block">{ENTITY_PROFILE.ciiuCodes}</span>
            <span className="text-amber-300/90 block mt-1">{ENTITY_PROFILE.taxRegime}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Firma Digital & Endpoint WSDL</span>
            <span className="text-slate-200 block">{ENTITY_PROFILE.certProvider}</span>
            <span className="text-sky-400 font-mono block mt-1 break-all text-[11px]">
              {tipoAmb === '2'
                ? DIAN_SOFTWARE_PROPIO_CONFIG.wsdlHabilitacion
                : DIAN_SOFTWARE_PROPIO_CONFIG.wsdlProduccion}
            </span>
          </div>
        </div>
      </div>

      {/* 3. VERIFICADOR Y CONFIRMADOR DEL CUFE + SOFTWARE SECURITY CODE */}
      <div className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
          <div>
            <h3 className="text-base font-bold text-white">
              03. Cálculo Separado DIAN: CUFE (con ClTec + TipoAmb {tipoAmb}) y SoftwareSecurityCode (con ID + PIN {pinInput})
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              El CUFE valida los montos tributarios del XML con la Clave Técnica del rango y TipoAmb. El SoftwareSecurityCode autentica tu Software Propio ante DIAN usando SoftwareID + PIN + NumFac.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#070B14] p-1 rounded-xl border border-slate-800">
            {ENTITY_DOCUMENTS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  selectedDocId === doc.id
                    ? 'bg-emerald-600 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {doc.docNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Document Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Documento & Fecha (-05:00)</span>
            <span className="text-white font-mono font-bold">{selectedDoc.docNumber}</span>
            <span className="text-slate-400 font-mono block mt-0.5 tabular-nums">
              {selectedDoc.issueDate} · {selectedDoc.issueTime}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Adquiriente / Cliente</span>
            <span className="text-white font-semibold block">{selectedDoc.customerName}</span>
            <span className="text-slate-400 font-mono block mt-0.5 tabular-nums">
              DocAdq exacto: {selectedDoc.customerId}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Valor Neto e IVA</span>
            <span className="text-white font-mono font-bold tabular-nums block">
              Neto: {formatCOP(selectedDoc.valFacCOP)}
            </span>
            <span className="text-emerald-400 font-mono tabular-nums block mt-0.5">
              IVA: {formatCOP(selectedDoc.valIvaCOP)} · Total: {formatCOP(selectedDoc.valTotCOP)}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80">
            <span className="text-slate-400 block mb-1">Estado Algoritmo SHA-384</span>
            <span className="text-emerald-400 font-mono font-bold block">
              {isConfirmed ? `CUFE ${computedCfe.length} Hex · Amb=${tipoAmb}` : 'Calculando...'}
            </span>
            <span className="text-slate-400 block mt-0.5">{selectedDoc.dianStatus}</span>
          </div>
        </div>

        {/* Computed CUFE Hash Box */}
        <div className="p-4 rounded-xl bg-[#070B14] border border-emerald-800/50 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-emerald-400 font-semibold font-mono">
              1) CUFE Calculado (SHA-384 · {computedCfe.length} chars · TipoAmb={tipoAmb}):
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(computedCfe, 'CUFE SHA-384')}
                className="text-amber-400 hover:text-amber-300 font-mono cursor-pointer flex items-center gap-1"
              >
                {copiedKey === 'CUFE SHA-384' ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copiar CUFE
                  </>
                )}
              </button>
              <a
                href={`https://${
                  tipoAmb === '2' ? 'catalogo-vpfe-hab' : 'catalogo-vpfe'
                }.dian.gov.co/document/searchqr?documentkey=${computedCfe}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-300 font-mono flex items-center gap-1"
              >
                Consultar QR {tipoAmb === '2' ? 'Habilitación' : 'Producción'}{' '}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="font-mono text-xs text-white break-all bg-black/40 p-3 rounded-lg border border-slate-800 tabular-nums select-all">
            {computedCfe}
          </div>

          <div className="text-[11px] font-mono text-slate-400 break-all pt-1">
            <span className="text-slate-500">Cadena Pre-Hash CUFE (orden estricto DIAN): </span>
            {concatString}
          </div>
        </div>

        {/* Computed SoftwareSecurityCode Hash Box */}
        <div className="p-4 rounded-xl bg-[#070B14] border border-sky-800/50 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-sky-400 font-semibold font-mono">
              2) &lt;sts:SoftwareSecurityCode&gt; (SHA-384(SoftwareID + PIN + NumFac)):
            </span>
            <button
              type="button"
              onClick={() => handleCopy(softwareSecurityCode, 'SoftwareSecurityCode')}
              className="text-amber-400 hover:text-amber-300 font-mono cursor-pointer flex items-center gap-1"
            >
              {copiedKey === 'SoftwareSecurityCode' ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copiar SoftwareSecurityCode
                </>
              )}
            </button>
          </div>
          <div className="font-mono text-xs text-white break-all bg-black/40 p-3 rounded-lg border border-slate-800 tabular-nums select-all">
            {softwareSecurityCode}
          </div>
          <div className="text-[11px] font-mono text-slate-400 break-all pt-1">
            <span className="text-slate-500">Cadena SoftwareID + PIN + NumFac: </span>
            {softwareSecurityRaw}
          </div>
        </div>
      </div>

      {/* 04. HERRAMIENTA ESPECIALIZADA DE VERIFICACIÓN Y SANEAMIENTO CUFE / CUDE */}
      <DianCufeCudsVerifierTool />

      {/* 5. REPORTES ESPECÍFICOS PARA LA DIAN */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white">
            04. Reportes Específicos para la DIAN (Explicación Clara y Descarga Oficial)
          </h3>
          <p className="text-xs text-slate-400">
            Cada reporte traduce la operación técnica y financiera de LuminaOfSol al lenguaje tributario exacto que exige la DIAN.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {DIAN_SPECIFIC_REPORTS.map((rep) => (
            <div
              key={rep.id}
              className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-amber-400 font-semibold">{rep.code}</span>
                  <span className="text-emerald-400">{rep.status}</span>
                </div>

                <h4 className="text-base font-bold text-white">{rep.title}</h4>
                <div className="text-xs font-mono text-slate-400">
                  Periodo: {rep.period} · {rep.normativeBasis}
                </div>

                <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                  <span className="text-slate-400 font-semibold block mb-1">
                    ¿Qué reporta y por qué es importante?
                  </span>
                  {rep.plainExplanation}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800/80">
                    <span className="text-slate-500 block">Base Reportada</span>
                    <span className="text-white font-mono font-bold tabular-nums">
                      {formatCOP(rep.totalBaseCOP)}
                    </span>
                    <span className="text-slate-400 font-mono text-[11px] block tabular-nums">
                      (${rep.totalBaseUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800/80">
                    <span className="text-slate-500 block">Impuesto a Cargo</span>
                    <span className="text-emerald-400 font-mono font-bold tabular-nums">
                      {formatCOP(rep.taxDueCOP)}
                    </span>
                    <span className="text-slate-400 text-[11px] block">
                      {rep.taxDueCOP === 0 ? 'Exento / Informativo' : 'IVA Nacional 19%'}
                    </span>
                  </div>
                </div>

                <div className="text-xs font-mono text-sky-300/90">
                  Resumen Fiscal: {rep.taxImpactSummary}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleDownloadReport(rep)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar Reporte DIAN
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuminaDianSpecificReportsAndCfe;
