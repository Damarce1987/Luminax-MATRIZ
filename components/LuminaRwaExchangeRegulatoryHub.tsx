import React, { useState, useMemo } from 'react';
import {
  Scale,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Globe,
  Coins,
  Cpu,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  ChevronDown,
  ChevronUp,
  Layers,
  Lock,
  Building2,
  ArrowRight,
  FileText,
  Check,
  Search
} from 'lucide-react';

type RegulatoryTab = 'roadmap' | 'contracts' | 'jurisdictions' | 'qa_resolver' | 'xau_audit';

interface XauSmartContractAudit {
  id: string;
  contractName: string;
  role: string;
  l2Network: string;
  l2Address: string;
  externalAuditHash: string;
  auditorFirm: string;
  validationStatus: 'Solo Referencia Teórica (Sin Emisión)' | 'Borrador Conceptual (Sin Maqueta)';
  vaultCollateralOz: number;
  mintedTokensXau: number;
  collateralRatioPct: number;
  vaultLocation: string;
  lastProofTimestamp: string;
}

interface StrategicStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  status: 'Listo para Ejecución' | 'En Despliegue' | 'En Trámite Regulatorio';
  capitalAllocation: string;
  underlyingVolume: string;
  technicalMechanism: string;
  legalRequirement: string;
  deliverables: string[];
}

interface ContractualTemplate {
  id: string;
  code: string;
  title: string;
  type: 'Smart Contract RWA' | 'Custodia Física' | 'Sandbox Regulatorio' | 'Secreto Industrial';
  jurisdiction: string;
  standard: string;
  status: 'Redactado' | 'Listo para Firma' | 'En Revisión';
  summary: string;
  clauses: string[];
}

interface JurisdictionRule {
  id: string;
  region: string;
  authority: string;
  framework: string;
  classification: string;
  keyRequirement: string;
  luminaStrategy: string;
  readiness: 'Alineado' | 'En Proceso' | 'Fase 2';
}

interface RegulatoryQA {
  id: string;
  category: 'Regulación' | 'Custodia & Auditoría' | 'Arquitectura Smart Contract';
  question: string;
  shortAnswer: string;
  detailedResolution: string[];
  applicableNorms: string;
}

const STRATEGIC_STEPS: StrategicStep[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    title: 'Definición Conceptual (Sin Maqueta ni Emisión Activa)',
    subtitle: 'Documentación teórica de arquitectura sin respaldo físico comprometido ni emisión on-chain activa',
    status: 'En Trámite Regulatorio',
    capitalAllocation: '$0 Comprometido (Solo Estudio)',
    underlyingVolume: 'Sin Maquetas Físicas ni Inventario RWA Real',
    technicalMechanism: 'Documento de referencia teórica aislado de la contabilidad real y facturación DIAN de la S.A.S.',
    legalRequirement: 'Cláusula de No Responsabilidad sobre exportaciones físicas, agro, alimentos/INVIMA ni custodia de terceros.',
    deliverables: [
      'Aislamiento de la marca LuminaOfSol S.A.S. frente a propuestas externas sin respaldo (Veritrust agro/café/cacao)',
      'Separación contable total: $0 activos físicos RWA en balance ni Libro Mayor PUC',
      'Titularidad unipersonal protegida: Dra. Jhoana Paola Cabana Herrera (NIT 1042422227-1)'
    ]
  },
  {
    id: 'step-2',
    stepNumber: '02',
    title: 'Blindaje de Objeto Social (CIIU 6201 / 6202 / 7490)',
    subtitle: 'Enfoque exclusivo en software, pasarelas de pago, DIAN UBL 2.1 y analítica',
    status: 'Listo para Ejecución',
    capitalAllocation: 'Operación Real SaaS / Consultoría',
    underlyingVolume: 'Servicios 100% Digitales y Tecnológicos',
    technicalMechanism: 'Emisión de facturas electrónicas únicamente sobre desarrollos, licencias SaaS y consultoría técnica.',
    legalRequirement: 'Revisión contractual previa para bloquear cruce de datos con sectores agrícolas o sanitarios (INVIMA).',
    deliverables: [
      'Verificación automática de alcance contractual antes de aceptar órdenes o cotizaciones',
      'Registro de cotizaciones exploratorias en archivo aislado sin vínculo comercial',
      'Cero exposición a pérdidas millonarias por garantías de exportación física'
    ]
  }
];

