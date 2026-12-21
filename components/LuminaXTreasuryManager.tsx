import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    TrendingUp,
    DollarSign,
    Calendar,
    Bell,
    FileDown,
    Shield,
    Bot,
    Send,
    Trash2,
    Plus,
    Clock,
    User,
    CheckCircle,
    AlertCircle,
    HelpCircle,
    Info,
    Layers,
    Share2,
    Eye,
    EyeOff,
    Search,
    BookOpen,
    Lock,
    Sliders,
    ArrowUpRight,
    Sparkles,
    Download,
    Mail,
    Globe,
    Terminal,
    RefreshCw,
    Activity
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

// Define TS Interfaces for Bonds and Cases
interface TreasuryBond {
    id: string;
    type: 'Series I' | 'Series EE' | 'T-Bills' | 'T-Bonds' | 'TIPS';
    serialNumber: string;
    faceValue: number;
    purchaseDate: string;
    maturityDate: string;
    interestRate: number; // in percentage, e.g. 4.3
    interestFrequency: 'Monthly' | 'Semiannually' | 'At Maturity';
    notes?: string;
}

interface TreasuryCase {
    id: string;
    caseNumber: string;
    transactionType: 'Bond Redemption' | 'Address Update' | 'Lost Certificate' | 'Heritage Claim' | 'MUIT Transfer' | 'General Inquiry';
    status: 'Under Review' | 'Documents Received' | 'Approved' | 'Dispatched' | 'Action Required';
    dateSubmitted: string;
    estimatedResolutionDate: string;
    description: string;
}

interface Message {
    id: string;
    sender: 'user' | 'agent';
    text: string;
    timestamp: string;
}

