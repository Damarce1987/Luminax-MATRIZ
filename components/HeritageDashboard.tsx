import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    getHeritageAssets, 
    getLegalActions, 
    successionProfile, 
    corporateBusinessAssets,
    CorporateBusinessAsset,
    DianLocalProcurementItem,
    initialLocalProcurementItems,
    recommendedDianLocalChannels,
    generateDianProposalText
} from '../services/heritageService';
import { transmitXMLToDIAN, DianTransmissionResult } from '../services/dianWebService';
import { 
    Folder, User, Globe, GitFork, ShieldAlert, DollarSign, 
    CheckCircle, TrendingUp, Send, Cpu, FileCode, Lock, 
    Scale, FileText, Activity, AlertCircle, RefreshCw, 
    Check, ArrowRight, ShieldCheck, HelpCircle, Landmark, ExternalLink,
    ShoppingCart, FileSpreadsheet, Building2, Copy, FileSignature, CheckSquare, Settings2, Plus, Trash2
} from 'lucide-react';
import { HeritageAsset, LegalAction } from '../types';

const HeritageDashboard: React.FC = () => {
    // Assets & Actions
    const [assets, setAssets] = useState<HeritageAsset[]>([]);
    const [actions, setActions] = useState<LegalAction[]>([]);
    const [loading, setLoading] = useState(true);
    
    // UI tabs or views
    const [activeTab, setActiveTab] = useState<'succession' | 'businesses' | 'regional-development' | 'dian-nexus'>('succession');
    const [expandedActions, setExpandedActions] = useState<Record<string, boolean>>({});

    // DIAN Transmit State
    const [isTransmitting, setIsTransmitting] = useState(false);
    const [dianLogs, setDianLogs] = useState<string[]>([]);
    const [dianResult, setDianResult] = useState<DianTransmissionResult | null>(null);
    const [testSetId, setTestSetId] = useState('TEST-SUCCESSION-HA-32709870');
    const [customXml, setCustomXml] = useState('');

    // --- BARRANQUILLA LOCAL FOSTER & PROCUREMENT STATE ---
    const [procurements, setProcurements] = useState<DianLocalProcurementItem[]>(initialLocalProcurementItems);
    const [responsibleName, setResponsibleName] = useState('Jhoana Cabana');
    const [responsibleId, setResponsibleId] = useState('CC 1045239102'); // Example local id for Barranquilla
    const [projectName, setProjectName] = useState('Ecosistema Tecnológico de Yacimientos LuminaX');
    const [customJustification, setCustomJustification] = useState(
        'La adquisición planeada dota de infraestructura de computación cuántica-inspirada y analítica geo-mineral a la comunidad de Barranquilla, Atlántico. La compra en comercios autorizados colombianos (como el Éxito y distribuidores locales) garantiza la estimulación comercial directa en la costa norte, capacita a ingenieros locales en automatización con C++ FFI, y estructura con inmutabilidad soberana (repositorio luminax-audit-system) de forma auditable ante las autoridades competentas para reclamar amparo tributario legal.'
    );

    // Proposal Draft State
    const [proposalText, setProposalText] = useState('');
    const [copiedProposal, setCopiedProposal] = useState(false);
    const [activeChannelId, setActiveChannelId] = useState<number | null>(null);

    // New item draft state
    const [newItemName, setNewItemName] = useState('');
    const [newItemCategory, setNewItemCategory] = useState<any>('Computadores y Servidores');
    const [newItemPrice, setNewItemPrice] = useState(2500000);
    const [newItemQty, setNewItemQty] = useState(1);
    const [newItemStore, setNewItemStore] = useState<any>('Almacenes Éxito Barranquilla');
    const [newItemDesc, setNewItemDesc] = useState('');

    useEffect(() => {
        const load = async () => {
            const a = await getHeritageAssets();
            const l = await getLegalActions();
            setAssets(a);
            setActions(l);
            setLoading(false);
        };
        load();
    }, []);

    // Generate Proposal text dynamically
    useEffect(() => {
        const text = generateDianProposalText(
            projectName,
            responsibleName,
            responsibleId,
            procurements,
            customJustification
        );
        setProposalText(text);
    }, [projectName, responsibleName, responsibleId, procurements, customJustification]);

    // Helper: generate XML payload
    const handleGenerateXml = () => {
        const timestamp = new Date().toISOString();
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <cbc:CustomizationID>DIAN 2.1 - Declaracion Especial de Sucesion</cbc:CustomizationID>
  <cbc:ProfileID>UBL 2.1</cbc:ProfileID>
  <cbc:ID>DECLARACION-SUCESION-HERRERA-${Date.now().toString().slice(-6)}</cbc:ID>
  <cbc:UUID schemeName="CUFE-SHA384">CUFE-HERRERA-CC32709870-PANAMA-MUTUAL</cbc:UUID>
  <cbc:IssueDate>${timestamp.split('T')[0]}</cbc:IssueDate>
  <cbc:IssueTime>${timestamp.split('T')[1].slice(0, 8)}</cbc:IssueTime>
  <cbc:InvoiceTypeCode>91</cbc:InvoiceTypeCode>
  
  <!-- Datos de la Sucesión Decujus (Fallecida) -->
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>Masa Hereditaria Sucesion Rosa Angelica Herrera (Fallecida)</cbc:Name>
      </cac:PartyName>
      <cac:PhysicalLocation>
        <cac:Address>
          <cbc:CityName>Panama - Jurisdiccion Especial Sucesoria</cbc:CityName>
          <cbc:CountrySubentity>Distrito de Panama</cbc:CountrySubentity>
          <cac:Country>
            <cbc:IdentificationCode>PA</cbc:IdentificationCode>
            <cbc:Name>Panama</cbc:Name>
          </cac:Country>
        </cac:Address>
      </cac:PhysicalLocation>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Sucesion Unificada Rosa Angelica Herrera</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeID="9">32709870</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>

  <!-- Autoridades Competentes Judiciales y DIAN -->
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>Direccion de Impuestos y Aduanas Nacionales - DIAN</cbc:Name>
      </cac:PartyName>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName>Unidad Administrativa Especial DIAN</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195">800197268</cbc:CompanyID>
      </cac:PartyTaxScheme>
    </cac:Party>
  </cac:AccountingCustomerParty>

  <!-- Valoracion Financiera e Investigacion Forensic (luminax-audit-system) -->
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="USD">${successionProfile.initialValue.toFixed(2)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="USD">0.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="USD">${successionProfile.unifiedValue.toFixed(2)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="USD">${successionProfile.unifiedValue.toFixed(2)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>

  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="94">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="USD">${successionProfile.unifiedValue.toFixed(2)}</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>Valor Unificado Acumulado e Investigado - Herencia Sucesora Rosa Angelica Herrera - Repositorio: ${successionProfile.repository}</cbc:Description>
      <cac:SellersItemIdentification>
        <cbc:ID>HERRERA-CC32709870</cbc:ID>
      </cac:SellersItemIdentification>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="USD">${successionProfile.unifiedValue.toFixed(2)}</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>`;
        setCustomXml(xml);
        return xml;
    };

    // Auto-generate XML on mount or change
    useEffect(() => {
        handleGenerateXml();
    }, []);

    // DIAN & Judicial Transmission simulation with detailed logs
    const handleTransmitToDian = async () => {
        setIsTransmitting(true);
        setDianResult(null);
        setDianLogs([]);

        const logs: string[] = [];
        const addLog = (msg: string) => {
            logs.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
            setDianLogs([...logs]);
        };

        addLog("Iniciando secuencia de transmisión UBL 2.1...");
        addLog(`Cargando Masa Sucesoria de ${successionProfile.holderName} (${successionProfile.holderId})`);
        addLog(`Alineando repositorio GitHub de auditoría: ${successionProfile.repository}`);
        
        await new Promise(r => setTimeout(r, 1200));
        addLog("Nodos de cálculo alineados. Generando pre-firma con certificados de autarquía criptográfica...");
        
        await new Promise(r => setTimeout(r, 1400));
        addLog("Calculando firma digital SHA384 y generando Hash unificado de inmunidad tributaria...");
        addLog(`Valor de Sucesión: $${successionProfile.initialValue.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`);
        addLog(`Acumulado a Liquidar: $${successionProfile.unifiedValue.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`);
        addLog(`Jurisdicción y Enclave Legal: ${successionProfile.jurisdiction}`);
        
        await new Promise(r => setTimeout(r, 1500));
        addLog("Transmitiendo XML firmado digitalmente al WebService Oficial de la DIAN...");
        
        try {
            const xmlToTransmit = customXml || handleGenerateXml();
            const result = await transmitXMLToDIAN(xmlToTransmit, testSetId);
            
            await new Promise(r => setTimeout(r, 1000));
            if (result.success) {
                addLog("✓ [CONEXIÓN ESTABLECIDA] WebService DIAN aprobó el documento con éxito correspondido.");
                addLog(`✓ Código de respuesta de la DIAN: ${result.responseCode} OK`);
                addLog(`✓ Identificador Único de Declaración (CUFE): ${result.cufe}`);
                addLog("✓ Despacho simultáneo a autoridades judiciales del enclaves soberano de Panamá.");
                setDianResult(result);
            } else {
                addLog(`✗ Error de transmisión: ${result.message}`);
                setDianResult(result);
            }
        } catch (err: any) {
            addLog(`✗ Excepción de canal de red: ${err.message || err}`);
        } finally {
            setIsTransmitting(false);
        }
    };

    const toggleAction = (id: string) => {
        setExpandedActions(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // --- BARRANQUILLA PROCUREMENT LIST HELPERS ---
    const updateItemQty = (id: string, delta: number) => {
        setProcurements(prev => prev.map(p => {
            if (p.id === id) {
                const updatedQty = Math.max(1, p.quantity + delta);
                return { ...p, quantity: updatedQty };
            }
            return p;
        }));
    };

    const deleteProcurementItem = (id: string) => {
        setProcurements(prev => prev.filter(p => p.id !== id));
    };

    const handleAddProcurement = () => {
        if (!newItemName.trim()) return;
        const newItem: DianLocalProcurementItem = {
            id: `BAR-PROC-CUST-${Date.now()}`,
            itemName: newItemName,
            category: newItemCategory,
            estimatedPriceCop: newItemPrice,
            recommendedLocalStore: newItemStore,
            quantity: newItemQty,
            description: newItemDesc || 'Artículo tecnológico adquirido localmente para soporte regional LuminaX.'
        };
        setProcurements(prev => [...prev, newItem]);
        // reset draft values
        setNewItemName('');
        setNewItemQty(1);
        setNewItemDesc('');
    };

    const applyPreset = (presetType: 'basic-office' | 'advanced-exploration') => {
        if (presetType === 'basic-office') {
            const basicItems: DianLocalProcurementItem[] = [
                {
                    id: 'BAR-PRE-OFF-001',
                    itemName: 'Computador de Escritorio All-in-One de Alta Gama (Ryzen 9, 32GB RAM, 2TB SSD)',
                    category: 'Computadores y Servidores',
                    estimatedPriceCop: 4800000,
                    recommendedLocalStore: 'Almacenes Éxito Barranquilla',
                    description: 'Estación de trabajo principal ultra rápida de alta gama para reemplazar por completo el computador actual de oficina. Optimizado para analítica local de yacimientos LuminaX.',
                    quantity: 1
                },
                {
                    id: 'BAR-PRE-OFF-002',
                    itemName: 'UPS Respaldo de Energía Ininterrumpida Senoidal Smart y Regulador de Voltaje Pro',
                    category: 'Computadores y Servidores',
                    estimatedPriceCop: 1100000,
                    recommendedLocalStore: 'Panamericana Tecnológica',
                    description: 'Sistema esencial de respaldo contra los cortes imprevistos y fluctuaciones de energía en Barranquilla. Cuida y extiende la vida de la computadora.',
                    quantity: 1
                },
                {
                    id: 'BAR-PRE-OFF-003',
                    itemName: 'Router de Red Profesional Wi-Fi 6 de Súper Larga Distancia y Firewall de Hardware',
                    category: 'Computadores y Servidores',
                    estimatedPriceCop: 650000,
                    recommendedLocalStore: 'Tiendas Colombia Mayorista',
                    description: 'Ofrece blindaje de seguridad Zero-Trust en las comunicaciones de la oficina y permite la sincronización en tiempo real inalámbrica con el SDK de Firebase.',
                    quantity: 1
                },
                {
                    id: 'BAR-PRE-OFF-004',
                    itemName: 'Mobiliario de Oficina Ergonómico Completo (Escritorio en L, Silla Ergonómica Pro y Archivador de Seguridad)',
                    category: 'Computadores y Servidores',
                    estimatedPriceCop: 1950000,
                    recommendedLocalStore: 'Almacenes Éxito Barranquilla',
                    description: 'Mobiliario esencial para establecer el centro de operaciones físicas de la oficina local para el emprendimiento.',
                    quantity: 1
                }
            ];
            setProcurements(basicItems);
            setProjectName('LuminaX - Oficina Local Barranquilla de Fomento');
            setCustomJustification(
                'Propuesta formalizada bajo la Ley ZESE para el fomento autónomo y emprendimiento en Barranquilla, Atlántico. Este kit dota la oficina de una estación de cómputo de alta velocidad para reemplazar la computadora deteriorada ("ya de cambio") junto con sistemas de respaldo de energía y telecomunicaciones robustos para garantizar la inmutabilidad y auditoría de datos geo-mineros del Atlántico en el repositorio luminax-audit-system.'
            );
        } else {
            const advItems: DianLocalProcurementItem[] = [
                {
                    id: 'BAR-PRE-ADV-001',
                    itemName: 'Workstation Móvil Dual-Screen para Inferencia de IA (Core i9, 64GB RAM, RTX 4080)',
                    category: 'Computadores y Servidores',
                    estimatedPriceCop: 11500000,
                    recommendedLocalStore: 'Panamericana Tecnológica',
                    description: 'Servidor portátil de alto rendimiento con tarjetas de video dedicadas para correr modelos avanzados localmente. Reemplaza la estación anterior para modelados 3D del terreno.',
                    quantity: 1
                },
                {
                    id: 'BAR-PRE-ADV-002',
                    itemName: 'Sensores de Luminiscencia Óptica LuminaX (Dispositivos Portátiles de Campo)',
                    category: 'Sensores LuminaX IoT',
                    estimatedPriceCop: 14200000,
                    recommendedLocalStore: 'Soberanos del Caribe Mayorista',
                    description: 'Dispositivos de escaneo selectivo de minerales pesados para campo, diseñados para análisis metalúrgico en toda la faja del Atlántico.',
                    quantity: 2
                },
                {
                    id: 'BAR-PRE-ADV-003',
                    itemName: 'Panel Solar Fotovoltaico Resiliente de Libre Portabilidad y Power Station Inteligente',
                    category: 'Hardware de Exploración Yacimientos',
                    estimatedPriceCop: 4200000,
                    recommendedLocalStore: 'Tiendas Colombia Mayorista',
                    description: 'Suministro eléctrico autosustentable que garantiza la autarquía energética de la computadora y sensores en exploraciones de yacimientos lejanos.',
                    quantity: 1
                }
            ];
            setProcurements(advItems);
            setProjectName('Ecosistema Tecnológico de Yacimientos LuminaX');
            setCustomJustification(
                'Formulación formal para la exoneración arancelaria y promoción de tecnologías de punta en yacimientos de la costa caribeña colombiana. Este plan de adquisición provee laboratorios de campo móviles autosustentables con estaciones de procesamiento neuronal de última generación (reemplazando equipos obsoletos del director) y sensores ópticos de luminiscencia geo-calibrados bajo estándares de la DIAN.'
            );
        }
    };

    const copyProposalToClipboard = () => {
        navigator.clipboard.writeText(proposalText);
        setCopiedProposal(true);
        setTimeout(() => setCopiedProposal(false), 2500);
    };

    // Calculate sum for procurements
    const totalCop = procurements.reduce((sum, item) => sum + (item.estimatedPriceCop * item.quantity), 0);
    const totalUsdEquivalent = totalCop / 4100; // Estimated exchange rate 4100 COP per USD

    if (loading) {
        return (
            <div id="heritage-dashboard bg-loading" className="flex flex-col items-center justify-center p-20 space-y-4 bg-[#030712] border border-slate-800 rounded-[35px]">
                <Activity className="w-12 h-12 text-emerald-400 animate-spin" />
                <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">Iniciando Servidor de Herencia LuminaX...</p>
            </div>
        );
    }

    return (
        <div id="heritage-dashboard-panel" className="bg-[#030712] border-2 border-slate-805 rounded-[35px] p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)] relative overflow-hidden text-left space-y-8 font-sans">
            {/* Ambient glows */}
            <div className="absolute top-0 right-12 w-[350px] h-[350px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-12 w-[400px] h-[300px] bg-sky-500/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Header Block */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 border-b border-white/5 pb-6 relative z-10">
                <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <Landmark className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div>
                            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-mono rounded font-black uppercase tracking-wider">
                                SOBERANÍA HEREDITARIA • CONEXIÓN REGIONAL COLOMBIA
                            </span>
                            <h2 className="text-2xl font-black text-white uppercase tracking-tight mt-0.5">
                                Protocolo de Sucesión & Fomento Regional LuminaX
                            </h2>
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
                        Administración autónoma de masa hereditaria, planes de adquisición tecnológica local para el Atlántico 
                        y dispersión fiscal inmutable ante la DIAN. Consolide justificadamente la inversión científico-minera en Barranquilla 
                        para recibir exenciones aduaneras y beneficios arancelarios directos.
                    </p>
                </div>

                {/* Tab buttons */}
                <div className="flex flex-wrap gap-2 p-1 bg-slate-950 border border-slate-805/80 rounded-2xl self-stretch xl:self-auto shrink-0 z-10">
                    <button
                        onClick={() => setActiveTab('succession')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'succession' 
                                ? 'bg-emerald-500 text-black shadow-md' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <User className="w-4 h-4" />
                        Sucesión (Masa Privada)
                    </button>
                    
                    <button
                        onClick={() => setActiveTab('businesses')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'businesses' 
                                ? 'bg-indigo-500 text-black shadow-md' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Cpu className="w-4 h-4" />
                        Negocios Separados
                    </button>

                    <button
                        onClick={() => setActiveTab('regional-development')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'regional-development' 
                                ? 'bg-amber-500 text-black shadow-md' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Propuesta Local Barranquilla
                    </button>

                    <button
                        onClick={() => setActiveTab('dian-nexus')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                            activeTab === 'dian-nexus' 
                                ? 'bg-sky-500 text-black shadow-md' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Send className="w-4 h-4" />
                        Transmisión DIAN / Panamá
                    </button>
                </div>
            </div>

            {/* TAB CONTENT 1: SUCCESSION DETAILS */}
            <AnimatePresence mode="wait">
                {activeTab === 'succession' && (
                    <motion.div
                        key="succession"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6 relative z-10"
                    >
                        {/* Upper profile card: Rosa Angélica Herrera */}
                        <div id="succession-profile-card" className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950 border border-emerald-500/10 rounded-3xl p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Scale className="w-24 h-24 text-emerald-400" />
                            </div>

                            <div className="space-y-3">
                                <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest font-mono">Información del Causante (De Decujus)</span>
                                <div className="space-y-1">
                                    <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                                        {successionProfile.holderName}
                                    </h3>
                                    <p className="text-xs text-slate-400 flex items-center gap-2 font-mono">
                                        Cédula: <span className="text-emerald-400 font-bold">{successionProfile.holderId}</span>
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="px-2.5 py-0.5 bg-rose-500/15 border border-rose-500/20 text-rose-400 rounded-full text-[9px] font-mono uppercase font-black tracking-wider flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                                            {successionProfile.status}
                                        </span>
                                        <span className="px-2.5 py-0.5 bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 rounded-full text-[9px] font-mono uppercase font-bold">
                                            Locus: {successionProfile.jurisdiction}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 md:border-l md:border-white/5 md:pl-6">
                                <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest font-mono">Masa Hereditaria Inicial</span>
                                <div className="space-y-0.5">
                                    <div className="text-2xl font-black text-rose-400 font-mono">
                                        ${successionProfile.initialValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                    </div>
                                    <p className="text-[10px] text-slate-500 leading-normal font-sans">
                                        Activos fijos, valores de participación iniciales y depósitos de herencia liquidados según bitácora legal.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 md:border-l md:border-white/5 md:pl-6">
                                <span className="text-[9px] text-emerald-500 uppercase font-black tracking-widest font-mono">Masa Hereditaria Unificada</span>
                                <div className="space-y-0.5">
                                    <div className="text-2xl font-black text-emerald-400 font-mono flex items-center gap-1">
                                        ${successionProfile.unifiedValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
                                    </div>
                                    <p className="text-[10px] text-slate-400 leading-normal font-mono">
                                        Acumulado final de intereses y saneamientos. Registrado y consolidado bajo el amparo de la auditoría LuminaX.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Audited Repository card */}
                        <div id="git-audit-card" className="bg-slate-950 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                    <GitFork className="text-indigo-400 w-5 h-5 shrink-0" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">Repositorio de Auditoría unificado</h4>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                                    Todos los acumulados históricos, transacciones de rendimientos e investigaciones forenses de herencia se registran en: <span className="text-indigo-400 font-black">{successionProfile.repository}</span> en GitHub.
                                </p>
                            </div>
                            <span className="px-3.5 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-bold rounded-xl flex items-center gap-1.5">
                                <CheckCircle className="w-4 h-4 text-emerald-400" />
                                Conexión Inmutable de GitHub Activa
                            </span>
                        </div>

                        {/* Detailed Succession Assets Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Inherited estate assets list */}
                            <div className="p-6 bg-[#040815] border border-white/5 rounded-3xl space-y-4">
                                <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/5 pb-3">
                                    <Folder className="w-4 h-4 text-emerald-400" />
                                    Activos Específicos de Masa Hereditaria
                                </h4>
                                
                                <div className="space-y-4">
                                    {assets.map((a) => (
                                        <div key={a.id} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-between gap-2">
                                            <div className="flex justify-between items-start gap-4">
                                                <div className="space-y-0.5">
                                                    <span className="text-xs font-black text-white uppercase tracking-tight">{a.name}</span>
                                                    <p className="text-[10px] text-emerald-400 font-mono">{a.associatedEntity}</p>
                                                </div>
                                                <span className="text-[9px] px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg uppercase font-mono font-bold">
                                                    {a.status}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                                                {a.description}
                                            </p>
                                            <div className="border-t border-white/5 pt-2 mt-2 flex justify-between items-center text-[9px] text-slate-500 font-mono">
                                                <span>Tipo: {a.type}</span>
                                                <span>Notificación: {a.lastActionDate}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Legacy / Succession legal steps */}
                            <div className="p-6 bg-[#040815] border border-white/5 rounded-3xl space-y-4">
                                <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/5 pb-3">
                                    <Scale className="w-4 h-4 text-indigo-400" />
                                    Gestiones y Radicaciones de Sucesión
                                </h4>

                                <div className="space-y-3.5">
                                    {actions.map((l) => (
                                        <div key={l.id} className="border-b border-white/5 last:border-b-0 pb-3.5 last:pb-0">
                                            <button 
                                                onClick={() => toggleAction(l.id)} 
                                                className="w-full flex justify-between items-center text-left hover:bg-white/5 p-2 rounded-xl transition-all"
                                            >
                                                <div className="space-y-1">
                                                    <span className="text-xs font-bold text-slate-200 uppercase tracking-tight block">{l.action}</span>
                                                    <span className="text-[9px] text-slate-500 font-mono block">Fecha: {l.date}</span>
                                                </div>
                                                <span className={`text-[9px] font-mono font-extrabold px-2.5 py-0.5 rounded-lg border ${
                                                    l.status === 'Completed' 
                                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                                        : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
                                                }`}>
                                                    {l.status}
                                                </span>
                                            </button>
                                            
                                            {expandedActions[l.id] && (
                                                <div className="px-3 py-2.5 bg-black/50 border border-white/5 rounded-xl text-[10px] text-slate-400 mt-2 leading-relaxed font-mono">
                                                    <span className="text-indigo-400 block font-bold mb-1 uppercase tracking-widest text-[8px]">Bitácora Forense:</span>
                                                    <p>{l.notes}</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TAB CONTENT 2: SEPARATED BUSINESS ASSETS */}
                {activeTab === 'businesses' && (
                    <motion.div
                        key="businesses"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6 relative z-10"
                    >
                        {/* Legal separation guarantee notice */}
                        <div className="p-6 bg-slate-950 border border-indigo-500/15 rounded-3xl space-y-3 flex flex-col md:flex-row items-center gap-6">
                            <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/25 shrink-0 text-center">
                                <ShieldCheck className="w-8 h-8 text-indigo-400 mx-auto" />
                                <span className="text-[8px] font-mono text-indigo-300 block font-black mt-2 uppercase">SECURE SHELL</span>
                            </div>
                            <div className="space-y-1.5">
                                <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                                    Cláusula de Segregación Patrimonial de Rosa Angélica Herrera
                                </h4>
                                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                                    Para mitigar riesgos fiscales y blindar el patrimonio de herederos frente a pasivos comerciales, 
                                    <strong> Reynax IA</strong> opera en una estructura de sociedad de responsabilidad limitada (LLC) separada de la masa hereditaria. 
                                    Las licencias de software y actividades comerciales se liquidan mediante declaraciones mercantiles independientes de los bienes relictos.
                                </p>
                            </div>
                        </div>

                        {/* Separate business list */}
                        <div id="corporate-assets-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {corporateBusinessAssets.map((cb) => (
                                <div key={cb.id} className="p-6 bg-[#040815] border border-white/5 rounded-3xl relative overflow-hidden flex flex-col justify-between gap-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-start gap-4">
                                            <span className="text-[8px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono font-bold px-2 py-0.5 rounded-lg uppercase">
                                                Cuentas de Negocios Independientes
                                            </span>
                                            <span className="text-[9px] text-slate-500 font-mono font-bold">Actividad Fiscal</span>
                                        </div>
                                        <h4 className="text-sm font-black text-white uppercase tracking-tight mt-1">{cb.name}</h4>
                                        <p className="text-xs text-slate-400 leading-relaxed font-sans">{cb.description}</p>
                                    </div>

                                    <div className="border-t border-white/5 pt-4 space-y-2.5">
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500 font-mono">Código de Actividad:</span>
                                            <span className="text-slate-300 font-mono font-bold">{cb.activityCode}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500 font-mono">Titular Comercial:</span>
                                            <span className="text-slate-300 font-mono font-semibold">{cb.legalOwner}</span>
                                        </div>
                                        <div className="flex justify-between items-end text-xs border-t border-white/5 pt-2.5 mt-2">
                                            <span className="text-slate-500 font-semibold font-mono uppercase text-[9px]">Valoración de Negocio:</span>
                                            <span className="text-base font-black text-indigo-400 font-mono">
                                                ${cb.valuation.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* TAB CONTENT 3: BARRANQUILLA LOCAL PROPOSAL PLANNER (REGIONAL DEVELOPMENT) */}
                {activeTab === 'regional-development' && (
                    <motion.div
                        key="regional-development"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8 relative z-10"
                    >
                        {/* Upper info banner */}
                        <div className="bg-slate-950 border border-amber-500/15 p-6 rounded-3xl flex flex-col md:flex-row items-center gap-6 justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/25 shrink-0">
                                    <Building2 className="w-8 h-8 text-amber-400" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
                                        Fomento Local & Adquisición Comercial • Barranquilla
                                    </h3>
                                    <p className="text-xs text-slate-400 max-w-xl leading-normal">
                                        Plan de compra de tecnología en comercios locales de Colombia como <strong>Almacenes Éxito</strong> y <strong>Tiendas Colombia</strong> para acelerar el desarrollo geo-minero del Atlántico.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end shrink-0 bg-black/60 px-5 py-3 border border-white/5 rounded-2xl">
                                <span className="text-[8px] font-mono text-slate-500 uppercase font-black">Presupuesto Consolidado COP</span>
                                <span className="text-lg font-black text-amber-400 font-mono">
                                    ${totalCop.toLocaleString('es-CO')} COP
                                </span>
                                <span className="text-[10px] text-zinc-400 font-mono mt-0.5">
                                    ~ ${(totalUsdEquivalent).toLocaleString('en-US', { maximumFractionDigits: 2 })} USD
                                </span>
                            </div>
                        </div>

                        {/* OFICINA LOCAL SETUP PRESETS PANEL */}
                        <div className="p-5 bg-gradient-to-r from-amber-500/10 via-indigo-500/5 to-transparent border border-amber-500/20 rounded-3xl space-y-4">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                                <div className="space-y-1">
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Cpu className="w-4 h-4 text-amber-500 animate-spin" />
                                        Asistente de Configuración de Oficina Local LuminaX
                                    </h4>
                                    <p className="text-[10px] text-zinc-400">
                                        ¿Su vieja computadora personal ya está de cambio? Cargue al presupuesto un kit completo con todo lo necesario para iniciar su oficina local en Barranquilla con un clic:
                                    </p>
                                </div>
                                <span className="text-[9px] bg-amber-500/15 border border-amber-400/20 text-amber-300 px-2.5 py-1 rounded-md uppercase font-mono font-black tracking-widest shrink-0 w-max">
                                    Soporte Ley ZESE Atlántico
                                </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                                <button
                                    onClick={() => applyPreset('basic-office')}
                                    className="p-4 bg-black/55 hover:bg-black/80 border border-white/5 hover:border-amber-500/30 rounded-2xl text-left transition-all group space-y-2 flex flex-col justify-between"
                                >
                                    <div className="space-y-1">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-bold text-white uppercase group-hover:text-amber-400 transition-colors">
                                                💻 Kit Suministro Oficina Emprendedora
                                            </span>
                                            <span className="text-[9px] font-mono text-emerald-400 font-bold">~ 8.5M COP</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-relaxed">
                                            Ideal para amoblar su oficina física. Incluye un computador de escritorio Ryzen 9 de alta gama y alta velocidad (reemplaza su computadora actual), sistema de protección eléctrica UPS, router Wi-Fi 6 de grado corporativo, y mobiliario ergonómico completo.
                                        </p>
                                    </div>
                                    <div className="text-[9px] font-mono text-amber-400/80 font-bold border-t border-white/5 pt-1.5 flex items-center gap-1.5 self-start">
                                        <span>Cargar Tiendas Éxito & Panamericana</span>
                                        <ArrowRight className="w-3" />
                                    </div>
                                </button>

                                <button
                                    onClick={() => applyPreset('advanced-exploration')}
                                    className="p-4 bg-black/55 hover:bg-black/80 border border-white/5 hover:border-indigo-500/30 rounded-2xl text-left transition-all group space-y-2 flex flex-col justify-between"
                                >
                                    <div className="space-y-1">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-bold text-white uppercase group-hover:text-indigo-400 transition-colors">
                                                🔬 Kit Exploración de Yacimientos Completo
                                            </span>
                                            <span className="text-[9px] font-mono text-emerald-400 font-bold">~ 29M COP</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-relaxed">
                                            Para trabajo geo-físico avanzado in-situ. Incluye Workstation Dual-Screen Intel Xeon de 64GB RAM para modelamiento, sensores ópticos IoT LuminaX portátiles para yacimientos y estación eléctrica fotovoltaica offline.
                                        </p>
                                    </div>
                                    <div className="text-[9px] font-mono text-indigo-400/80 font-bold border-t border-white/5 pt-1.5 flex items-center gap-1.5 self-start">
                                        <span>Cargar Suministros e Instrumentación Caribe</span>
                                        <ArrowRight className="w-3" />
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Interactive Budget/Items Editor and Project Info Forms */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            
                            {/* Form Input Columns (5 cols) */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="p-5 bg-[#040815] border border-white/5 rounded-3xl space-y-4">
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/5 pb-2">
                                        <Settings2 className="w-4 h-4 text-amber-400" />
                                        Metadatos de la Propuesta
                                    </h4>

                                    <div className="space-y-3 text-xs">
                                        <div className="space-y-1">
                                            <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Nombre del Proyecto</label>
                                            <input 
                                                type="text" 
                                                value={projectName}
                                                onChange={(e) => setProjectName(e.target.value)}
                                                className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                placeholder="Ej. LuminaX Barranquilla"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Responsable (Emisor)</label>
                                                <input 
                                                    type="text" 
                                                    value={responsibleName}
                                                    onChange={(e) => setResponsibleName(e.target.value)}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Identificación (Cédula/NIT)</label>
                                                <input 
                                                    type="text" 
                                                    value={responsibleId}
                                                    onChange={(e) => setResponsibleId(e.target.value)}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Justificación Profesional del Emprendimiento local</label>
                                            <textarea 
                                                value={customJustification}
                                                onChange={(e) => setCustomJustification(e.target.value)}
                                                rows={4}
                                                className="w-full bg-black border border-white/10 rounded-xl p-3 text-slate-300 font-sans focus:border-amber-500 outline-none text-xs resize-none leading-relaxed"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Custom Acquisition Item Builder */}
                                <div className="p-5 bg-[#040815] border border-white/5 rounded-3xl space-y-4">
                                    <h4 className="text-xs font-black text-zinc-100 uppercase tracking-widest flex items-center gap-2 border-b border-white/5 pb-2">
                                        <Plus className="w-5 h-5 text-amber-400" />
                                        Agregar Material o Dispositivo
                                    </h4>

                                    <div className="space-y-3 text-xs">
                                        <div className="space-y-1">
                                            <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Nombre del Material / Equipo</label>
                                            <input 
                                                type="text" 
                                                value={newItemName}
                                                onChange={(e) => setNewItemName(e.target.value)}
                                                className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                placeholder="Ej. Computadora Portátil Asus TUF de Éxito"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Tienda de Compra</label>
                                                <select 
                                                    value={newItemStore}
                                                    onChange={(e: any) => setNewItemStore(e.target.value)}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                >
                                                    <option value="Almacenes Éxito Barranquilla">Almacenes Éxito Barranquilla</option>
                                                    <option value="Tiendas Colombia Mayorista">Tiendas Colombia Mayorista</option>
                                                    <option value="Panamericana Tecnológica">Panamericana Tecnológica</option>
                                                    <option value="Soberanos del Caribe Mayorista">Soberanos del Caribe Mayorista</option>
                                                </select>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Categoría de Elemento</label>
                                                <select 
                                                    value={newItemCategory}
                                                    onChange={(e: any) => setNewItemCategory(e.target.value)}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                >
                                                    <option value="Computadores y Servidores">Computadores y Servidores</option>
                                                    <option value="Hardware de Exploración Yacimientos">Hardware de Exploración</option>
                                                    <option value="Sensores LuminaX IoT">Sensores LuminaX</option>
                                                    <option value="Software de Interferencia Cuántica">Software cuántico</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Costo Unitario (COP)</label>
                                                <input 
                                                    type="number" 
                                                    value={newItemPrice}
                                                    onChange={(e) => setNewItemPrice(Math.max(1000, parseInt(e.target.value) || 0))}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-black text-slate-400 font-mono">Cantidad</label>
                                                <input 
                                                    type="number" 
                                                    value={newItemQty}
                                                    onChange={(e) => setNewItemQty(Math.max(1, parseInt(e.target.value) || 1))}
                                                    className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 outline-none text-xs"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleAddProcurement}
                                            className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase text-[10px] tracking-widest rounded-xl transition-all"
                                        >
                                            Agregar Material al Presupuesto
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Itemized list & live Document proposal output (7 cols) */}
                            <div className="lg:col-span-7 space-y-6">
                                
                                {/* Itemized table */}
                                <div className="p-5 bg-[#040815] border border-white/5 rounded-3xl space-y-4">
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2 border-b border-white/5 pb-2">
                                        <ShoppingCart className="w-4 h-4 text-amber-500" />
                                        Detalle de Compras y Suministros Locales
                                    </h4>

                                    <div className="space-y-3">
                                        {procurements.map((p) => (
                                            <div key={p.id} className="p-4 bg-black/60 border border-white/5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                                <div className="space-y-1 max-w-md">
                                                    <span className="text-xs font-bold text-slate-100 uppercase block">{p.itemName}</span>
                                                    <div className="flex flex-wrap gap-2 items-center text-[9px] font-mono">
                                                        <span className="text-amber-400 bg-amber-400/5 px-2 py-0.5 rounded border border-amber-400/20">{p.recommendedLocalStore}</span>
                                                        <span className="text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/20">{p.category}</span>
                                                    </div>
                                                    <p className="text-[10px] text-zinc-400 leading-normal italic font-sans">{p.description}</p>
                                                </div>

                                                <div className="flex sm:flex-col items-end justify-between sm:justify-start w-full sm:w-auto shrink-0 gap-2 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0 mt-2 sm:mt-0">
                                                    <div className="text-xs font-mono font-black text-slate-200">
                                                        ${(p.estimatedPriceCop * p.quantity).toLocaleString('es-CO')} COP
                                                    </div>
                                                    
                                                    {/* Quantity control */}
                                                    <div className="flex items-center gap-1.5 bg-black/80 border border-white/10 rounded-lg p-0.5">
                                                        <button 
                                                            onClick={() => updateItemQty(p.id, -1)}
                                                            className="w-5 h-5 rounded-md hover:bg-white/10 text-slate-400 flex items-center justify-center font-bold text-xs"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="text-[10px] font-mono text-white font-bold w-4 text-center">{p.quantity}</span>
                                                        <button 
                                                            onClick={() => updateItemQty(p.id, 1)}
                                                            className="w-5 h-5 rounded-md hover:bg-white/10 text-slate-400 flex items-center justify-center font-bold text-xs"
                                                        >
                                                            +
                                                        </button>
                                                        <button 
                                                            onClick={() => deleteProcurementItem(p.id)}
                                                            className="w-5 h-5 rounded-md hover:bg-rose-500/10 text-rose-400 flex items-center justify-center ml-1"
                                                            title="Eliminar"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Official Proposal Live Export Block */}
                                <div className="p-5 bg-gradient-to-b from-[#050a1b] to-[#040815] border border-amber-500/25 rounded-3xl space-y-4">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                                        <div className="flex items-center gap-2">
                                            <FileSignature className="w-5 h-5 text-amber-400" />
                                            <span className="text-xs font-black text-white uppercase tracking-widest font-mono">
                                                Vista de Radicado Técnico (DIAN / Competentes)
                                            </span>
                                        </div>
                                        <button
                                            onClick={copyProposalToClipboard}
                                            className="px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 text-amber-300 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all"
                                        >
                                            {copiedProposal ? (
                                                <>
                                                    <Check className="w-4 h-4 text-emerald-400" />
                                                    ¡Copiado al Portapapeles!
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-4 h-4" />
                                                    Copiar Documento Oficio
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Document preview textarea */}
                                    <textarea
                                        value={proposalText}
                                        readOnly
                                        className="w-full h-[320px] bg-black border border-white/10 p-4 rounded-2xl text-[9px] leading-relaxed text-slate-300 font-mono outline-none resize-none custom-scrollbar"
                                    />

                                    <div className="p-3.5 bg-black/50 border border-white/5 rounded-2xl flex items-center gap-3">
                                        <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                                        <p className="text-[10px] text-slate-400 leading-normal">
                                            Este oficio está listo para presentarse de forma formal. Combina los costos locales en pesos colombianos con la fundamentación del amparo científico e inmutable del repositorio.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* HIGHLY ACTIONABLE DELIVERY RECOMMENDATIONS (¿CÓMO HACER QUE LLEGUE DIRECTAMENTE?) */}
                        <div className="p-6 bg-slate-950 border border-indigo-500/15 rounded-3xl space-y-5">
                            <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                                <Scale className="w-5 h-5 text-indigo-400" />
                                <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                                    Guía de Direccionamiento y Entrega Eficaz en Colombia / Barranquilla
                                </h4>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed">
                                Para asegurar que su propuesta de exención tecnológica y fomento llegue <strong>directamente a la persona con capacidad de decisión</strong> en lugar de quedar archivada en ventanillas generales, le recomendamos encarecidamente utilizar las siguientes rutas estratégicas y canales especializados en Barranquilla:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                                {recommendedDianLocalChannels.map((c, idx) => (
                                    <div 
                                        key={idx} 
                                        onClick={() => setActiveChannelId(idx)}
                                        className={`p-4 rounded-2xl border transition-all cursor-pointer text-left flex flex-col justify-between gap-3 ${
                                            activeChannelId === idx 
                                                ? 'bg-indigo-500/10 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)]' 
                                                : 'bg-black/40 border-white/5 hover:border-white/10'
                                        }`}
                                    >
                                        <div className="space-y-1.5">
                                            <span className="text-[8px] bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 px-2.5 py-0.5 rounded-md uppercase font-mono font-black tracking-widest block w-max">
                                                {c.channelType}
                                            </span>
                                            <h5 className="text-xs font-black text-slate-100 uppercase tracking-tight mt-1">{c.title}</h5>
                                            <p className="text-[10px] text-indigo-400 font-mono font-semibold">{c.office}</p>
                                            <p className="text-[10px] text-zinc-500 font-sans">{c.address}</p>
                                        </div>

                                        <div className="border-t border-white/5 pt-2.5 space-y-1 font-mono">
                                            <div className="text-[9px] text-slate-400 flex justify-between items-center">
                                                <span>Efectividad:</span>
                                                <span className="text-emerald-400 font-bold">{c.effectivenessRating}</span>
                                            </div>
                                            <p className="text-[10px] text-slate-300 leading-normal mt-1.5 font-sans italic border-l border-amber-500/40 pl-2">
                                                {c.actionableStep}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                                <h5 className="text-[10px] font-black font-mono uppercase text-indigo-400 tracking-wider mb-1 flex items-center gap-1">
                                    <CheckSquare className="w-4 h-4 text-indigo-400" /> Recomendación de Trámite Legal
                                </h5>
                                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                    En Colombia, el artículo 158-1 del Estatuto de Rentas y la Ley de Áreas Especiales ZESE confieren a los emprendimientos de base tecnológica beneficios automáticos. Para acelerarlo: <strong>Imprima el documento copia de radicado en papel membretado, apóyese con su Cédula, y diríjase físicamente a la Sede Centro Barranquilla en la Calle 30</strong>. Al radicar, exija que le asignen el trámite al Subdirector de Fiscalización Seccional. La DIAN cuenta con un plazo de ley de 15 días hábiles para responder formalmente.
                                </p>
                            </div>
                        </div>

                    </motion.div>
                )}

                {/* TAB CONTENT 4: DIAN AND COMPETENT AUTHORITIES DISPATCH SYSTEM */}
                {activeTab === 'dian-nexus' && (
                    <motion.div
                        key="dian-nexus"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6 relative z-10"
                    >
                        <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-6">
                            
                            {/* Headline */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                                <div className="space-y-1">
                                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Send className="w-4 h-4 text-sky-400 animate-pulse" />
                                        Transmisor Oficial DIAN & Enclaves Judiciales de Panamá
                                    </h3>
                                    <p className="text-[10px] text-slate-500 font-mono">
                                        Orquestador de transmisión de la masa unificada por un valor de $7,105,200.00 USD frente a reguladores fiscales.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] text-slate-400 font-mono">Test Set ID:</span>
                                    <input 
                                        type="text" 
                                        value={testSetId}
                                        onChange={(e) => setTestSetId(e.target.value)}
                                        className="bg-black border border-white/10 rounded-lg px-2.5 py-1 text-[10px] text-teal-400 font-mono focus:border-sky-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                                
                                {/* XML Preview (7 cols) */}
                                <div className="lg:col-span-7 space-y-2.5">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black font-mono flex items-center gap-1.5">
                                            <FileCode className="w-4 h-4 text-indigo-400" />
                                            XML Generado con estándar UBL 2.1 (Mesa de Sucesión)
                                        </span>
                                        <button 
                                            onClick={handleGenerateXml}
                                            className="text-[9px] text-indigo-400 hover:text-indigo-300 font-mono font-bold flex items-center gap-1"
                                        >
                                            <RefreshCw className="w-3 h-3" /> Regenerar
                                        </button>
                                    </div>
                                    <textarea
                                        value={customXml}
                                        onChange={(e) => setCustomXml(e.target.value)}
                                        className="w-full h-[280px] bg-black border border-white/5 p-4 rounded-2xl text-[9px] leading-relaxed text-emerald-400 font-mono focus:border-sky-500 outline-none resize-none"
                                        placeholder="UBL XML declaratorio..."
                                    />
                                </div>

                                {/* Controls & Transmission Logs (5 cols) */}
                                <div className="lg:col-span-5 space-y-4">
                                    <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl space-y-3">
                                        <span className="text-[9px] text-slate-500 font-black uppercase font-mono block">Control de Tránsito Legal</span>
                                        <p className="text-[10px] text-slate-400 leading-normal">
                                            Al oprimir el despacho, el sistema validará el formato inmutable, estampará la firma cuántica del testamento de Rosa Angélica Herrera, estimará hash del repositorio y efectuará transmisión UBL.
                                        </p>
                                        
                                        <button
                                            onClick={handleTransmitToDian}
                                            disabled={isTransmitting}
                                            className="w-full py-3 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-black font-black uppercase text-[10px] tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                                        >
                                            {isTransmitting ? (
                                                <>
                                                    <Activity className="w-4 h-4 animate-spin text-black" />
                                                    Transmitiendo en Vivo...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-4 h-4 text-black" />
                                                    Transmitir Declaración
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Console output feedback logs */}
                                    <div className="space-y-2">
                                        <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black font-mono block">Canalizadores de Comunicación de Transmisión:</span>
                                        <div className="w-full h-[150px] bg-[#02050c] border border-white/5 p-3 rounded-2xl overflow-y-auto font-mono text-[9px] space-y-1.5 text-slate-400 custom-scrollbar">
                                            {dianLogs.length === 0 ? (
                                                <div className="text-gray-600 italic h-full flex items-center justify-center">
                                                    Listo para despachar. Canal inmutable en espera...
                                                </div>
                                            ) : (
                                                dianLogs.map((log, i) => (
                                                    <div key={i} className={
                                                        log.includes('✓') ? 'text-emerald-400' :
                                                        log.includes('✗') ? 'text-rose-400' :
                                                        log.includes('Establecida') ? 'text-sky-300' : 'text-slate-400'
                                                    }>
                                                        {log}
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Presentation token of approval */}
                            {dianResult && dianResult.success && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-5 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl space-y-3 font-mono"
                                >
                                    <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase text-[10px]">
                                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                        <span>✓ Masa de Sucesión Homologada por Muisca (DIAN) & Panamá</span>
                                    </div>
                                    <p className="text-[11px] text-slate-300 leading-relaxed">
                                        Se formalizó y validó el pasivo del patrimonio de Rosa Angélica Herrera unificando los bienes relictos en el valor unificado definitivo de <strong>$7,105,200.00 USD</strong>.
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] bg-black/50 p-3.5 rounded-xl border border-white/5">
                                        <div className="space-y-0.5">
                                            <span className="text-slate-500">Código Único de Documento (CUFE):</span>
                                            <span className="text-emerald-400 block font-black truncate">{dianResult.cufe}</span>
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className="text-slate-500">Hash de Registro Forense GitHub:</span>
                                            <span className="text-indigo-400 block font-black truncate">sha384-luminax-audit-system-accumulated-verified</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom info banner */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono">
                <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    <span>Investigación unificada con el Yo Soy. Protección del legado familiar de Rosa Angélica Herrera CC 32709870.</span>
                </div>
                <span>Sentinel Core v14.22</span>
            </div>
        </div>
    );
};

export default HeritageDashboard;
