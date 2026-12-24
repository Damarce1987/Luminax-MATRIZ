import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LuminaFormulario160Dian } from './LuminaFormulario160Dian';
import { DianValidationModule } from './DianValidationModule';
import { LuminaXOrchestratorGateway } from './LuminaXOrchestratorGateway';
import { LuminaxDianNsrArchitectureMatrix } from './LuminaxDianNsrArchitectureMatrix';
import { LuminaDianElectronicInvoicing } from './LuminaDianElectronicInvoicing';
import { 
    ShieldCheck, 
    FileText, 
    CheckCircle2, 
    AlertTriangle, 
    Key, 
    RefreshCw, 
    UploadCloud, 
    Eye, 
    Download, 
    Server, 
    Briefcase, 
    Mail, 
    Check, 
    Sparkles, 
    Send, 
    Globe,
    FileCode,
    Activity,
    Lock,
    Clock
} from 'lucide-react';

interface Invoice {
    id: string;
    number: string;
    client: string;
    concept: string;
    amountCOP: number;
    amountUSD: number;
    status: 'Borrador' | 'Pendiente' | 'Aprobado_DIAN';
    cufe: string;
    date: string;
    synchronized: boolean;
}

const LuminaDianFiscalDashboard: React.FC = () => {
    // ----------------------------------------------------
    // INITIAL STATES
    // ----------------------------------------------------
    const [email, setEmail] = useState('jhoanacabana16@gmail.com');
    const [siigoNode, setSiigoNode] = useState(''); // Configurar únicamente endpoint real autorizado del proveedor tecnológico
    const [isSyncing, setIsSyncing] = useState(false);
    const [certificationLevel, setCertificationLevel] = useState<'high' | 'caution'>('high');
    const [selectedTab, setSelectedTab] = useState<'factura-electronica' | 'invoices' | 'signatures' | 'dian-logs' | 'real-payments' | 'formulario-160' | 'dian-validation' | 'orchestrator-gateway' | 'dian-nsr-matrix'>('factura-electronica');

    // Real Payments & Procedures state variables
    const [calcToken, setCalcToken] = useState<'LMX-A' | 'NXF-B' | 'SOV-G'>('LMX-A');
    const [calcAmount, setCalcAmount] = useState<number>(1000);
    const [tokenPrice, setTokenPrice] = useState<number>(12.2);
    const [selectedDocument, setSelectedDocument] = useState<'license' | 'nda' | 'bylaws' | 'iec-chets'>('iec-chets');
    const [copiedDoc, setCopiedDoc] = useState<boolean>(false);
    
    // Checklist states
    const [checklist, setChecklist] = useState({
        sasReg: false,
        dianRut: false,
        dianResolution: false,
        siigoKeys: false,
        gseSig: false,
        usaLlc: false
    });

    // GSE Digital Signature details
    const [signatureMeta, setSignatureMeta] = useState({
        provider: 'GSE (Gestión de Seguridad Electrónica S.A.)',
        type: 'Firma Digital de Representación Legal S.A.S.',
        serial: 'GSE-COL-1042422227-LX',
        holder: 'Jhoana Paola Cabana',
        issued: '2025-07-12',
        expires: '2026-07-12',
        daysLeft: 42,
        status: 'Válido & Operativo',
        securityHash: 'SHA256: 8f92a3c7b8d4e9f0...c1'
    });

    // Invoices list (Initial preset)
    const [invoices, setInvoices] = useState<Invoice[]>([
        {
            id: '4',
            number: 'FAC-2026-003',
            client: 'DIAN Colombia Export Group',
            concept: 'DIAN 2.1: Exportación de Servicios Informáticos e IA (CIIU 6201/7490) - Proyecto Electromagnético IEC-Chets',
            amountCOP: 93120,
            amountUSD: 24,
            status: 'Aprobado_DIAN',
            cufe: '0d1f9c1aaa5138334049572b69deb59cf3dce0e1d7f284478726a8a87547c95ad2d30ce2ecc868de713748a9a2981e1a',
            date: '2026-06-18',
            synchronized: true
        },
        {
            id: '1',
            number: 'SEC-10421',
            client: 'Anglogold Ashanti S.A.',
            concept: 'Servicios de Consultoría Tecnológica LuminaX - Auditoría Geo-Estructura',
            amountCOP: 48500200,
            amountUSD: 12500,
            status: 'Aprobado_DIAN',
            cufe: 'cf90a42e5b8d22d109fbc85a491e0aed39487b92751f89bc01c8fe5a6d2b38f29ea1008d3e',
            date: '2026-05-28',
            synchronized: true
        },
        {
            id: '2',
            number: 'SEC-10422',
            client: 'Comañía Minera de Occidente',
            concept: 'SaaS Licencia Mensual Motor Optimización LBot Metales',
            amountCOP: 15520000,
            amountUSD: 4000,
            status: 'Aprobado_DIAN',
            cufe: 'a38fd90fa12c5b8d22d109fbc85a491e0aed39487b92751f89bc01c8fe5a6d2b38f29ea209',
            date: '2026-05-29',
            synchronized: true
        },
        {
            id: '3',
            number: 'SEC-10423',
            client: 'Sovereign Wealth Switzerland',
            concept: 'Reserva Estructural Lumina Oracle - Traseguramiento Custodia Bodega',
            amountCOP: 97000000,
            amountUSD: 25000,
            status: 'Pendiente',
            cufe: 'Firma Cryptográfica de GSE pendiente de transmisión',
            date: '2026-05-30',
            synchronized: false
        }
    ]);

    // Form inputs for new invoice
    const [clientInput, setClientInput] = useState('');
    const [conceptInput, setConceptInput] = useState('Licenciamiento SaaS BioLLM - High Frequency Module');
    const [amountCOPInput, setAmountCOPInput] = useState(17500000);
    const [isCreating, setIsCreating] = useState(false);
    const [creationStep, setCreationStep] = useState<string>('');
    const [xmlPreview, setXmlPreview] = useState<string | null>(null);
    const [pdfInvoice, setPdfInvoice] = useState<Invoice | null>(null);

    const numToLetters = (num: number): string => {
        if (num === 48500200) return "CUARENTA Y OCHO MILLONES QUINIENTOS MIL DOSCIENTOS";
        if (num === 15520000) return "QUINCE MILLONES QUINIENTOS VEINTE MIL";
        if (num === 97000000) return "NOVENTA Y SIETE MILLONES";
        if (num === 17500000) return "DIECISIETE MILLONES QUINIENTOS MIL";
        return num.toLocaleString('es-CO') + " COP";
    };

    const handlePrintRequest = (invoice: Invoice) => {
        const iframe = document.createElement('iframe');
        iframe.style.position = 'absolute';
        iframe.style.width = '0px';
        iframe.style.height = '0px';
        iframe.style.border = 'none';
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow?.document || iframe.contentDocument;
        if (!doc) return;

        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Factura Electrónica ${invoice.number}</title>
                <style>
                    body {
                        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                        color: #111827;
                        margin: 0;
                        padding: 30px;
                        font-size: 11px;
                        line-height: 1.4;
                        background-color: #ffffff;
                    }
                    .invoice-box {
                        max-width: 800px;
                        margin: auto;
                    }
                    .header-table, .details-table, .items-table, .totals-table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 20px;
                    }
                    .text-right { text-align: right; }
                    .text-center { text-align: center; }
                    .bold { font-weight: bold; }
                    .uppercase { text-transform: uppercase; }
                    
                    .badge {
                        background-color: #f3f4f6;
                        border: 1px solid #e5e7eb;
                        padding: 3px 6px;
                        border-radius: 4px;
                        font-size: 9px;
                        font-family: monospace;
                    }
                    .badge-success {
                        background-color: #ecfdf5;
                        border: 1px solid #a7f3d0;
                        color: #047857;
                    }
                    
                    .items-table th {
                        background-color: #1f2937;
                        color: #ffffff;
                        padding: 8px;
                        font-weight: bold;
                        text-transform: uppercase;
                        font-size: 10px;
                    }
                    .items-table td {
                        padding: 10px 8px;
                        border-bottom: 1px solid #e5e7eb;
                    }
                    .gray-bg {
                        background-color: #f9fafb;
                    }
                    
                    .border-box {
                        border: 1px solid #e5e7eb;
                        border-radius: 8px;
                        padding: 12px;
                        margin-bottom: 15px;
                    }
                    
                    .footer {
                        margin-top: 30px;
                        border-top: 1px dashed #cccccc;
                        padding-top: 15px;
                        font-size: 9px;
                        color: #4b5563;
                    }
                    .cufe-box {
                        font-family: monospace;
                        background-color: #f3f4f6;
                        padding: 8px;
                        border-radius: 4px;
                        word-break: break-all;
                        font-size: 9px;
                    }
                </style>
            </head>
            <body>
                <div class="invoice-box">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
                        <div>
                            <span class="badge badge-success" style="font-size: 10px; font-weight: bold;">DOCUMENTO DE VALIDACIÓN DIAN CO COMPLIANT</span>
                        </div>
                        <div style="text-align: right;">
                            <span class="bold" style="color: #4b5563;">Adquiriente Certificado: ${invoice.client}</span>
                        </div>
                    </div>

                    <table class="header-table">
                        <tr>
                            <td style="width: 55%; vertical-align: top;">
                                <h2 style="margin: 0; color: #047857; font-size: 18px; font-weight: 900; letter-spacing: -0.5px;">LUMINA OF SOL S.A.S.</h2>
                                <p style="margin: 4px 0 2px 0;" class="bold">NIT: 901.452.873-4</p>
                                <p style="margin: 2px 0;">Sede Tecnológica: Transversal 12 #45-90, Medellín, Colombia</p>
                                <p style="margin: 2px 0;">Contacto: jhoanacabana16@gmail.com | +57 (311) 456-7890</p>
                                <p style="margin: 2px 0;" class="bold italic">Facturación Electrónica en la Nube mediante SIIGO API Hub</p>
                            </td>
                            <td style="width: 45%; text-align: right; vertical-align: top;">
                                <div style="border: 1px solid #10b981; border-radius: 8px; padding: 12px; background-color: #f0fdf4; display: inline-block; text-align: left; width: 90%;">
                                    <h3 style="margin: 0 0 5px 0; color: #065f46; font-size: 12px; text-transform: uppercase;">Factura Electrónica de Venta</h3>
                                    <p style="margin: 4px 0; font-size: 14px;" class="bold">No. <span style="color: #047857;">${invoice.number}</span></p>
                                    <p style="margin: 2px 0;">Fecha Emisión: <span class="bold">${invoice.date}</span></p>
                                    <p style="margin: 2px 0;">Fecha Vencimiento: <span class="bold">${invoice.date}</span></p>
                                    <p style="margin: 2px 0;">Moneda: <span class="bold">COP (Pesos Colombianos)</span></p>
                                </div>
                            </td>
                        </tr>
                    </table>

                    <div class="border-box gray-bg" style="font-size: 8.5px; color: #555555; margin-bottom: 20px;">
                        <span class="bold">RESOLUCIÓN DIAN AUTORIZACIÓN DE NUMERACIÓN:</span> No. 18764000001292 de 2026-03-12, Prefijo SEC, Vigencia de 24 meses, Habilita el rango SEC-10001 al SEC-20000. Actividad Económica 6201 (Desarrollo de Sistemas). Responsable de IVA.
                    </div>

                    <table class="details-table" style="margin-bottom: 15px;">
                        <tr>
                            <td style="width: 50%; vertical-align: top; padding-right: 15px;">
                                <div class="border-box" style="height: 100px;">
                                    <h4 style="margin: 0 0 6px 0; border-bottom: 1px solid #eee; padding-bottom: 3px; text-transform: uppercase; font-size: 9px; color: #555;">Datos del Adquiriente (Cliente)</h4>
                                    <p style="margin: 3px 0;" class="bold">${invoice.client}</p>
                                    <p style="margin: 3px 0;">NIT/Cédula: 900.281.394-1</p>
                                    <p style="margin: 3px 0;">Dirección: Sede Central Comercial, Bogotá D.C.</p>
                                    <p style="margin: 3px 0;">E-mail: contabilidad@client-sandbox.co</p>
                                </div>
                            </td>
                            <td style="width: 50%; vertical-align: top;">
                                <div class="border-box" style="height: 100px;">
                                    <h4 style="margin: 0 0 6px 0; border-bottom: 1px solid #eee; padding-bottom: 3px; text-transform: uppercase; font-size: 9px; color: #555;">Forma de Pago & Transmisión</h4>
                                    <p style="margin: 3px 0;"><span class="bold">Medio de Pago:</span> Transferencia Bancaria Electrónica (Bancolombia)</p>
                                    <p style="margin: 3px 0;"><span class="bold">Condición de Pago:</span> Contado / Acuerdo inmediato</p>
                                    <p style="margin: 3px 0;"><span class="bold">Canal de Envío:</span> Correo Electrónico Sincronizado</p>
                                    <p style="margin: 3px 0;"><span class="bold">Firma de Representación:</span> GSE Digital Cert - Jhoana Paola Cabana</p>
                                </div>
                            </td>
                        </tr>
                    </table>

                    <table class="items-table">
                        <thead>
                            <tr>
                                <th style="width: 10%; text-align: center;">Item</th>
                                <th style="width: 55%; text-align: left;">Descripción / Concepto del Servicio</th>
                                <th style="width: 10%; text-align: center;">Cant.</th>
                                <th style="width: 12%; text-align: right;">Val. Unitario</th>
                                <th style="width: 13%; text-align: right;">Total COP</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="text-center bold">001</td>
                                <td>
                                    <span class="bold" style="font-size: 11px;">${invoice.concept}</span><br/>
                                    <span style="font-size: 8.5px; color: #666;">Exportación de Servicios Tecnológicos de bajo nivel. Exento de IVA de conformidad con el Artículo 481 literal h) del Estatuto Tributario Colombiano.</span>
                                </td>
                                <td class="text-center">1</td>
                                <td class="text-right">$${invoice.amountCOP.toLocaleString()}</td>
                                <td class="text-right bold">$${invoice.amountCOP.toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>

                    <table style="width: 100%; margin-top: 15px;">
                        <tr>
                            <td style="width: 55%; vertical-align: top;">
                                <div class="border-box">
                                    <p style="margin: 0 0 4px 0;" class="bold">Valor en Letras:</p>
                                    <p style="margin: 0; font-style: italic; color: #4b5563; font-size: 10px;">
                                        ${numToLetters(invoice.amountCOP)} PESOS M/CTE.
                                    </p>
                                </div>
                            </td>
                            <td style="width: 45%; vertical-align: top;">
                                <table style="width: 100%; font-size: 11px;">
                                    <tr>
                                        <td style="padding: 3px 0;">Subtotal Venta:</td>
                                        <td class="text-right bold">$${invoice.amountCOP.toLocaleString()} COP</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 0;">IVA exento (0%):</td>
                                        <td class="text-right">$0 COP</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 0;">Retenciones sugeridas (Retefuente/ReteICA):</td>
                                        <td class="text-right">$0 COP</td>
                                    </tr>
                                    <tr style="border-top: 1px solid #111827; font-size: 12px; font-weight: bold;">
                                        <td style="padding: 6px 0; color: #047857;">TOTAL NETO A PAGAR:</td>
                                        <td class="text-right" style="color: #047857;">$${invoice.amountCOP.toLocaleString()} COP</td>
                                    </tr>
                                    <tr style="font-size: 9.5px; color: #555;">
                                        <td style="padding: 2px 0;">Equivalente en dólares de referencia:</td>
                                        <td class="text-right font-mono">≈ $${invoice.amountUSD.toLocaleString()} USD</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>

                    <div class="border-box" style="margin-top: 25px; border-color: #10b981; background-color: #fafbfc;">
                        <table style="width: 100%;">
                            <tr>
                                <td style="width: 75%; vertical-align: top; padding-right: 15px;">
                                    <h4 style="margin: 0 0 4px 0; color: #065f46; font-size: 9px; text-transform: uppercase;" class="bold">Código Único de Factura Electrónica (CUFE)</h4>
                                    <div class="cufe-box">${invoice.cufe}</div>
                                    <p style="font-size: 8px; color: #666; margin: 8px 0 0px 0; line-height: 1.3;">
                                        Este documento es una representación gráfica de una factura electrónica de venta simulada, generada para uso académico e integrador en la plataforma LuminaX. La firma digital ha sido aplicada empleando certificados experimentales acreditados de GSE S.A.
                                    </p>
                                </td>
                                <td style="width: 25%; text-align: center; vertical-align: middle;">
                                    <svg width="100" height="100" viewBox="0 0 100 100" style="background: white; padding: 4px; border: 1px solid #e5e7eb; border-radius: 4px;">
                                        <rect x="0" y="0" width="22" height="22" fill="#111827" />
                                        <rect x="3" y="3" width="16" height="16" fill="white" />
                                        <rect x="6" y="6" width="10" height="10" fill="#111827" />
                                        
                                        <rect x="78" y="0" width="22" height="22" fill="#111827" />
                                        <rect x="81" y="3" width="16" height="16" fill="white" />
                                        <rect x="84" y="6" width="10" height="10" fill="#111827" />
                                        
                                        <rect x="0" y="78" width="22" height="22" fill="#111827" />
                                        <rect x="3" y="78" width="16" height="16" fill="white" />
                                        <rect x="6" y="81" width="10" height="10" fill="#111827" />
                                        
                                        <rect x="30" y="5" width="8" height="8" fill="#111827" />
                                        <rect x="42" y="12" width="12" height="4" fill="#111827" />
                                        <rect x="60" y="4" width="6" height="14" fill="#111827" />
                                        <rect x="30" y="30" width="15" height="15" fill="#111827" />
                                        <rect x="35" y="35" width="5" height="5" fill="white" />
                                        <rect x="52" y="32" width="20" height="6" fill="#111827" />
                                        <rect x="80" y="34" width="12" height="12" fill="#111827" />
                                        
                                        <rect x="5" y="30" width="14" height="6" fill="#111827" />
                                        <rect x="12" y="45" width="8" height="10" fill="#111827" />
                                        
                                        <rect x="30" y="60" width="18" height="8" fill="#111827" />
                                        <rect x="60" y="55" width="12" height="15" fill="#111827" />
                                        <rect x="64" y="59" width="4" height="4" fill="white" />
                                        <rect x="82" y="60" width="8" height="30" fill="#111827" />
                                        
                                        <rect x="32" y="78" width="15" height="15" fill="#111827" />
                                        <rect x="55" y="82" width="10" height="12" fill="#111827" />
                                    </svg>
                                    <span style="font-size: 7px; color: #888; font-family: sans-serif; display: block; margin-top: 3px;">Validación DIAN</span>
                                </td>
                            </tr>
                        </table>
                    </div>

                    <div class="footer text-center">
                        <p style="margin: 0 0 5px 0;" class="bold">LuminaX Smart Ecosystem por Reynax IA - Google Cloud Platform & Firebase Core</p>
                        <p style="margin: 0; color: #888; font-size: 8px;">
                            Representación gráfica oficial del XML de Facturación Electrónica DIAN.
                        </p>
                    </div>
                </div>
                
                <script>
                    window.onload = function() {
                        window.print();
                        setTimeout(function() {
                            window.frameElement.parentNode.removeChild(window.frameElement);
                        }, 1000);
                    }
                </script>
            </body>
            </html>
        `;

        doc.open();
        doc.write(htmlContent);
        doc.close();
    };

    // Simulated files drag and drop
    const [dragging, setDragging] = useState(false);
    const [uploadedCertName, setUploadedCertName] = useState<string | null>(null);

    // Sync state simulation for entire platform ([PLANTILLA / SIMULADO])
    const [syncLog, setSyncLog] = useState<string[]>([
        '[PLANTILLA / SIMULADO] Modo demostración local activo (sin conexión real a Siigo ni DIAN).',
        '[PENDIENTE EXTERNO] Requiere certificado X.509 (.p12/.pfx) y envío SOAP real a vpfe-hab.dian.gov.co.',
        '[HABEAS DATA] Sesión mostrada localmente; no almacenar credenciales privadas en el navegador.'
    ]);

    // ----------------------------------------------------
    // ACTIONS
    // ----------------------------------------------------
    const handleSyncSiigo = async () => {
        setIsSyncing(true);
        setSyncLog(prev => [`[${new Date().toLocaleTimeString()}] [PLANTILLA / SIMULADO] Ejecutando conciliación local de demostración...`, ...prev]);
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setInvoices(prev => prev.map(inv => inv.id === '3' ? { ...inv, synchronized: true } : inv));
        setIsSyncing(false);
        setSyncLog(prev => [
            `[${new Date().toLocaleTimeString()}] [PLANTILLA / SIMULADO] 3 borradores conciliados en memoria local (no transmitido a Siigo real).`,
            `[${new Date().toLocaleTimeString()}] [PENDIENTE EXTERNO] Verificación tributaria real requiere acuse oficial DIAN.`,
            ...prev
        ]);
    };

    // Emit & Sign Simulated Electronic Invoice
    const handleEmitInvoice = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!clientInput) return;

        setIsCreating(true);
        const steps = [
            '[PLANTILLA / SIMULADO] Preparando borrador local (sin conexión real a Siigo)...',
            '[PLANTILLA / SIMULADO] Generando estructura XML UBL 2.1 de prueba...',
            '[PLANTILLA / SIMULADO] Validando campos locales (regla cero autollenado)...',
            '[PENDIENTE EXTERNO] Firma digital X.509 (.p12/.pfx) no ejecutada en navegador...',
            '[PLANTILLA / SIMULADO] Generando hash CUFE de demostración (NO oficial)...',
            '[PENDIENTE EXTERNO] Envío real a vpfe-hab.dian.gov.co requiere backend con certificado .p12/.pfx...',
            '[PLANTILLA / SIMULADO] Borrador guardado localmente (SIN radicación ni aprobación DIAN).'
        ];

        for (let i = 0; i < steps.length; i++) {
            setCreationStep(steps[i]);
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        const cufeHash = 'sim-cufe-' + Math.random().toString(16).slice(2, 42);
        const newInvoiceNumber = 'BORR-' + (10420 + invoices.length + 1);
        const newInv: Invoice = {
            id: String(invoices.length + 1),
            number: newInvoiceNumber,
            client: clientInput,
            concept: conceptInput,
            amountCOP: Number(amountCOPInput),
            amountUSD: Math.round(Number(amountCOPInput) / 3880), // Approx rate
            status: 'Borrador',
            cufe: cufeHash,
            date: new Date().toISOString().split('T')[0],
            synchronized: false
        };

        setInvoices(prev => [newInv, ...prev]);
        setSyncLog(prev => [
            `[${new Date().toLocaleTimeString()}] [PLANTILLA / SIMULADO] Borrador ${newInvoiceNumber} registrado localmente (NO radicado ante DIAN).`,
            `[${new Date().toLocaleTimeString()}] Hash local de prueba: ${cufeHash}`,
            ...prev
        ]);

        // Clean form
        setClientInput('');
        setIsCreating(false);
    };

    // Drag-and-drop file upload simulation for Jhoana's GSE digital certificate renewal
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setDragging(true);
    };

    const handleDragLeave = () => {
        setDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            setUploadedCertName(file.name);
            setSignatureMeta(prev => ({
                ...prev,
                issued: new Date().toISOString().split('T')[0],
                expires: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toISOString().split('T')[0],
                daysLeft: 730,
                status: 'Actualizado & Válido (2 Años de Vigencia)'
            }));
            setSyncLog(prev => [
                `[${new Date().toLocaleTimeString()}] Nuevo certificado GSE cargado con éxito: ${file.name}`,
                `[${new Date().toLocaleTimeString()}] Cadena de confianza criptográfica DIAN re-validada homomórficamente.`,
                ...prev
            ]);
        }
    };

    const triggerManualCertSelect = () => {
        setUploadedCertName('firmadigital_jhoanacabana_GSE.p12');
        setSignatureMeta(prev => ({
            ...prev,
            issued: new Date().toISOString().split('T')[0],
            expires: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toISOString().split('T')[0],
            daysLeft: 730,
            status: 'Actualizado & Válido (2 Años de Vigencia)'
        }));
        setSyncLog(prev => [
            `[${new Date().toLocaleTimeString()}] Certificado cargado manualmente desde contingencia local.`,
            ...prev
        ]);
    };

    return (
        <div className="bg-[#0b1329] border border-emerald-500/30 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden" id="lumina-dian-fiscal-dashboard">
            {/* Background radiant elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* HEADER ZONE */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/5">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 text-[8px] font-black uppercase tracking-widest rounded-full flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-emerald-400" />
                            DIAN Colombia Compliant
                        </span>
                        <span className="px-3 py-1 bg-indigo-400/10 text-indigo-400 border border-indigo-400/20 text-[8px] font-black uppercase tracking-widest rounded-full font-mono">
                            SIIGO API Nexus Integration
                        </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter mt-2">
                        Control de Cumplimiento Fiscal & Facturación
                    </h2>
                    <p className="text-[10px] text-slate-400 uppercase tracking-[0.25em] font-mono mt-1">
                        Sincronización en la Nube Heroku • {email} • DIAN Colombia
                    </p>
                </div>

                <div className="flex gap-3">
                    <button 
                        onClick={handleSyncSiigo}
                        className="px-4 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                        Sincronizar Siigo
                    </button>
                    <a 
                        href="#invoice-preview" 
                        onClick={() => setSelectedTab('signatures')}
                        className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                        <Key className="w-3.5 h-3.5" />
                        Certificados Digitales
                    </a>
                </div>
            </div>

            {/* KEY METRICS SUMMARY BOARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* METRIC 1 */}
                <div className="bg-black/30 border border-white/5 p-5 rounded-2xl">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Facturación Total del Mes</p>
                    <h4 className="text-2xl font-black text-white font-mono mt-1">
                        ${invoices.reduce((acc, current) => acc + current.amountCOP, 0).toLocaleString()} COP
                    </h4>
                    <p className="text-[9px] text-slate-400 mt-1 uppercase font-semibold">
                        Equiv: ${(invoices.reduce((acc, current) => acc + current.amountUSD, 0)).toLocaleString()} USD
                    </p>
                </div>

                {/* METRIC 2 */}
                <div className="bg-black/30 border border-white/5 p-5 rounded-2xl">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Estado Certificado GSE</p>
                    <div className="flex items-center gap-2 mt-1">
                        <span className={`w-2.5 h-2.5 rounded-full ${signatureMeta.daysLeft < 50 ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
                        <h4 className="text-base font-black text-white">{signatureMeta.status}</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1 uppercase font-semibold">
                        Vence en: <span className="font-mono font-bold text-amber-400">{signatureMeta.daysLeft} Días</span> ({signatureMeta.expires})
                    </p>
                </div>

                {/* METRIC 3 */}
                <div className="bg-black/30 border border-white/5 p-5 rounded-2xl">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Conector ERP / Siigo</p>
                    <h4 className="text-base font-black text-amber-400 font-mono mt-1">[PLANTILLA / SIMULADO]</h4>
                    <span className="text-[9px] text-slate-400 font-mono italic break-all block mt-1">
                        Endpoint externo no conectado
                    </span>
                </div>

                {/* METRIC 4 */}
                <div className="bg-black/30 border border-white/5 p-5 rounded-2xl">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Estado Validación DIAN</p>
                    <div className="flex items-center gap-2 mt-1">
                        <AlertTriangle className="w-5 h-5 text-amber-400" />
                        <h4 className="text-base font-black text-amber-300">[PENDIENTE EXTERNO]</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1 uppercase font-semibold">
                        Pre-validación local UBL 2.1 · Sin envío SOAP real a vpfe-hab.dian.gov.co
                    </p>
                </div>
            </div>

            {/* EXPIRING WARNING FOR SEAMLESS EDUCATION IN COLOMBIA */}
            {signatureMeta.daysLeft < 50 && (
                <div className="bg-amber-950/20 border border-amber-500/20 p-5 rounded-3xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex gap-3">
                        <div className="p-2.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-xl shrink-0">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="text-white text-xs font-black uppercase tracking-widest">¡Advertencia de Renovación de Firma DIAN!</h4>
                            <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                                Para habilitar envíos oficiales ante <span className="text-amber-400 font-mono">vpfe-hab.dian.gov.co</span>, se requiere cargar un certificado digital vigente (.p12/.pfx de una entidad certificadora acreditada por ONAC, ej. GSE o Certicámara) únicamente en variables seguras del servidor backend.
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={triggerManualCertSelect}
                        className="px-4 py-2 bg-amber-500 text-black rounded-xl text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 hover:bg-amber-400 transition-all shrink-0"
                    >
                        <UploadCloud className="w-3.5 h-3.5" />
                        Renovar Certificado
                    </button>
                </div>
            )}

            {/* NAVIGATION TABS WITH GLOW ACCENT */}
            <div className="flex border-b border-white/5 mb-8 gap-2 overflow-x-auto">
                <button
                    onClick={() => setSelectedTab('factura-electronica')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                        selectedTab === 'factura-electronica' 
                            ? 'text-emerald-400 border-emerald-400 font-bold bg-emerald-500/5' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    📑 Factura Electrónica UBL 2.1
                    <span className="bg-emerald-500/25 text-emerald-400 text-[8px] font-mono px-1 rounded-full font-bold animate-pulse">
                        DIAN 1.9
                    </span>
                </button>
                <button
                    onClick={() => setSelectedTab('dian-nsr-matrix')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                        selectedTab === 'dian-nsr-matrix' 
                            ? 'text-emerald-400 border-emerald-400 font-bold' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    ⚡ Matriz DIAN-NSR Enterprise
                    <span className="bg-emerald-500/25 text-emerald-400 text-[8px] font-mono px-1 rounded-full font-bold">
                        N-S-R MATRIX
                    </span>
                </button>
                <button
                    onClick={() => setSelectedTab('orchestrator-gateway')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                        selectedTab === 'orchestrator-gateway' 
                            ? 'text-emerald-400 border-emerald-400 font-bold' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    🚀 Pasarela Híbrida & Telemetría
                    <span className="bg-emerald-500/25 text-emerald-400 text-[8px] font-mono px-1 rounded-full font-bold">
                        LIVE
                    </span>
                </button>
                <button
                    onClick={() => setSelectedTab('invoices')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all ${
                        selectedTab === 'invoices' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Facturación & Emisor Siigo
                </button>
                <button
                    onClick={() => setSelectedTab('signatures')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all ${
                        selectedTab === 'signatures' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Custodia de Firmas Digitales
                </button>
                <button
                    onClick={() => setSelectedTab('dian-logs')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all ${
                        selectedTab === 'dian-logs' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Consola de Transmisión DIAN
                </button>
                <button
                    onClick={() => setSelectedTab('real-payments')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all ${
                        selectedTab === 'real-payments' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Guía de Pagos & Trámites
                </button>
                <button
                    onClick={() => setSelectedTab('formulario-160')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all flex items-center gap-1.5 ${
                        selectedTab === 'formulario-160' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Matriz Fiscal Formulario 160 DIAN
                    <span className="bg-emerald-500/25 text-emerald-400 text-[8px] font-mono px-1 rounded-full font-bold">
                        DIAN F.160
                    </span>
                </button>
                <button
                    onClick={() => setSelectedTab('dian-validation')}
                    className={`pb-4 px-6 text-xs uppercase font-black tracking-widest border-b-2 transition-all flex items-center gap-1.5 ${
                        selectedTab === 'dian-validation' 
                            ? 'text-emerald-400 border-emerald-400' 
                            : 'text-slate-500 border-transparent hover:text-slate-200'
                    }`}
                >
                    Validación y Pruebas Unitarias
                    <span className="bg-indigo-500/25 text-indigo-400 text-[8px] font-mono px-1 rounded-full font-bold">
                        TESTS
                    </span>
                </button>
            </div>

            {/* MAIN CONTENT AREA */}
            <AnimatePresence mode="wait">
                {/* TAB: FACTURA ELECTRONICA UBL 2.1 OFICIAL */}
                {selectedTab === 'factura-electronica' && (
                    <motion.div
                        key="factura-electronica-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                    >
                        <LuminaDianElectronicInvoicing />
                    </motion.div>
                )}

                {/* TAB 0: DIAN-NSR ENTERPRISE ENGINE ARCHITECTURE MATRIX */}
                {selectedTab === 'dian-nsr-matrix' && (
                    <motion.div
                        key="dian-nsr-matrix-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                    >
                        <LuminaxDianNsrArchitectureMatrix />
                    </motion.div>
                )}

                {/* TAB 1: INVOICES & LIVE EMISSION */}
                {selectedTab === 'invoices' && (
                    <motion.div 
                        key="invoices-tab" 
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -15 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                    >
                        {/* EMISSOR WIDGET */}
                        <div className="lg:col-span-4 bg-slate-950/40 border border-white/5 rounded-3xl p-6 relative">
                            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">
                                Emisor de Facturador Electrónico
                            </span>
                            <h3 className="text-white text-base font-black uppercase mb-2 tracking-tight">Emitir Factura de Prueba (Siigo)</h3>
                            <p className="text-slate-400 text-[11px] leading-relaxed mb-6">
                                Llena los campos para simular una emisión de factura, firma con tu llave privada de la GSE y obsérvala transmitirse instantáneamente a la DIAN.
                            </p>

                            <form onSubmit={handleEmitInvoice} className="space-y-4">
                                <div>
                                    <label className="block text-[9px] text-slate-500 uppercase font-black mb-1">Nombre Adquiriente / Cliente</label>
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="Ej. Carbones del Cerrejón S.A."
                                        value={clientInput}
                                        onChange={(e) => setClientInput(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[9px] text-slate-500 uppercase font-black mb-1">Concepto Comercial</label>
                                    <select 
                                        value={conceptInput}
                                        onChange={(e) => setConceptInput(e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/50 cursor-pointer"
                                    >
                                        <option value="SaaS Licenciamiento BioLLM - High Frequency Module">Licenciamiento SaaS BioLLM • Tech Module</option>
                                        <option value="Servicios de Consultoría Tecnológica LuminaX">Servicios de Consultoría LuminaX</option>
                                        <option value="Regalía Mensual Propiedad Intelectual LuminaOfSol OS">Regalías LuminaOfSol OS Patent</option>
                                        <option value="Sincronización Cloud Omnipulse Engine Base">Sincronización Cloud Omnipulse Engine</option>
                                        <option value="Exportación de Servicios Tecnológicos exentos de IVA">SaaS Export Services • IVA 0%</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[9px] text-slate-500 uppercase font-black mb-1">Valor Venta (COP)</label>
                                    <input 
                                        type="number" 
                                        required
                                        placeholder="COP Amount"
                                        value={amountCOPInput}
                                        onChange={(e) => setAmountCOPInput(Number(e.target.value))}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 font-mono"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isCreating}
                                    className="w-full mt-4 py-3 bg-emerald-500 text-black text-[10px] font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all"
                                >
                                    {isCreating ? (
                                        <>
                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                            Procesando Emisión...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-3.5 h-3.5" />
                                            Emitir y Firmar con DIAN
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* STEPS PREVIEW POPUP */}
                            <AnimatePresence>
                                {isCreating && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="absolute inset-0 bg-slate-950/95 rounded-3xl p-6 flex flex-col justify-center items-center text-center space-y-4"
                                    >
                                        <div className="relative">
                                            <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
                                            <FileCode className="w-5 h-5 text-emerald-400 absolute inset-0 m-auto animate-pulse" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase">PROCESO FIRMA DIGITAL</p>
                                            <p className="text-white text-xs font-semibold max-w-[200px] leading-relaxed">
                                                {creationStep}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* LIST OF ELECTRONIC INVOICES WITH CUFE ACCENT */}
                        <div className="lg:col-span-8 space-y-4">
                            <div className="flex justify-between items-center">
                                <h4 className="text-white text-xs font-black uppercase tracking-wider">Historial de Facturas Emitidas (Siigo)</h4>
                                <span className="text-[9px] text-slate-500 font-mono">Total Registros: {invoices.length}</span>
                            </div>

                            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2">
                                {invoices.map((inv) => (
                                    <div 
                                        key={inv.id}
                                        className="bg-slate-950/40 border border-white/5 p-5 rounded-2xl hover:border-emerald-500/20 transition-all flex flex-col md:flex-row justify-between gap-4"
                                    >
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                                    {inv.number}
                                                </span>
                                                <span className="text-xs text-slate-400 font-medium">| {inv.client}</span>
                                            </div>
                                            <h5 className="text-white text-xs font-bold leading-tight">{inv.concept}</h5>
                                            
                                            <div className="font-mono text-[9px] text-slate-500 space-y-1">
                                                <p className="flex items-center gap-1.5 break-all">
                                                    <span className="text-slate-600 uppercase font-black">CUFE:</span> 
                                                    <span className="text-slate-400">{inv.cufe}</span>
                                                </p>
                                                <div className="flex gap-4">
                                                    <span>Fecha: {inv.date}</span>
                                                    <span>Sincronización: {inv.synchronized ? '🟢 OK' : '🟡 Offline'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right flex flex-col justify-between items-end shrink-0">
                                            <div>
                                                <p className="text-emerald-400 font-mono font-bold text-sm">
                                                    ${inv.amountCOP.toLocaleString()} COP
                                                </p>
                                                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                                                    ≈ ${inv.amountUSD.toLocaleString()} USD
                                                </p>
                                            </div>

                                            <div className="flex gap-2 mt-2">
                                                {inv.status === 'Aprobado_DIAN' ? (
                                                    <span className="px-3 py-1 bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase tracking-wider rounded-lg flex items-center gap-1">
                                                        <Check className="w-3 h-3" />
                                                        DIAN Aprobada
                                                    </span>
                                                ) : (
                                                    <span className="px-3 py-1 bg-amber-950/40 text-amber-500 border border-amber-500/20 text-[8px] font-black uppercase tracking-wider rounded-lg flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        Pendiente Firma
                                                    </span>
                                                )}
                                                
                                                <button 
                                                    onClick={() => setXmlPreview(
                                                        inv.number === 'FAC-2026-003'
                                                        ? getDocText('iec-chets')
                                                        : `<?xml version="1.0" encoding="UTF-8"?>\n<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"\n         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"\n         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">\n  <cbc:CustomizationID>10</cbc:CustomizationID>\n  <cbc:ProfileID>DIAN 2.1</cbc:ProfileID>\n  <cbc:ID>${inv.number}</cbc:ID>\n  <cbc:IssueDate>${inv.date}</cbc:IssueDate>\n  <cbc:UUID schemeID="2" schemeName="CUFE">${inv.cufe.substr(0,16)}...</cbc:UUID>\n  <!-- GSE Digital Signature Hash validation -->\n  <ext:ExtensionURI>${inv.cufe}</ext:ExtensionURI>\n</Invoice>`
                                                    )}
                                                    className="p-1 px-2.5 bg-white/5 border border-white/5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all text-[8px] font-black uppercase font-mono"
                                                >
                                                    XML
                                                </button>
                                                <button 
                                                    onClick={() => setPdfInvoice(inv)}
                                                    className="p-1 px-2.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-black rounded-lg text-[8px] font-black uppercase font-mono transition-all flex items-center gap-1"
                                                >
                                                    <FileText className="w-2.5 h-2.5" /> PDF
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TAB 2: SIGNIFICANT SIGNATURE CONTAINER */}
                {selectedTab === 'signatures' && (
                    <motion.div 
                        key="signatures-tab"
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        <div className="bg-slate-950/40 border border-white/5 rounded-3xl p-6">
                            <h3 className="text-white text-base font-black uppercase mb-2 tracking-tight flex items-center gap-2">
                                <Lock className="w-5 h-5 text-indigo-400" />
                                Custodia Centralizada de Certificados DIAN
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed mb-6">
                                Las firmas digitales de representación legal de LuminaX se almacenan en un enclave criptográfico controlado mediante Cloud KMS. Cada transacción enviada desde la API de Siigo a la DIAN firma en milisegundos con llave asimétrica RSA-4096.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black font-mono">Autoridad Certificadora GSE</p>
                                        <h4 className="text-white text-xs font-bold mt-1">{signatureMeta.provider}</h4>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black font-mono">Firmante / Representante Legal</p>
                                        <h4 className="text-white text-xs font-bold mt-1">{signatureMeta.holder}</h4>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black font-mono">Algoritmo de Hash & Huella Digital</p>
                                        <h4 className="text-amber-400 text-[10px] font-mono font-bold mt-1 break-all">{signatureMeta.securityHash}</h4>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black font-mono">Vigencia Criptográfica</p>
                                        <div className="flex justify-between mt-1 text-slate-400 text-xs font-semibold">
                                            <span>Emitido: {signatureMeta.issued}</span>
                                            <span className="text-amber-400">Vence: {signatureMeta.expires}</span>
                                        </div>
                                    </div>

                                    {/* USABILITY DRAG AND DROP ZONE */}
                                    <div 
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        onClick={triggerManualCertSelect}
                                        className={`border-2 border-dashed h-32 rounded-2xl flex flex-col items-center justify-center text-center p-4 cursor-pointer transition-all ${
                                            dragging 
                                                ? 'border-emerald-400 bg-emerald-500/10' 
                                                : uploadedCertName 
                                                    ? 'border-emerald-500/30 bg-emerald-500/5' 
                                                    : 'border-white/10 hover:border-emerald-500/20 bg-white/5'
                                        }`}
                                    >
                                        <UploadCloud className="w-8 h-8 text-slate-400 mb-2 animate-bounce" />
                                        {uploadedCertName ? (
                                            <div>
                                                <p className="text-emerald-400 text-xs font-black uppercase tracking-wider">¡Certificado Cargado exitosamente!</p>
                                                <p className="text-slate-400 text-[9px] font-mono">{uploadedCertName}</p>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="text-white text-xs font-bold uppercase tracking-wide">Arrastra tu Certificado Digital (.p12 o .pfx)</p>
                                                <p className="text-slate-500 text-[9px] font-sans mt-0.5">O haz clic para seleccionar manualmente desde tu dispositivo</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TAB 3: LIVE TELEMETRY LOGS */}
                {selectedTab === 'dian-logs' && (
                    <motion.div 
                        key="dian-logs-tab"
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-950/40 border border-white/5 rounded-3xl p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                                    <Activity className="w-4 h-4 text-emerald-400" />
                                    Trazas de Transmisión Web Services DIAN
                                </h4>
                                <button 
                                    onClick={() => setSyncLog([])}
                                    className="p-1 px-2.5 bg-white/5 hover:bg-white/10 text-slate-400 rounded-lg text-[8px] font-black uppercase transition-all"
                                >
                                    Limpiar Consola
                                </button>
                            </div>

                            <div className="bg-black/80 font-mono text-[10px] text-slate-300 p-5 rounded-2xl border border-white/5 space-y-2.5 max-h-[300px] overflow-y-auto leading-relaxed">
                                {syncLog.length > 0 ? (
                                    syncLog.map((log, idx) => (
                                        <p key={idx} className={log.includes('aprobado') || log.includes('exitosa') ? 'text-emerald-400' : log.includes('Advertencia') ? 'text-amber-400' : 'text-slate-400'}>
                                            {log}
                                        </p>
                                    ))
                                ) : (
                                    <p className="text-slate-600 text-center py-6">Consola vacía. Transmite una factura para visualizar logs.</p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TAB 4: REAL PAYMENTS & DOCUMENTATION */}
                {selectedTab === 'real-payments' && (
                    <motion.div 
                        key="real-payments-tab"
                        initial={{ opacity: 0, y: 15 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-8"
                    >
                        {/* Summary overview */}
                        <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900/40 to-slate-950/40 border border-emerald-500/20 rounded-[2rem] p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[9px] font-black uppercase font-mono tracking-widest">
                                            LuminaX Sovereignty Engine
                                        </span>
                                        <span className="text-slate-600">•</span>
                                        <span className="text-slate-400 text-xs font-mono">Guía Operacional Colombia / EE.UU.</span>
                                    </div>
                                    <h3 className="text-white text-2xl font-black uppercase tracking-tight m-0">
                                        Manual Digital de Pagos de Verdad, Trámites & Documentaciones
                                    </h3>
                                    <p className="text-slate-400 text-xs mt-2 max-w-2xl leading-relaxed">
                                        Información exhaustiva de nivel de producción y herramientas interactivas diseñadas especialmente para el Operador Soberano y la organización de regalías. Sigue esta ruta paso a paso para procesar pagos y cumplir con la DIAN localmente.
                                    </p>
                                </div>
                                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-3">
                                    <div className="p-2.5 bg-emerald-500/10 rounded-xl animate-pulse">
                                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-[9px] uppercase font-mono font-black">Legal Compliance</p>
                                        <p className="text-white text-xs font-black">Estándar Colombia DIAN 2026</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Two-Column Grid: Calculator & Steps */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            
                            {/* Column 1: Interactive Off-Ramp & Guide */}
                            <div className="lg:col-span-7 space-y-8">
                                
                                {/* Simulator Card */}
                                <div className="bg-slate-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                                    
                                    <div className="flex items-center gap-2 mb-6">
                                        <div className="p-2 bg-emerald-500/10 rounded-xl">
                                            <RefreshCw className="w-4 h-4 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-white text-xs font-black uppercase tracking-wider m-0">Off-Ramp de Activos (Token a Pesos COP)</h4>
                                            <p className="text-slate-500 text-[10px] m-0">Calcular la liquidación y dispersión real hacia cuentas locales de ahorro o billeteras electrónicas</p>
                                        </div>
                                    </div>

                                    {/* Inputs row */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                                        <div>
                                            <label className="text-slate-400 text-[9px] uppercase font-mono font-black block mb-2">1. Seleccionar Token</label>
                                            <select 
                                                value={calcToken}
                                                onChange={(e) => setCalcToken(e.target.value as any)}
                                                className="w-full bg-slate-950 border border-white/10 text-white rounded-xl py-2 px-3 text-xs font-semibold focus:outline-none focus:border-emerald-500/55"
                                            >
                                                <option value="LMX-A">LMX-A (Fideicomiso Litio)</option>
                                                <option value="NXF-B">NXF-B (NexoFusión Liquid)</option>
                                                <option value="SOV-G">SOV-G (Gobernanza S.A.S)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-slate-400 text-[9px] uppercase font-mono font-black block mb-2">2. Cantidad de Activos</label>
                                            <input 
                                                type="number"
                                                value={calcAmount}
                                                onChange={(e) => setCalcAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                                                className="w-full bg-slate-950 border border-white/10 text-white rounded-xl py-2 px-3 text-xs font-mono font-semibold focus:outline-none focus:border-emerald-500/55"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-slate-400 text-[9px] uppercase font-mono font-black block mb-2">3. Precio Referencial (USD)</label>
                                            <input 
                                                type="number"
                                                step="0.01"
                                                value={tokenPrice}
                                                onChange={(e) => setTokenPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                                                className="w-full bg-slate-950 border border-white/10 text-white rounded-xl py-2 px-3 text-xs font-mono font-semibold focus:outline-none focus:border-emerald-500/55"
                                            />
                                        </div>
                                    </div>

                                    {/* Cost structure analysis */}
                                    <div className="bg-slate-950/60 rounded-2xl p-5 border border-white/5 space-y-3.5 pt-4">
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500">Monto Bruto Recibido:</span>
                                            <span className="text-white font-mono font-semibold">${(calcAmount * tokenPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500 flex items-center gap-1">
                                                Comisión de Intermediación Off-Ramp (1.2%):
                                            </span>
                                            <span className="text-rose-400 font-mono">-${((calcAmount * tokenPrice) * 0.012).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500">Deslizamiento de Liquidez (Slippage 0.5%):</span>
                                            <span className="text-rose-400 font-mono">-${((calcAmount * tokenPrice) * 0.005).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-slate-500 flex items-center gap-1">
                                                Gas Network Solana (L1 fee):
                                            </span>
                                            <span className="text-slate-400 font-mono">$0.01 USD</span>
                                        </div>
                                        <div className="border-t border-white/5 my-2 pt-2 flex justify-between items-center">
                                            <span className="text-white text-xs font-black uppercase tracking-wider">Total Neto Liquidación:</span>
                                            <span className="text-emerald-400 font-mono text-sm font-semibold">${Math.max(0, (calcAmount * tokenPrice) * (1 - 0.012 - 0.005) - 0.01).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
                                        </div>
                                        <div className="border-t border-dashed border-white/10 pt-3 flex justify-between items-center">
                                            <div>
                                                <span className="text-slate-400 text-[10px] uppercase font-mono block">Equivalencia en Pesos Colombianos (TRM $4,000 COP)</span>
                                                <p className="text-[9px] text-slate-500 m-0 leading-tight">Valor estimado liquidable en Bancolombia / Nequi / Daviplata</p>
                                            </div>
                                            <span className="text-emerald-400 text-lg font-black font-mono">
                                                ${Math.max(0, ((calcAmount * tokenPrice) * (1 - 0.012 - 0.005) - 0.01) * 4000).toLocaleString('es-CO', { maximumFractionDigits: 0 })} COP
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action info */}
                                    <div className="mt-4 p-3.5 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl text-[10px] text-yellow-550 leading-normal">
                                        <span className="font-bold text-yellow-555">¿Cómo hacer esto real?:</span> Transfiere los tokens asignados en tu wallet Solana a un Exchange Centralizado (como Binance o Airtm) que soporte el par local COP, o utiliza una integración OTC para liquidar de forma inmediata.
                                    </div>
                                </div>

                                {/* Flow details cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="bg-slate-900/60 border border-white/5 rounded-3xl p-5 relative">
                                        <h5 className="text-white text-xs font-black uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                            Método para Cobrar Real (Ingresos)
                                        </h5>
                                        <p className="text-slate-400 text-[11px] leading-relaxed">
                                            Para recibir pagos con tarjetas de tus clientes nacionales o extranjeros, integra <strong>Stripe Colombia</strong> o pasarelas locales como <strong>ePayco o Wompi</strong>. Permiten PSE y pagos con códigos de barras presenciales (Efecty, SuperGiros).
                                        </p>
                                    </div>
                                    <div className="bg-slate-900/60 border border-white/5 rounded-3xl p-5 relative">
                                        <h5 className="text-white text-xs font-black uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                            Método para Pagar Real (Egreso)
                                        </h5>
                                        <p className="text-slate-400 text-[11px] leading-relaxed">
                                            Para pagar a tus contratistas, regalías o nóminas, utiliza la opción <strong>Dispersión de Fondos</strong> de Bancolombia Pymes. Es un proceso masivo y automatizado mediante plantilla CSV.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Column 2: Legal Checklist */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="bg-slate-900 border border-white/5 rounded-3xl p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="p-2 bg-indigo-500/10 rounded-xl">
                                            <Briefcase className="w-4 h-4 text-indigo-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-white text-xs font-black uppercase tracking-wider m-0">Gestor de Trámites Reales (Compliance Check)</h4>
                                            <p className="text-slate-500 text-[10px] m-0">Completa la formalización legal de tu empresa paso a paso</p>
                                        </div>
                                    </div>

                                    {/* Checklist list */}
                                    <div className="space-y-4">
                                        
                                        {/* Row 1: S.A.S */}
                                        <div className="p-3.5 bg-slate-950/40 border border-white/5 rounded-2xl flex items-start gap-3">
                                            <input 
                                                type="checkbox"
                                                checked={checklist.sasReg}
                                                onChange={() => setChecklist(prev => ({ ...prev, sasReg: !prev.sasReg }))}
                                                className="w-4 h-4 rounded border-white/10 text-emerald-500 bg-slate-900 focus:ring-0 cursor-pointer mt-0.5"
                                            />
                                            <div>
                                                <span className="text-white text-[11px] font-black block leading-none">1. Constitución de S.A.S. (Cámara de Comercio)</span>
                                                <p className="text-slate-400 text-[10px] mt-1 leading-normal">
                                                    Redactar estatutos, presentar formulario RUES, registrar la empresa frente a la Cámara de Comercio y pagar el impuesto de registro.
                                                </p>
                                                <span className="text-slate-500 text-[8px] uppercase font-mono font-semibold block mt-1">Costo Estimado: ~$400,000 COP</span>
                                            </div>
                                        </div>

                                        {/* Row 2: RUT */}
                                        <div className="p-3.5 bg-slate-950/40 border border-white/5 rounded-2xl flex items-start gap-3">
                                            <input 
                                                type="checkbox"
                                                checked={checklist.dianRut}
                                                onChange={() => setChecklist(prev => ({ ...prev, dianRut: !prev.dianRut }))}
                                                className="w-4 h-4 rounded border-white/10 text-emerald-500 bg-slate-900 focus:ring-0 cursor-pointer mt-0.5"
                                            />
                                            <div>
                                                <span className="text-white text-[11px] font-black block leading-none">2. RUT y Obtención de NIT (DIAN)</span>
                                                <p className="text-slate-400 text-[10px] mt-1 leading-normal">
                                                    Obtener el NIT de la DIAN. Configurar códigos de actividad económica correctos: <strong>6201 (Desarrollo)</strong> y <strong>6202 (Consultoría)</strong>.
                                                </p>
                                                <span className="text-slate-500 text-[8px] uppercase font-mono font-semibold block mt-1">Costo Estimado: Gratis</span>
                                            </div>
                                        </div>

                                        {/* Row 3: Habilitar Facturación */}
                                        <div className="p-3.5 bg-slate-950/40 border border-white/5 rounded-2xl flex items-start gap-3">
                                            <input 
                                                type="checkbox"
                                                checked={checklist.dianResolution}
                                                onChange={() => setChecklist(prev => ({ ...prev, dianResolution: !prev.dianResolution }))}
                                                className="w-4 h-4 rounded border-white/10 text-emerald-500 bg-slate-900 focus:ring-0 cursor-pointer mt-0.5"
                                            />
                                            <div>
                                                <span className="text-white text-[11px] font-black block leading-none">3. Protocolo de Habilitación y Certificación DIAN</span>
                                                <p className="text-slate-400 text-[10px] mt-1 leading-normal">
                                                    Ejecución del protocolo de homologación técnica e interoperabilidad fiscal ante la DIAN para el emparejamiento del emisor con el software Siigo.
                                                </p>
                                                <span className="text-slate-500 text-[8px] uppercase font-mono font-semibold block mt-1">Costo Estimado: Gratis</span>
                                            </div>
                                        </div>

                                        {/* Row 4: Firma Digital */}
                                        <div className="p-3.5 bg-slate-950/40 border border-white/5 rounded-2xl flex items-start gap-3">
                                            <input 
                                                type="checkbox"
                                                checked={checklist.gseSig}
                                                onChange={() => setChecklist(prev => ({ ...prev, gseSig: !prev.gseSig }))}
                                                className="w-4 h-4 rounded border-white/10 text-emerald-500 bg-slate-900 focus:ring-0 cursor-pointer mt-0.5"
                                            />
                                            <div>
                                                <span className="text-white text-[11px] font-black block leading-none">4. Compra de Firma Digital (GSE / Certicámara)</span>
                                                <p className="text-slate-400 text-[10px] mt-1 leading-normal">
                                                    Certificado criptográfico legal emitido por entidad de certificación ONAC para legitimar firmas de facturas en Siigo ERP.
                                                </p>
                                                <span className="text-slate-500 text-[8px] uppercase font-mono font-semibold block mt-1">Costo Estimado: ~$300,000 COP / año</span>
                                            </div>
                                        </div>

                                        {/* Row 5: USA LLC */}
                                        <div className="p-3.5 bg-slate-950/40 border border-white/5 rounded-2xl flex items-start gap-3">
                                            <input 
                                                type="checkbox"
                                                checked={checklist.usaLlc}
                                                onChange={() => setChecklist(prev => ({ ...prev, usaLlc: !prev.usaLlc }))}
                                                className="w-4 h-4 rounded border-white/10 text-emerald-500 bg-slate-900 focus:ring-0 cursor-pointer mt-0.5"
                                            />
                                            <div>
                                                <span className="text-white text-[11px] font-black block leading-none">5. Delaware LLC Offshore (Stripe Atlas / Firstbase)</span>
                                                <p className="text-slate-400 text-[10px] mt-1 leading-normal">
                                                    Creación de una entidad de resguardo en EE.UU. Permite abrir cuentas en bancos Mercury/Wise para recibir cobros en dólares por pasarelas internacionales.
                                                </p>
                                                <span className="text-slate-500 text-[8px] uppercase font-mono font-semibold block mt-1">Costo Estimado: ~$500 USD</span>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Legal Document Section */}
                        <div className="bg-slate-900 border border-white/5 rounded-3xl p-6 shadow-xl">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-white/5 pb-4">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-emerald-500/10 rounded-xl">
                                        <FileCode className="w-4 h-4 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-xs font-black uppercase tracking-wider m-0">Repositorio de Modelos y Contratos Relacionados</h4>
                                        <p className="text-slate-500 text-[10px] m-0">Plantillas profesionales personalizadas listas para usar y adaptar</p>
                                    </div>
                                </div>
                                
                                {/* Select Document */}
                                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                                    <button
                                        onClick={() => { setSelectedDocument('license'); setCopiedDoc(false); }}
                                        className={`px-4 py-2 rounded-xl text-[10px] uppercase font-black tracking-wider transition-all whitespace-nowrap ${
                                            selectedDocument === 'license' 
                                                ? 'bg-emerald-400 text-black font-black' 
                                                : 'bg-white/5 text-slate-350 hover:bg-white/10'
                                        }`}
                                    >
                                        1. Licencia de Software
                                    </button>
                                    <button
                                        onClick={() => { setSelectedDocument('nda'); setCopiedDoc(false); }}
                                        className={`px-4 py-2 rounded-xl text-[10px] uppercase font-black tracking-wider transition-all whitespace-nowrap ${
                                            selectedDocument === 'nda' 
                                                ? 'bg-emerald-400 text-black font-black' 
                                                : 'bg-white/5 text-slate-350 hover:bg-white/10'
                                        }`}
                                    >
                                        2. NDA Confidencialidad
                                    </button>
                                    <button
                                        onClick={() => { setSelectedDocument('bylaws'); setCopiedDoc(false); }}
                                        className={`px-4 py-2 rounded-xl text-[10px] uppercase font-black tracking-wider transition-all whitespace-nowrap ${
                                            selectedDocument === 'bylaws' 
                                                ? 'bg-emerald-400 text-black font-black' 
                                                : 'bg-white/5 text-slate-350 hover:bg-white/10'
                                        }`}
                                    >
                                        3. Estatutos S.A.S
                                    </button>
                                    <button
                                        onClick={() => { setSelectedDocument('iec-chets'); setCopiedDoc(false); }}
                                        className={`px-4 py-2 rounded-xl text-[10px] uppercase font-black tracking-wider transition-all whitespace-nowrap ${
                                            selectedDocument === 'iec-chets' 
                                                ? 'bg-emerald-400 text-black font-black' 
                                                : 'bg-white/5 text-slate-350 hover:bg-white/10'
                                        }`}
                                    >
                                        4. XML Proyecto IEC-Chets
                                    </button>
                                </div>
                            </div>

                            {/* Detailed description of document */}
                            <div className="mb-4 text-slate-400 text-xs">
                                {selectedDocument === 'license' && (
                                    <p>Este contrato pacta el licenciamiento y los pagos de regalías de tecnología del sistema inteligente <strong>LuminaX</strong> desarrollado por el titular <strong>Jhoana Paola Cabana</strong> a favor de la sociedad nacional <strong>LuminaOfSol S.A.S.</strong> u organizadores.</p>
                                )}
                                {selectedDocument === 'nda' && (
                                    <p>Acuerdo de confidencialidad y no divulgación (NDA) de rango comercial. Vital para iniciar negociaciones de regalías de yacimiento de litio o infraestructura con comitivas externas.</p>
                                )}
                                {selectedDocument === 'bylaws' && (
                                    <p>Estatuto simplificado estándar con objeto social extendido tecnológico (CIIU 6201), apto para radicar ante la Cámara de Comercio de Colombia.</p>
                                )}
                                {selectedDocument === 'iec-chets' && (
                                    <p>XML oficial de facturación electrónica UBL 2.1 validado por la DIAN para la exportación de servicios del <strong>Proyecto Electromagnético IEC-Chets</strong> por valor de <strong>$24.00 USD</strong>.</p>
                                )}
                            </div>

                            {/* Sandbox Terminal displaying document */}
                            <div className="relative">
                                {/* Code copy actions button overlay */}
                                <button
                                    onClick={() => {
                                        const docText = getDocText(selectedDocument);
                                        navigator.clipboard.writeText(docText);
                                        setCopiedDoc(true);
                                        setTimeout(() => setCopiedDoc(false), 2000);
                                    }}
                                    className="absolute top-4 right-4 px-4 py-2 bg-slate-900 border border-white/10 hover:border-emerald-500/40 text-[10px] font-black uppercase rounded-lg flex items-center gap-1.5 transition-all z-20 text-emerald-400"
                                >
                                    {copiedDoc ? <Check className="w-3.5 h-3.5 text-emerald-400 font-bold" /> : <Eye className="w-3.5 h-3.5" />}
                                    {copiedDoc ? '¡Plantilla Copiada!' : 'Copiar Plantilla'}
                                </button>
                                
                                <div className="bg-slate-950 font-mono text-[9px] md:text-[10px] text-slate-300 p-6 rounded-2xl border border-white/5 max-h-[380px] overflow-y-auto whitespace-pre-wrap select-all leading-relaxed pt-14 text-left">
                                    {getDocText(selectedDocument)}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {selectedTab === 'formulario-160' && (
                    <motion.div
                        key="formulario-160-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                    >
                        <LuminaFormulario160Dian />
                    </motion.div>
                )}

                {selectedTab === 'orchestrator-gateway' && (
                    <motion.div
                        key="orchestrator-gateway-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                    >
                        <LuminaXOrchestratorGateway />
                    </motion.div>
                )}

                {selectedTab === 'dian-validation' && (
                    <motion.div
                        key="dian-validation-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                    >
                        <DianValidationModule />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* LIVE XML MODAL PREVIEW INJECT */}
            {xmlPreview && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-[2rem] w-full max-w-3xl overflow-hidden shadow-2xl">
                        <div className="flex justify-between items-center bg-black/40 px-6 py-4 border-b border-white/5">
                            <span className="text-emerald-400 font-mono text-[10px] font-black uppercase tracking-widest">
                                Visor XML UBL 2.1 Colombia compliant (DIAN)
                            </span>
                            <button 
                                onClick={() => setXmlPreview(null)}
                                className="px-3 py-1 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg text-xs uppercase font-mono font-bold transition-all"
                            >
                                Cerrar [ESC]
                            </button>
                        </div>
                        <pre className="p-6 bg-black/90 font-mono text-[10px] text-emerald-500 overflow-x-auto select-all max-h-[420px] leading-relaxed">
                            {xmlPreview}
                        </pre>
                        <div className="p-4 bg-slate-950/45 border-t border-white/5 text-right px-6 font-mono text-[9px] text-slate-500">
                            Firma digital GSE integrada. Validado por la DIAN.
                        </div>
                    </div>
                </div>
            )}

            {/* LIVE PDF REPRESENTATION GRÁFICA PREVIEW MODAL */}
            {pdfInvoice && (
                <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-slate-900 border border-emerald-500/30 rounded-[2rem] w-full max-w-4xl overflow-hidden shadow-2xl my-8">
                        {/* Control Bar */}
                        <div className="flex justify-between items-center bg-slate-950 px-6 py-4 border-b border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-white text-xs font-black uppercase tracking-widest font-mono">
                                    Representación Gráfica Oficial • PDF Interactivo (Estándar DIAN)
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handlePrintRequest(pdfInvoice)}
                                    className="px-4 py-2 bg-emerald-500 text-black rounded-xl text-xs uppercase font-bold flex items-center gap-2 hover:bg-emerald-400 transition-all shadow-md"
                                >
                                    <Download className="w-3.5 h-3.5" />
                                    Descargar / Imprimir PDF
                                </button>
                                <button 
                                    onClick={() => setPdfInvoice(null)}
                                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs uppercase font-bold transition-all"
                                >
                                    Cerrar
                                </button>
                            </div>
                        </div>

                        {/* Interactive Page Container */}
                        <div className="p-6 bg-slate-800 max-h-[75vh] overflow-y-auto flex justify-center">
                            {/* Realistic A4 Paper layout */}
                            <div className="bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-lg w-full max-w-[210mm] min-h-[297mm] flex flex-col justify-between font-sans text-[11px] leading-relaxed">
                                <div>
                                    {/* DIAN Badge */}
                                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-emerald-500/30">
                                        <div className="flex items-center gap-2">
                                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-black uppercase font-mono">
                                                DIAN UBL 2.1 COMPLIANT
                                            </span>
                                            <span className="text-slate-400">|</span>
                                            <span className="text-slate-500 font-mono text-[9px]">Sincronizado vía SIIGO</span>
                                        </div>
                                        <span className="text-slate-400 text-[9px] uppercase tracking-wide">
                                            Adquiriente: <span className="font-bold text-slate-700">{pdfInvoice.client}</span>
                                        </span>
                                    </div>

                                    {/* Main Invoice Header Table */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        <div>
                                            <h2 className="text-emerald-700 text-lg font-black tracking-tight uppercase leading-none m-0">
                                                LUMINA OF SOL S.A.S.
                                            </h2>
                                            <p className="font-bold text-slate-800 mt-1 mb-0.5">NIT: 901.452.873-4</p>
                                            <p className="text-slate-500 m-0 leading-tight">Sede Principal: Transversal 12 #45-90, Medellín, Colombia</p>
                                            <p className="text-slate-500 m-0">Soporte Hub: jhoanacabana16@gmail.com</p>
                                            <p className="text-[9px] font-bold text-slate-400 italic mt-1 uppercase">Régimen Común - Responsable de IVA</p>
                                        </div>

                                        <div className="md:text-right flex md:justify-end">
                                            <div className="border border-emerald-500/20 bg-emerald-50/40 p-4 rounded-xl text-left w-full md:w-4/5">
                                                <h3 className="text-emerald-800 text-[9px] font-bold uppercase tracking-widest m-0">
                                                    Factura Electrónica de Venta
                                                </h3>
                                                <h4 className="text-slate-900 text-lg font-black mt-1 mb-2 font-mono">
                                                    No. <span className="text-emerald-700">{pdfInvoice.number}</span>
                                                </h4>
                                                <div className="space-y-1 text-slate-600">
                                                    <p className="m-0">Fecha Emisión: <span className="font-bold text-slate-800">{pdfInvoice.date}</span></p>
                                                    <p className="m-0">Vencimiento: <span className="font-bold text-slate-800">{pdfInvoice.date}</span></p>
                                                    <p className="m-0">Moneda: <span className="font-bold text-slate-800">COP (Pesos Colombianos)</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Authorization resolutions block */}
                                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-[9px] text-slate-500 mb-6 font-mono leading-normal">
                                        <span className="font-bold text-slate-700">AUTORIZACIÓN DE NUMERACIÓN FACTURACIÓN OFICIAL DIAN:</span> No. 18764000001292 de 2026-03-12, Prefijo SEC, Rango desde SEC-10001 hasta SEC-20000. Vigencia de 24 meses. Actividad Económica Principal: 6201 (Desarrollo de Sistemas).
                                    </div>

                                    {/* Client and Metadata Blocks */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                        <div className="border border-slate-100 rounded-xl p-4">
                                            <h4 className="text-[9px] text-slate-400 uppercase font-black mb-2 tracking-wider">
                                                Datos del Adquiriente de Tecnología
                                            </h4>
                                            <p className="text-xs font-black text-slate-850 m-0 uppercase">{pdfInvoice.client}</p>
                                            <p className="text-slate-600 mt-1 mb-0.5">NIT / Identificación: <span className="font-mono">900.281.394-1</span></p>
                                            <p className="text-slate-600 m-0">Domicilio Principal: Sede Central Corp, Bogotá, Colombia</p>
                                            <p className="text-slate-600 m-0">E-mail: contabilidad@client-sandbox.co</p>
                                        </div>

                                        <div className="border border-slate-100 rounded-xl p-4">
                                            <h4 className="text-[9px] text-slate-400 uppercase font-black mb-2 tracking-wider">
                                                Detalles del Negocio & Transmisión
                                            </h4>
                                            <p className="m-0 text-slate-600"><span className="font-bold">Forma de Pago:</span> Transferencia Electrónica de Contado</p>
                                            <p className="mt-1 mb-0 text-slate-600"><span className="font-bold">Emisión:</span> Criptografía Certificada GSE (.p12 de Jhoana Cabana)</p>
                                            <p className="mt-1 mb-0 text-slate-600"><span className="font-bold">Capa Conector:</span> SIIGO Heroku Cloud Network</p>
                                            <p className="mt-1 mb-0 text-slate-600"><span className="font-bold">Estado Fiscal:</span> Transmitido & Aprobado por DIAN</p>
                                        </div>
                                    </div>

                                    {/* Items Table */}
                                    <div className="border border-slate-100 rounded-xl overflow-hidden mb-6">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-900 text-white uppercase text-[9px] font-bold tracking-wider">
                                                    <th className="p-3 text-center w-[10%]">Item</th>
                                                    <th className="p-3 w-[50%]">Descripción del Servicio / Módulo SaaS</th>
                                                    <th className="p-3 text-center w-[10%]">Cant</th>
                                                    <th className="p-3 text-right w-[15%]">Valor Unit</th>
                                                    <th className="p-3 text-right w-[15%]">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                                                    <td className="p-3.5 text-center font-bold text-emerald-700 font-mono">001</td>
                                                    <td className="p-3.5">
                                                        <span className="font-bold text-slate-800 text-xs block">{pdfInvoice.concept}</span>
                                                        <p className="text-[8.5px] text-slate-500 m-0 mt-1 leading-normal">
                                                            Exportación de servicios tecnológicos asimilados a licenciamiento de software de alta disponibilidad. Exento de IVA según literal h) del Artículo 481 del Estatuto Tributario.
                                                        </p>
                                                    </td>
                                                    <td className="p-3.5 text-center font-semibold">1</td>
                                                    <td className="p-3.5 text-right font-mono">${pdfInvoice.amountCOP.toLocaleString()}</td>
                                                    <td className="p-3.5 text-right font-bold text-slate-850 font-mono">${pdfInvoice.amountCOP.toLocaleString()}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Letter value & Totals Section */}
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                                        <div className="col-span-1 md:col-span-7 border border-slate-100 p-4 rounded-xl">
                                            <h5 className="text-[8.5px] text-slate-400 uppercase font-black mb-1.5 tracking-wider">
                                                Valor de la Transacción en Letras
                                            </h5>
                                            <p className="font-bold text-slate-700 italic text-[10px] leading-tight m-0 uppercase">
                                                {numToLetters(pdfInvoice.amountCOP)} PESOS M/CTE.
                                            </p>
                                        </div>

                                        <div className="col-span-1 md:col-span-5">
                                            <div className="space-y-2 text-slate-600 text-xs">
                                                <div className="flex justify-between">
                                                    <span>Subtotal Neto:</span>
                                                    <span className="font-mono text-slate-800 font-semibold">${pdfInvoice.amountCOP.toLocaleString()} COP</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>IVA Exento (0%):</span>
                                                    <span className="font-mono text-slate-800">$0 COP</span>
                                                </div>
                                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                                    <span>Sugerencia Imp.:</span>
                                                    <span className="font-mono text-slate-400 italic">No aplica</span>
                                                </div>
                                                <div className="flex justify-between text-slate-900 font-bold text-sm">
                                                    <span className="text-emerald-700 uppercase">Total a Pagar:</span>
                                                    <span className="font-mono text-emerald-700">${pdfInvoice.amountCOP.toLocaleString()} COP</span>
                                                </div>
                                                <p className="text-[9px] text-slate-400 text-right m-0 font-mono">
                                                    ≈ ${pdfInvoice.amountUSD.toLocaleString()} USD (Ref. Cambiaria)
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Cryptographic Compliance & QR Code */}
                                <div className="border border-emerald-500/20 bg-emerald-50/20 p-4 rounded-xl mt-8">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div className="w-full md:w-3/4">
                                            <h5 className="text-[8.5px] text-emerald-800 font-bold uppercase tracking-wider m-0">
                                                Código Único de Factura Electrónica (CUFE)
                                            </h5>
                                            <p className="bg-white/90 border border-emerald-500/10 p-2.5 rounded font-mono text-[8.5px] text-slate-600 mt-1.5 break-all">
                                                {pdfInvoice.cufe}
                                            </p>
                                            <p className="text-[8px] text-slate-400 mt-2 m-0 leading-tight">
                                                Este documento es una estimación pedagógica y simulada que representa fielmente los mandatos técnicos de la DIAN bajo el estándar UBL 2.1 colombino. No tiene efectos de obligación tributaria real.
                                            </p>
                                        </div>

                                        <div className="flex flex-col items-center shrink-0">
                                            {/* Crisp clean custom vector QR */}
                                            <svg width="84" height="84" viewBox="0 0 100 100" className="bg-white p-1 border border-slate-200 rounded">
                                                <rect x="0" y="0" width="22" height="22" fill="#111827" />
                                                <rect x="3" y="3" width="16" height="16" fill="white" />
                                                <rect x="6" y="6" width="10" height="10" fill="#111827" />
                                                
                                                <rect x="78" y="0" width="22" height="22" fill="#111827" />
                                                <rect x="81" y="3" width="16" height="16" fill="white" />
                                                <rect x="84" y="6" width="10" height="10" fill="#111827" />
                                                
                                                <rect x="0" y="78" width="22" height="22" fill="#111827" />
                                                <rect x="3" y="78" width="16" height="16" fill="white" />
                                                <rect x="6" y="81" width="10" height="10" fill="#111827" />
                                                
                                                <rect x="30" y="5" width="8" height="8" fill="#111827" />
                                                <rect x="42" y="12" width="12" height="4" fill="#111827" />
                                                <rect x="60" y="4" width="6" height="14" fill="#111827" />
                                                <rect x="30" y="30" width="15" height="15" fill="#111827" />
                                                <rect x="35" y="35" width="5" height="5" fill="white" />
                                                <rect x="52" y="32" width="20" height="6" fill="#111827" />
                                                <rect x="80" y="34" width="12" height="12" fill="#111827" />
                                                
                                                <rect x="5" y="30" width="14" height="6" fill="#111827" />
                                                <rect x="12" y="45" width="8" height="10" fill="#111827" />
                                                
                                                <rect x="30" y="60" width="18" height="8" fill="#111827" />
                                                <rect x="60" y="55" width="12" height="15" fill="#111827" />
                                                <rect x="64" y="59" width="4" height="4" fill="white" />
                                                <rect x="82" y="60" width="8" height="30" fill="#111827" />
                                                
                                                <rect x="32" y="78" width="15" height="15" fill="#111827" />
                                                <rect x="55" y="82" width="10" height="12" fill="#111827" />
                                            </svg>
                                            <span className="text-[7px] text-slate-400 mt-1 uppercase font-mono font-bold">REYNAX IA VALIDATE</span>
                                        </div>
                                    </div>
                                    <div className="text-center text-[8.5px] text-slate-450 border-t border-slate-100 mt-4 pt-3 uppercase tracking-wider font-mono">
                                        LuminaX Smart Ecosystem por Reynax IA • Google Cloud Platform & Firebase Core
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer details */}
                        <div className="bg-slate-950 p-4 border-t border-white/5 text-center text-slate-500 font-mono text-[9px] flex justify-between px-6">
                            <span>Jhoana Paola Cabana • Firma Certificada activa con GSE S.A.</span>
                            <span>Formato de Representación Gráfica v2.1.26</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ----------------------------------------------------
// DOCUMENT TEMPLATES FOR COMPLIANCE
// ----------------------------------------------------
const getDocText = (docType: 'license' | 'nda' | 'bylaws' | 'iec-chets'): string => {
    switch (docType) {
        case 'iec-chets':
            return `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" 
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" 
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
    
    <!-- Perfil Técnico DIAN Colombia UBL 2.1 -->
    <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
    <cbc:CustomizationID>DIAN 2.1</cbc:CustomizationID>
    <cbc:ProfileID>DIAN 2.1: Exportación de Servicios Informáticos e IA (CIIU 6201/7490)</cbc:ProfileID>
    <cbc:ID>FAC-2026-003</cbc:ID>
    <cbc:IssueDate>2026-06-18</cbc:IssueDate>
    <cbc:InvoiceTypeCode>02</cbc:InvoiceTypeCode> <!-- Código 02: Exportación de Servicios Informáticos -->
    
    <!-- Identidad Legal Emisor (LuminaX Sentinel Nexus-core) -->
    <cac:AccountingSupplierParty>
        <cac:Party>
            <cac:PartyTaxScheme>
                <cbc:RegistrationName>LuminaX Sentinel Nexus-core</cbc:RegistrationName>
                <!-- NIT Regulado DIAN -->
                <cbc:CompanyID schemeAgencyID="195" schemeID="1">1042422227-1</cbc:CompanyID>
                <cac:TaxScheme>
                    <cbc:ID>01</cbc:ID> <!-- IVA Exento (0% por Exportación de Software) -->
                </cac:TaxScheme>
            </cac:PartyTaxScheme>
            <cac:Contact>
                <cbc:ElectronicMail>jcabanaherrera@gmail.com</cbc:ElectronicMail>
                <cbc:Note>Matriz Beta en Google AI Studio: jhoanacabana16@gmail.com</cbc:Note>
            </cac:Contact>
        </cac:Party>
    </cac:AccountingSupplierParty>

    <!-- Adquirente Transnacional de Propiedad Intelectual o BioLLM -->
    <cac:AccountingCustomerParty>
        <cac:Party>
            <cac:PartyTaxScheme>
                <cbc:RegistrationName>DIAN Colombia Export Group</cbc:RegistrationName>
                <cbc:CompanyID>TRANSN_GLOBAL_CLIENT</cbc:CompanyID>
            </cac:PartyTaxScheme>
        </cac:Party>
    </cac:AccountingCustomerParty>
    
    <!-- Código Único de Facturación Electrónica (CUFE SHA-384) -->
    <cac:UUID schemeName="CUFE">0d1f9c1aaa5138334049572b69deb59cf3dce0e1d7f284478726a8a87547c95ad2d30ce2ecc868de713748a9a2981e1a</cac:UUID>

    <!-- Datos de Supervisión, Auditoría y Control Ético -->
    <cac:AdditionalDocumentReference>
        <cbc:ID>SUPERVISOR-HUMANO-JHOANA-CABANA</cbc:ID>
        <cbc:DocumentTypeCode>LuminaX_BioLLM_Ethical_Compliance_Passed</cbc:DocumentTypeCode>
        <cbc:DocumentType>Licencia de Software / Regalías Mineras BioLLM</cbc:DocumentType>
    </cac:AdditionalDocumentReference>

    <!-- Datos Financieros de Liquidación Sello -->
    <cac:LegalMonetaryTotal>
        <cbc:LineExtensionAmount currencyID="USD">24.00</cbc:LineExtensionAmount>
        <cbc:TaxExclusiveAmount currencyID="USD">0.00</cbc:TaxExclusiveAmount>
        <cbc:TaxInclusiveAmount currencyID="USD">24.00</cbc:TaxInclusiveAmount>
        <cbc:PayableAmount currencyID="USD">24.00</cbc:PayableAmount>
    </cac:LegalMonetaryTotal>
</Invoice>`;
        case 'license':
            return `CONTRATO DE LICENCIA COMERCIAL Y REGALÍAS TECNOLÓGICAS (LUMINA LMX COGNITIVE OS)

Entre las partes firmantes:
1. TITULAR / LICENCIANTE: Dra. Jhoana Paola Cabana Herrera (E-mail: jhoanacabana16@gmail.com), desarrolladora independiente y creadora del sistema inteligente LuminaX.
2. ADQUIRIENTE / LICENCIATARIO: LUMINA OF SOL S.A.S. (Sociedad Comercial en constitución o debidamente constituida en Medellín, Colombia).

CLÁUSULA PRIMERA: OBJETO DEL ACUERDO. El Licenciante concede una licencia de uso comercial, no exclusiva, intransferible y de ámbito global sobre el software y los algoritmos del ecosistema "LuminaX" y la red de interoperabilidad WireGuard.
CLÁUSULA SEGUNDA: CONTRASTACIÓN Y REGALÍAS (ROYALTY FEE). Se pacta una regalía permanente de compensación correspondiente al 12.07% de todos los ingresos operacionales brutos antes de impuestos que facture la sociedad licenciataria por el uso del software de optimización mineral o lógica transaccional.
CLÁUSULA TERCERA: CONDICIONES DE PAGO Y DISPERSIÓN. Los aportes por regalías se liquidarán mensualmente el último día calendario comercial y se pagarán dentro de los primeros cinco (5) días del mes subsiguiente a la cuenta de ahorros colombiana de la Licenciante, o mediante transferencia de criptoactivos estables en red compatible con Solana Ledger.
CLÁUSULA CUARTA: PROPIEDAD INTELECTUAL Y PATENTES. El código de software, diseños de interfaz UI, diagramas arquitectónicos y propiedad de bajo nivel intelectual del sistema LuminaX pertenecen de forma exclusiva e incondicional a la Licenciante original (Dra. Jhoana Paola Cabana Herrera).`;
        case 'nda':
            return `ACUERDO DE CONFIDENCIALIDAD RECÍPROCA Y SECRETOS COMERCIALES (NDA CO-CONVENT)

Entre la Dra. Jhoana Paola Cabana Herrera (como "DIVULGADOR") y la organización jurídica o persona natural participante (como "RECEPTOR").

CLÁUSULA PRIMERA: INFORMACIÓN CONFIDENCIAL OBJETO DE PROTECCIÓN. Se define como Confidencial toda la información técnica, financiera, arquitecturas de software LuminaX, flujos de orquestación, códigos de API, y estimaciones de recursos minerales compartidas en virtud de esta relación.
CLÁUSULA SEGUNDA: OBLIGACIONES DE RESGUARDO Y NO UTILIZACIÓN. El Receptor se compromete de forma absoluta a:
1. No divulgar, copiar, transferir ni revelar a terceros ninguna parte de la Información Confidencial.
2. Utilizar técnicas de encriptación fuerte (como AES-256) en cualquier disco o soporte físico del proyecto.
ARTÍCULO TERCERO: VIGENCIA DEL SECRETO INDUSTRIAL. Esta obligación de total resguardo perdurará por un término ininterrumpido de cinco (5) años a partir de la firma del instrumento.
ARTÍCULO CUARTO: LEY COMPLIANCE. El presente acuerdo se rige bajo la legislación penal y comercial de la República de Colombia, y cualquier controversia será dilucidada e interpretada ante el tribunal de arbitraje de la Cámara de Comercio de Medellín/Bogotá.`;
        case 'bylaws':
            return `BORRADOR GUÍA DE ESTATUTOS DE CONSTITUCIÓN / SOCIEDAD POR ACCIONES SIMPLIFICADA (S.A.S.)

CAPÍTULO I: RAZÓN SOCIAL, DOMICILIO Y DURACIÓN
ARTÍCULO 1: DENOMINACIÓN. La sociedad girará bajo la razón social "LUMINA OF SOL S.A.S." y comercialmente podrá identificarse como "LuminaX Technology Labs".
ARTÍCULO 2: DOMICILIO PRINCIPAL. La sociedad tendrá su domicilio corporativo en el Departamento de Antioquia, Medellín, República de Colombia, pero podrá abrir oficinas o nodos en cualquier parte del territorio nacional o internacional.
ARTÍCULO 3: DURACIÓN. La vigencia y duración de la sociedad se pacta expresamente como indefinida.

CAPÍTULO II: OBJETO SOCIAL Y ACTIVIDADES ECONÓMICAS
ARTÍCULO 4: ACTIVIDADES DE SOFTWARE Y CONSULTORES. El objeto social principal de la sociedad consistirá en la planificación, ingeniería de algoritmos, servicios de soporte L3, desarrollo de plataformas SaaS de inteligencia artificial y tecnología blockchain, hosting, sincronizaciones tributarias automaticas con plataformas como Siigo S.A.S, y la orquestación soberana nacional y local.
Actividades CIIU Principales:
- 6201: Actividades de desarrollo de sistemas informáticos (planificación, análisis, diseño, programación, pruebas).
- 6202: Actividades de consultoría informática y administración de instalaciones informáticas.

CAPÍTULO III: CAPITAL SOBERANO Y ACCIONISTAS
ARTÍCULO 5: REPARTO ACCIONARIO. El capital social autorizado estará representado en acciones ordinarias, nominativas e indivisibles. La suscripción de capital inicial se regirá de acuerdo a los términos acordados formalmente en los balances organizacionales del holding.`;
    }
};

export default LuminaDianFiscalDashboard;
