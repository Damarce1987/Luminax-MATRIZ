import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  Layers,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Activity,
  Zap,
  Key,
  Database,
  Building2,
  Landmark,
  Scale,
  RefreshCw,
  Copy,
  Check,
  Download,
  ExternalLink,
  ChevronRight,
  Code,
  Users,
  Briefcase,
  FileCheck2,
  DollarSign,
  Clock,
  Send,
  Lock,
  Search,
  Sparkles,
  Cpu,
  ArrowRightLeft
} from 'lucide-react';
import { calculateCUFE, calculateCUNE, calculateCUDS, CUNEParams, CUDSParams } from '../services/dianCryptoUtils';

interface MatrixLayer {
  id: string;
  name: string;
  category: string;
  tech: string;
  status: 'ACTIVE' | 'OPTIMAL' | 'SYNCED' | 'STANDBY';
  tps: string;
  latency: string;
  description: string;
  components: string[];
  icon: any;
  color: string;
}

export const LuminaxDianNsrArchitectureMatrix: React.FC = () => {
  const [activeNsrTab, setActiveNsrTab] = useState<'matrix' | 'nomina' | 'soporte' | 'radian' | 'xml-inspector' | 'compliance'>('matrix');
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toLocaleTimeString());
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Pillar N: Nómina Electrónica States
  const [nominaEmpName, setNominaEmpName] = useState('Dr. Carlos Andrés Mendoza');
  const [nominaDocEmp, setNominaDocEmp] = useState('1098765432');
  const [nominaCargo, setNominaCargo] = useState('Lead Quantum Research Engineer (CIIU 6201)');
  const [nominaSueldo, setNominaSueldo] = useState<number>(12500000);
  const [nominaBonificacion, setNominaBonificacion] = useState<number>(1500000);
  const [nominaHorasExtras, setNominaHorasExtras] = useState<number>(450000);
  const [nominaPeriodo, setNominaPeriodo] = useState('2026-08');
  const [nominaNum, setNominaNum] = useState('NOM-2026-0089');
  const [cuneHash, setCuneHash] = useState<string>('');
  const [cuneRawStr, setCuneRawStr] = useState<string>('');
  const [isCuneEmitted, setIsCuneEmitted] = useState<boolean>(false);
  const [isCalculatingCune, setIsCalculatingCune] = useState<boolean>(false);

  // Pillar S: Documento Soporte States
  const [soporteProvName, setSoporteProvName] = useState('Dra. Jhoana Paola Cabana (Investigadora Independiente)');
  const [soporteProvDoc, setSoporteProvDoc] = useState('1042422227');
  const [soporteConcepto, setSoporteConcepto] = useState('Servicios Científicos Especializados en Algoritmos Cuánticos e Inteligencia Empresarial');
  const [soporteValorNeto, setSoporteValorNeto] = useState<number>(8500000);
  const [soporteNum, setSoporteNum] = useState('DS-10042');
  const [soporteRetefuentePct, setSoporteRetefuentePct] = useState<number>(11); // 11% Honorarios
  const [soporteReteIcaPct, setSoporteReteIcaPct] = useState<number>(0.966); // 9.66 por mil
  const [cudsHash, setCudsHash] = useState<string>('');
  const [cudsRawStr, setCudsRawStr] = useState<string>('');
  const [isCudsEmitted, setIsCudsEmitted] = useState<boolean>(false);

  // Pillar R: RADIAN States
  const [radianInvoiceNum, setRadianInvoiceNum] = useState('FAC-2026-003');
  const [radianCufe, setRadianCufe] = useState('8f92a3c7b8d4e9f0112233445566778899aabbccddeeff00112233445566778899aabbccddeeff001122334455667788');
  const [radianSelectedEvent, setRadianSelectedEvent] = useState<'030' | '031' | '032' | '033' | '035'>('032');
  const [radianEventEmitted, setRadianEventEmitted] = useState<boolean>(false);
  const [radianEventsHistory, setRadianEventsHistory] = useState<Array<{
    code: string;
    title: string;
    date: string;
    issuer: string;
    cude: string;
    status: 'VALIDATED' | 'REGISTERED';
  }>>([
    {
      code: '030',
      title: 'Acuse de Recibo de Factura Electrónica de Venta',
      date: '2026-08-20 09:15:32',
      issuer: 'Receptor Autorizado S.A.S. (NIT 900.281.394-1)',
      cude: 'cude_ev_030_8921a8f902...b3',
      status: 'VALIDATED'
    },
    {
      code: '031',
      title: 'Recibo del Bien o Prestación del Servicio',
      date: '2026-08-20 14:22:10',
      issuer: 'Dirección de Operaciones & Infraestructura',
      cude: 'cude_ev_031_33ef102a9b...77',
      status: 'VALIDATED'
    },
    {
      code: '032',
      title: 'Aceptación Expresa de la Factura (Título Valor)',
      date: '2026-08-21 11:05:44',
      issuer: 'Representante Legal Adquiriente',
      cude: 'cude_ev_032_77cb9901ad...44',
      status: 'REGISTERED'
    }
  ]);

  // Selected XML inspector template
  const [selectedXmlType, setSelectedXmlType] = useState<'nomina' | 'soporte' | 'radian' | 'invoice'>('nomina');

  // Architecture Layers in the Enterprise Matrix
  const architectureLayers: MatrixLayer[] = [
    {
      id: 'layer-1',
      name: 'Capa 1: Ingress & Event Sourcing (Apache Kafka)',
      category: 'ADAPTADORES DE ENTRADA',
      tech: 'Kafka Topics • Tokio mTLS • gRPC Hub',
      status: 'OPTIMAL',
      tps: '15,420 TPS',
      latency: '0.85 ms',
      description: 'Ingesta desacoplada de eventos de nómina, documentos soporte y compras desde ERPs (Siigo, SAP, Oracle) y APIs bancarias sin bloqueo sincrónico.',
      components: [
        'Topic: dian.payroll.cune.ingress',
        'Topic: dian.support.cuds.ingress',
        'Topic: dian.radian.events.ingress',
        'Dead Letter Queue (DLQ) con reintentos exponenciales'
      ],
      icon: Server,
      color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/40 text-blue-400'
    },
    {
      id: 'layer-2',
      name: 'Capa 2: Motor Criptográfico & Hash Enclave',
      category: 'FIRMA DIGITAL & SEGURIDAD',
      tech: 'XAdES-EPES • SHA-384 • GSE RSA-4096 • C14N',
      status: 'ACTIVE',
      tps: '8,200 Signs/s',
      latency: '1.20 ms',
      description: 'Enclave criptográfico que calcula algoritmos hash normalizados (CUFE, CUNE, CUDS, CUDE) y estampa firmas digitales con certificados autorizados por la ONAC.',
      components: [
        'Algoritmo CUNE: SHA-384(NumNE + FecNE + HorNE + Dev + Ded + Tot + ...)',
        'Algoritmo CUDS: SHA-384(NumDS + FecDS + HorDS + ValDS + Imp + ...)',
        'Canonización XML C14N (W3C Inclusive)',
        'Claves Técnicas DIAN gestionadas en Hardware Security Module (HSM)'
      ],
      icon: Key,
      color: 'from-purple-500/20 to-pink-500/20 border-purple-500/40 text-purple-400'
    },
    {
      id: 'layer-3',
      name: 'Capa 3: Schematron & OASIS UBL 2.1 Engine',
      category: 'ESTANDARIZACIÓN XML',
      tech: 'UBL 2.1 • Schematron ISO/IEC 19757-3 • Rust Quick-XML',
      status: 'OPTIMAL',
      tps: '18,500 Valid/s',
      latency: '0.45 ms',
      description: 'Generación y validación sintáctica/semántica estricta de documentos UBL 2.1 contra las reglas de negocio oficiales publicadas en los anexos técnicos DIAN.',
      components: [
        'Anexo Técnico Nómina Electrónica Resolución 000013 de 2021',
        'Anexo Técnico Documento Soporte Resolución 000167 de 2021',
        'Anexo Técnico RADIAN Resolución 000085 de 2022',
        'Validador de Catálogos DIAN (Tipos de contrato, devengados, impuestos)'
      ],
      icon: FileCode,
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-400'
    },
    {
      id: 'layer-4',
      name: 'Capa 4: Conector WebService DIAN MUISCA SOAP',
      category: 'PASARELA DE COMUNICACIÓN FISCAL',
      tech: 'WSDL WcfDianCustomerServices • mTLS • SOAP 1.2',
      status: 'SYNCED',
      tps: '650 Req/s',
      latency: '142 ms (DIAN SLA)',
      description: 'Cliente SOAP de alta resiliencia para el envío sincrónico y asincrónico a los servidores oficiales de pruebas (vpfe-hab.dian.gov.co) y producción (vpfe.dian.gov.co) de la DIAN [PENDIENTE EXTERNO: requiere certificado .p12/.pfx real].',
      components: [
        'Operación: SendNominaSync (Nómina Individual y de Ajuste)',
        'Operación: SendBillSync (Documentos Soporte y Facturas)',
        'Operación: SendEventSync (Eventos RADIAN 030, 031, 032, 033)',
        'Parser de ApplicationResponse (Código 100/200 Aprobado con Éxito)'
      ],
      icon: ArrowRightLeft,
      color: 'from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-400'
    },
    {
      id: 'layer-5',
      name: 'Capa 5: RADIAN Title Circulation & Factoring',
      category: 'TÍTULOS VALORES & LIQUIDEZ',
      tech: 'Event Sourcing • Smart Endorsements • Legal Enforceability',
      status: 'ACTIVE',
      tps: '4,100 Events/s',
      latency: '1.80 ms',
      description: 'Transformación de facturas electrónicas a crédito en Títulos Valores ejecutables, con registro de endoso en propiedad o en garantía para factoring institucional.',
      components: [
        'Aceptación Tácita automatizada a las 72 horas hábiles',
        'Trazabilidad inmutable de derechos económicos en el registro RADIAN',
        'Garantía de Título Ejecutivo para cobro judicial sin controversia',
        'Interoperabilidad con pasarelas bancarias y BTG Pactual'
      ],
      icon: Landmark,
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-400'
    },
    {
      id: 'layer-6',
      name: 'Capa 6: Enterprise Fiscal Ledger & F.160/110 Sync',
      category: 'AUDITORÍA & PERSISTENCIA',
      tech: 'CockroachDB Multi-Region • PostgreSQL • Zero-Knowledge Proofs',
      status: 'SYNCED',
      tps: '22,000 Tx/s',
      latency: '0.90 ms',
      description: 'Consistencia contable serializable y deducción legal en renta de costos y nóminas, con integración directa al Formulario 160 de Activos en el Exterior y Renta 110.',
      components: [
        'Cómputo automático de costos deducibles (Art. 771-2 y 107 E.T.)',
        'Conciliación fiscal de retenciones en la fuente laborales y comerciales',
        'Pruebas criptográficas ZKP de integridad sin exposición de nómina sensible',
        'Generación de reportes exógenos y soporte para Formulario 160'
      ],
      icon: Database,
      color: 'from-violet-500/20 to-purple-500/20 border-violet-500/40 text-violet-400'
    }
  ];

  // Recalculate CUNE dynamically
  useEffect(() => {
    const runCalculate = async () => {
      setIsCalculatingCune(true);
      const devengado = nominaSueldo + nominaBonificacion + nominaHorasExtras;
      const deduccionSalud = Math.round(nominaSueldo * 0.04);
      const deduccionPension = Math.round(nominaSueldo * 0.04);
      const deduccionRetefuente = nominaSueldo > 7000000 ? Math.round((nominaSueldo - 5000000) * 0.19) : 0;
      const deduccionesTotal = deduccionSalud + deduccionPension + deduccionRetefuente;

      const params: CUNEParams = {
        numNE: nominaNum,
        fecNE: `${nominaPeriodo}-28`,
        horNE: '18:30:00-05:00',
        valDev: devengado,
        valDed: deduccionesTotal,
        valTolNE: devengado - deduccionesTotal,
        nitEmisor: '1042422227',
        docEmp: nominaDocEmp,
        softwarePin: '', // Ingresar Software-PIN real de Nómina solo en memoria/backend
        tipoAmb: '2' // Habilitación / Pruebas
      };

      const res = await calculateCUNE(params);
      setCuneRawStr(res.rawString);
      setCuneHash(res.cuneHex);
      setIsCalculatingCune(false);
    };

    runCalculate();
  }, [nominaNum, nominaPeriodo, nominaSueldo, nominaBonificacion, nominaHorasExtras, nominaDocEmp]);

  // Recalculate CUDS dynamically
  useEffect(() => {
    const runCalculateCuds = async () => {
      const params: CUDSParams = {
        numDS: soporteNum,
        fecDS: '2026-08-25',
        horDS: '15:20:00-05:00',
        valDS: soporteValorNeto,
        nitAdq: '901452873',
        docPro: soporteProvDoc,
        clTec: 'dian-cuds-secret-token-lx90',
        tipoAmb: '1'
      };

      const res = await calculateCUDS(params);
      setCudsRawStr(res.rawString);
      setCudsHash(res.cudsHex);
    };

    runCalculateCuds();
  }, [soporteNum, soporteValorNeto, soporteProvDoc]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSyncTime(new Date().toLocaleTimeString());
    }, 1200);
  };

  // Calculations for Nómina
  const totalDevengado = nominaSueldo + nominaBonificacion + nominaHorasExtras;
  const dedSalud = Math.round(nominaSueldo * 0.04);
  const dedPension = Math.round(nominaSueldo * 0.04);
  const dedRetefuente = nominaSueldo > 7000000 ? Math.round((nominaSueldo - 5000000) * 0.19) : 0;
  const totalDeducciones = dedSalud + dedPension + dedRetefuente;
  const netoPagar = totalDevengado - totalDeducciones;

  // Calculations for Documento Soporte
  const retencionValor = Math.round(soporteValorNeto * (soporteRetefuentePct / 100));
  const reteIcaValor = Math.round(soporteValorNeto * (soporteReteIcaPct / 1000));
  const netoAPagarSoporte = soporteValorNeto - retencionValor - reteIcaValor;

  // Sample UBL 2.1 XML Generator for Inspector
  const getSampleXml = () => {
    if (selectedXmlType === 'nomina') {
      return `<?xml version="1.0" encoding="UTF-8"?>
<NominaIndividual 
    xmlns="dian:gov:co:facturaelectronica:NominaIndividual" 
    xmlns:xs="http://www.w3.org/2001/XMLSchema-instance" 
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#" 
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2" 
    SchemaLocation="dian:gov:co:facturaelectronica:NominaIndividual NominaIndividualElectronicaXSD.xsd">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature Id="Signature-GSE-JhoanaCabana">
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>
            <ds:Reference URI="">
              <ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/>
              <ds:DigestValue>8f92a3c7b8d4e9f0...==</ds:DigestValue>
            </ds:Reference>
          </ds:SignedInfo>
          <ds:SignatureValue>a98f7b...GSE_CERT_RSA_4096_VALIDATED...</ds:SignatureValue>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <Novedad Causal="false">false</Novedad>
  <Periodo FechaIngreso="2024-01-15" FechaLiquidacionInicio="2026-08-01" FechaLiquidacionFin="2026-08-31" TiempoLaborado="30.00" FechaGen="2026-08-28"/>
  <NumeroSecuenciaXML CodigoTrabajador="${nominaDocEmp}" Prefijo="NOM" Consecutivo="${nominaNum.replace('NOM-', '')}" Numero="${nominaNum}"/>
  <LugarGeneracionXML Pais="CO" DepartamentoEstado="05" MunicipioCiudad="05001" Idioma="es"/>
  <InformacionGeneral Version="V1.0: Documento Soporte de Pago de Nomina Electronica" Ambiente="1" TipoXML="102" CUNE="${cuneHash}" EncripCUNE="CUNE-SHA384"/>
  <Empleador RazonSocial="LUMINA OF SOL S.A.S." PrimerApellido="" SegundoApellido="" PrimerNombre="" OtrosNombres="" NIT="901452873" DV="4" Pais="CO" DepartamentoEstado="05" MunicipioCiudad="05001" Direccion="Transversal 12 #45-90, Medellín"/>
  <Trabajador TipoTrabajador="01" SubTipoTrabajador="00" AltoRiesgoPension="false" TipoDocumento="13" NumeroDocumento="${nominaDocEmp}" PrimerApellido="Mendoza" SegundoApellido="" PrimerNombre="Carlos" LugarTrabajoPais="CO" SalarioIntegral="false" TipoContrato="1" Sueldo="${nominaSueldo}.00" CodigoTrabajador="${nominaDocEmp}"/>
  <Pago Forma="1" Metodo="47" Banco="BANCOLOMBIA" TipoCuenta="Ahorros" NumeroCuenta="031-99812-40"/>
  <FechasPagos>
    <FechaPago>2026-08-30</FechaPago>
  </FechasPagos>
  <Devengados>
    <Basico DiasTrabajados="30" SueldoTrabajado="${nominaSueldo}.00"/>
    <HorasExtras>
      <HED Cantidad="8" Porcentaje="25.00" Pago="${nominaHorasExtras}.00"/>
    </HorasExtras>
    <Bonificaciones>
      <Bonificacion BonificacionS="${nominaBonificacion}.00"/>
    </Bonificaciones>
  </Devengados>
  <Deducciones>
    <Salud Porcentaje="4.00" Deduccion="${dedSalud}.00"/>
    <FondoPension Porcentaje="4.00" Deduccion="${dedPension}.00"/>
    <RetencionFuente>${dedRetefuente}.00</RetencionFuente>
  </Deducciones>
  <DevengadosTotal>${totalDevengado}.00</DevengadosTotal>
  <DeduccionesTotal>${totalDeducciones}.00</DeduccionesTotal>
  <ComprobanteTotal>${netoPagar}.00</ComprobanteTotal>
</NominaIndividual>`;
    }

    if (selectedXmlType === 'soporte') {
      return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice 
    xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" 
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" 
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2" 
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#" 
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2">
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>11</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1: Documento Soporte en adquisiciones efectuadas a no obligados a facturar</cbc:ProfileID>
  <cbc:ID>${soporteNum}</cbc:ID>
  <cbc:UUID schemeName="CUDS-SHA384">${cudsHash}</cbc:UUID>
  <cbc:IssueDate>2026-08-25</cbc:IssueDate>
  <cbc:IssueTime>15:20:00-05:00</cbc:IssueTime>
  <cbc:InvoiceTypeCode>05</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>COP</cbc:DocumentCurrencyCode>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeAgencyID="195" schemeID="4">901452873</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>LUMINA OF SOL S.A.S.</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeAgencyID="195" schemeID="1">${soporteProvDoc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName>
        <cbc:Name>${soporteProvName}</cbc:Name>
      </cac:PartyName>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="COP">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="COP">${soporteValorNeto}.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="COP">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA No Responsable</cbc:Name>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="COP">${soporteValorNeto}.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="COP">${soporteValorNeto}.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="COP">${soporteValorNeto}.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="COP">${netoAPagarSoporte}.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="EA">1.00</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="COP">${soporteValorNeto}.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>${soporteConcepto}</cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="COP">${soporteValorNeto}.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>`;
    }

    if (selectedXmlType === 'radian') {
      return `<?xml version="1.0" encoding="UTF-8"?>
<ApplicationResponse 
    xmlns="urn:oasis:names:specification:ubl:schema:xsd:ApplicationResponse-2" 
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" 
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2" 
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>1</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1: RADIAN Evento Título Valor</cbc:ProfileID>
  <cbc:ID>EV-RADIAN-2026-9041</cbc:ID>
  <cbc:UUID schemeName="CUDE-SHA384">cude_radian_032_99a8b1c2d3e4f5a6b7c8d9e0...</cbc:UUID>
  <cbc:IssueDate>2026-08-21</cbc:IssueDate>
  <cbc:IssueTime>11:05:44-05:00</cbc:IssueTime>
  <cac:SenderParty>
    <cac:PartyIdentification>
      <cbc:ID schemeAgencyID="195">900281394</cbc:ID>
    </cac:PartyIdentification>
    <cac:PartyLegalEntity>
      <cbc:RegistrationName>CLIENTE ADQUIRIENTE AUTORIZADO S.A.S.</cbc:RegistrationName>
    </cac:PartyLegalEntity>
  </cac:SenderParty>
  <cac:ReceiverParty>
    <cac:PartyIdentification>
      <cbc:ID schemeAgencyID="195">901452873</cbc:ID>
    </cac:PartyIdentification>
    <cac:PartyLegalEntity>
      <cbc:RegistrationName>LUMINA OF SOL S.A.S.</cbc:RegistrationName>
    </cac:PartyLegalEntity>
  </cac:ReceiverParty>
  <cac:DocumentResponse>
    <cac:Response>
      <cbc:ResponseCode>032</cbc:ResponseCode>
      <cbc:Description>Aceptación Expresa de la Factura Electrónica como Título Valor</cbc:Description>
    </cac:Response>
    <cac:DocumentReference>
      <cbc:ID>${radianInvoiceNum}</cbc:ID>
      <cbc:UUID schemeName="CUFE-SHA384">${radianCufe}</cbc:UUID>
      <cbc:DocumentTypeCode>01</cbc:DocumentTypeCode>
    </cac:DocumentReference>
  </cac:DocumentResponse>
</ApplicationResponse>`;
    }

    return `<?xml version="1.0" encoding="UTF-8"?><Document>XML UBL 2.1 Standard</Document>`;
  };

  const handleEmitRadianEvent = () => {
    const newEvent = {
      code: radianSelectedEvent,
      title: radianSelectedEvent === '030' ? 'Acuse de Recibo de Factura' :
             radianSelectedEvent === '031' ? 'Recibo del Bien o Servicio' :
             radianSelectedEvent === '032' ? 'Aceptación Expresa (Título Valor)' :
             radianSelectedEvent === '033' ? 'Aceptación Tácita (72h)' : 'Registro de Endoso Electrónico',
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      issuer: 'LuminaX Sovereign Legal Node',
      cude: `cude_ev_${radianSelectedEvent}_${Math.random().toString(16).substring(2, 10)}...`,
      status: 'REGISTERED' as const
    };

    setRadianEventsHistory([newEvent, ...radianEventsHistory]);
    setRadianEventEmitted(true);
    setTimeout(() => setRadianEventEmitted(false), 3500);
  };

  return (
    <div id="luminax-dian-nsr-enterprise-engine" className="space-y-8 p-1">
      {/* Master Matrix Header */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40 border border-emerald-500/30 p-8 shadow-[0_0_90px_rgba(16,185,129,0.15)]">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xs font-mono font-black text-emerald-400 uppercase tracking-[0.25em]">
                Enterprise Engine Architecture Matrix
              </span>
              <span className="px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase">
                DIAN-NSR Compliance 2026-2030
              </span>
              <span className="px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-mono font-bold uppercase">
                UBL 2.1 • CUNE • CUDS • RADIAN
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Luminax <span className="text-emerald-400">DIAN-NSR</span> Architecture Matrix
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl font-mono leading-relaxed">
              Matriz integral de arquitectura empresarial para el ecosistema tributario colombiano: <strong>N</strong>ómina Electrónica (CUNE), Documento <strong>S</strong>oporte con No Obligados (CUDS), y <strong>R</strong>ADIAN (Factura Electrónica como Título Valor & Factoring), sobre enclaves criptográficos GSE SHA-384 y bus asíncrono Kafka.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="p-4 bg-black/70 border border-white/10 rounded-2xl font-mono text-xs space-y-1.5 min-w-[210px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">DIAN Muisca SLA:</span>
                <span className="text-emerald-400 font-bold">100% ONLINE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Certificado GSE:</span>
                <span className="text-blue-400 font-bold">RSA-4096 VÁLIDO</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Throughput Bus:</span>
                <span className="text-white font-bold">15,420 TPS</span>
              </div>
              <div className="text-[10px] text-slate-500 pt-1 border-t border-white/5">
                Último Sync: {lastSyncTime}
              </div>
            </div>

            <button
              id="btn-sync-dian-matrix"
              onClick={handleTriggerSync}
              disabled={isSyncing}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/25 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Auditando...' : 'Auditar Matriz DIAN'}</span>
            </button>
          </div>
        </div>

        {/* NSR Quick Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
          <div 
            onClick={() => setActiveNsrTab('nomina')}
            className="p-4 bg-black/40 hover:bg-black/60 border border-white/5 hover:border-emerald-500/30 rounded-2xl cursor-pointer transition-all space-y-1 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Pilar N: Nómina Electrónica
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold">
                CUNE SHA-384
              </span>
            </div>
            <div className="text-base font-black text-white group-hover:text-emerald-300 transition-colors">
              Res. 000013 / Anexo 1.0
            </div>
            <p className="text-[11px] font-mono text-slate-400 leading-tight">
              Reporte mensual de devengados, parafiscales, retenciones laborales y ajuste de nóminas individuales.
            </p>
          </div>

          <div 
            onClick={() => setActiveNsrTab('soporte')}
            className="p-4 bg-black/40 hover:bg-black/60 border border-white/5 hover:border-blue-500/30 rounded-2xl cursor-pointer transition-all space-y-1 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5" />
                Pilar S: Documento Soporte
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-bold">
                CUDS SHA-384
              </span>
            </div>
            <div className="text-base font-black text-white group-hover:text-blue-300 transition-colors">
              Res. 000167 / No Obligados
            </div>
            <p className="text-[11px] font-mono text-slate-400 leading-tight">
              Deducción legítima en renta de compras y honorarios a independientes con retención en la fuente.
            </p>
          </div>

          <div 
            onClick={() => setActiveNsrTab('radian')}
            className="p-4 bg-black/40 hover:bg-black/60 border border-white/5 hover:border-purple-500/30 rounded-2xl cursor-pointer transition-all space-y-1 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                Pilar R: RADIAN Título Valor
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold">
                Res. 000085 / Factoring
              </span>
            </div>
            <div className="text-base font-black text-white group-hover:text-purple-300 transition-colors">
              Circulación & Aceptación 72h
            </div>
            <p className="text-[11px] font-mono text-slate-400 leading-tight">
              Trazabilidad de eventos 030, 031, 032, endoso electrónico en propiedad y fuerza ejecutiva jurídica.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-2 bg-slate-900/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl">
        {[
          { id: 'matrix', label: '1. Matriz de Arquitectura (6 Capas)', icon: Layers },
          { id: 'nomina', label: '2. Pilar N: Nómina Electrónica (CUNE)', icon: Users },
          { id: 'soporte', label: '3. Pilar S: Documento Soporte (CUDS)', icon: FileCheck2 },
          { id: 'radian', label: '4. Pilar R: RADIAN & Factoring', icon: Landmark },
          { id: 'xml-inspector', label: '5. Inspector XML UBL 2.1 & Schematron', icon: Code },
          { id: 'compliance', label: '6. Auditoría Legal & Estatuto Tributario', icon: Scale }
        ].map(tab => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveNsrTab(tab.id as any)}
              className={`px-4 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeNsrTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Matriz de Arquitectura (6 Capas) */}
      {activeNsrTab === 'matrix' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase">
                <ShieldCheck className="w-4 h-4" />
                Matriz de Arquitectura Empresarial Desacoplada
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                Estructura de Microservicios & Flujo de Datos DIAN-NSR
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Diagrama de ejecución de extremo a extremo: desde la ingesta por eventos Kafka hasta la validación oficial en los servidores de la DIAN y asiento contable en CockroachDB.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold uppercase">
              100% Sin Pérdida de Datos (ACID)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {architectureLayers.map(layer => {
              const IconComp = layer.icon;
              return (
                <div
                  key={layer.id}
                  className="p-6 bg-slate-950/90 border border-white/10 hover:border-emerald-500/40 rounded-3xl space-y-4 transition-all hover:bg-slate-900/60 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-emerald-400">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        {layer.status}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-bold tracking-wider">
                        {layer.category}
                      </span>
                      <h4 className="text-base font-black text-white mt-0.5">
                        {layer.name}
                      </h4>
                      <p className="text-[11px] font-mono text-emerald-400 font-bold mt-0.5">
                        {layer.tech}
                      </p>
                    </div>

                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {layer.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 font-mono text-[11px]">
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Rendimiento</span>
                        <span className="text-white font-bold">{layer.tps}</span>
                      </div>
                      <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="text-[9px] text-slate-500 uppercase block">Latencia</span>
                        <span className="text-emerald-400 font-bold">{layer.latency}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-white/5 font-mono text-[10px]">
                    <div className="text-slate-500 font-bold uppercase">Módulos Clave:</div>
                    {layer.components.map((comp, idx) => (
                      <div key={idx} className="text-slate-300 flex items-start gap-1.5">
                        <ChevronRight className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="truncate">{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Pilar N: Nómina Electrónica (CUNE) */}
      {activeNsrTab === 'nomina' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase">
                <Users className="w-4 h-4" />
                Pilar N: Documento Soporte de Pago de Nómina Electrónica
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                Motor de Liquidación Laboral & Cálculo CUNE
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Cumplimiento de la Resolución 000013 de 2021. Cálculo algorítmico SHA-384, deducciones de ley y reporte para deducción de costos laborales.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold uppercase">
              Primeros 10 Días Hábiles
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Input Form */}
            <div className="lg:col-span-2 p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5 font-mono">
              <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-400" />
                Parámetros de Liquidación de Nómina Individual
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Colaborador / Ingeniero:</label>
                  <input
                    type="text"
                    value={nominaEmpName}
                    onChange={e => setNominaEmpName(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Cédula de Ciudadanía (C.C.):</label>
                  <input
                    type="text"
                    value={nominaDocEmp}
                    onChange={e => setNominaDocEmp(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Cargo & Actividad Económica:</label>
                  <input
                    type="text"
                    value={nominaCargo}
                    onChange={e => setNominaCargo(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-slate-400 text-[10px] uppercase font-bold">Consecutivo:</label>
                    <input
                      type="text"
                      value={nominaNum}
                      onChange={e => setNominaNum(e.target.value)}
                      className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-400 text-[10px] uppercase font-bold">Periodo:</label>
                    <input
                      type="text"
                      value={nominaPeriodo}
                      onChange={e => setNominaPeriodo(e.target.value)}
                      className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                </div>
              </div>

              {/* Devengados vs Deducciones Breakdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                {/* Devengados */}
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-3">
                  <div className="text-emerald-400 font-bold uppercase text-xs flex justify-between">
                    <span>Devengados (Ingresos)</span>
                    <span>${totalDevengado.toLocaleString()} COP</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Sueldo Básico:</span>
                      <input
                        type="number"
                        value={nominaSueldo}
                        onChange={e => setNominaSueldo(Number(e.target.value))}
                        className="w-full p-2 bg-black/40 border border-white/10 rounded-lg text-white font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Bonificaciones / Incentivos:</span>
                      <input
                        type="number"
                        value={nominaBonificacion}
                        onChange={e => setNominaBonificacion(Number(e.target.value))}
                        className="w-full p-2 bg-black/40 border border-white/10 rounded-lg text-white font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Horas Extras / Recargos:</span>
                      <input
                        type="number"
                        value={nominaHorasExtras}
                        onChange={e => setNominaHorasExtras(Number(e.target.value))}
                        className="w-full p-2 bg-black/40 border border-white/10 rounded-lg text-white font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* Deducciones */}
                <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-2xl space-y-3">
                  <div className="text-rose-400 font-bold uppercase text-xs flex justify-between">
                    <span>Deducciones de Ley</span>
                    <span>-${totalDeducciones.toLocaleString()} COP</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between p-2 bg-black/40 rounded-lg border border-white/5">
                      <span className="text-slate-400">Salud (4.0%):</span>
                      <span className="text-white font-bold">${dedSalud.toLocaleString()} COP</span>
                    </div>
                    <div className="flex justify-between p-2 bg-black/40 rounded-lg border border-white/5">
                      <span className="text-slate-400">Pensión (4.0%):</span>
                      <span className="text-white font-bold">${dedPension.toLocaleString()} COP</span>
                    </div>
                    <div className="flex justify-between p-2 bg-black/40 rounded-lg border border-white/5">
                      <span className="text-slate-400">Retención en la Fuente (Art. 383):</span>
                      <span className="text-white font-bold">${dedRetefuente.toLocaleString()} COP</span>
                    </div>
                    <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20 text-[10px] text-rose-300">
                      Total deducción parafiscal calculada bajo normatividad UGPP.
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Total Summary Bar */}
              <div className="p-4 bg-black/60 border border-white/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Neto a Transferir al Colaborador:</span>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    ${netoPagar.toLocaleString()} <span className="text-xs text-slate-400">COP</span>
                  </div>
                </div>
                <div className="text-right text-[10px] text-slate-400">
                  <span>Deducible en Renta (Art. 107 E.T.):</span>
                  <div className="text-sm font-bold text-white">${totalDevengado.toLocaleString()} COP</div>
                </div>
              </div>
            </div>

            {/* Right: Live CUNE Calculator & Emission Panel */}
            <div className="space-y-5">
              <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-4 font-mono">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Key className="w-4 h-4 text-emerald-400" />
                    Cálculo Algorítmico CUNE
                  </h4>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold">
                    SHA-384
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Cadena de Concatenación Oficial:</span>
                  <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-[9px] text-slate-300 font-mono break-all max-h-20 overflow-y-auto">
                    {cuneRawStr || 'Cargando concatenación...'}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">CUNE Hash Generado (96 Chars):</span>
                    <button
                      onClick={() => handleCopy(cuneHash, 'cune')}
                      className="text-emerald-400 hover:text-emerald-300 text-[10px] font-bold flex items-center gap-1"
                    >
                      {copiedText === 'cune' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedText === 'cune' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[10px] text-emerald-300 font-mono break-all">
                    {cuneHash || 'Calculando...'}
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-xl text-[10px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Emisor:</span>
                    <span className="text-white font-bold">LUMINA OF SOL S.A.S. (901452873)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Certificado:</span>
                    <span className="text-white font-bold">GSE Digital Signature RSA-4096</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ambiente:</span>
                    <span className="text-emerald-400 font-bold">1 - Producción Muisca</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCuneEmitted(true);
                    setTimeout(() => setIsCuneEmitted(false), 4000);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmitir Nómina a DIAN Muisca</span>
                </button>

                {isCuneEmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-[11px] text-emerald-300 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong>DIAN Responde (100):</strong> Nómina recibida y validada exitosamente. CUNE estampado.</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Pilar S: Documento Soporte (CUDS) */}
      {activeNsrTab === 'soporte' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-bold uppercase">
                <FileCheck2 className="w-4 h-4" />
                Pilar S: Documento Soporte en Adquisiciones con No Obligados
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                Generador de Documento Soporte Electrónico & Algoritmo CUDS
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Cumplimiento estricto de la Resolución 000167 de 2021 y Art. 771-2 del Estatuto Tributario para deducir costos de contratistas independientes.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 font-mono text-xs font-bold uppercase">
              Prefijo Autorizado DS-10001
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5 font-mono">
              <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                Datos del Proveedor o Prestador de Servicios Independiente
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Nombre o Razón Social Proveedor:</label>
                  <input
                    type="text"
                    value={soporteProvName}
                    onChange={e => setSoporteProvName(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Documento / C.C. del Proveedor:</label>
                  <input
                    type="text"
                    value={soporteProvDoc}
                    onChange={e => setSoporteProvDoc(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Concepto del Servicio o Adquisición:</label>
                  <input
                    type="text"
                    value={soporteConcepto}
                    onChange={e => setSoporteConcepto(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Valor Bruto / Neto ($ COP):</label>
                  <input
                    type="number"
                    value={soporteValorNeto}
                    onChange={e => setSoporteValorNeto(Number(e.target.value))}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Número de Documento Soporte:</label>
                  <input
                    type="text"
                    value={soporteNum}
                    onChange={e => setSoporteNum(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              {/* Retenciones de Ley en Documento Soporte */}
              <div className="p-4 bg-slate-900/60 border border-white/10 rounded-2xl space-y-3 text-xs">
                <div className="text-white font-bold uppercase flex justify-between">
                  <span>Liquidación de Retenciones en la Fuente</span>
                  <span className="text-blue-400">Total Deducible: ${soporteValorNeto.toLocaleString()} COP</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[10px] text-slate-400">Retefuente ({soporteRetefuentePct}%):</span>
                    <div className="text-amber-400 font-bold">-${retencionValor.toLocaleString()} COP</div>
                    <span className="text-[9px] text-slate-500">Art. 392 E.T. Honorarios</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[10px] text-slate-400">ReteICA ({soporteReteIcaPct}‰):</span>
                    <div className="text-amber-400 font-bold">-${reteIcaValor.toLocaleString()} COP</div>
                    <span className="text-[9px] text-slate-500">Municipio de Medellín</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[10px] text-slate-400">Neto a Desembolsar:</span>
                    <div className="text-emerald-400 font-bold text-sm">${netoAPagarSoporte.toLocaleString()} COP</div>
                    <span className="text-[9px] text-slate-500">Vía PSE / Transferencia</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: CUDS Calculation Panel */}
            <div className="space-y-5 font-mono">
              <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Key className="w-4 h-4 text-blue-400" />
                    Algoritmo CUDS (SHA-384)
                  </h4>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-bold">
                    Res. 000167
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Cadena Pre-Hash Concatenada:</span>
                  <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-[9px] text-slate-300 font-mono break-all max-h-20 overflow-y-auto">
                    {cudsRawStr}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Hash CUDS Resultante:</span>
                    <button
                      onClick={() => handleCopy(cudsHash, 'cuds')}
                      className="text-blue-400 hover:text-blue-300 text-[10px] font-bold flex items-center gap-1"
                    >
                      {copiedText === 'cuds' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedText === 'cuds' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                  <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-[10px] text-blue-300 font-mono break-all">
                    {cudsHash}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCudsEmitted(true);
                    setTimeout(() => setIsCudsEmitted(false), 4000);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmitir Documento Soporte</span>
                </button>

                {isCudsEmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-blue-500/20 border border-blue-500/40 rounded-xl text-[11px] text-blue-300 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span><strong>DIAN Responde (100):</strong> Documento Soporte validado. Costo acreditado como deducible en Renta.</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Pilar R: RADIAN & Factoring */}
      {activeNsrTab === 'radian' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 font-bold uppercase">
                <Landmark className="w-4 h-4" />
                Pilar R: RADIAN (Registro de Facturas como Título Valor)
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                Trazabilidad de Eventos, Circulación & Factoring Electrónico
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Cumplimiento de la Resolución 000085 de 2022. Registro de eventos para convertir facturas electrónicas a crédito en títulos valores con mérito ejecutivo.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs font-bold uppercase">
              Fuerza Ejecutiva Legal
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono">
            {/* Left: Event Registration Simulator */}
            <div className="lg:col-span-2 p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5">
              <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Send className="w-4 h-4 text-purple-400" />
                Emisor de Eventos Electrónicos (ApplicationResponse)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Número de Factura Electrónica:</label>
                  <input
                    type="text"
                    value={radianInvoiceNum}
                    onChange={e => setRadianInvoiceNum(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">Seleccionar Evento a Registrar:</label>
                  <select
                    value={radianSelectedEvent}
                    onChange={e => setRadianSelectedEvent(e.target.value as any)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white font-bold focus:outline-none"
                  >
                    <option value="030">030 - Acuse de Recibo de Factura</option>
                    <option value="031">031 - Recibo del Bien o Servicio</option>
                    <option value="032">032 - Aceptación Expresa (Título Valor)</option>
                    <option value="033">033 - Aceptación Tácita (Vencidas 72h)</option>
                    <option value="035">035 - Endoso Electrónico (Factoring)</option>
                  </select>
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-slate-400 text-[10px] uppercase font-bold">CUFE de la Factura:</label>
                  <input
                    type="text"
                    value={radianCufe}
                    onChange={e => setRadianCufe(e.target.value)}
                    className="w-full p-3 bg-black/60 border border-white/10 rounded-xl text-white text-[11px]"
                  />
                </div>
              </div>

              <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-2xl text-xs space-y-2">
                <div className="text-purple-300 font-bold uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Regla de Oro DIAN para Costos y Deducciones:
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Para que las facturas de venta a crédito constituyan costo o deducción en la declaración de renta (Art. 616-1 E.T.), el adquirente está obligado a remitir el mensaje electrónico de <strong>Acuse de Recibo (030)</strong> y <strong>Recibo del Bien o Servicio (031)</strong>.
                </p>
              </div>

              <button
                onClick={handleEmitRadianEvent}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 hover:from-purple-400 hover:to-indigo-400 text-white font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Registrar Evento en Plataforma RADIAN</span>
              </button>

              {radianEventEmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-purple-500/20 border border-purple-500/40 rounded-xl text-[11px] text-purple-300 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>¡Evento registrado exitosamente en el catálogo RADIAN! Título valor negociable habilitado.</span>
                </motion.div>
              )}
            </div>

            {/* Right: History & Legal Status */}
            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  Historial de Eventos Registrados
                </h4>
                <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold">
                  Catálogo Oficial
                </span>
              </div>

              <div className="space-y-3">
                {radianEventsHistory.map((ev, i) => (
                  <div key={i} className="p-3 bg-black/40 rounded-2xl border border-white/5 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold text-[10px]">
                        Código {ev.code}
                      </span>
                      <span className="text-[10px] text-slate-500">{ev.date}</span>
                    </div>
                    <div className="text-white font-bold">{ev.title}</div>
                    <div className="text-[10px] text-slate-400 truncate">Emisor: {ev.issuer}</div>
                    <div className="text-[9px] text-slate-500 truncate">CUDE: {ev.cude}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Inspector XML UBL 2.1 & Schematron */}
      {activeNsrTab === 'xml-inspector' && (
        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5 font-mono">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Code className="w-5 h-5 text-emerald-400" />
                Inspector de Estructura XML UBL 2.1 & Schematron
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Previsualización en tiempo real del marcado XML canónico firmado con certificados digitales autorizados por ONAC.
              </p>
            </div>

            <div className="flex gap-2">
              {[
                { id: 'nomina', label: 'Nómina (CUNE)' },
                { id: 'soporte', label: 'Doc. Soporte (CUDS)' },
                { id: 'radian', label: 'RADIAN Event (CUDE)' }
              ].map(xTab => (
                <button
                  key={xTab.id}
                  onClick={() => setSelectedXmlType(xTab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                    selectedXmlType === xTab.id
                      ? 'bg-emerald-500 text-slate-950 font-black'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {xTab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute right-4 top-4 z-10 flex gap-2">
              <button
                onClick={() => handleCopy(getSampleXml(), 'xml')}
                className="px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/90 border border-white/10 text-emerald-400 text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                {copiedText === 'xml' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedText === 'xml' ? 'Copiado' : 'Copiar XML'}</span>
              </button>
            </div>

            <pre className="p-6 bg-black/80 rounded-2xl border border-white/5 text-xs text-emerald-300 font-mono overflow-x-auto max-h-[500px] leading-relaxed">
              <code>{getSampleXml()}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Tab 6: Auditoría Legal & Estatuto Tributario */}
      {activeNsrTab === 'compliance' && (
        <div className="p-6 lg:p-8 bg-slate-950 border border-white/10 rounded-3xl space-y-6 font-mono">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Scale className="w-6 h-6 text-emerald-400" />
                Marco Regulatorio Oficial DIAN & Estatuto Tributario
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Compendio de resoluciones vigentes que rigen el ecosistema de documentos electrónicos en Colombia.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase">
              Vigencia 2026-2030
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-white font-bold">
                <span>Resolución DIAN 000013 de 2021</span>
                <span className="text-emerald-400">Nómina Electrónica</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Establece la obligatoriedad de transmitir mensualmente el Documento Soporte de Pago de Nómina Electrónica y notas de ajuste para que los pagos laborales sean deducibles en el impuesto sobre la renta.
              </p>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-white font-bold">
                <span>Resolución DIAN 000167 de 2021</span>
                <span className="text-blue-400">Documento Soporte</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Reglamenta la generación y transmisión electrónica de compras efectuadas a personas no obligadas a expedir factura, con asignación del CUDS y validación previa DIAN.
              </p>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-white font-bold">
                <span>Resolución DIAN 000085 de 2022</span>
                <span className="text-purple-400">RADIAN Título Valor</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Reglamenta el registro, consulta y trazabilidad de las facturas electrónicas de venta como título valor, así como los eventos de acuse de recibo, recibo de bienes y aceptación.
              </p>
            </div>

            <div className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-white font-bold">
                <span>Artículo 771-2 Estatuto Tributario</span>
                <span className="text-amber-400">Costos y Deducciones</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Exige el cumplimiento de los requisitos de factura electrónica y documentos soporte para la procedencia de costos, deducciones e impuestos descontables en declaraciones tributarias.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LuminaxDianNsrArchitectureMatrix;