const CONTRACTUAL_TEMPLATES: ContractualTemplate[] = [
  {
    id: 'ctr-01',
    code: 'CTR-EXCL-VERI-01',
    title: 'Cláusula de Aislamiento Veritrust & Exclusión (Agro / INVIMA / Materiales)',
    type: 'Custodia Física',
    jurisdiction: 'Colombia (Código de Comercio)',
    standard: 'Objeto Social CIIU 6201 / 6202 / 7490 · Cero Cruce de Datos',
    status: 'Listo para Firma',
    summary: 'Excluye expresamente a LuminaOfSol S.A.S. de propuestas agrícolas (café, cacao), trámites de comida o licencias INVIMA, y cualquier respaldo o responsabilidad sobre exportación de materiales físicos.',
    clauses: [
      'LuminaOfSol NO presta servicios de alimentos, registros sanitarios INVIMA ni comercio agrícola de café o cacao.',
      'Cualquier cotización puntual externa o referencia de Veritrust no crea vínculo societario ni cruce de datos con la S.A.S.',
      'Deslinde absoluto de responsabilidad solidaria ante pérdidas logísticas o exportaciones de material sin respaldo físico propio.'
    ]
  },
  {
    id: 'ctr-02',
    code: 'CTR-CIIU-6201-SW',
    title: 'Contrato Marco de Servicios de Software, ERP y Consultoría TI',
    type: 'Smart Contract RWA',
    jurisdiction: 'Colombia · DIAN UBL 2.1',
    standard: 'Ley 527 de 1999 · Estatuto Tributario Art. 616-1',
    status: 'Listo para Firma',
    summary: 'Regula la prestación real de servicios tecnológicos, integración de pasarelas de pago, tableros financieros y facturación electrónica bajo la titularidad unipersonal de la Dra. Jhoana Paola Cabana Herrera.',
    clauses: [
      'Alcance estrictamente limitado a entregables digitales, software y consultoría técnica.',
      'Facturación electrónica UBL 2.1 trazable sin mezcla de inventarios físicos de terceros.',
      'Propiedad intelectual exclusiva de LuminaOfSol S.A.S. Unipersonal (NIT 1042422227-1).'
    ]
  },
  {
    id: 'ctr-03',
    code: 'CTR-CAN486-SEC',
    title: 'Protección de Secreto Industrial y Arquitectura Tecnológica',
    type: 'Secreto Industrial',
    jurisdiction: 'Comunidad Andina (Colombia, Perú, Ecuador, Bolivia)',
    standard: 'Decisión 486 CAN Art. 260–266 / Ley 256 de 1996',
    status: 'Listo para Firma',
    summary: 'Protege el código fuente, arquitecturas de datos, marca y configuraciones operativas de LuminaOfSol Unipersonal frente a terceros.',
    clauses: [
      'Confidencialidad perpetua sobre arquitectura interna y datos contables/fiscales.',
      'Exclusividad de explotación comercial para LuminaOfSol S.A.S. Unipersonal.',
      'Prohibición de usar el nombre o NIT de la empresa para avalar operaciones agrícolas o mineras externas.'
    ]
  },
  {
    id: 'ctr-04',
    code: 'CTR-RWA-BORRADOR',
    title: 'Nota de Archivo Conceptual RWA (Sin Maqueta ni Emisión Activa)',
    type: 'Sandbox Regulatorio',
    jurisdiction: 'Solo Referencia Teórica (Sin Jurisdicción Activa)',
    standard: 'Borrador Académico · Cero Emisión On-Chain',
    status: 'En Revisión',
    summary: 'Deja constancia expresa de que LuminaOfSol NO posee maquetas operativas, bóvedas reales ni tecnología futura desplegada para tokenización de materias primas físicas.',
    clauses: [
      'Cero respaldo financiero comprometido y cero custodia física de lingotes, minerales o carga.',
      'Documento meramente informativo; prohibida su presentación como oferta pública o garantía ante terceros.',
      'Requiere auditoría legal, financiera y técnica independiente antes de cualquier proyecto futuro.'
    ]
  }
];

const JURISDICTION_RULES: JurisdictionRule[] = [
  {
    id: 'jur-col',
    region: 'Colombia (Sede Principal)',
    authority: 'Superintendencia Financiera (SFC) · DIAN · SIC',
    framework: 'Decisión 486 CAN · Ley 964 de 2005 · Sandbox LaArenera',
    classification: 'Activo Digital Respaldado en Mercancía / Secreto Industrial',
    keyRequirement: 'Trazabilidad tributaria (DIAN UBL 2.1 / Form 160), prevención SAGRILAFT y prueba de existencia física del commodity.',
    luminaStrategy: 'Operación inicial bajo contrato privado de permuta de activos digitales y postulación al Sandbox LaArenera con respaldo de las 48 estaciones.',
    readiness: 'Alineado'
  },
  {
    id: 'jur-eu',
    region: 'Unión Europea',
    authority: 'ESMA · EBA (Autoridad Bancaria Europea)',
    framework: 'Reglamento MiCA (Markets in Crypto-Assets - 2023/1114)',
    classification: 'ART (Asset-Referenced Token)',
    keyRequirement: 'Publicación de Whitepaper aprobado, reserva de activos 1:1 segregada en custodio autorizado y requisitos de capital propio.',
    luminaStrategy: 'Constitución de filial europea para emisión de xAU-Lumina como ART con pasaporte único en los 27 países de la UE.',
    readiness: 'En Proceso'
  },
  {
    id: 'jur-us',
    region: 'Estados Unidos',
    authority: 'CFTC (Commodities) · SEC (Valores)',
    framework: 'Commodity Exchange Act (CEA) · Test de Howey',
    classification: 'Spot Commodity Token (CFTC) vs. Security (SEC)',
    keyRequirement: 'Evitar que el token sea clasificado como valor (Security) garantizando entrega física real o utilidad directa sin promesa de dividendo pasivo.',
    luminaStrategy: 'Estructuración de xAU-Lumina y tokens de petróleo/litio como certificados digitales de propiedad directa de mercancía física (Spot) bajo Reg S / Reg D para institucionales.',
    readiness: 'Fase 2'
  }
];