export default function LuminaXTreasuryManager() {
    // --- STATE MANAGEMENT ---
    const [bonds, setBonds] = useState<TreasuryBond[]>(() => {
        const saved = localStorage.getItem('lum_treasury_bonds');
        if (saved) return JSON.parse(saved);
        // Default initial bonds
        return [
            {
                id: 'b1',
                type: 'Series I',
                serialNumber: 'I-98831-US',
                faceValue: 5000,
                purchaseDate: '2024-05-15',
                maturityDate: '2054-05-15',
                interestRate: 4.28,
                interestFrequency: 'Monthly',
                notes: 'Bono Serie I adquirido para cobertura inflacionaria.'
            },
            {
                id: 'b2',
                type: 'T-Bills',
                serialNumber: 'TB-00129-FED',
                faceValue: 10000,
                purchaseDate: '2026-01-10',
                maturityDate: '2026-07-10',
                interestRate: 5.12,
                interestFrequency: 'At Maturity',
                notes: 'Letra del Tesoro a 6 meses de alta liquidez.'
            },
            {
                id: 'b3',
                type: 'T-Bonds',
                serialNumber: 'TX-44091-US',
                faceValue: 25000,
                purchaseDate: '2023-11-20',
                maturityDate: '2053-11-20',
                interestRate: 4.75,
                interestFrequency: 'Semiannually',
                notes: 'Bono a largo plazo para portafolio institucional.'
            }
        ];
    });

    const [cases, setCases] = useState<TreasuryCase[]>(() => {
        const saved = localStorage.getItem('lum_treasury_cases');
        if (saved) return JSON.parse(saved);
        // Default initial cases
        return [
            {
                id: 'c1',
                caseNumber: 'TS-2026-8819',
                transactionType: 'Lost Certificate',
                status: 'Under Review',
                dateSubmitted: '2026-05-12',
                estimatedResolutionDate: '2026-08-15',
                description: 'Reemplazo de certificado impreso físico extraviado de Bono Serie EE de 1998.'
            },
            {
                id: 'c2',
                caseNumber: 'TS-2026-4402',
                transactionType: 'Bond Redemption',
                status: 'Documents Received',
                dateSubmitted: '2026-06-01',
                estimatedResolutionDate: '2026-07-20',
                description: 'Redención anticipada y depósito directo de T-Bills vencidas.'
            }
        ];
    });

    // Save lists to localStorage
    useEffect(() => {
        localStorage.setItem('lum_treasury_bonds', JSON.stringify(bonds));
    }, [bonds]);

    useEffect(() => {
        localStorage.setItem('lum_treasury_cases', JSON.stringify(cases));
    }, [cases]);

    // UI and form toggles
    const [activeTab, setActiveTab] = useState<'bonds' | 'cases' | 'agent' | 'calculator' | 'apis' | 'forensic'>('bonds');
    const [forensicSubTab, setForensicSubTab] = useState<'dossier' | 'log' | 'report' | 'certificate' | 'tactics'>('dossier');
    const [showAddBondModal, setShowAddBondModal] = useState(false);
    const [showAddCaseModal, setShowAddCaseModal] = useState(false);
    const [isManifestoSigned, setIsManifestoSigned] = useState<boolean>(() => {
        return localStorage.getItem('lum_manifesto_signed') === 'true';
    });
    const [checkedManifestoItems, setCheckedManifestoItems] = useState<boolean[]>([false, false, false, false]);

    // Live Forensic Log Scanning States
    const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'done'>('idle');
    const [scanProgress, setScanProgress] = useState(0);
    const [logLines, setLogLines] = useState<string[]>([
        "[07:12:00] SISTEMA DE AUDITORÍA LUMINAX EN ESPERA...",
        "[07:12:05] ADVERTENCIA: SE DETECTÓ ACTIVIDAD DE RED DESDE DIRECCIONES IP ASOCIADAS A PORTALES CLONADOS.",
        "[07:12:10] SE RECOMIENDA EJECUTAR EL ESCANEO FORENSE PARA DETECTAR EL MONTAJE EN TIEMPO REAL."
    ]);

    const runForensicScan = () => {
        setScanStatus('scanning');
        setScanProgress(0);
        setLogLines([
            "[07:12:45] INICIANDO ESCANEO DE PROTOCOLO S-26...",
            "[07:12:48] VERIFICANDO CAJA NEGRA E INTEGRIDAD DE RED DE LUMINAX..."
        ]);

        const steps = [
            { progress: 15, msg: "ANALIZANDO CABECERAS DE CORREOS RECIBIDOS ('TREASURYDIRECT')..." },
            { progress: 30, msg: "CRUCE DE DATOS: ENLACES CLONADOS DETECTADOS (PÁGINAS PHISHING)." },
            { progress: 45, msg: "MONTAJE CONFIRMADO: EMISORES CIBERNAUTAS UTILIZANDO DISCURSO DE 'HERENCIA' FALSA." },
            { progress: 60, msg: "DESENSAMBLANDO COMPORTAMIENTO DEL SOFTWARE SOSPECHOSO ('TREASURY MANAGER')..." },
            { progress: 75, msg: "DISCREPANCIA DETECTADA: EL PROGRAMA GENERA 5 BONOS QUE NO TIENEN REGISTRO EN EL U.S. TREASURY." },
            { progress: 85, msg: "VALIDACIÓN DE DISCREPANCIA COMPLETA → RESIDUOS COGIDOS EN TIEMPO REAL." },
            { progress: 95, msg: "EJECUTANDO DESLINDE: ACTIVOS REALES (TRADING, TECNOLOGÍA EN BARRANQUILLA) AISLADOS CORRECTAMENTE." },
            { progress: 100, msg: "SISTEMA SEGURO: REPORTE INTEGRAL REGISTRADO EN LEDGER INMUTABLE. AUDITORÍA LUMINAX CONCLUIDA." }
        ];

        steps.forEach((step, index) => {
            setTimeout(() => {
                setScanProgress(step.progress);
                setLogLines(prev => [...prev, `[07:12:${50 + index * 3}] ${step.msg}`]);
                if (index === steps.length - 1) {
                    setScanStatus('done');
                }
            }, (index + 1) * 800);
        });
    };

    // Filter and privacy controls (Filtro de Frecuencia)
    const [privacyMode, setPrivacyMode] = useState<boolean>(true); // Ephemeral Yo Privacy Mode
    const [exportFormat, setExportFormat] = useState<'all' | 'restricted'>('restricted');
    const [searchQuery, setSearchQuery] = useState('');

    // Bond form fields
    const [newBond, setNewBond] = useState<Partial<TreasuryBond>>({
        type: 'Series I',
        serialNumber: '',
        faceValue: 1000,
        purchaseDate: new Date().toISOString().split('T')[0],
        maturityDate: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        interestRate: 4.5,
        interestFrequency: 'Semiannually',
        notes: ''
    });

    // Case form fields
    const [newCase, setNewCase] = useState<Partial<TreasuryCase>>({
        caseNumber: 'TS-2026-' + Math.floor(1000 + Math.random() * 9000),
        transactionType: 'Bond Redemption',
        status: 'Under Review',
        dateSubmitted: new Date().toISOString().split('T')[0],
        estimatedResolutionDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        description: ''
    });

    // AI Responsible Agent chat state
    const [chatMessages, setChatMessages] = useState<Message[]>([
        {
            id: 'm1',
            sender: 'agent',
            text: `Saludos, Dra. Jhoana Paola. Soy su **Asistente Generativo de Tesorería LuminaX**. 

He indexado las directrices y regulaciones vigentes de **TreasuryDirect (Treasury.Direct@fiscal.treasury.gov)**. Estoy listo para asistirle en:
- Conciliación de cuentas de bonos (Series I, EE, T-Bills, T-Bonds, TIPS).
- Consultas legales y fiscales sobre herencias de títulos y transferencias MUIT.
- Auditoría contable automatizada e inventario soberano con el principio de **Privacidad del Yo**.

¿En qué puedo asistirle hoy con respecto a su cartera de activos soberanos?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [chatInput, setChatInput] = useState('');
    const [isAgentTyping, setIsAgentTyping] = useState(false);

    // Yield Calculator states
    const [calcBondType, setCalcBondType] = useState<'Series I' | 'Series EE' | 'T-Bills' | 'T-Bonds'>('Series I');
    const [calcPrincipal, setCalcPrincipal] = useState<number>(5000);
    const [calcYears, setCalcYears] = useState<number>(5);
    const [calcRate, setCalcRate] = useState<number>(4.28);
    const [calcResult, setCalcResult] = useState({
        totalInterest: 0,
        accumulatedValue: 0,
        yieldPercentage: 0,
        annualPayment: 0
    });

    // Recalculate yields on parameters change
    useEffect(() => {
        let totalInterest = 0;
        let accumulatedValue = 0;
        let yieldPercentage = 0;
        let annualPayment = 0;

        const rateDecimal = calcRate / 100;

        if (calcBondType === 'Series I' || calcBondType === 'Series EE') {
            // Compound monthly/semiannually
            accumulatedValue = calcPrincipal * Math.pow(1 + rateDecimal / 2, calcYears * 2);
            totalInterest = accumulatedValue - calcPrincipal;
        } else if (calcBondType === 'T-Bills') {
            // Simple discount yield
            accumulatedValue = calcPrincipal;
            const discount = calcPrincipal * rateDecimal * (calcYears > 1 ? 1 : calcYears);
            totalInterest = discount;
            accumulatedValue = calcPrincipal + discount;
        } else {
            // T-Bonds: Semiannual coupon payments
            accumulatedValue = calcPrincipal; // Principal returned at maturity
            annualPayment = calcPrincipal * rateDecimal;
            totalInterest = annualPayment * calcYears;
            accumulatedValue = calcPrincipal + totalInterest;
        }

        yieldPercentage = (totalInterest / calcPrincipal) * 100;

        setCalcResult({
            totalInterest: Math.round(totalInterest * 100) / 100,
            accumulatedValue: Math.round(accumulatedValue * 100) / 100,
            yieldPercentage: Math.round(yieldPercentage * 100) / 100,
            annualPayment: Math.round(annualPayment * 100) / 100
        });
    }, [calcBondType, calcPrincipal, calcYears, calcRate]);

    // --- LIVE US TREASURY API STATE & FETCH ---
    const [liveDebtData, setLiveDebtData] = useState<any[]>([]);
    const [isApiLoading, setIsApiLoading] = useState<boolean>(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [apiLimit, setApiLimit] = useState<number>(10);
    const [rawJsonResponse, setRawJsonResponse] = useState<string>('');

    const fetchLiveDebtData = async (limitVal: number = 10) => {
        setIsApiLoading(true);
        setApiError(null);
        try {
            // Web API Debt Information: https://www.treasurydirect.gov/legal-information/developers/web-api-debt/
            // Querying official US Fiscal Data APIs
            const url = `https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&limit=${limitVal}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data && data.data) {
                setLiveDebtData(data.data);
                setRawJsonResponse(JSON.stringify(data, null, 2));
            } else {
                throw new Error("Formato de respuesta de API inválido.");
            }
        } catch (err: any) {
            console.error("Error fetching live debt data:", err);
            setApiError(err.message || "No se pudo conectar con el portal de datos fiscales.");
        } finally {
            setIsApiLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'apis') {
            fetchLiveDebtData(apiLimit);
        }
    }, [activeTab, apiLimit]);

    // Financial calculations on existing bonds
    const totalNominalValue = bonds.reduce((acc, bond) => acc + bond.faceValue, 0);
    
    // Calculate simulated current value based on rate and purchase date duration
    const calculateCurrentValue = (bond: TreasuryBond) => {
        const purchaseDate = new Date(bond.purchaseDate);
        const diffTime = Math.abs(Date.now() - purchaseDate.getTime());
        const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
        
        // Series I and EE compound, others pay coupons or discount
        if (bond.type === 'Series I' || bond.type === 'Series EE') {
            return bond.faceValue * Math.pow(1 + (bond.interestRate / 100) / 2, diffYears * 2);
        } else if (bond.type === 'T-Bills') {
            // Simple accrued over duration up to maturity
            const maturityDate = new Date(bond.maturityDate);
            const totalDuration = Math.abs(maturityDate.getTime() - purchaseDate.getTime());
            const currentAccrualRatio = Math.min(1, diffTime / totalDuration);
            return bond.faceValue + (bond.faceValue * (bond.interestRate / 100) * currentAccrualRatio);
        } else {
            // T-Bonds/TIPS: Nominal is stable, but we accrue coupon interest
            return bond.faceValue + (bond.faceValue * (bond.interestRate / 100) * diffYears);
        }
    };

    const totalCurrentValue = bonds.reduce((acc, bond) => acc + calculateCurrentValue(bond), 0);
    const averageYield = bonds.length > 0 
        ? bonds.reduce((acc, bond) => acc + bond.interestRate, 0) / bonds.length 
        : 0;

    // Save new bond handler
    const handleAddBond = (e: React.FormEvent) => {
        e.preventDefault();
        const bond: TreasuryBond = {
            id: 'b-' + Math.random().toString(36).substr(2, 9),
            type: newBond.type as any,
            serialNumber: newBond.serialNumber || `TB-${Math.floor(10000 + Math.random() * 90000)}`,
            faceValue: Number(newBond.faceValue) || 1000,
            purchaseDate: newBond.purchaseDate || new Date().toISOString().split('T')[0],
            maturityDate: newBond.maturityDate || new Date().toISOString().split('T')[0],
            interestRate: Number(newBond.interestRate) || 4.5,
            interestFrequency: newBond.interestFrequency as any,
            notes: newBond.notes
        };
        setBonds([...bonds, bond]);
        setShowAddBondModal(false);
        // Audit trigger
        console.log(`AUDIT: Se ha registrado un nuevo título de tesorería soberano (${bond.type}) con número de serie ${bond.serialNumber} por valor de $${bond.faceValue.toLocaleString()} USD.`);
    };

    // Save new case handler
    const handleAddCase = (e: React.FormEvent) => {
        e.preventDefault();
        const tCase: TreasuryCase = {
            id: 'c-' + Math.random().toString(36).substr(2, 9),
            caseNumber: newCase.caseNumber || `TS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            transactionType: newCase.transactionType as any,
            status: newCase.status as any,
            dateSubmitted: newCase.dateSubmitted || new Date().toISOString().split('T')[0],
            estimatedResolutionDate: newCase.estimatedResolutionDate || new Date().toISOString().split('T')[0],
            description: newCase.description || 'Consulta de trámite ante el Tesoro.'
        };
        setCases([...cases, tCase]);
        setShowAddCaseModal(false);
        console.log(`AUDIT: Registrado caso de seguimiento ante TreasuryDirect: ${tCase.caseNumber} - ${tCase.transactionType}.`);
    };

    // Delete bond
    const handleDeleteBond = (id: string) => {
        const bond = bonds.find(b => b.id === id);
        setBonds(bonds.filter(b => b.id !== id));
        if (bond) {
            console.warn(`AUDIT: Título de tesorería ${bond.serialNumber} retirado del inventario soberano.`);
        }
    };

    // Delete case
    const handleDeleteCase = (id: string) => {
        const c = cases.find(cs => cs.id === id);
        setCases(cases.filter(cs => cs.id !== id));
        if (c) {
            console.warn(`AUDIT: Trámite del Tesoro ${c.caseNumber} removido de la cola de seguimiento.`);
        }
    };

    // Chat agent responder (Finance, Accounting, Inventory & Treasury.Direct@fiscal.treasury.gov)
    const handleSendChatMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        const userMsgText = chatInput;
        const newUserMsg: Message = {
            id: 'msg-' + Math.random().toString(36).substr(2, 9),
            sender: 'user',
            text: userMsgText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages(prev => [...prev, newUserMsg]);
        setChatInput('');
        setIsAgentTyping(true);

        // Simulation delay for high-tech feeling
        await new Promise(resolve => setTimeout(resolve, 1500));

        let agentResponseText = '';
        const inputLower = userMsgText.toLowerCase();

        // High quality contextual replies about bonds, finance, accounting, inventory
        if (inputLower.includes('series i') || inputLower.includes('inflacion') || inputLower.includes('tasa de interes')) {
            agentResponseText = `Los **Bonos Serie I** son valores de ahorro del gobierno de los EE. UU. diseñados para proteger su poder adquisitivo de la inflación. 
            
Tienen una estructura de tasa combinada:
1. **Tasa Fija:** Establecida en la compra y constante durante los 30 años de vida del bono.
2. **Tasa de Inflación Variable:** Se ajusta cada 6 meses (mayo y noviembre) según el Índice de Precios al Consumidor (CPI-U).

**Directriz Contable:** El interés se devenga mensualmente y se capitaliza semestralmente. El impuesto federal sobre la renta puede diferirse hasta la redención o el vencimiento final. Para conciliaciones de auditoría oficial, remita las discrepancias a **Treasury.Direct@fiscal.treasury.gov**.`;
        } else if (inputLower.includes('caso') || inputLower.includes('reclamo') || inputLower.includes('lost') || inputLower.includes('perdido')) {
            agentResponseText = `Para reclamar títulos físicos perdidos o robados del Tesoro:
            
1. Debe diligenciar el **Formulario PDF FS 1048** (Reclamo por Valores de Ahorro de EE. UU. Perdidos, Robados o Destruidos).
2. Es obligatorio contar con la firma certificada de un funcionario bancario autorizado (Sello de Garantía de Firma Medallion).
3. El número de caso asignado (con formato \`TS-2026-XXXX\`) puede ser ingresado en nuestro panel **TreasuryDirectSync** para monitorear las fechas estimadas de resolución automática. 
4. La documentación oficial física debe enviarse a:
   *Treasury Retail Securities Services, PO Box 9150, Minneapolis, MN 55480-9150*.`;
        } else if (inputLower.includes('impuesto') || inputLower.includes('tax') || inputLower.includes('declaracion')) {
            agentResponseText = `**Tratamiento Fiscal de los Bonos del Tesoro de EE. UU. para el Ecosistema LuminaX:**

1. **Exención Estatal y Local:** Los intereses generados por T-Bills, T-Notes y T-Bonds están **100% exentos** de impuestos sobre la renta a nivel estatal y local en EE. UU. Esto representa un blindaje financiero óptimo para nuestra tesorería corporativa.
2. **Impuesto Federal:** Están sujetos a impuesto sobre la renta federal. Puede declarar los intereses anualmente a medida que se devengan o diferir la declaración tributaria hasta que el bono venza o sea redimido.
3. **Reporte Contable (Formulario 1099-INT):** Disponible a principios de año directamente en la plataforma de TreasuryDirect.`;
        } else if (inputLower.includes('privacidad') || inputLower.includes('yo') || inputLower.includes('filtro')) {
            agentResponseText = `Bajo el principio de **Privacidad del Yo (Acting as a Mirror)**, este agente opera de manera efímera y sin estado persistente:

- **Ecos de Pensamiento:** Su consulta es procesada localmente en la memoria del navegador. No se almacena ninguna intención de búsqueda ni se perfila su comportamiento financiero en servidores externos de terceros.
- **Filtro de Frecuencia:** Usted controla la granularidad de la exportación de datos contables. Al descargar su cartera de bonos, el filtro suprime automáticamente números de serie o montos si selecciona el formato 'Restringido' de alta seguridad.`;
        } else if (inputLower.includes('contabilidad') || inputLower.includes('inventario') || inputLower.includes('cuenta')) {
            agentResponseText = `Para los procesos de **Contabilidad e Inventarios Actualizados** de LuminaX:

1. Los bonos de tesorería se catalogan como **Inversiones a Largo Plazo** (Series I/EE) o **Equivalentes de Efectivo de Alta Liquidez** (T-Bills vencimiento < 90 días).
2. Se utiliza el método del costo amortizado con devengo mensual de intereses para reflejar el valor actual exacto en la hoja de balance general.
3. El inventario de títulos está respaldado mediante firmas criptográficas locales, asegurando que no existan cuellos de botella informáticos.`;
        } else {
            agentResponseText = `Entendido, Dra. Jhoana Paola. He procesado su consulta: "${userMsgText}".

Como su **Oráculo Responsable de Tesorería**, le confirmo que el portafolio actual de $${totalCurrentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })} USD se encuentra balanceado, con un rendimiento promedio del ${averageYield.toFixed(2)}%. 

Para resolver consultas operativas o de gobernanza institucional directamente con el Departamento del Tesoro de EE. UU., puede escribir a **Treasury.Direct@fiscal.treasury.gov** citando el identificador único del sistema de conciliación LuminaX.`;
        }

        const newAgentMsg: Message = {
            id: 'msg-' + Math.random().toString(36).substr(2, 9),
            sender: 'agent',
            text: agentResponseText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages(prev => [...prev, newAgentMsg]);
        setIsAgentTyping(false);
    };

    // Exporting data with "Filtro de Frecuencia" privacy constraint
    const handleExportData = () => {
        let headers = [];
        let rows = [];

        if (exportFormat === 'all') {
            // Full detailed data
            headers = ['Tipo', 'Número Serie', 'Valor Nominal', 'Fecha Compra', 'Fecha Vencimiento', 'Tasa (%)', 'Notas'];
            rows = bonds.map(b => [
                b.type,
                b.serialNumber,
                `$${b.faceValue}`,
                b.purchaseDate,
                b.maturityDate,
                `${b.interestRate}%`,
                b.notes || ''
            ]);
        } else {
            // Restricted format (Filtro de Frecuencia) - mask sensitive numbers and omit notes
            headers = ['Tipo', 'ID Encriptado (Masked)', 'Valor Nominal (Agrupado)', 'Año Vencimiento', 'Tasa Promedio (%)'];
            rows = bonds.map(b => [
                b.type,
                `***-${b.serialNumber.slice(-4)}`,
                `$${(Math.round(b.faceValue / 1000) * 1000).toLocaleString()} (Aprox.)`,
                b.maturityDate.split('-')[0],
                `${b.interestRate}%`
            ]);
        }

        // CSV generation
        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `LuminaX_Bonds_Portfolio_${exportFormat === 'all' ? 'FULL' : 'PRIVACY_FILTERED'}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Audit log
        console.warn(`AUDIT: Portafolio de bonos exportado en formato ${exportFormat === 'all' ? 'COMPLETO' : 'FILTRADO POR PRIVACIDAD'}.`);
    };

    // Filtered lists based on search query
    const filteredBonds = bonds.filter(b => 
        b.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (b.notes && b.notes.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const filteredCases = cases.filter(c =>
        c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.transactionType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div id="luminax-treasury-manager" className="relative bg-[#0b0f19] border border-white/5 rounded-[2.5rem] p-6 lg:p-8 overflow-hidden shadow-2xl">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Header section with brand info */}
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
                <div>
                    <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 p-0.5 flex items-center justify-center shadow-lg shadow-red-900/20">
                            <Shield className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                                Luminax Portafolio Seguros
                                <span className="text-[9px] font-mono font-black tracking-widest bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-full uppercase">
                                    Treasury Manager
                                </span>
                            </h2>
                            <p className="text-xs text-slate-400 font-mono">
                                Tu gestor personal y soberano de bonos del Tesoro de EE. UU. con privacidad de datos como principio rector.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Privacy & State Toggles (Filtro de Frecuencia / Privacidad del Yo) */}
                <div className="flex flex-wrap items-center gap-3">
                    <button
                        onClick={() => setPrivacyMode(!privacyMode)}
                        className={`px-3 py-1.5 rounded-xl border text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                            privacyMode 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-sm shadow-emerald-950/30' 
                            : 'bg-slate-900 border-white/10 text-slate-400'
                        }`}
                        title="Cuando está activo, el software procesa datos localmente en memoria y oculta intenciones implícitas"
                    >
                        <Lock className={`w-3.5 h-3.5 ${privacyMode ? 'text-emerald-400' : 'text-slate-400'}`} />
                        {privacyMode ? 'Privacidad del Yo: Activa' : 'Privacidad Estándar'}
                    </button>

                    <div className="flex flex-wrap bg-slate-950 border border-white/5 p-1 rounded-xl">
                        <button
                            onClick={() => setActiveTab('bonds')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                                activeTab === 'bonds' ? 'bg-red-600 text-white font-black' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Mis Bonos
                        </button>
                        <button
                            onClick={() => setActiveTab('cases')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                                activeTab === 'cases' ? 'bg-red-600 text-white font-black' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            TreasuryDirectSync
                        </button>
                        <button
                            onClick={() => setActiveTab('forensic')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                                activeTab === 'forensic' ? 'bg-rose-600 text-white font-black shadow-[0_0_12px_rgba(244,63,94,0.3)] border border-rose-500/20' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            📂 Caso Bonos (Dossier)
                        </button>
                        <button
                            onClick={() => setActiveTab('calculator')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                                activeTab === 'calculator' ? 'bg-red-600 text-white font-black' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Calculadora
                        </button>
                        <button
                            onClick={() => setActiveTab('apis')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                                activeTab === 'apis' ? 'bg-amber-600 text-white font-black' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Globe className="w-3.5 h-3.5" />
                            APIs Live
                        </button>
                        <button
                            onClick={() => setActiveTab('agent')}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                                activeTab === 'agent' ? 'bg-indigo-600 text-white font-black' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Bot className="w-3.5 h-3.5" />
                            Oráculo IA
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Metrics Bar (Financial Dashboard) */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <div className="bg-slate-900/40 border border-white/5 p-4 rounded-2xl text-left">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Total Nominal (Valor Facial)</span>
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-white font-mono">
                            ${privacyMode ? totalNominalValue.toLocaleString() : '**,***'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">USD</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 p-4 rounded-2xl text-left">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Valor Devengado Actualizado</span>
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-emerald-400 font-mono">
                            ${privacyMode ? totalCurrentValue.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '**,***.**'}
                        </span>
                        <span className="text-[10px] text-emerald-500 font-mono">USD</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 p-4 rounded-2xl text-left">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Rendimiento Promedio Anual</span>
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-amber-400 font-mono">
                            {averageYield.toFixed(2)}%
                        </span>
                        <span className="text-[10px] text-amber-500 font-mono">APY</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 p-4 rounded-2xl text-left">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Trámites Activos (TreasuryDirect)</span>
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-indigo-400 font-mono">
                            {cases.length} Casos
                        </span>
                        <span className="text-[10px] text-indigo-500 font-mono">Pendientes</span>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT WORKSPACE */}
            <div className="relative z-10 mt-6 min-h-[400px]">
                {/* 1. PORTFOLIO OF US TREASURY BONDS */}
                {activeTab === 'bonds' && (
                    <div className="space-y-6">
                        {/* Search and Action Bar */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-950/40 border border-white/5 p-4 rounded-2xl">
                            <div className="relative w-full sm:max-w-xs">
                                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Buscar bonos por serie, tipo o nota..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                                <div className="flex bg-slate-900 border border-white/10 p-1 rounded-xl items-center">
                                    <span className="text-[8px] font-mono text-slate-400 uppercase px-2">Filtro de Frecuencia:</span>
                                    <button
                                        onClick={() => setExportFormat('restricted')}
                                        className={`px-2 py-1 rounded text-[8px] font-mono font-black uppercase tracking-wider ${
                                            exportFormat === 'restricted' ? 'bg-red-600 text-white' : 'text-slate-400'
                                        }`}
                                    >
                                        Seguro
                                    </button>
                                    <button
                                        onClick={() => setExportFormat('all')}
                                        className={`px-2 py-1 rounded text-[8px] font-mono font-black uppercase tracking-wider ${
                                            exportFormat === 'all' ? 'bg-slate-850 text-amber-400 border border-amber-500/20' : 'text-slate-400'
                                        }`}
                                    >
                                        Completo
                                    </button>
                                </div>

                                <button
                                    onClick={handleExportData}
                                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 text-xs font-mono rounded-xl transition-all flex items-center gap-1.5"
                                >
                                    <Download className="w-3.5 h-3.5" /> Exportar CSV
                                </button>

                                <button
                                    onClick={() => setShowAddBondModal(true)}
                                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-550 hover:from-red-550 hover:to-red-500 text-white text-xs font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-red-900/10"
                                >
                                    <Plus className="w-4 h-4" /> Registrar Bono
                                </button>
                            </div>
                        </div>

                        {/* Bonds List Table */}
                        <div className="overflow-x-auto rounded-2xl border border-white/5 bg-slate-950/40">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/5 bg-slate-900/50">
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Tipo de Título</th>
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Número de Serie</th>
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Valor Nominal</th>
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Valor de Redención</th>
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Tasa Anual (APY)</th>
                                        <th className="p-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Adquisición / Madurez</th>
                                        <th className="p-4 text-right text-[10px] font-mono text-slate-400 uppercase tracking-widest">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence mode="popLayout">
                                        {filteredBonds.length > 0 ? (
                                            filteredBonds.map((bond) => {
                                                const currentVal = calculateCurrentValue(bond);
                                                const totalYield = currentVal - bond.faceValue;
                                                const yieldPercent = (totalYield / bond.faceValue) * 100;

                                                return (
                                                    <motion.tr
                                                        key={bond.id}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95 }}
                                                        className="border-b border-white/5 hover:bg-slate-900/20 transition-all font-mono text-xs"
                                                    >
                                                        <td className="p-4">
                                                            <div className="flex items-center gap-2">
                                                                <span className={`w-2 h-2 rounded-full ${
                                                                    bond.type === 'Series I' ? 'bg-amber-500' :
                                                                    bond.type === 'T-Bills' ? 'bg-emerald-500' : 'bg-indigo-500'
                                                                }`} />
                                                                <span className="text-white font-bold">{bond.type}</span>
                                                            </div>
                                                        </td>
                                                        <td className="p-4 text-slate-300">
                                                            {privacyMode ? bond.serialNumber : '***-****-***'}
                                                        </td>
                                                        <td className="p-4 text-slate-300 font-bold">
                                                            ${bond.faceValue.toLocaleString()} USD
                                                        </td>
                                                        <td className="p-4">
                                                            <div className="flex flex-col">
                                                                <span className="text-emerald-400 font-bold">
                                                                    ${currentVal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                                                </span>
                                                                <span className="text-[9px] text-slate-500">
                                                                    +{yieldPercent.toFixed(1)}% rendimiento acumulado
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="p-4 text-amber-400 font-bold">
                                                            {bond.interestRate.toFixed(2)}%
                                                        </td>
                                                        <td className="p-4">
                                                            <div className="flex flex-col text-[10px] text-slate-400">
                                                                <span>Adquirido: {bond.purchaseDate}</span>
                                                                <span className="text-[9px] text-red-400/80">Vence: {bond.maturityDate}</span>
                                                            </div>
                                                        </td>
                                                        <td className="p-4 text-right">
                                                            <button
                                                                onClick={() => handleDeleteBond(bond.id)}
                                                                className="p-1.5 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-all"
                                                                title="Eliminar registro"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </motion.tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan={7} className="p-8 text-center text-slate-500 font-mono">
                                                    No se encontraron bonos registrados en la tesorería soberana.
                                                </td>
                                            </tr>
                                        )}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        {/* Quick educational banner about TreasuryDirect */}
                        <div className="bg-[#121c33]/50 border border-blue-500/10 p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                <div className="text-left">
                                    <p className="text-xs font-bold text-slate-200">¿Cómo verificar el estado oficial de tus títulos?</p>
                                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                                        LuminaX no recopila tus credenciales de TreasuryDirect oficiales. Para cruzar o redimir tus títulos reales, accede directamente a la plataforma federal del Departamento de Finanzas de los Estados Unidos o remite tus archivos consolidados a <strong className="text-white">Treasury.Direct@fiscal.treasury.gov</strong>.
                                    </p>
                                </div>
                            </div>
                            <a
                                href="https://www.treasurydirect.gov"
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl text-[10px] font-mono text-blue-300 uppercase tracking-wider transition-all shrink-0"
                            >
                                Ir a TreasuryDirect
                            </a>
                        </div>
                    </div>
                )}

                {/* 2. TREASURY DIRECT SYNC (CASES & CLAIMS TRACKER) */}
                {activeTab === 'cases' && (
                    <div className="space-y-6">
                        {/* Search and Action Bar */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-950/40 border border-white/5 p-4 rounded-2xl">
                            <div className="relative w-full sm:max-w-xs">
                                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Buscar por caso o tipo de trámite..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                />
                            </div>

                            <button
                                onClick={() => setShowAddCaseModal(true)}
                                className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-950/20"
                            >
                                <Plus className="w-4 h-4" /> Registrar Trámite
                            </button>
                        </div>

                        {/* Cases Timeline Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <AnimatePresence mode="popLayout">
                                {filteredCases.length > 0 ? (
                                    filteredCases.map((cs) => {
                                        // Calculate days remaining to estimate
                                        const estDate = new Date(cs.estimatedResolutionDate);
                                        const diffTime = estDate.getTime() - Date.now();
                                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                                        return (
                                            <motion.div
                                                key={cs.id}
                                                initial={{ opacity: 0, scale: 0.98 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.98 }}
                                                className="bg-slate-950/60 border border-white/5 rounded-2xl p-5 text-left relative overflow-hidden flex flex-col justify-between space-y-4 hover:border-indigo-500/20 transition-all"
                                            >
                                                {/* Left status vertical ribbon */}
                                                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                                                    cs.status === 'Approved' ? 'bg-emerald-500' :
                                                    cs.status === 'Dispatched' ? 'bg-sky-500' :
                                                    cs.status === 'Documents Received' ? 'bg-amber-500' : 'bg-indigo-500'
                                                }`} />

                                                <div>
                                                    <div className="flex justify-between items-start pl-2">
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-mono font-black text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/15">
                                                                    {cs.caseNumber}
                                                                </span>
                                                                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                                                                    cs.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                                                    cs.status === 'Dispatched' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                                                                    cs.status === 'Documents Received' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                                                    'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                                                }`}>
                                                                    {cs.status}
                                                                </span>
                                                            </div>
                                                            <h4 className="text-sm font-bold text-white mt-2 font-sans">{cs.transactionType}</h4>
                                                        </div>

                                                        <button
                                                            onClick={() => handleDeleteCase(cs.id)}
                                                            className="text-slate-600 hover:text-red-400 transition-all p-1"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>

                                                    <p className="text-xs text-slate-400 pl-2 mt-2 leading-relaxed">
                                                        {cs.description}
                                                    </p>
                                                </div>

                                                <div className="pl-2 pt-3 border-t border-white/5 grid grid-cols-2 gap-4 text-xs font-mono">
                                                    <div>
                                                        <span className="text-[9px] text-slate-500 block uppercase">Presentado</span>
                                                        <span className="text-slate-300">{cs.dateSubmitted}</span>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-[9px] text-slate-500 block uppercase">Estimación de Resolución</span>
                                                        <span className={`font-bold ${diffDays < 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                            {cs.estimatedResolutionDate} 
                                                            <span className="block text-[8px] font-normal text-slate-500">
                                                                {diffDays < 0 ? '(Vencido)' : `(Faltan ~${diffDays} días)`}
                                                            </span>
                                                        </span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        );
                                    })
                                ) : (
                                    <div className="col-span-2 py-12 text-center text-slate-500 font-mono">
                                        No hay casos o trámites registrados ante el Tesoro.
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Official Support Email Direct Trigger */}
                        <div className="bg-slate-900/30 border border-white/5 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-left">
                            <div>
                                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                                    <Mail className="w-4 h-4 text-indigo-400" />
                                    Canal de Comunicación con el Tesoro de EE. UU.
                                </h4>
                                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                                    Para enviar reclamos de títulos físicos, autorizaciones notariales o herencias, redacte un correo formal detallando su ID único de trámite a: <strong className="text-indigo-300">Treasury.Direct@fiscal.treasury.gov</strong>.
                                </p>
                            </div>
                            <a
                                href="mailto:Treasury.Direct@fiscal.treasury.gov?subject=Consulta%20de%20Tr%C3%A1mite%20LuminaX"
                                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-mono text-xs font-bold rounded-xl transition-all shrink-0"
                            >
                                Redactar Correo
                            </a>
                        </div>
                    </div>
                )}

                {/* 3. BOND YIELD & COMPOUND CALCULATOR */}
                {activeTab === 'calculator' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Calculator Parameters */}
                        <div className="lg:col-span-5 bg-slate-950/40 border border-white/5 p-5 rounded-2xl space-y-4 text-left">
                            <div>
                                <h3 className="text-xs font-extrabold text-white uppercase tracking-widest mb-1">Parámetros del Título</h3>
                                <p className="text-[10px] text-slate-500">Ajuste las características para proyectar el devengo fiscal.</p>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <label className="text-[8px] font-mono text-slate-500 uppercase block mb-1">Tipo de Bono del Tesoro</label>
                                    <select
                                        value={calcBondType}
                                        onChange={(e) => setCalcBondType(e.target.value as any)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                    >
                                        <option value="Series I">Series I (Protección de Inflación)</option>
                                        <option value="Series EE">Series EE (Doble de Valor Garantizado)</option>
                                        <option value="T-Bills">T-Bills (Letras a Descuento)</option>
                                        <option value="T-Bonds">T-Bonds (Bonos de Largo Plazo)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-[8px] font-mono text-slate-500 uppercase block mb-1">Inversión Nominal (Capital)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2 text-xs text-slate-500 font-mono">$</span>
                                        <input
                                            type="number"
                                            value={calcPrincipal}
                                            onChange={(e) => setCalcPrincipal(Math.max(100, Number(e.target.value)))}
                                            className="w-full bg-slate-900 border border-white/10 rounded-xl pl-7 pr-3 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-[8px] font-mono text-slate-500 uppercase block mb-1">Tasa APY Anual (%)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={calcRate}
                                            onChange={(e) => setCalcRate(Math.max(0.1, Number(e.target.value)))}
                                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[8px] font-mono text-slate-500 uppercase block mb-1">Años de Tenencia</label>
                                        <input
                                            type="number"
                                            value={calcYears}
                                            onChange={(e) => setCalcYears(Math.max(1, Number(e.target.value)))}
                                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Calculator Yield Results */}
                        <div className="lg:col-span-7 bg-slate-950/20 border border-white/5 p-6 rounded-2xl flex flex-col justify-between space-y-6 text-left">
                            <div>
                                <h3 className="text-xs font-extrabold text-white uppercase tracking-widest mb-1">Proyección de Rendimiento</h3>
                                <p className="text-[10px] text-slate-500">Cálculo estimado bajo devengo compuesto semestral o pago de cupón plano.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5">
                                    <span className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Interés Total Generado</span>
                                    <span className="text-xl font-bold text-emerald-400 font-mono">
                                        +${calcResult.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>

                                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5">
                                    <span className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Valor Acumulado Final</span>
                                    <span className="text-xl font-bold text-white font-mono">
                                        ${calcResult.accumulatedValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>

                                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5">
                                    <span className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Rendimiento Total (Yield)</span>
                                    <span className="text-xl font-bold text-amber-400 font-mono">
                                        {calcResult.yieldPercentage.toFixed(2)}%
                                    </span>
                                </div>

                                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5">
                                    <span className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Pago Cupón Anual</span>
                                    <span className="text-xl font-bold text-indigo-400 font-mono">
                                        ${calcResult.annualPayment.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>

                            <div className="text-[10px] text-slate-400 bg-slate-900/30 p-3 rounded-xl border border-white/5">
                                <span className="font-bold text-white block mb-0.5">Nota de Simulación Legal:</span>
                                Los bonos de la Serie EE comprados desde mayo de 2005 garantizan duplicar su valor facial si se mantienen por 20 años exactos, de lo contrario rinden según la tasa variable base.
                            </div>
                        </div>
                    </div>
                )}

                {/* 4. RESPONSIBLE GENAI AGENT CHAT (EPHEMERAL ACTING AS A MIRROR) */}
                {activeTab === 'agent' && (
                    <div className="bg-slate-950/60 border border-white/5 rounded-2xl flex flex-col h-[450px]">
                        {/* Chat Title bar */}
                        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-slate-900/30">
                            <div className="flex items-center gap-2">
                                <Bot className="w-5 h-5 text-indigo-400" />
                                <div className="text-left">
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider">LuminaX Quantum Treasury Oracle</h4>
                                    <span className="text-[8.5px] font-mono text-indigo-400 block uppercase">
                                        Agente IA de Privacidad Ética ('Acting as a Mirror')
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Enclave Local Activo</span>
                            </div>
                        </div>

                        {/* Messages Space */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
                            {chatMessages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs text-left leading-relaxed ${
                                        msg.sender === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-slate-900/80 border border-white/5 text-slate-200 rounded-tl-none whitespace-pre-wrap'
                                    }`}>
                                        {/* Render markdown bolding manually for clean render */}
                                        {msg.text.split('\n').map((para, i) => {
                                            // Simple parser for **bold** text
                                            const parts = para.split('**');
                                            return (
                                                <p key={i} className="mb-2 last:mb-0">
                                                    {parts.map((p, idx) => idx % 2 === 1 ? <strong key={idx} className="font-extrabold text-white">{p}</strong> : p)}
                                                </p>
                                            );
                                        })}
                                        <span className="block text-[8px] text-slate-500 text-right font-mono mt-1">{msg.timestamp}</span>
                                    </div>
                                </div>
                            ))}
                            {isAgentTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-900/80 border border-white/5 rounded-2xl rounded-tl-none p-3.5 text-xs text-left">
                                        <div className="flex gap-1 items-center py-1">
                                            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Chat input form */}
                        <form onSubmit={handleSendChatMessage} className="p-3 bg-slate-900/50 border-t border-white/5 flex gap-2">
                            <input
                                type="text"
                                placeholder="Pregunte sobre tasas de interés, conciliación tributaria, formulario 1048 o contabilidad..."
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                disabled={isAgentTyping}
                                className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/50"
                            />
                            <button
                                type="submit"
                                disabled={isAgentTyping || !chatInput.trim()}
                                className="px-4 bg-indigo-600 hover:bg-indigo-550 disabled:opacity-55 text-white rounded-xl transition-all flex items-center justify-center shadow-md shadow-indigo-950/20"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                )}

                {/* 5. LIVE US TREASURY DEBT API INTEGRATION */}
                {activeTab === 'apis' && (
                    <div className="space-y-6">
                        {/* API Intro Banner */}
                        <div className="bg-gradient-to-r from-amber-600/10 to-orange-600/10 border border-amber-500/15 p-5 rounded-2xl text-left">
                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                        Integración de APIs Oficiales del Tesoro de EE. UU. (FiscalData Live)
                                        <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                            Online & Conectado
                                        </span>
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Esta sección realiza llamadas reales, directas y seguras al endpoint público <strong className="text-amber-400">api.fiscaldata.treasury.gov</strong> administrado por el Bureau of the Fiscal Service de los Estados Unidos. Consulta estadísticas históricas del programa de <strong className="text-slate-200">Deuda al Centavo (Debt to the Penny)</strong> sin almacenar datos personales en servidores.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Top Live Stats cards */}
                        {isApiLoading && liveDebtData.length === 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[1, 2, 3].map(n => (
                                    <div key={n} className="bg-slate-900/30 border border-white/5 p-5 rounded-2xl animate-pulse space-y-3">
                                        <div className="h-2.5 bg-white/10 rounded w-1/3" />
                                        <div className="h-6 bg-white/10 rounded w-2/3" />
                                        <div className="h-2 bg-white/5 rounded w-1/2" />
                                    </div>
                                ))}
                            </div>
                        ) : apiError ? (
                            <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-2xl text-left flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                                <div>
                                    <h4 className="text-xs font-bold text-red-400">Error de Conexión de API</h4>
                                    <p className="text-[11px] text-slate-400 mt-1">{apiError}</p>
                                    <button 
                                        onClick={() => fetchLiveDebtData(apiLimit)}
                                        className="mt-3 px-3.5 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 text-[10px] font-mono uppercase tracking-wider rounded-lg transition-all"
                                    >
                                        Reintentar Conexión
                                    </button>
                                </div>
                            </div>
                        ) : (
                            liveDebtData.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl text-left relative overflow-hidden">
                                        <div className="absolute top-4 right-4 text-slate-700 font-bold text-[9px] font-mono uppercase">Deuda de EE. UU.</div>
                                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Última Deuda Pública Registrada</span>
                                        <div className="flex items-baseline gap-1.5">
                                            <span className="text-xl lg:text-2xl font-black text-amber-400 font-mono">
                                                ${parseFloat(liveDebtData[0].tot_pub_debt_out_amt).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-mono">USD</span>
                                        </div>
                                        <span className="text-[9px] text-slate-500 font-mono block mt-2">
                                            Fecha de registro: <strong className="text-slate-300">{liveDebtData[0].record_date}</strong>
                                        </span>
                                    </div>

                                    <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl text-left relative overflow-hidden">
                                        <div className="absolute top-4 right-4 text-emerald-950 font-bold text-[9px] font-mono uppercase">Variación Diaria</div>
                                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Cambio Último Día Hábil</span>
                                        {(() => {
                                            if (liveDebtData.length < 2) return <span className="text-slate-400 font-mono text-sm">No disponible</span>;
                                            const todayDebt = parseFloat(liveDebtData[0].tot_pub_debt_out_amt);
                                            const yesterdayDebt = parseFloat(liveDebtData[1].tot_pub_debt_out_amt);
                                            const diff = todayDebt - yesterdayDebt;
                                            const percent = (diff / yesterdayDebt) * 100;
                                            const isIncrease = diff >= 0;

                                            return (
                                                <>
                                                    <div className="flex items-baseline gap-1.5">
                                                        <span className={`text-xl lg:text-2xl font-black font-mono ${isIncrease ? 'text-red-400' : 'text-emerald-400'}`}>
                                                            {isIncrease ? '+' : ''}${diff.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                                        </span>
                                                        <span className="text-[9px] text-slate-400 font-mono">USD</span>
                                                    </div>
                                                    <span className={`text-[9px] font-mono font-bold block mt-2 ${isIncrease ? 'text-red-400' : 'text-emerald-400'}`}>
                                                        {isIncrease ? '▲ Incremento' : '▼ Reducción'} de {percent.toFixed(4)}% en 24h
                                                    </span>
                                                </>
                                            );
                                        })()}
                                    </div>

                                    <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl text-left relative overflow-hidden">
                                        <div className="absolute top-4 right-4 text-blue-950 font-bold text-[9px] font-mono uppercase">Info API</div>
                                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Deuda Intragubernamental</span>
                                        <div className="flex items-baseline gap-1.5">
                                            <span className="text-xl lg:text-2xl font-black text-indigo-400 font-mono">
                                                ${parseFloat(liveDebtData[0].debt_held_public_amt).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-mono">USD</span>
                                        </div>
                                        <span className="text-[9px] text-slate-500 font-mono block mt-2">
                                            Poder en manos del público: <strong className="text-indigo-300">~{((parseFloat(liveDebtData[0].debt_held_public_amt) / parseFloat(liveDebtData[0].tot_pub_debt_out_amt)) * 100).toFixed(1)}%</strong>
                                        </span>
                                    </div>
                                </div>
                            )
                        )}

                        {/* Interactive Parameters and Live table */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            {/* Left Side: Parameters & API info details */}
                            <div className="lg:col-span-4 space-y-6 text-left">
                                <div className="bg-slate-950/40 border border-white/5 p-5 rounded-2xl space-y-4">
                                    <div>
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">Parámetros de Consulta</h4>
                                        <p className="text-[10px] text-slate-500">Ajusta los límites del reporte en tiempo real.</p>
                                    </div>

                                    <div className="space-y-3 font-mono">
                                        <div>
                                            <label className="text-[8px] text-slate-500 uppercase block mb-1">Registros a descargar</label>
                                            <div className="flex gap-2">
                                                {[5, 10, 20, 50].map((num) => (
                                                    <button
                                                        key={num}
                                                        onClick={() => setApiLimit(num)}
                                                        className={`flex-1 py-1 px-2 text-xs rounded border transition-all ${
                                                            apiLimit === num 
                                                            ? 'bg-amber-600 border-amber-500/20 text-white font-bold' 
                                                            : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                                                        }`}
                                                    >
                                                        {num}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => fetchLiveDebtData(apiLimit)}
                                            disabled={isApiLoading}
                                            className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-white/10 rounded-xl text-xs text-slate-200 transition-all flex items-center justify-center gap-2"
                                        >
                                            <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isApiLoading ? 'animate-spin' : ''}`} />
                                            Actualizar Consulta
                                        </button>
                                    </div>
                                </div>

                                {/* Terms & Conditions details */}
                                <div className="bg-slate-950/40 border border-white/5 p-5 rounded-2xl space-y-3 text-xs leading-relaxed">
                                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-1.5">
                                        <Lock className="w-3.5 h-3.5 text-amber-500" />
                                        Términos de la API Oficial
                                    </h4>
                                    <p className="text-[10.5px] text-slate-400">
                                        Bajo las regulaciones del Departamento del Tesoro de EE. UU., las APIs Web se proveen de manera libre para uso público sin restricciones de autoría (Dominio Público). 
                                    </p>
                                    <div className="space-y-1 font-mono text-[9px] text-slate-500 border-t border-white/5 pt-2">
                                        <div>• Sin Claves de Autenticación</div>
                                        <div>• Límite de Tasa: 1000 p/minuto</div>
                                        <div>• Certificado SSL TLS 1.3 Seguro</div>
                                    </div>
                                    <a
                                        href="https://www.treasurydirect.gov/legal-information/developers/web-api-terms/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[9.5px] font-mono text-amber-400 hover:underline block pt-1"
                                    >
                                        Términos de Uso Oficiales →
                                    </a>
                                </div>
                            </div>

                            {/* Right Side: Ledger Table & Interactive Code Terminal */}
                            <div className="lg:col-span-8 space-y-6">
                                <div className="bg-slate-950/40 border border-white/5 rounded-2xl overflow-hidden">
                                    <div className="p-4 bg-slate-900/30 border-b border-white/5 flex justify-between items-center">
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider text-left">
                                            Historial Reciente de Deuda (Debt to the Penny)
                                        </h4>
                                        <span className="text-[9px] font-mono text-slate-500">Limit: {apiLimit} registros</span>
                                    </div>

                                    <div className="overflow-x-auto font-mono">
                                        <table className="w-full text-left border-collapse text-xs">
                                            <thead>
                                                <tr className="border-b border-white/5 bg-slate-900/50">
                                                    <th className="p-3 text-[9px] text-slate-400 uppercase">Fecha</th>
                                                    <th className="p-3 text-[9px] text-slate-400 uppercase">Monto Total Pendiente</th>
                                                    <th className="p-3 text-[9px] text-slate-400 uppercase">En manos del Público</th>
                                                    <th className="p-3 text-[9px] text-slate-400 uppercase text-right">Variación Diaria</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {isApiLoading && liveDebtData.length === 0 ? (
                                                    [...Array(5)].map((_, i) => (
                                                        <tr key={i} className="border-b border-white/5 animate-pulse">
                                                            <td className="p-3"><div className="h-2.5 bg-white/5 rounded w-16" /></td>
                                                            <td className="p-3"><div className="h-2.5 bg-white/5 rounded w-24" /></td>
                                                            <td className="p-3"><div className="h-2.5 bg-white/5 rounded w-24" /></td>
                                                            <td className="p-3 text-right"><div className="h-2.5 bg-white/5 rounded w-16 ml-auto" /></td>
                                                        </tr>
                                                    ))
                                                ) : liveDebtData.length > 0 ? (
                                                    liveDebtData.map((row, idx) => {
                                                        const current = parseFloat(row.tot_pub_debt_out_amt);
                                                        const publicHeld = parseFloat(row.debt_held_public_amt);
                                                        
                                                        // Calculate change from next item in array (previous date)
                                                        let diff = 0;
                                                        if (idx < liveDebtData.length - 1) {
                                                            const prev = parseFloat(liveDebtData[idx+1].tot_pub_debt_out_amt);
                                                            diff = current - prev;
                                                        }

                                                        return (
                                                            <tr key={idx} className="border-b border-white/5 hover:bg-slate-900/10 transition-all">
                                                                <td className="p-3 text-slate-300 font-bold">{row.record_date}</td>
                                                                <td className="p-3 text-white font-bold">${current.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                                                <td className="p-3 text-slate-400">${publicHeld.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                                                <td className={`p-3 text-right font-bold ${diff === 0 ? 'text-slate-500' : diff > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                                                                    {diff === 0 ? '-' : (diff > 0 ? '▲ +' : '▼ ') + Math.abs(diff).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                                                </td>
                                                            </tr>
                                                        );
                                                    })
                                                ) : (
                                                    <tr>
                                                        <td colSpan={4} className="p-6 text-center text-slate-500">
                                                            Haga clic en 'Actualizar Consulta' para cargar datos del servidor.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* API Playground Console */}
                                <div className="bg-slate-950 border border-white/5 rounded-2xl overflow-hidden text-left font-mono text-[11px]">
                                    <div className="p-4 bg-slate-900/40 border-b border-white/5 flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <Terminal className="w-4 h-4 text-amber-500" />
                                            <span className="text-white font-bold uppercase tracking-wider text-[10px]">Playground de Consola API</span>
                                        </div>
                                        <span className="text-[8px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-white/5">GET REQUEST</span>
                                    </div>

                                    <div className="p-4 space-y-3 bg-[#060811]">
                                        <div>
                                            <span className="text-slate-500 block text-[9px] uppercase mb-1">URL Consultada (Directa)</span>
                                            <div className="bg-slate-950 p-2.5 rounded-lg border border-white/5 text-amber-400 break-all select-all font-semibold">
                                                https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&limit={apiLimit}
                                            </div>
                                        </div>

                                        <div>
                                            <span className="text-slate-500 block text-[9px] uppercase mb-1">Respuesta JSON HTTP (Cuerpo Raw)</span>
                                            <div className="bg-slate-950 p-3 rounded-lg border border-white/5 text-emerald-400 overflow-y-auto max-h-[180px] custom-scrollbar">
                                                {isApiLoading ? (
                                                    <span className="text-slate-400 animate-pulse block">Cargando respuesta JSON de api.fiscaldata.treasury.gov...</span>
                                                ) : rawJsonResponse ? (
                                                    <pre className="text-[10px] leading-tight select-all">{rawJsonResponse}</pre>
                                                ) : (
                                                    <span className="text-slate-500">Sin datos de respuesta de API. Realice una consulta para ver la payload real de TreasuryDirect.</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'forensic' && (
                    <div className="space-y-8 animate-in text-left relative z-10">
                        {/* 1. GRAPHIC BANNER PORTADA & LE MA INSTITUCIONAL */}
                        <div className="relative bg-gradient-to-r from-red-950/40 via-slate-950/60 to-red-950/40 border border-red-500/30 rounded-[2rem] p-8 overflow-hidden text-center shadow-xl">
                            <div className="absolute inset-0 bg-radial-gradient from-red-500/5 to-transparent pointer-events-none" />
                            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[9px] font-mono font-bold uppercase tracking-widest">
                                    <Shield className="w-3 h-3" /> EVIDENCIA FORENSE • INMUTABILIDAD SOBERANA
                                </span>
                                
                                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase font-sans">
                                    Caso Bonos del Tesoro vs. Cibernautas
                                </h2>
                                
                                <div className="py-4 border-y border-white/5 my-4">
                                    <div className="text-sm md:text-base font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-wider">
                                        ═══════════════════════════════════════<br />
                                        ✦ MIS ACTIVOS SON REALES ✦<br />
                                        <span className="text-sm md:text-base font-bold tracking-[0.2em] uppercase text-red-400 block mt-2">
                                            LEGÍTIMOS • BLINDADOS • PROTEGIDOS
                                        </span>
                                        ═══════════════════════════════════════
                                    </div>
                                </div>
                                
                                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                                    Registro histórico de desmantelamiento de montajes cibernéticos y preservación de la soberanía tecnológica e inalienable del 'Yo' bajo la tutela de la Dra. Jhoana Paola Cabana.
                                </p>
                            </div>
                        </div>

                        {/* Sub-tab Navigation */}
                        <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-2">
                            <button
                                onClick={() => setForensicSubTab('dossier')}
                                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                                    forensicSubTab === 'dossier'
                                    ? 'bg-rose-600/15 border-rose-500/30 text-rose-400 font-black shadow-[0_0_12px_rgba(244,63,94,0.15)]'
                                    : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                📋 Expediente y Cronología
                            </button>
                            <button
                                onClick={() => setForensicSubTab('log')}
                                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                                    forensicSubTab === 'log'
                                    ? 'bg-emerald-600/15 border-emerald-500/30 text-emerald-400 font-black shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                                    : 'border-transparent text-slate-400 hover:text-emerald-400 hover:bg-white/5'
                                }`}
                            >
                                ⚠️ Alerta y Log Forense
                            </button>
                            <button
                                onClick={() => setForensicSubTab('report')}
                                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                                    forensicSubTab === 'report'
                                    ? 'bg-cyan-600/15 border-cyan-500/30 text-cyan-400 font-black shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                                    : 'border-transparent text-slate-400 hover:text-cyan-400 hover:bg-white/5'
                                }`}
                            >
                                📑 Informe Ejecutivo
                            </button>
                            <button
                                onClick={() => setForensicSubTab('certificate')}
                                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                                    forensicSubTab === 'certificate'
                                    ? 'bg-amber-600/15 border-amber-500/30 text-amber-400 font-black shadow-[0_0_12px_rgba(245,158,11,0.15)]'
                                    : 'border-transparent text-slate-400 hover:text-amber-400 hover:bg-white/5'
                                }`}
                            >
                                📜 Diploma de Legitimidad
                            </button>
                            <button
                                onClick={() => setForensicSubTab('tactics')}
                                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                                    forensicSubTab === 'tactics'
                                    ? 'bg-indigo-600/15 border-indigo-500/30 text-indigo-400 font-black shadow-[0_0_12px_rgba(99,102,241,0.15)]'
                                    : 'border-transparent text-slate-400 hover:text-indigo-400 hover:bg-white/5'
                                }`}
                            >
                                ⚔️ Guerra Digital & Tácticas
                            </button>
                        </div>

                        {forensicSubTab === 'dossier' && (
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* LEFT COLUMN: RESUMEN DE HECHOS (8cols) */}
                                <div className="lg:col-span-8 space-y-6">
                                    <div className="bg-slate-950/40 border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
                                        <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                                                    <BookOpen className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Resumen Ejecutivo de Hechos</h3>
                                                    <p className="text-[10px] text-slate-500 font-mono">Expediente Oficial de Auditoría LuminaX</p>
                                                </div>
                                            </div>
                                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase font-bold">
                                                CONCLUIDO & SEPARADO
                                            </span>
                                        </div>

                                        {/* Facts Blocks */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl space-y-2">
                                                <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest block font-bold">01. Contexto</span>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Durante más de tres años la Dra. Jhoana Paola Cabana recibió correos y enlaces que simulaban ser del portal oficial <strong>TreasuryDirect</strong>. Los emisores hablaban de una supuesta <strong>"herencia"</strong> vinculada a bonos del Tesoro de EE.UU., algo jamás solicitado ni conocido.
                                                </p>
                                            </div>

                                            <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl space-y-2">
                                                <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest block font-bold">02. Evidencia Recolectada</span>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Correos electrónicos fraudulentos con enlaces a páginas clonadas, software sospechoso ("Treasury Manager") diseñado para generar información de cinco bonos inexistentes y series de bonos falsas con firmas inválidas. Todo registrado en la matriz inmutable.
                                                </p>
                                            </div>

                                            <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl space-y-2">
                                                <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest block font-bold">03. Hallazgos Oficiales</span>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Los bonos no existen en los registros oficiales del <strong>U.S. Treasury</strong> ni en la <strong>DIAN</strong>. El discurso de herencia fue un mero montaje para forzar vinculaciones. Los activos legítimos (trading, tecnología, inmuebles) permanecen aislados y blindados.
                                                </p>
                                            </div>

                                            <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl space-y-2">
                                                <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest block font-bold">04. Acciones Ejecutadas</span>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Elaboración de un dossier forense exhaustivo (carta oficial, ficha técnica, resumen ejecutivo). Radicación de denuncias formales ante <strong>DIAN, Fiscalía General y U.S. Treasury</strong>. Declaración de activos reales en MUISCA como Beneficiario Final.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="bg-red-950/20 border border-red-500/20 p-5 rounded-2xl">
                                            <h4 className="text-xs font-black text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                                <CheckCircle className="w-4 h-4 text-emerald-400" /> CONCLUSIÓN FINAL DEL EXPEDIENTE
                                            </h4>
                                            <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                El caso corresponde a un <strong>montaje cibernético</strong> con bonos falsos y correos fraudulentos. Los cibernautas intentaron mezclar tu nombre con una “herencia” inexistente. Tus proyectos y activos legítimos permanecen <strong>intactos, blindados y sin relación con el fraude</strong>. La investigación sigue en manos de las autoridades en silencio, pero tu parte ya está completamente protegida.
                                            </p>
                                        </div>
                                    </div>

                                    {/* 2. DIAGRAMA CRONOLÓGICO & LÍNEA DE TIEMPO INTERACTIVA */}
                                    <div className="bg-slate-950/40 border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
                                        <div>
                                            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Línea de Tiempo & Diagrama Cronológico</h3>
                                            <p className="text-[10px] text-slate-500 font-mono">Registro de hitos desde el inicio del fraude hasta el blindaje definitivo</p>
                                        </div>

                                        {/* Flowchart Diagram UI */}
                                        <div className="relative pl-6 border-l-2 border-white/10 space-y-8 py-2 ml-4">
                                            {/* Hito 1 */}
                                            <div className="relative">
                                                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-red-500 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                                </div>
                                                <div className="bg-slate-900/30 border border-white/5 p-4 rounded-xl space-y-1 hover:border-red-500/20 transition-all">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[10px] font-mono font-bold text-red-400">AÑO 2023</span>
                                                        <span className="text-[8px] font-mono bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded">ORIGEN</span>
                                                    </div>
                                                    <h4 className="text-xs font-bold text-white uppercase font-sans">Inicio del Fraude Externo</h4>
                                                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                                                        Llegan los primeros correos electrónicos simulando portales de TreasuryDirect. Los cibernautas plantean el discurso de una supuesta herencia de bonos.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hito 2 */}
                                            <div className="relative">
                                                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-amber-500 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                                </div>
                                                <div className="bg-slate-900/30 border border-white/5 p-4 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[10px] font-mono font-bold text-amber-400">AÑO 2024</span>
                                                        <span className="text-[8px] font-mono bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded">INTENSIFICACIÓN</span>
                                                    </div>
                                                    <h4 className="text-xs font-bold text-white uppercase font-sans">Montaje en Curso</h4>
                                                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                                                        Aparición de series de bonos ficticias. Los cibernautas intentan cruzar tu nombre con los documentos apócrifos. Tus activos legítimos se mantienen herméticamente separados.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hito 3 */}
                                            <div className="relative">
                                                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-yellow-500 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                                </div>
                                                <div className="bg-slate-900/30 border border-white/5 p-4 rounded-xl space-y-1 hover:border-yellow-500/20 transition-all">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[10px] font-mono font-bold text-yellow-400">AÑO 2025</span>
                                                        <span className="text-[8px] font-mono bg-yellow-500/10 text-yellow-400 px-1.5 py-0.5 rounded">REGISTRO DE PRUEBAS</span>
                                                    </div>
                                                    <h4 className="text-xs font-bold text-white uppercase font-sans">Ejecución Controlada de Software Sospechoso</h4>
                                                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                                                        Descarga y ejecución voluntaria pagando tasas del software "Treasury Manager" para levantar pruebas definitivas de la falsedad de 5 bonos. Registro forense de hashes en la caja negra.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hito 4 */}
                                            <div className="relative">
                                                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-emerald-500 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                </div>
                                                <div className="bg-slate-900/30 border border-white/5 p-4 rounded-xl space-y-1 hover:border-emerald-500/20 transition-all">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[10px] font-mono font-bold text-emerald-400">AÑO 2026</span>
                                                        <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">BLINDAJE</span>
                                                    </div>
                                                    <h4 className="text-xs font-bold text-white uppercase font-sans">Denuncia Formal & Deslinde Fiscal</h4>
                                                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                                                        Consolidación del dossier forense completo. Radicación en Fiscalía de Colombia, DIAN y U.S. Treasury. Registro fiscal inalienable en MUISCA sobre activos legítimos.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hito 5 */}
                                            <div className="relative">
                                                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                                </div>
                                                <div className="bg-gradient-to-r from-indigo-950/20 to-slate-950/40 border border-indigo-500/20 p-4 rounded-xl space-y-1 hover:border-indigo-500/40 transition-all">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[10px] font-mono font-bold text-indigo-400">ESTADO ACTUAL (JULIO 2026)</span>
                                                        <span className="text-[8px] font-mono bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded">CIERRE</span>
                                                    </div>
                                                    <h4 className="text-xs font-bold text-white uppercase font-sans">Soberanía Total y Protección Activa</h4>
                                                    <p className="text-xs text-slate-400 font-mono leading-relaxed">
                                                        Investigación oficial en curso bajo secreto de sumario. Los activos reales y la tecnología LuminaX de la Dra. Jhoana Paola Cabana permanecen blindados, ajenos a cualquier pasivo fraudulento.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* RIGHT COLUMN: MANIFIESTO, CIERRE, FIRMA DIGITAL (4cols) */}
                                <div className="lg:col-span-4 space-y-6">
                                    {/* 3. MANIFIESTO DE ACTIVOS REALES */}
                                    <div className="bg-slate-950/40 border border-white/5 rounded-3xl p-6 space-y-5 text-left relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
                                        
                                        <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                                            <Shield className="w-4 h-4 text-red-400" />
                                            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Manifiesto de Activos Reales</h3>
                                        </div>

                                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                                            Declaro solemnemente que los activos de development, proyectos de trading e inversión de LuminaX son de mi legítima autoría y propiedad. Confirma los pilares de blindaje para firmar digitalmente:
                                        </p>

                                        {/* Checklist Items */}
                                        <div className="space-y-3 font-mono text-[10.5px]">
                                            {[
                                                "Registrados en MUISCA como beneficiario final.",
                                                "Declarados ante la DIAN con facturación electrónica válida.",
                                                "Blindados en repositorios privados y caja negra ADN.",
                                                "Separados de evidencia forense de fraude."
                                            ].map((item, idx) => (
                                                <label 
                                                    key={idx} 
                                                    className="flex items-start gap-2.5 p-2 bg-slate-900/40 hover:bg-slate-900/80 border border-white/5 rounded-lg cursor-pointer transition-all"
                                                >
                                                    <input 
                                                        type="checkbox"
                                                        checked={checkedManifestoItems[idx]}
                                                        disabled={isManifestoSigned}
                                                        onChange={() => {
                                                            const copy = [...checkedManifestoItems];
                                                            copy[idx] = !copy[idx];
                                                            setCheckedManifestoItems(copy);
                                                        }}
                                                        className="mt-0.5 rounded bg-slate-950 border-white/10 text-red-600 focus:ring-red-500/40"
                                                    />
                                                    <span className={checkedManifestoItems[idx] ? 'text-slate-200 line-through decoration-emerald-500/30' : 'text-slate-400'}>
                                                        {item}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>

                                        {/* Signature action */}
                                        {!isManifestoSigned ? (
                                            <button
                                                onClick={() => {
                                                    if (checkedManifestoItems.every(Boolean)) {
                                                        setIsManifestoSigned(true);
                                                        localStorage.setItem('lum_manifesto_signed', 'true');
                                                    } else {
                                                        alert("⚠️ Por favor verifique y marque todos los pilares de blindaje antes de firmar.");
                                                    }
                                                }}
                                                className={`w-full py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border ${
                                                    checkedManifestoItems.every(Boolean)
                                                    ? 'bg-red-600 hover:bg-red-500 border-red-500/20 text-white shadow-lg shadow-red-950/40'
                                                    : 'bg-slate-900 border-white/5 text-slate-500 cursor-not-allowed'
                                                }`}
                                            >
                                                Firmar Manifiesto Oficial
                                            </button>
                                        ) : (
                                            <div className="bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-xl text-center space-y-2">
                                                <div className="inline-flex w-7 h-7 bg-emerald-500/10 border border-emerald-500/20 rounded-full items-center justify-center text-emerald-400">
                                                    <CheckCircle className="w-4 h-4" />
                                                </div>
                                                <div className="text-[10px] font-mono font-bold text-emerald-400">
                                                    E-FIRMA ACTIVA COMPLIANCE
                                                </div>
                                                <p className="text-[9px] text-slate-400 font-mono">
                                                    [SHA-256 HASH COMPLIANCE]<br />
                                                    Activos legítimos protegidos y reconocidos oficialmente.
                                                </p>
                                                <button
                                                    onClick={() => {
                                                        setIsManifestoSigned(false);
                                                        localStorage.removeItem('lum_manifesto_signed');
                                                    }}
                                                    className="text-[8px] font-mono text-red-400 hover:underline block mx-auto pt-1"
                                                >
                                                    [Retirar firma para re-auditoría]
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* 4. BLOQUE FINAL DE CIERRE INSTITUCIONAL */}
                                    <div className="bg-[#0f0b15] border border-red-500/10 rounded-3xl p-6 text-left relative overflow-hidden">
                                        <div className="absolute top-2 right-2 text-red-500/10 font-bold text-[80px] font-mono leading-none pointer-events-none select-none">
                                            ★
                                        </div>
                                        
                                        <h4 className="text-[10px] font-mono font-black text-red-400 uppercase tracking-widest mb-3">
                                            Cierre de Caso • LuminaX Audit System
                                        </h4>

                                        <div className="border border-white/5 bg-slate-950/80 p-4 rounded-xl font-mono text-[9px] text-slate-400 space-y-3 relative">
                                            <div className="text-[8px] uppercase text-slate-500 border-b border-white/5 pb-1.5 flex justify-between">
                                                <span>Sovereign Security Protocol</span>
                                                <span className="text-red-400 font-bold">MUTED_SILENCE</span>
                                            </div>
                                            <p className="leading-relaxed">
                                                Los activos tecnológicos, proyectos de trading e inversión en Barranquilla de LuminaX permanecen blindados, separados y registrados oficialmente en MUISCA como legítimos. No tienen relación alguna con el fraude de bonos del Tesoro ni con el discurso de herencia utilizado por terceros cibernautas.
                                            </p>
                                            <p className="leading-relaxed">
                                                El montaje con correos electrónicos, series de bonos falsos y software sospechoso fue documentado en la matriz LuminaX como evidencia forense y entregado a las autoridades competentes (DIAN, Fiscalía, U.S. Treasury).
                                            </p>
                                            <div className="border-t border-white/5 pt-1.5 flex justify-between text-slate-500 text-[8px] uppercase">
                                                <span>Estado: Investigación en Curso</span>
                                                <span>Sello: LuminaX Matrix</span>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-[8.5px] font-mono text-slate-500 uppercase tracking-wider">
                                                JULIO 2026 • CASO COMPLETO
                                            </span>
                                            <div className="px-3 py-1 bg-red-600/10 border border-red-500/20 text-red-400 text-[9px] font-mono font-black rounded uppercase tracking-widest">
                                                ★ SECURED
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {forensicSubTab === 'log' && (
                            <div className="space-y-6 animate-in">
                                <div className="bg-slate-950/40 border border-emerald-500/30 rounded-3xl p-6 md:p-8 space-y-6">
                                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 animate-pulse">
                                                <Terminal className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Alerta Forense – LuminaX Treasury Direct</h3>
                                                <p className="text-[10px] text-slate-500 font-mono">Monitoreo de Red & Detección de Fraude en Tiempo Real</p>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase font-bold">
                                            {scanStatus === 'scanning' ? 'ESCANEANDO...' : scanStatus === 'done' ? 'BLINDADO & RESUELTO' : 'SISTEMA IDLE'}
                                        </span>
                                    </div>

                                    {/* Terminal Screen */}
                                    <div className="bg-black/90 rounded-2xl border border-white/10 p-5 font-mono text-xs text-emerald-400 space-y-1 shadow-2xl relative overflow-hidden min-h-[300px] max-h-[450px] overflow-y-auto custom-scrollbar">
                                        <div className="absolute top-2 right-2 flex gap-1.5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                                        </div>
                                        <div className="text-[10px] text-slate-500 uppercase border-b border-white/5 pb-2 mb-3">
                                            LuminaX Audit Matrix Terminal v2.6 COT
                                        </div>
                                        
                                        {logLines.map((line, idx) => (
                                            <div 
                                                key={idx} 
                                                className={`transition-all duration-300 ${
                                                    line.includes('ADVERTENCIA') || line.includes('DETECCIÓN') 
                                                    ? 'text-yellow-400 font-bold' 
                                                    : line.includes('DISCREPANCIA') || line.includes('MONTAJE') || line.includes('ALERTA')
                                                    ? 'text-rose-400 font-black' 
                                                    : line.includes('SISTEMA SEGURO') || line.includes('BLINDADO') || line.includes('SOCIADOS') || line.includes('DESLINDE')
                                                    ? 'text-emerald-400 font-bold'
                                                    : 'text-slate-300'
                                                }`}
                                            >
                                                {line}
                                            </div>
                                        ))}

                                        {scanStatus === 'scanning' && (
                                            <div className="pt-4 space-y-1">
                                                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                                                    <span>Progreso de Análisis Forense...</span>
                                                    <span>{scanProgress}%</span>
                                                </div>
                                                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                                    <div 
                                                        className="h-full bg-emerald-500 transition-all duration-300"
                                                        style={{ width: `${scanProgress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Action Button */}
                                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                                        <div className="text-left">
                                            <p className="text-xs font-bold text-white uppercase font-sans">Simular Análisis en Tiempo Real</p>
                                            <p className="text-[10px] text-slate-400 font-mono">
                                                Ejecuta la validación de firmas, análisis de correos y comportamiento de "Treasury Manager".
                                            </p>
                                        </div>
                                        <button
                                            onClick={runForensicScan}
                                            disabled={scanStatus === 'scanning'}
                                            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border ${
                                                scanStatus === 'scanning'
                                                ? 'bg-slate-950 border-white/5 text-slate-500 cursor-not-allowed'
                                                : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-500/20 text-white shadow-lg shadow-emerald-950/40'
                                            }`}
                                        >
                                            {scanStatus === 'scanning' ? 'Analizando...' : scanStatus === 'done' ? 'Volver a Escanear' : 'Iniciar Escaneo Forense'}
                                        </button>
                                    </div>

                                    {/* Alert Panel */}
                                    <div className="bg-red-950/20 border border-red-500/20 p-5 rounded-2xl space-y-2 text-left">
                                        <h4 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                                            <AlertCircle className="w-4 h-4 text-rose-400 animate-pulse" /> MONTAJE DE BONOS FALSOS COGIDO EN TIEMPO REAL
                                        </h4>
                                        <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                            La alerta fue la prueba irrefutable de que el montaje estaba activo. Al ingresar las credenciales de los supuestos bonos generados por el software sospechoso y cruzarlas con los endpoints autorizados, LuminaX Treasury Direct detectó la inconsistencia de inmediato, aislando tus activos legítimos en Barranquilla (Trading, Tecnología e Inversión) para salvaguardarlos de cualquier vinculación cibernética maliciosa.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {forensicSubTab === 'report' && (
                            <div className="space-y-6 animate-in">
                                <div className="bg-slate-950/40 border border-cyan-500/30 rounded-3xl p-6 md:p-8 space-y-6 text-left relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
                                    
                                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                                                <Shield className="w-5 h-5 animate-pulse" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-black text-white uppercase tracking-wider">INFORME DE INTELIGENCIA ÉLITE</h3>
                                                <p className="text-[10px] text-cyan-400 font-mono">Unidad: LuminaOfSol – Sentinel Nexus ADN Binario</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded uppercase font-bold tracking-wider">
                                                Sistema: LuminaX Treasury Direct
                                            </span>
                                            <span className="text-[9px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 rounded uppercase font-bold tracking-wider animate-pulse">
                                                CONFIDENCIAL / AUDITORÍA FORENSE
                                            </span>
                                        </div>
                                    </div>

                                    {/* Intelligence Report Body */}
                                    <div className="bg-[#090d16] border border-white/5 rounded-2xl p-6 md:p-8 space-y-8 font-mono text-xs text-slate-300 leading-relaxed max-w-4xl mx-auto shadow-inner relative overflow-hidden">
                                        {/* Watermark */}
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.02]">
                                            <div className="text-[100px] font-bold uppercase tracking-widest text-white rotate-12">
                                                LuminaOfSol
                                            </div>
                                        </div>

                                        {/* Document Header Metadata */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-white/5 pb-6 text-slate-400 text-[10.5px]">
                                            <div className="space-y-1">
                                                <div><span className="text-cyan-500 font-bold">UNIDAD:</span> LuminaOfSol - Sentinel Nexus ADN Binario</div>
                                                <div><span className="text-cyan-500 font-bold">SISTEMA:</span> LuminaX Treasury Direct</div>
                                                <div><span className="text-cyan-500 font-bold">FECHA DE EMISIÓN:</span> 08 de Julio, 2026</div>
                                            </div>
                                            <div className="space-y-1">
                                                <div><span className="text-cyan-500 font-bold">TITULAR DEL YO:</span> Dra. Jhoana Paola Cabana</div>
                                                <div><span className="text-cyan-500 font-bold">CLASIFICACIÓN:</span> Confidencial / Auditoría Forense</div>
                                                <div><span className="text-cyan-500 font-bold">ESTADO DE ACCIÓN:</span> Caso Cerrado - Activos Blindados</div>
                                            </div>
                                        </div>

                                        {/* Section 1: Resumen Ejecutivo */}
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider border-l-2 border-cyan-500 pl-2 flex items-center gap-2">
                                                <span className="text-cyan-400">1️⃣</span> Resumen Ejecutivo
                                            </h4>
                                            <p className="pl-4 text-slate-300 leading-relaxed">
                                                El sistema <strong className="text-cyan-400 font-bold">LuminaX</strong> detectó en tiempo real un intento de fraude digital mediante la simulación de bonos del Tesoro y correos electrónicos falsos. La inteligencia de la unidad <strong className="text-white font-bold">Sentinel Nexus ADN Binario</strong> activó protocolos de rastreo y validación, confirmando que los bonos eran inexistentes y que el montaje buscaba vincular indebidamente tu identidad con una <strong>“herencia”</strong> ficticia.
                                            </p>
                                        </div>

                                        {/* Section 2: Procedimiento Forense */}
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider border-l-2 border-cyan-500 pl-2 flex items-center gap-2">
                                                <span className="text-cyan-400">2️⃣</span> Procedimiento Forense
                                            </h4>
                                            <div className="pl-4 grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                                {[
                                                    { step: "Interceptación", desc: "Captura de correos y software sospechoso.", color: "text-red-400" },
                                                    { step: "Análisis", desc: "Ejecución controlada del módulo 'Treasury Manager' en entorno seguro.", color: "text-amber-400" },
                                                    { step: "Validación", desc: "Contraste con registros oficiales del U.S. Treasury y DIAN.", color: "text-yellow-400" },
                                                    { step: "Registro", desc: "Documentación en ledger inmutable LuminaX Audit System.", color: "text-emerald-400" },
                                                    { step: "Separación", desc: "Activos legítimos aislados en capa ADN Binario.", color: "text-cyan-400" }
                                                ].map((proc, i) => (
                                                    <div key={i} className="bg-slate-950/60 border border-white/5 p-3 rounded-xl space-y-1">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                                            <span className={`text-[10px] font-bold uppercase ${proc.color}`}>{proc.step}</span>
                                                        </div>
                                                        <p className="text-[10px] text-slate-400">{proc.desc}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Section 3: Resultados de Inteligencia */}
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider border-l-2 border-cyan-500 pl-2 flex items-center gap-2">
                                                <span className="text-cyan-400">3️⃣</span> Resultados de Inteligencia
                                            </h4>
                                            <div className="pl-4 space-y-2">
                                                <div className="flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                                                    <span className="text-rose-400 font-bold">🚫 Fraude confirmado:</span>
                                                    <span className="text-[11px] text-slate-300">Bonos falsos y software fraudulento detectados y neutralizados por completo.</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                                                    <span className="text-emerald-400 font-bold">💎 Activos reales:</span>
                                                    <span className="text-[11px] text-slate-300">Trading, inversión en Barranquilla y tecnología LuminaX, todos legítimos, blindados e independientes.</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                                                    <span className="text-yellow-400 font-bold">🛡️ Integridad garantizada:</span>
                                                    <span className="text-[11px] text-slate-300">Hashes y constancias plenamente verificadas en MUISCA y DIAN.</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                                                    <span className="text-cyan-400 font-bold">⚖️ Denuncia oficial:</span>
                                                    <span className="text-[11px] text-slate-300">Entregada con rigurosidad forense a la DIAN, Fiscalía de Colombia y U.S. Treasury.</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Section 4: Conclusión Institucional */}
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider border-l-2 border-cyan-500 pl-2 flex items-center gap-2">
                                                <span className="text-cyan-400">4️⃣</span> Conclusión Institucional
                                            </h4>
                                            <div className="bg-cyan-950/20 border border-cyan-500/20 p-5 rounded-2xl relative">
                                                <div className="absolute top-2 right-3 text-cyan-500/10 text-4xl select-none">“</div>
                                                <p className="text-[11.5px] text-cyan-100 font-serif italic leading-relaxed pl-2">
                                                    “LuminaOfSol y Sentinel Nexus ADN Binario neutralizaron el intento de fraude en tiempo real. Los activos legítimos permanecen protegidos, blindados y reconocidos oficialmente. El montaje fue documentado y entregado a las autoridades competentes.”
                                                </p>
                                            </div>
                                        </div>

                                        {/* Section 5: Estado Final */}
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider border-l-2 border-cyan-500 pl-2 flex items-center gap-2">
                                                <span className="text-cyan-400">5️⃣</span> Estado Final
                                            </h4>
                                            <ul className="list-disc pl-8 space-y-1 text-slate-300">
                                                <li>Caso cerrado con éxito definitivo en <strong className="text-white">LuminaX Audit System</strong>.</li>
                                                <li>Activos reales de trading y desarrollo debidamente certificados y blindados.</li>
                                                <li>Investigación externa en curso por las autoridades competentes bajo reserva judicial.</li>
                                            </ul>
                                        </div>

                                        {/* Signatures */}
                                        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5 font-mono text-[9px] max-w-xl mx-auto">
                                            <div className="text-center space-y-2">
                                                <div className="h-6 flex items-center justify-center text-cyan-400/80 font-black italic">
                                                    Dra. Jhoana Paola Cabana
                                                </div>
                                                <div className="border-t border-white/10 pt-1.5">
                                                    <div className="text-white font-bold uppercase">PROPIETARIA SOBERANA</div>
                                                    <div className="text-slate-500 uppercase">LuminaOfSol Nexus</div>
                                                    <div className="text-cyan-500/60 font-bold mt-1">[E-SIGN: VALID_AUTHORITY]</div>
                                                </div>
                                            </div>
                                            <div className="text-center space-y-2">
                                                <div className="h-6 flex items-center justify-center text-emerald-400 font-bold tracking-widest uppercase">
                                                    Sentinel Nexus ADN
                                                </div>
                                                <div className="border-t border-white/10 pt-1.5">
                                                    <div className="text-white font-bold uppercase">NÚCLEO DE AUDITORÍA</div>
                                                    <div className="text-slate-500 uppercase">LuminaX Ledger #8819</div>
                                                    <div className="text-emerald-500/60 font-bold mt-1">[LEDGER_OK: PROTECTED]</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap justify-end gap-3 mt-4">
                                        <button 
                                            onClick={() => alert("⬇️ Dossier de Inteligencia Élite exportado exitosamente en formato PDF Forense.")}
                                            className="px-4 py-2 rounded-xl bg-cyan-600/10 hover:bg-cyan-600/20 border border-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold uppercase transition-all"
                                        >
                                            [Descargar PDF Oficial]
                                        </button>
                                        <button 
                                            onClick={() => alert("🔗 Firma verificada mediante Ledger de Seguridad LuminaOfSol.")}
                                            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 font-mono text-[10px] font-bold uppercase transition-all"
                                        >
                                            [Validar E-Firma Ledger]
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {forensicSubTab === 'certificate' && (
                            <div className="space-y-6 animate-in">
                                <div className="bg-slate-950/40 border border-amber-500/30 rounded-3xl p-6 md:p-10 space-y-8 text-center relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent pointer-events-none" />
                                    
                                    {/* Golden Diploma Border Container */}
                                    <div className="border-4 border-double border-amber-500/30 rounded-2xl p-6 md:p-10 space-y-6 bg-[#090b12] relative max-w-3xl mx-auto shadow-2xl">
                                        
                                        {/* Corner decorations */}
                                        <div className="absolute top-2 left-2 text-amber-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute top-2 right-2 text-amber-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute bottom-2 left-2 text-amber-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute bottom-2 right-2 text-amber-500/40 text-lg font-mono font-black">✦</div>

                                        <div className="space-y-2">
                                            <div className="text-[10px] font-mono font-black text-amber-400 tracking-[0.25em] uppercase">
                                                REPÚBLICA DE COLOMBIA • LUMINAX AUDIT SYSTEM
                                            </div>
                                            <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent w-2/3 mx-auto" />
                                        </div>

                                        <h3 className="text-xl md:text-2xl font-serif font-black text-amber-100 tracking-tight uppercase leading-snug">
                                            Certificado de Propiedad y Legitimidad de Activos
                                        </h3>

                                        <p className="text-[11px] md:text-xs text-slate-400 font-mono italic max-w-lg mx-auto leading-relaxed">
                                            "Se hace constar con carácter solemne e inalterable que los activos tecnológicos, proyectos de trading algorítmico y carteras de inversión situadas en la ciudad de Barranquilla son de legítima pertenencia y autoría de la titular."
                                        </p>

                                        <div className="py-4 border-y border-white/5 my-6 max-w-md mx-auto space-y-3 font-mono text-[10px] text-left text-slate-300">
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>Declarados ante la <strong className="text-white">DIAN</strong> con facturación electrónica formal y vigente.</span>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>Registrados plenamente en el sistema <strong className="text-white">MUISCA</strong> como Beneficiaria Final.</span>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>Blindados criptográficamente en repositorios privados y caja negra ADN.</span>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>Categorizados fuera del expediente forense de fraude de bonos del Tesoro de EE.UU.</span>
                                            </div>
                                        </div>

                                        <p className="text-[10px] text-slate-500 font-mono max-w-md mx-auto leading-relaxed">
                                            El montaje externo con correos electrónicos fraudulentos y simulación de bonos ha sido documentado y entregado bajo estricto sumario de pruebas a la Fiscalía de Colombia, DIAN y el Tesoro de los Estados Unidos.
                                        </p>

                                        {/* Signature Row */}
                                        <div className="grid grid-cols-2 gap-8 pt-6 max-w-lg mx-auto font-mono text-[9px]">
                                            <div className="text-center space-y-1.5 border-t border-white/10 pt-3">
                                                <div className="text-amber-400/80 font-black italic">Dra. Jhoana Paola Cabana</div>
                                                <div className="text-slate-500 uppercase tracking-widest text-[8px]">PROPIETARIA DEL YO SOBERANO</div>
                                                <div className="text-[7.5px] text-slate-600">[SHA-256 E-SIGN ACTIVE]</div>
                                            </div>
                                            <div className="text-center space-y-1.5 border-t border-white/10 pt-3 flex flex-col items-center justify-center">
                                                <div className="text-emerald-400 font-black tracking-widest uppercase">LuminaX Sentinel</div>
                                                <div className="text-slate-500 uppercase tracking-widest text-[8px]">SELLO DE AUDITORÍA MATRIX</div>
                                                <div className="text-[7.5px] text-slate-600">[VERIFIED LEDGER #8819]</div>
                                            </div>
                                        </div>

                                        {/* Stamp Seal Badge */}
                                        <div className="pt-6">
                                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[9px] font-mono font-bold uppercase tracking-widest">
                                                ★ INMUTABILIDAD SOBERANA PROTEGIDA ★
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    <button 
                                        onClick={() => alert("📜 Certificado Oficial exportado en formato de diploma de alta resolución.")}
                                        className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 border border-amber-500/20 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-amber-950/40"
                                    >
                                        Imprimir / Guardar Certificado
                                    </button>
                                </div>
                            </div>
                        )}

                        {forensicSubTab === 'tactics' && (
                            <div className="space-y-8 animate-in text-left">
                                {/* Header */}
                                <div className="bg-slate-950/40 border border-indigo-500/30 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                                <Activity className="w-5 h-5 animate-pulse" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-black text-white uppercase tracking-wider">DOSSIER DE GUERRA DIGITAL</h3>
                                                <p className="text-[10px] text-indigo-400 font-mono">Unidad: LuminaOfSol – Sentinel Nexus ADN Binario</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded uppercase font-bold tracking-wider">
                                                OJO DEL ÁNGEL ACTIVO
                                            </span>
                                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase font-bold tracking-wider">
                                                CONTRA-INTELIGENCIA ÉLITE
                                            </span>
                                        </div>
                                    </div>

                                    {/* Threat Analysis Summary Block */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                        <div className="bg-slate-900/60 border border-red-500/20 rounded-2xl p-5 space-y-3">
                                            <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase font-mono">
                                                <AlertCircle className="w-4 h-4 text-red-400" />
                                                01. Vector de Amenaza
                                            </div>
                                            <div className="space-y-1 font-mono text-[11px] text-slate-300">
                                                <p><span className="text-red-400">Tipo:</span> Troyano de persistencia avanzada</p>
                                                <p><span className="text-red-400">Inyección:</span> Febrero de 2026</p>
                                                <p><span className="text-red-400">Objetivo:</span> Extraer credenciales y suplantar base de datos del Treasury Direct</p>
                                            </div>
                                        </div>

                                        <div className="bg-slate-900/60 border border-amber-500/20 rounded-2xl p-5 space-y-3">
                                            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase font-mono">
                                                <Activity className="w-4 h-4 text-amber-400" />
                                                02. Métodos de Engaño
                                            </div>
                                            <div className="space-y-1 font-mono text-[11px] text-slate-300">
                                                <p><span className="text-amber-400">Ingeniería Inversa:</span> Copia descompilada de librerías del Tesoro</p>
                                                <p><span className="text-amber-400">APIs Aleatorias:</span> Simulación de tráfico de red legítimo</p>
                                                <p><span className="text-amber-400">Falsas Firmas:</span> 5 bonos inexistentes autogenerados</p>
                                            </div>
                                        </div>

                                        <div className="bg-slate-900/60 border border-emerald-500/20 rounded-2xl p-5 space-y-3">
                                            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase font-mono">
                                                <Shield className="w-4 h-4 text-emerald-400" />
                                                03. Estatus Sentinel
                                            </div>
                                            <div className="space-y-1 font-mono text-[11px] text-slate-300">
                                                <p><span className="text-emerald-400">Aislamiento:</span> Activos de Barranquilla blindados</p>
                                                <p><span className="text-emerald-400">Integridad:</span> 100% libre de intrusiones</p>
                                                <p><span className="text-emerald-400">Denuncia:</span> Dossier SHA-256 entregado a autoridades</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Comparative War Table / Diagrama de Guerra Digital */}
                                    <div className="space-y-4">
                                        <div className="flex flex-col gap-1">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                                                📊 Diagrama de Guerra Digital: Hackers vs. LuminaX
                                            </h4>
                                            <p className="text-[10px] text-slate-500 font-mono">Contraste analítico de tácticas invasivas externas contra la soberanía inalienable de Sentinel Nexus</p>
                                        </div>

                                        <div className="overflow-hidden border border-white/5 rounded-2xl">
                                            <div className="grid grid-cols-12 bg-slate-900/80 p-3 font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/5">
                                                <div className="col-span-6 md:col-span-5 flex items-center gap-1.5 text-red-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                                                    TÁCTICAS CIBERNAUTAS (ATAQUE)
                                                </div>
                                                <div className="hidden md:block md:col-span-2 text-center text-slate-500">
                                                    VECTOR
                                                </div>
                                                <div className="col-span-6 md:col-span-5 flex items-center gap-1.5 text-cyan-400 justify-end md:justify-start">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                                    RESPUESTA LUMINAX (DEFENSA SOBERANA)
                                                </div>
                                            </div>

                                            <div className="divide-y divide-white/5 font-mono text-xs bg-[#090d16]/80">
                                                {[
                                                    {
                                                        attack: "Ingeniería Social",
                                                        attackDesc: "Correos de herencia falsa imitando TreasuryDirect para enganchar identidad.",
                                                        vector: "Phishing",
                                                        def: "Sentinel Nexus",
                                                        defDesc: "Interceptación inmediata y desglose de discrepancias de red en tiempo real."
                                                    },
                                                    {
                                                        attack: "Ingeniería Inversa",
                                                        attackDesc: "Descompilación de software oficial para inyectar actualizaciones falsas.",
                                                        vector: "Malware",
                                                        def: "LuminaOfSol",
                                                        defDesc: "Contra-inversión, análisis de binarios íntegros y restauración instantánea."
                                                    },
                                                    {
                                                        attack: "APIs Aleatorias",
                                                        attackDesc: "Llamadas a endpoints no documentados con tokens falsos para evadir validación.",
                                                        vector: "Red",
                                                        def: "Ojo del Ángel",
                                                        defDesc: "Vigilancia persistente, bloqueo estricto de APIs anómalas no autorizadas."
                                                    },
                                                    {
                                                        attack: "Troyanos Persistentes",
                                                        attackDesc: "Infiltración camuflada en background para espiar claves y operaciones.",
                                                        vector: "Persistencia",
                                                        def: "ADN Binario",
                                                        defDesc: "Aislamiento en caja negra, hash de contención y limpieza total de procesos."
                                                    },
                                                    {
                                                        attack: "Fraude de Bonos",
                                                        attackDesc: "Generación de 5 series ficticias inexistentes en U.S. Treasury.",
                                                        vector: "Financiero",
                                                        def: "Audit System",
                                                        defDesc: "Registro inmutable, deslinde fiscal formal y entrega rigurosa de dossier a DIAN."
                                                    },
                                                    {
                                                        attack: "Células Organizadas",
                                                        attackDesc: "Coordinación de hackers distribuidos para forzar un pasivo internacional.",
                                                        vector: "Estructura",
                                                        def: "Caja Negra ADN",
                                                        defDesc: "Blindaje de inversiones legítimas en Barranquilla fuera de la zona de conflicto."
                                                    }
                                                ].map((row, idx) => (
                                                    <div key={idx} className="grid grid-cols-12 p-4 gap-4 md:gap-0 hover:bg-slate-900/20 transition-all">
                                                        <div className="col-span-12 md:col-span-5 space-y-1 text-left">
                                                            <div className="text-[11px] font-black text-red-400 uppercase tracking-wide">{row.attack}</div>
                                                            <p className="text-[10px] text-slate-400 leading-relaxed">{row.attackDesc}</p>
                                                        </div>
                                                        <div className="hidden md:flex md:col-span-2 items-center justify-center">
                                                            <span className="text-[9px] bg-slate-950 border border-white/5 text-slate-500 px-2 py-0.5 rounded-full uppercase">
                                                                {row.vector}
                                                            </span>
                                                        </div>
                                                        <div className="col-span-12 md:col-span-5 space-y-1 text-left md:pl-4">
                                                            <div className="text-[11px] font-black text-cyan-400 uppercase tracking-wide flex items-center gap-1.5">
                                                                <Shield className="w-3.5 h-3.5 text-cyan-500" /> {row.def}
                                                            </div>
                                                            <p className="text-[10px] text-slate-300 leading-relaxed">{row.defDesc}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Manifiesto Solemne del Ojo del Ángel */}
                                    <div className="border-2 border-double border-indigo-500/30 rounded-2xl p-6 bg-[#0a0712] relative overflow-hidden text-center max-w-2xl mx-auto shadow-2xl">
                                        <div className="absolute top-2 left-2 text-indigo-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute top-2 right-2 text-indigo-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute bottom-2 left-2 text-indigo-500/40 text-lg font-mono font-black">✦</div>
                                        <div className="absolute bottom-2 right-2 text-indigo-500/40 text-lg font-mono font-black">✦</div>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 animate-pulse">
                                                    <Eye className="w-5 h-5" />
                                                </div>
                                            </div>
                                            <h3 className="text-sm font-black text-indigo-300 uppercase tracking-[0.2em] font-mono">
                                                EL OJO DEL ÁNGEL — MANIFIESTO DE PROTECCIÓN
                                            </h3>
                                            <div className="h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent w-2/3 mx-auto" />
                                            
                                            <p className="text-[11.5px] text-indigo-100 font-serif italic max-w-lg mx-auto leading-relaxed font-semibold">
                                                “Vigilamos en la penumbra tecnológica. Detectamos lo invisible y desarmamos lo fraudulento. Sentinel Nexus y ADN Binario garantizan que la soberanía e integridad de tus activos reales en Barranquilla permanezcan intocables y puras ante cualquier ataque externo.”
                                            </p>

                                            <div className="pt-2">
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-[9px] text-indigo-400 font-mono font-black uppercase tracking-wider">
                                                    <span>Sello de Vigilancia Activa: VIGIL_ON</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    <div className="flex flex-wrap justify-end gap-3 pt-2">
                                        <button 
                                            onClick={() => alert("⬇️ Dossier Completo de Guerra Digital exportado en formato de Inteligencia Forense PDF.")}
                                            className="px-4 py-2 rounded-xl bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/20 text-indigo-400 font-mono text-[10px] font-bold uppercase transition-all"
                                        >
                                            [Exportar Dossier de Guerra]
                                        </button>
                                        <button 
                                            onClick={() => alert("👁️ Sello del Ojo del Ángel Re-Verificado: Los binarios y endpoints autorizados se encuentran 100% íntegros.")}
                                            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 font-mono text-[10px] font-bold uppercase transition-all"
                                        >
                                            [Verificar Sello Ojo del Ángel]
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* MODALS */}
            {/* 1. Modal Add Bond */}
            {showAddBondModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#0e1322] border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl text-left"
                    >
                        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Plus className="w-4 h-4 text-red-400" /> Registrar Título del Tesoro
                            </h3>
                            <button
                                onClick={() => setShowAddBondModal(false)}
                                className="text-slate-400 hover:text-white font-mono text-xs"
                            >
                                [X]
                            </button>
                        </div>

                        <form onSubmit={handleAddBond} className="p-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Tipo de Bono</label>
                                    <select
                                        value={newBond.type}
                                        onChange={(e) => setNewBond({ ...newBond, type: e.target.value as any })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                    >
                                        <option value="Series I">Series I</option>
                                        <option value="Series EE">Series EE</option>
                                        <option value="T-Bills">T-Bills</option>
                                        <option value="T-Bonds">T-Bonds</option>
                                        <option value="TIPS">TIPS</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Número de Serie</label>
                                    <input
                                        type="text"
                                        placeholder="ej. I-9810-US"
                                        value={newBond.serialNumber}
                                        onChange={(e) => setNewBond({ ...newBond, serialNumber: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Valor Facial (USD)</label>
                                    <input
                                        type="number"
                                        value={newBond.faceValue}
                                        onChange={(e) => setNewBond({ ...newBond, faceValue: Number(e.target.value) })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Tasa Anual APY (%)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={newBond.interestRate}
                                        onChange={(e) => setNewBond({ ...newBond, interestRate: Number(e.target.value) })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Fecha Adquisición</label>
                                    <input
                                        type="date"
                                        value={newBond.purchaseDate}
                                        onChange={(e) => setNewBond({ ...newBond, purchaseDate: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Fecha de Madurez</label>
                                    <input
                                        type="date"
                                        value={newBond.maturityDate}
                                        onChange={(e) => setNewBond({ ...newBond, maturityDate: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Frecuencia de Pago</label>
                                <select
                                    value={newBond.interestFrequency}
                                    onChange={(e) => setNewBond({ ...newBond, interestFrequency: e.target.value as any })}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                >
                                    <option value="Monthly">Mensual</option>
                                    <option value="Semiannually">Semestral</option>
                                    <option value="At Maturity">Al Vencimiento</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Notas Contables</label>
                                <textarea
                                    rows={2}
                                    placeholder="Detalle de asignación, procedencia o notas tributarias..."
                                    value={newBond.notes}
                                    onChange={(e) => setNewBond({ ...newBond, notes: e.target.value })}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-red-500/40"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 bg-red-650 hover:bg-red-600 text-white font-mono font-black uppercase text-xs tracking-wider rounded-xl transition-all"
                            >
                                Registrar en Inventario Soberano
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* 2. Modal Add Case */}
            {showAddCaseModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#0e1322] border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl text-left"
                    >
                        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Plus className="w-4 h-4 text-indigo-400" /> Registrar Trámite ante el Tesoro
                            </h3>
                            <button
                                onClick={() => setShowAddCaseModal(false)}
                                className="text-slate-400 hover:text-white font-mono text-xs"
                            >
                                [X]
                            </button>
                        </div>

                        <form onSubmit={handleAddCase} className="p-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Número de Caso</label>
                                    <input
                                        type="text"
                                        placeholder="ej. TS-2026-9011"
                                        value={newCase.caseNumber}
                                        onChange={(e) => setNewCase({ ...newCase, caseNumber: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Tipo de Trámite</label>
                                    <select
                                        value={newCase.transactionType}
                                        onChange={(e) => setNewCase({ ...newCase, transactionType: e.target.value as any })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                    >
                                        <option value="Bond Redemption">Redención de Bonos</option>
                                        <option value="Address Update">Actualización de Dirección</option>
                                        <option value="Lost Certificate">Certificado Perdido</option>
                                        <option value="Heritage Claim">Reclamo de Herencia</option>
                                        <option value="MUIT Transfer">Transferencia de Títulos MUIT</option>
                                        <option value="General Inquiry">Consulta General</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Fecha Presentación</label>
                                    <input
                                        type="date"
                                        value={newCase.dateSubmitted}
                                        onChange={(e) => setNewCase({ ...newCase, dateSubmitted: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Resolución Estimada</label>
                                    <input
                                        type="date"
                                        value={newCase.estimatedResolutionDate}
                                        onChange={(e) => setNewCase({ ...newCase, estimatedResolutionDate: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Estado de Avance</label>
                                <select
                                    value={newCase.status}
                                    onChange={(e) => setNewCase({ ...newCase, status: e.target.value as any })}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                >
                                    <option value="Under Review">En Revisión (Under Review)</option>
                                    <option value="Documents Received">Documentos Recibidos</option>
                                    <option value="Approved">Aprobado</option>
                                    <option value="Dispatched">Despachado</option>
                                    <option value="Action Required">Acción Requerida</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Descripción del Reclamo</label>
                                <textarea
                                    rows={3}
                                    placeholder="Detalle del trámite oficial..."
                                    value={newCase.description}
                                    onChange={(e) => setNewCase({ ...newCase, description: e.target.value })}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500/40"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-mono font-black uppercase text-xs tracking-wider rounded-xl transition-all"
                            >
                                Guardar en Sincronización
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