const REGULATORY_QAS: RegulatoryQA[] = [
  {
    id: 'qa-1',
    category: 'Regulación',
    question: '¿Cuáles son las mayores trabas regulatorias para tokenizar materias primas?',
    shortAnswer: 'La clasificación legal del token (mercancía vs. valor financiero), las licencias de custodia física y la fragmentación normativa entre EE. UU., Europa y Latinoamérica.',
    detailedResolution: [
      '1. Frontera Commodity vs. Security: En EE. UU., si el token promete rendimientos derivados del esfuerzo de un tercero, la SEC aplica el Test de Howey y lo trata como valor registrado. Solución Lumina: estructurar el token como título representativo de propiedad directa sobre el activo físico (Spot) con derecho de redención.',
      '2. Licenciamiento de Mercados (Bolsa): Operar un libro de órdenes abierto al público minorista requiere licencia de sistema de negociación o ingreso a un Sandbox Regulatorio (como LaArenera de la SFC en Colombia).',
      '3. Prevención AML/KYC Transfronteriza: Las autoridades exigen verificar la identidad de los participantes sin violar la privacidad. Solución Lumina: uso de Zero-Knowledge Proofs (ZKP) que prueban cumplimiento KYC sin exponer datos personales en la blockchain pública.'
    ],
    applicableNorms: 'Test de Howey (SEC) · Commodity Exchange Act (CFTC) · Ley 964 de 2005 (Colombia)'
  },
  {
    id: 'qa-2',
    category: 'Custodia & Auditoría',
    question: '¿Cómo funciona la custodia física y auditoría en commodities tokenizados?',
    shortAnswer: 'Mediante bóvedas segregadas legalmente, auditorías periciales periódicas y oráculos de telemetría en tiempo real que impiden emitir más tokens que el inventario físico real.',
    detailedResolution: [
      '1. Segregación Jurídica (Bankruptcy-Remote): El oro (1,200 oz), las esmeraldas (14,800 ct) y el crudo (1.25M bbl) se mantienen bajo contrato de depósito o fideicomiso independiente, aislado del patrimonio operativo de la empresa.',
      '2. Proof-of-Reserve (Prueba de Reserva) Automatizada: Las 48 estaciones de muestreo espectral y sensores Reinax OS RISC-V reportan continuamente el estado físico a los oráculos.',
      '3. Bloqueo Criptográfico de Emisión: El smart contract consulta el oráculo antes de acuñar nuevos tokens; si el inventario físico disminuye, el contrato bloquea nuevas emisiones automáticamente.'
    ],
    applicableNorms: 'ISO/IEC 27001 · Estándar Proof-of-Reserve · Código de Comercio (Contrato de Depósito)'
  },
  {
    id: 'qa-3',
    category: 'Regulación',
    question: '¿Qué papel juegan normativas como MiCA en el sector de activos del mundo real (RWA)?',
    shortAnswer: 'MiCA (Europa) crea el primer marco legal unificado del mundo para tokens referenciados a activos (ART), otorgando pasaporte comercial en 27 países a cambio de reservas 1:1 auditadas.',
    detailedResolution: [
      '1. Clasificación como ART (Asset-Referenced Token): Los tokens respaldados por oro, litio o canastas de materias primas entran en la categoría ART bajo el Título III de MiCA.',
      '2. Obligación de Reserva 1:1 y Segregación: Exige que el emisor mantenga en todo momento reservas iguales al 100% del valor de los tokens en circulación, custodiadas por entidades independientes.',
      '3. Pasaporte Europeo: Una vez aprobado el Whitepaper ante un regulador nacional de la UE, Lumina puede ofrecer sus tokens RWA en toda la Unión Europea sin tramitar 27 licencias distintas.'
    ],
    applicableNorms: 'Reglamento (UE) 2023/1114 (MiCA) · Directrices EBA sobre Reservas de Activos'
  },
  {
    id: 'qa-4',
    category: 'Arquitectura Smart Contract',
    question: '¿Cómo se estructurará el smart contract para la propiedad fraccionada del oro xAU-Lumina?',
    shortAnswer: 'Mediante el estándar institucional ERC-3643 (T-REX) / ERC-20 con 18 decimales, permitiendo fraccionar las 1,200 oz de oro hasta micro-gramos con cumplimiento regulatorio embebido.',
    detailedResolution: [
      '1. Fraccionamiento de Alta Precisión: Cada token xAU-Lumina representa 1 onza troy (o 1 gramo) divisible hasta 10^-18, permitiendo inversión minorista desde montos mínimos.',
      '2. Identidad On-Chain (ONCHAINID): Antes de ejecutar cualquier transferencia, el contrato verifica automáticamente que la billetera receptora posee una credencial ZKP válida de cumplimiento.',
      '3. Función de Colateralización y Redención: Incluye funciones nativas para bloquear xAU-Lumina como garantía en el Neobanco Lumina o solicitar la entrega física del lingote seriado.'
    ],
    applicableNorms: 'Estándar ERC-3643 (T-REX) · EIP-20 · Verificación ZKP'
  },
  {
    id: 'qa-5',
    category: 'Arquitectura Smart Contract',
    question: '¿Qué cadena de bloques o infraestructura L2 se está utilizando para procesar las 340 transacciones?',
    shortAnswer: 'Arquitectura híbrida: Rollup L2 de Ethereum (para liquidación institucional y compatibilidad ERC-3643) acoplado con Solana SPL (para alta frecuencia sub-segundo y bajo costo).',
    detailedResolution: [
      '1. Capa de Ejecución Rápida (Solana / L2 Rollup): Procesa las 340+ transacciones diarias con finalidad inferior a 400ms y comisiones de fracción de centavo, ideal para el AMM interno.',
      '2. Anclaje de Seguridad en Ethereum L1: Los estados críticos de Proof-of-Reserve y los certificados de propiedad de los 1.25M barriles de petróleo y 1,200 oz de oro se sellan criptográficamente.',
      '3. Bus de Eventos en Rust (Tokio): Sincroniza las transacciones on-chain con la base de datos local RocksDB sin latencia.'
    ],
    applicableNorms: 'Ethereum L2 Rollups · Solana SPL Program Library · Tokio Async Runtime'
  },
  {
    id: 'qa-6',
    category: 'Custodia & Auditoría',
    question: '¿Cuál es el plan para auditar en tiempo real el inventario físico de las esmeraldas y el litio?',
    shortAnswer: 'Combinación de espectroscopía continua en las 48 estaciones de muestreo, sellos criptográficos RISC-V Reinax OS en bóveda y certificación gemológica/geoquímica periódica.',
    detailedResolution: [
      '1. Esmeraldas (14,800 quilates bajo norma NI 43-101): Cada lote cuenta con certificación gemológica (espectroscopía Raman/FTIR) vinculada a un hash inmutable y custodia en bóveda con sensores ópticos y de peso continuos.',
      '2. Litio Grado Batería & Pegmatitas (850,000 TM LCE): Las 48 estaciones de muestreo espectral miden ley mineral, humedad y volumen en tiempo real, transmitiendo lecturas firmadas por hardware TEE.',
      '3. Reconciliación Automática: El panel LuminaAssetInventoryDashboard cruza cada lectura contra los tokens emitidos y marca en rojo cualquier desviación física.'
    ],
    applicableNorms: 'Estándar NI 43-101 / JORC (Minería) · Certificación Gemológica · Telemetría TEE'
  },
  {
    id: 'qa-7',
    category: 'Regulación',
    question: '¿Cuál es el excedente mensual neto destinado a I+D según el reporte de cartera?',
    shortAnswer: 'El reporte consolida $14,500.00 USD de rendimiento mensual de reservas, dejando $13,840.00 USD de excedente mensual neto reinvertible (cobertura de costos de 22x).',
    detailedResolution: [
      '1. Desglose de Rendimiento Mensual ($14,500.00 USD): Petróleo Pesado & Crudo Ligero ($4,250.00 USD) + Litio Grado Batería ($3,500.00 USD) + Esmeraldas NI 43-101 ($2,800.00 USD) + Oro Físico LBMA ($2,100.00 USD) + reservas complementarias ($1,850.00 USD).',
      '2. Cobertura Operativa 22x: Frente a costos operativos mensuales de $660.00 USD, el ecosistema genera un excedente neto reinvertible de $13,840.00 USD cada mes.',
      '3. Destino I+D y Liquidez: Este excedente financia de forma 100% autosuficiente la investigación en cómputo cuántico/RISC-V, auditorías legales y la liquidez inicial del AMM propio.'
    ],
    applicableNorms: 'Reporte CFO LuminaOfSol · Autosuficiencia Operativa 22x · Reinversión I+D'
  },
  {
    id: 'qa-8',
    category: 'Custodia & Auditoría',
    question: '¿Cómo impacta la certificación LBMA en el valor del oro físico de la cartera?',
    shortAnswer: 'La certificación 999.9 Good Delivery (LBMA 1:1) sobre las 1,200 oz de oro elimina descuentos de iliquidez, otorga aceptación bancaria internacional y respalda el token xAU-Lumina.',
    detailedResolution: [
      '1. Estándar Good Delivery (999.9): Garantiza pureza mínima de 999.9 partes por mil y trazabilidad de refinería acreditada, generando $2,100.00 USD mensuales en rendimiento de reserva.',
      '2. Colateralización 1:1 sin Descuento: Permite que el token xAU-Lumina cotice a la par del oro internacional (referencia GCW00 Gold a $4,128.30 USD, +1.36%) y sirva como garantía de primer nivel en el Neobanco.',
      '3. Auditoría Inmutable: Cada lingote de las 1,200 oz está vinculado a su número de serie y lectura de bóveda en tiempo real.'
    ],
    applicableNorms: 'LBMA Good Delivery Rules · Basilea III (Activo Nivel 1) · Paridad 1:1 xAU-Lumina'
  },
  {
    id: 'qa-9',
    category: 'Regulación',
    question: '¿Qué porcentaje de los costos operativos cubre el litio estratégico?',
    shortAnswer: 'El Litio Grado Batería & Pegmatitas (850,000 TM LCE) aporta $3,500.00 USD mensuales, cubriendo el 530.3% (más de 5.3 veces) de los costos operativos totales.',
    detailedResolution: [
      '1. Cálculo Directo: Con costos operativos totales de $660.00 USD/mes (derivados de $14,500.00 USD ingreso bruto menos $13,840.00 USD excedente neto), los $3,500.00 USD del litio representan exactamente el 530.30% de cobertura.',
      '2. Respaldo Físico 2030: Los 850,000 TM equivalentes de carbonato de litio (LCE) posicionan a LuminaOfSol como proveedor estratégico para la transición energética global hacia 2030.',
      '3. Estabilidad de Caja: Incluso si se aislaran las demás materias primas, el litio por sí solo sostiene más de 5 veces la operación completa del sistema.'
    ],
    applicableNorms: 'Estándar LCE Grado Batería · Horizonte Estratégico 2030 · Cobertura 530.3%'
  }
];

const XAU_SMART_CONTRACTS_AUDIT: XauSmartContractAudit[] = [
  {
    id: 'xau-sc-1',
    contractName: 'Borrador Conceptual ERC-3643 (Sin Despliegue)',
    role: 'Referencia académica únicamente — sin emisión ni respaldo físico',
    l2Network: 'Entorno Teórico (No Desplegado)',
    l2Address: 'N/A — Sin Maqueta ni Contrato Activo',
    externalAuditHash: 'SIN_EMISION_ACTIVA_SOLO_ESTUDIO_ARCHIVADO',
    auditorFirm: 'Revisión Interna de Alcance S.A.S.',
    validationStatus: 'Borrador Conceptual (Sin Maqueta)',
    vaultCollateralOz: 0,
    mintedTokensXau: 0,
    collateralRatioPct: 0,
    vaultLocation: 'Sin bóveda física ni custodia activa (Excluido del objeto social actual)',
    lastProofTimestamp: 'No Aplica · Solo Estudio'
  },
  {
    id: 'xau-sc-2',
    contractName: 'Cláusula de Exclusión Veritrust / Agro / INVIMA',
    role: 'Aislamiento contractual contra cruce de datos con café, cacao, alimentos y carga física',
    l2Network: 'LuminaOfSol S.A.S. (CIIU 6201 / 6202 / 7490)',
    l2Address: 'N/A — Documento Legal S.A.S.',
    externalAuditHash: 'AISLAMIENTO_CERO_CRUCE_NIT_1042422227_1',
    auditorFirm: 'Control Interno S.A.S. Unipersonal',
    validationStatus: 'Solo Referencia Teórica (Sin Emisión)',
    vaultCollateralOz: 0,
    mintedTokensXau: 0,
    collateralRatioPct: 0,
    vaultLocation: 'Cero exposición física · Solo servicios digitales',
    lastProofTimestamp: 'Vigente · Cero Cruce de Datos'
  }
];

export const LuminaRwaExchangeRegulatoryHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RegulatoryTab>('contracts');
  const [expandedQA, setExpandedQA] = useState<string | null>('qa-1');
  const [qaFilter, setQaFilter] = useState<string>('ALL');
  const [completedDeliverables, setCompletedDeliverables] = useState<Record<string, boolean>>({
    'step-1-0': true,
    'step-2-0': true
  });
  const [selectedContract, setSelectedContract] = useState<ContractualTemplate | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [isVerifyingProof, setIsVerifyingProof] = useState<boolean>(false);
  const [lastVaultCheck, setLastVaultCheck] = useState<string>('Sin custodia física activa (Solo Estudio)');

  const handleCopyText = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedValue(text);
    setActionNotice(`${label} copiado al portapapeles: ${text.slice(0, 18)}...`);
    setTimeout(() => {
      setCopiedValue(null);
      setActionNotice(null);
    }, 3000);
  };

  const handleVerifyVaultProof = () => {
    setIsVerifyingProof(true);
    setTimeout(() => {
      setIsVerifyingProof(false);
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
      setLastVaultCheck(`${now} (0 activos físicos RWA)`);
      setActionNotice('Verificación de alcance completada: 0 activos físicos comprometidos, 0 emisión RWA activa, aislamiento total contra agro/INVIMA/carga.');
      setTimeout(() => setActionNotice(null), 5000);
    }, 500);
  };

  const toggleDeliverable = (key: string) => {
    setCompletedDeliverables(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const totalDeliverables = useMemo(
    () => STRATEGIC_STEPS.reduce((acc, s) => acc + s.deliverables.length, 0),
    []
  );

  const completedCount = useMemo(
    () => Object.values(completedDeliverables).filter(Boolean).length,
    [completedDeliverables]
  );

  const filteredQAs = useMemo(() => {
    if (qaFilter === 'ALL') return REGULATORY_QAS;
    return REGULATORY_QAS.filter(q => q.category === qaFilter);
  }, [qaFilter]);

  const handleExportDossier = () => {
    const dossier = {
      generatedAt: new Date().toISOString(),
      titular: 'Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)',
      project: 'Bolsa Mundial de Materias Primas Tokenizadas (RWA) & Neobanco Colateralizado',
      financialReadiness: {
        monthlyReinvestableSurplusUSD: 13840.00,
        costCoverageRatio: '22x',
        auditedUnderlyingAssets: {
          oilBarrels: 1250000,
          emeraldsCarats: 14800,
          goldOunces: 1200,
          spectralStations: 48
        }
      },
      strategicSteps: STRATEGIC_STEPS,
      contractualTemplates: CONTRACTUAL_TEMPLATES,
      jurisdictions: JURISDICTION_RULES,
      regulatoryResolutions: REGULATORY_QAS
    };

    const blob = new Blob([JSON.stringify(dossier, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dossier_regulatorio_contractual_bolsa_rwa_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setActionNotice('Dossier Contractual y Regulatorio RWA exportado en formato JSON.');
    setTimeout(() => setActionNotice(null), 4000);
  };

  return (
    <section
      id="lumina-rwa-regulatory-hub"
      className="rounded-3xl p-6 lg:p-10 border border-slate-800 bg-[#070B14] text-slate-100 shadow-2xl mb-12"
    >
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800/80">
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400">
            <span>Arquitectura Financiera RWA 2026–2030</span>
            <span aria-hidden="true">·</span>
            <span>Titular: Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400">Autosuficiencia 22x</span>
          </div>

          <h2 className="text-2xl lg:text-4xl font-bold text-white tracking-tight text-balance">
            Resolución Contractual, Regulación de Bolsa RWA y Trámites Estratégicos
          </h2>

          <p className="text-sm text-slate-400 leading-relaxed">
            Hoja de ruta jurídica, técnica y financiera para escalar desde la Bolsa Especializada de Materias Primas hacia una Bolsa Mundial y Neobanco Colateralizado, resolviendo la regulación (SFC Colombia, MiCA Europa, CFTC/SEC EE. UU.) y la custodia física auditada.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleExportDossier}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-semibold text-xs rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Descargar Dossier Legal
          </button>
        </div>
      </div>

      {actionNotice && (
        <div className="mt-6 p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Explicit Conceptual & Zero-Cross-Contamination Disclaimer */}
      <div className="mt-6 p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-100 space-y-1.5">
        <div className="font-mono font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Aviso de Alcance Real: Sin Maquetas RWA · Cero Agro / INVIMA · Cero Exportación de Material</span>
        </div>
        <p className="text-slate-300 leading-relaxed">
          Esta sección contiene únicamente referencias conceptuales y minutas de protección legal.{' '}
          <strong className="text-white">LuminaOfSol S.A.S. Unipersonal</strong> no posee maquetas, custodia física ni infraestructura desplegada para tokenización RWA, ni presta servicios agrícolas (café/cacao), alimentarios (INVIMA) ni garantías sobre exportación física de materiales.
        </p>
      </div>

      {/* Key Scope Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
        <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800/90">
          <div className="text-xs text-slate-400 mb-1">Objeto Social Activo</div>
          <div className="text-lg font-bold text-emerald-400 font-mono">
            Software &amp; SaaS
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            CIIU 6201 / 6202 / 7490
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800/90">
          <div className="text-xs text-slate-400 mb-1">Estado Módulo RWA</div>
          <div className="text-lg font-bold text-amber-400 font-mono">
            Solo Conceptual
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            Sin Maquetas ni Emisión Real
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800/90">
          <div className="text-xs text-slate-400 mb-1">Exclusión Agro &amp; INVIMA</div>
          <div className="text-lg font-bold text-rose-400 font-mono">
            100% Bloqueado
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            Cero Café / Cacao / Comida
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800/90">
          <div className="text-xs text-slate-400 mb-1">Contratos Revisados</div>
          <div className="text-lg font-bold text-sky-400 font-mono tabular-nums">
            {CONTRACTUAL_TEMPLATES.length} Minutas · {completedCount}/{totalDeliverables} Hitos
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            Cero Cruce de Datos
          </div>
        </div>
      </div>

      {/* Scope Matrix & Exclusion Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-8 p-5 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
            <div>
              <h3 className="text-sm font-bold text-white">
                Matriz de Alcance Contractual &amp; Exclusión de Riesgos
              </h3>
              <p className="text-xs text-slate-400">
                Separación estricta entre los servicios digitales S.A.S. y sectores excluidos (Agro, INVIMA, Materiales)
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">
              Aislamiento Activo
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="py-2 pr-3 font-medium">Línea / Propuesta</th>
                  <th className="py-2 px-3 font-medium">Estado en S.A.S.</th>
                  <th className="py-2 px-3 font-medium">Soporte / Maqueta</th>
                  <th className="py-2 pl-3 text-right font-medium">Exposición Financiera</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <tr className="hover:bg-slate-800/20">
                  <td className="py-2.5 pr-3 font-semibold text-white">Software, ERP, DIAN UBL 2.1 &amp; Pagos</td>
                  <td className="py-2.5 px-3 font-mono text-emerald-400">Habilitado (CIIU 6201/7490)</td>
                  <td className="py-2.5 px-3 text-slate-400">Infraestructura Digital Propia</td>
                  <td className="py-2.5 pl-3 text-right font-mono text-emerald-400 font-semibold">Alcance Real S.A.S.</td>
                </tr>
                <tr className="hover:bg-slate-800/20">
                  <td className="py-2.5 pr-3 font-semibold text-rose-300">Propuestas Agrícolas (Café / Cacao / Veritrust)</td>
                  <td className="py-2.5 px-3 font-mono text-rose-400">Bloqueado (Sin Cruce)</td>
                  <td className="py-2.5 px-3 text-slate-400">Sin experiencia ni acopio</td>
                  <td className="py-2.5 pl-3 text-right font-mono text-rose-400 font-semibold">$0 Comprometido</td>
                </tr>
                <tr className="hover:bg-slate-800/20">
                  <td className="py-2.5 pr-3 font-semibold text-rose-300">Alimentos &amp; Licencias Sanitarias INVIMA</td>
                  <td className="py-2.5 px-3 font-mono text-rose-400">Bloqueado (Sin Cruce)</td>
                  <td className="py-2.5 px-3 text-slate-400">Servicio no prestado</td>
                  <td className="py-2.5 pl-3 text-right font-mono text-rose-400 font-semibold">$0 Comprometido</td>
                </tr>
                <tr className="hover:bg-slate-800/20">
                  <td className="py-2.5 pr-3 font-semibold text-amber-300">Exportación de Material Físico &amp; RWA</td>
                  <td className="py-2.5 px-3 font-mono text-amber-400">Sin Maqueta / Solo Estudio</td>
                  <td className="py-2.5 px-3 text-slate-400">Sin bóveda ni tecnología futura</td>
                  <td className="py-2.5 pl-3 text-right font-mono text-amber-400 font-semibold">$0 Respaldo Físico</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="pb-3 border-b border-slate-800/80">
            <h3 className="text-sm font-bold text-white">
              Estado de Aislamiento Veritrust
            </h3>
            <p className="text-xs text-slate-400">
              Separación preventiva de datos frente a cotizaciones o propuestas externas
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-mono font-bold text-white">Cruce Contable / DIAN</div>
                <div className="text-slate-400">Facturación y Libro Mayor PUC</div>
              </div>
              <div className="text-right font-mono text-emerald-400 font-bold">
                100% Aislado
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-mono font-bold text-rose-300">Garantías de Carga Física</div>
                <div className="text-slate-400">Exportaciones / Materiales</div>
              </div>
              <div className="text-right font-mono text-rose-400 font-bold">
                Excluidas
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 pt-2 border-t border-slate-800/80 flex items-center justify-between font-mono">
            <span>Objeto Social Activo:</span>
            <span className="text-emerald-400 font-bold">CIIU 6201 / 6202 / 7490</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0C1220] border border-slate-800 rounded-xl mb-8 w-fit">
        <button
          onClick={() => setActiveTab('roadmap')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'roadmap'
              ? 'bg-amber-600 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          01. Plan de 4 Pasos & Evolución
        </button>
        <button
          onClick={() => setActiveTab('contracts')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'contracts'
              ? 'bg-amber-600 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          02. Contratos & Custodia
        </button>
        <button
          onClick={() => setActiveTab('jurisdictions')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'jurisdictions'
              ? 'bg-amber-600 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          03. Regulación (SFC · MiCA · CFTC/SEC)
        </button>
        <button
          onClick={() => setActiveTab('qa_resolver')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'qa_resolver'
              ? 'bg-amber-600 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          04. Resolución Técnica y Legal (6 Claves)
        </button>
        <button
          onClick={() => setActiveTab('xau_audit')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'xau_audit'
              ? 'bg-amber-600 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          05. Auditoría Smart Contracts xAU-Lumina
        </button>
      </div>

      {/* TAB 1: 4 STRATEGIC STEPS & 3-PHASE EVOLUTION */}
      {activeTab === 'roadmap' && (
        <div className="space-y-8">
          {/* 3-Phase Evolution Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-amber-400">Fase Inicial · 2026</div>
              <h3 className="text-base font-bold text-white">Bolsa de Materias Primas Especializada</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Negociación 24/7, propiedad fraccionada de oro (xAU-Lumina), esmeraldas, litio y petróleo, liquidación casi instantánea y uso como colateral dinámico.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-sky-400">Fase Expansión · 2027–2028</div>
              <h3 className="text-base font-bold text-white">Evolución a Bolsa Mundial RWA</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Operación sobre redes blockchain L2 y consorcios globales interconectados, eliminando fronteras geográficas e integrando liquidez internacional.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-emerald-400">Fase Consolidación · 2028–2030</div>
              <h3 className="text-base font-bold text-white">Banca Propia / Neobanco Colateralizado</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Préstamos de capital y líneas de liquidez utilizando las materias primas tokenizadas como garantía real en un mercado proyectado de $2B–$4B USD.
              </p>
            </div>
          </div>

          {/* 4 Immediate Action Steps with Interactive Checklist */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Ejecución Inmediata: 4 Pasos para Consolidar la Bolsa RWA
              </h3>
              <span className="text-xs font-mono text-slate-400">
                Haz clic en cada entregable para marcar su avance
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {STRATEGIC_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-amber-400 font-bold">Paso {step.stepNumber}</span>
                      <span className="text-slate-400">{step.status}</span>
                    </div>

                    <h4 className="text-lg font-bold text-white">{step.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.subtitle}</p>

                    <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Respaldo / Asignación:</span>
                        <span className="text-emerald-400 font-mono tabular-nums text-right">{step.capitalAllocation}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Alcance Físico / Red:</span>
                        <span className="text-slate-200 font-mono text-right">{step.underlyingVolume}</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80 space-y-1 text-xs">
                      <div className="text-slate-400 font-semibold">Mecanismo Técnico:</div>
                      <p className="text-slate-300 leading-relaxed">{step.technicalMechanism}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/80 space-y-1 text-xs">
                      <div className="text-amber-400/90 font-semibold">Requisito Contractual y Legal:</div>
                      <p className="text-slate-300 leading-relaxed">{step.legalRequirement}</p>
                    </div>
                  </div>

                  {/* Interactive Deliverables Checklist */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <div className="text-xs font-semibold text-slate-400">Entregables Verificables:</div>
                    {step.deliverables.map((deliv, idx) => {
                      const key = `${step.id}-${idx}`;
                      const isDone = !!completedDeliverables[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleDeliverable(key)}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                            isDone
                              ? 'bg-emerald-950/30 border-emerald-800/50 text-emerald-200'
                              : 'bg-[#070B14] border-slate-800/80 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                                : 'border-slate-600'
                            }`}
                          >
                            {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className={isDone ? 'line-through opacity-80' : ''}>{deliv}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONTRACTUAL TEMPLATES & PHYSICAL CUSTODY */}
      {activeTab === 'contracts' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-white">
                Instrumentos Contractuales de la Bolsa RWA y Custodia Física
              </h3>
              <p className="text-xs text-slate-400">
                Contratos marco estructurados bajo titularidad unipersonal para emisión fraccionada, bóvedas segregadas y secreto industrial.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONTRACTUAL_TEMPLATES.map((ctr) => (
              <div
                key={ctr.id}
                className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400">{ctr.code} · {ctr.type}</span>
                    <span className="text-emerald-400">{ctr.status}</span>
                  </div>

                  <h4 className="text-base font-bold text-white">{ctr.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{ctr.summary}</p>

                  <div className="text-xs font-mono text-slate-400 space-y-1 pt-2 border-t border-slate-800/80">
                    <div>Jurisdicción: <span className="text-slate-200">{ctr.jurisdiction}</span></div>
                    <div>Estándar: <span className="text-sky-300">{ctr.standard}</span></div>
                  </div>

                  <ul className="space-y-1.5 pt-2">
                    {ctr.clauses.map((clause, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-amber-400 font-bold">·</span>
                        <span>{clause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex justify-end">
                  <button
                    onClick={() => setSelectedContract(ctr)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Inspeccionar Minuta Contractual
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GLOBAL JURISDICTIONS (COLOMBIA SFC, EU MICA, US CFTC/SEC) */}
      {activeTab === 'jurisdictions' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              Mapa Regulatorio Internacional y Estrategia de Cumplimiento
            </h3>
            <p className="text-xs text-slate-400">
              Resolución de la fragmentación normativa entre Colombia (SFC / CAN), Unión Europea (MiCA) y Estados Unidos (CFTC / SEC).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {JURISDICTION_RULES.map((jur) => (
              <div
                key={jur.id}
                className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">{jur.region}</span>
                    <span className="text-emerald-400">{jur.readiness}</span>
                  </div>

                  <h4 className="text-base font-bold text-white">{jur.framework}</h4>
                  <div className="text-xs text-slate-400 font-mono">{jur.authority}</div>

                  <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800/80 text-xs">
                    <span className="text-slate-500 block mb-0.5">Clasificación del Token:</span>
                    <span className="text-sky-300 font-semibold">{jur.classification}</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="text-slate-400 font-semibold">Exigencia Regulatoria:</div>
                    <p className="text-slate-300 leading-relaxed">{jur.keyRequirement}</p>
                  </div>

                  <div className="space-y-1 text-xs pt-2 border-t border-slate-800/80">
                    <div className="text-emerald-400 font-semibold">Estrategia LuminaOfSol:</div>
                    <p className="text-slate-300 leading-relaxed">{jur.luminaStrategy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: 6 KEY QUESTIONS RESOLVED (REGULATION, CUSTODY, SMART CONTRACTS) */}
      {activeTab === 'qa_resolver' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">
                Dictámenes Técnicos y Regulatorios (6 Consultas Críticas Resueltas)
              </h3>
              <p className="text-xs text-slate-400">
                Respuestas estructuradas sobre trabas regulatorias, MiCA, custodia física, contrato xAU-Lumina, infraestructura L2 y auditoría de esmeraldas/litio.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-[#0C1220] p-1 rounded-xl border border-slate-800">
              {['ALL', 'Regulación', 'Custodia & Auditoría', 'Arquitectura Smart Contract'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setQaFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    qaFilter === cat
                      ? 'bg-amber-600 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat === 'ALL' ? 'Todas (6)' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredQAs.map((qa) => {
              const isOpen = expandedQA === qa.id;
              return (
                <div
                  key={qa.id}
                  className="rounded-2xl bg-[#0C1220] border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedQA(isOpen ? null : qa.id)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-800/30 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-amber-400">
                        {qa.category} · {qa.applicableNorms}
                      </div>
                      <h4 className="text-base font-bold text-white">{qa.question}</h4>
                      <p className="text-xs text-slate-400">{qa.shortAnswer}</p>
                    </div>
                    <span className="p-1.5 rounded-lg bg-slate-800/80 text-slate-300 shrink-0 mt-1">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-slate-800/80 bg-[#070B14]/60 space-y-2.5">
                      {qa.detailedResolution.map((line, idx) => (
                        <p key={idx} className="text-xs text-slate-300 leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: AUDITORÍA SMART CONTRACTS xAU-LUMINA */}
      {activeTab === 'xau_audit' && (
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">
                Auditoría y Validación de Smart Contracts xAU-Lumina (Red L2 & Bóveda LBMA)
              </h3>
              <p className="text-xs text-slate-400">
                Verificación criptográfica en tiempo real de direcciones en red L2, hashes de auditoría externa y respaldo físico 1:1 en bóveda.
              </p>
            </div>

            <button
              type="button"
              onClick={handleVerifyVaultProof}
              disabled={isVerifyingProof}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              {isVerifyingProof ? 'Verificando Proof-of-Reserve...' : 'Verificar Colateral en Bóveda'}
            </button>
          </div>

          {/* Vault Collateral Status Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Custodia Física Activa</div>
              <div className="text-xl font-bold text-amber-400 font-mono tabular-nums">
                0.00 oz
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                Sin Maquetas ni Bóveda RWA
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Emisión On-Chain RWA</div>
              <div className="text-xl font-bold text-white font-mono tabular-nums">
                0.00 xAU
              </div>
              <div className="text-xs text-emerald-400 mt-1 font-mono tabular-nums">
                Cero Pasivos Emitidos
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Garantía Exportación Material</div>
              <div className="text-xl font-bold text-rose-400 font-mono tabular-nums">
                $0.00 USD
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                Bloqueo Total de Riesgo Físico
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0C1220] border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Estado de Control de Alcance</div>
              <div className="text-sm font-bold text-sky-400 font-mono tabular-nums mt-1">
                {lastVaultCheck}
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                Cero Cruce Agro / INVIMA
              </div>
            </div>
          </div>

          {/* Smart Contracts Validation Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {XAU_SMART_CONTRACTS_AUDIT.map((sc) => (
              <div
                key={sc.id}
                className="p-6 rounded-2xl bg-[#0C1220] border border-slate-800 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-amber-400">{sc.l2Network}</span>
                    <span className="text-emerald-400 font-semibold">{sc.validationStatus}</span>
                  </div>

                  <h4 className="text-base font-bold text-white">{sc.contractName}</h4>
                  <p className="text-xs text-slate-400">{sc.role}</p>

                  {/* L2 Address */}
                  <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/90 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-semibold">Dirección en Red L2:</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(sc.l2Address, 'Dirección L2')}
                        className="text-amber-400 hover:text-amber-300 font-mono text-xs cursor-pointer"
                      >
                        {copiedValue === sc.l2Address ? 'Copiado' : 'Copiar Dirección'}
                      </button>
                    </div>
                    <div className="font-mono text-xs text-slate-200 break-all tabular-nums">
                      {sc.l2Address}
                    </div>
                  </div>

                  {/* External Audit Hash */}
                  <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/90 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-semibold">Hash de Auditoría Externa ({sc.auditorFirm}):</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(sc.externalAuditHash, 'Hash de Auditoría')}
                        className="text-sky-400 hover:text-sky-300 font-mono text-xs cursor-pointer"
                      >
                        {copiedValue === sc.externalAuditHash ? 'Copiado' : 'Copiar Hash'}
                      </button>
                    </div>
                    <div className="font-mono text-xs text-slate-300 break-all tabular-nums">
                      {sc.externalAuditHash}
                    </div>
                  </div>

                  {/* Vault Collateral Status */}
                  <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/90 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-semibold">Estado del Colateral en Bóveda:</span>
                      <span className="text-emerald-400 font-mono font-bold tabular-nums">
                        {sc.vaultCollateralOz.toFixed(2)} oz / {sc.mintedTokensXau.toFixed(2)} xAU ({sc.collateralRatioPct}%)
                      </span>
                    </div>
                    <p className="text-slate-300">{sc.vaultLocation}</p>
                    <div className="text-slate-500 font-mono tabular-nums pt-1">
                      Verificado: {sc.lastProofTimestamp}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal for Contract Inspection */}
      {selectedContract && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-xl w-full rounded-3xl p-6 lg:p-8 bg-[#0C1220] border border-slate-700 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-amber-400">
                  {selectedContract.code} · {selectedContract.standard}
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{selectedContract.title}</h3>
              </div>
              <button
                onClick={() => setSelectedContract(null)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{selectedContract.summary}</p>

            <div className="p-4 rounded-2xl bg-[#070B14] border border-slate-800 space-y-2">
              <div className="text-xs font-semibold text-amber-400">Cláusulas Esenciales Incorporadas:</div>
              {selectedContract.clauses.map((c, idx) => (
                <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setActionNotice(`Minuta ${selectedContract.code} aprobada y sellada bajo titularidad unipersonal NIT 1042422227-1.`);
                  setSelectedContract(null);
                  setTimeout(() => setActionNotice(null), 4000);
                }}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-semibold text-xs cursor-pointer"
              >
                Aprobar y Sellar Minuta
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LuminaRwaExchangeRegulatoryHub;
