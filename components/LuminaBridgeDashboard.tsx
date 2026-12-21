import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Link as LinkIcon, 
    Zap, 
    ShieldCheck, 
    Lock, 
    CheckCircle2, 
    ArrowRightLeft, 
    QrCode, 
    Smartphone, 
    CreditCard, 
    Activity, 
    RefreshCw, 
    AlertTriangle, 
    ChevronRight, 
    Compass, 
    Check, 
    Eye, 
    EyeOff, 
    Cpu, 
    Send, 
    Terminal, 
    Database, 
    History, 
    DollarSign,
    LockKeyhole,
    Sliders,
    Globe
} from 'lucide-react';
import { BridgeNode, HybridTransaction, PrivacyVaultAsset } from '../types';
import { getBridgeConfiguration, getHybridTransactions, getVaultAssets } from '../services/luminaBridgeService';

// Colombian Shop QRs database for the Artificial Vision module
interface ShopQR {
    id: string;
    shopName: string;
    city: string;
    nit: string;
    amountCOP: number;
    description: string;
    provider: 'Redeban' | 'Bancolombia' | 'Bold' | 'Nequi';
    rawPayload: string;
}

const COLOMBIAN_SHOPS: ShopQR[] = [
    { 
        id: 'qr-01', 
        shopName: 'Éxito Express Unicentro', 
        city: 'Bogotá, DC', 
        nit: '890.900.608-9', 
        amountCOP: 125400, 
        description: 'Ventas de Víveres y Tecnología',
        provider: 'Redeban',
        rawPayload: 'REDEBAN|NIT8909006089|EXP-UNI-776|COP125400|SEC-KEY-99F'
    },
    { 
        id: 'qr-02', 
        shopName: 'Olímpica Portal de la 80', 
        city: 'Barranquilla, ATL', 
        nit: '890.100.234-1', 
        amountCOP: 48900, 
        description: 'Suministros de Consumo Diario',
        provider: 'Bancolombia',
        rawPayload: 'BANCOLOMBIA|QR-PAY|8901002341|COP48900|LOC-BQI'
    },
    { 
        id: 'qr-03', 
        shopName: 'Tienda de Café Juan Valdez', 
        city: 'Medellín, ANT', 
        nit: '900.034.567-2', 
        amountCOP: 22500, 
        description: 'Especialidades de Café Premium',
        provider: 'Bold',
        rawPayload: 'BOLD|POS-JV-MED|9000345672|COP22500|AUTH-E9'
    },
    { 
        id: 'qr-04', 
        shopName: 'Surtifruver de la Sabana', 
        city: 'Chía, CUND', 
        nit: '830.012.345-4', 
        amountCOP: 86300, 
        description: 'Canasta Familiar de Cosechas',
        provider: 'Nequi',
        rawPayload: 'NEQUI|PUSH-PTB|8300123454|COP86300|REF-887'
    }
];

const LuminaBridgeDashboard: React.FC = () => {
    // Original states
    const [nodes, setNodes] = useState<BridgeNode[]>([]);
    const [txs, setTxs] = useState<HybridTransaction[]>([]);
    const [assets, setAssets] = useState<PrivacyVaultAsset[]>([]);
    const [frequency, setFrequency] = useState(432); // Default Resonance Hz
    const [mirrorMode, setMirrorMode] = useState(true);
    const [loading, setLoading] = useState(true);

    // Current Wallet Asset State
    const [walletCrypto, setWalletCrypto] = useState({
        LXM: 45000,
        SOL: 142.50,
        ETH: 8.42,
        BTC: 0.38,
        USDT: 5200
    });

    // conversion exchange rates (to COP)
    const COP_RATES = {
        LXM: 120,       // 1 LXM = 120 COP
        SOL: 540000,    // 1 SOL = 540,000 COP
        ETH: 13500000,  // 1 ETH = 13.5M COP
        BTC: 285000000, // 1 BTC = 285M COP
        USDT: 4000      // 1 USDT = 4,000 COP
    };

    // JIT Converter Form States
    const [convertAsset, setConvertAsset] = useState<keyof typeof COP_RATES>('SOL');
    const [convertAmount, setConvertAmount] = useState<number>(5.5);
    const [isConverting, setIsConverting] = useState(false);
    const [conversionLogs, setConversionLogs] = useState<string[]>([]);
    const [conversionStep, setConversionStep] = useState<number>(0);

    // QR Vision Module States
    const [selectedQR, setSelectedQR] = useState<ShopQR>(COLOMBIAN_SHOPS[0]);
    const [isScanning, setIsScanning] = useState(false);
    const [scanLog, setScanLog] = useState<string[]>([]);
    const [scannedPayload, setScannedPayload] = useState<ShopQR | null>(null);
    const [isProcessingQRAction, setIsProcessingQRAction] = useState(false);
    const [paymentFundAsset, setPaymentFundAsset] = useState<keyof typeof COP_RATES>('LXM');

    // Contactless Virtual Card States
    const [cardTheme, setCardTheme] = useState<'matrix' | 'obsidian' | 'gold'>('matrix');
    const [showCVV, setShowCVV] = useState(false);
    const [cardLimit, setCardLimit] = useState(2000000); // 2 million COP monthly limit
    const [cardLocked, setCardLocked] = useState(false);
    const [backingAsset, setBackingAsset] = useState<keyof typeof COP_RATES>('SOL');
    const [isFlipped, setIsFlipped] = useState(false);
    const [cardAnimationTrigger, setCardAnimationTrigger] = useState(false);

    // Load Stress Test States
    const [isStressTesting, setIsStressTesting] = useState(false);
    const [stressTPS, setStressTPS] = useState(120);
    const [stressCpuLoad, setStressCpuLoad] = useState(34);
    const [stressMemFootprint, setStressMemFootprint] = useState(145); // MB used in memory
    const [stressLogs, setStressLogs] = useState<string[]>([]);
    const [stressProgress, setStressProgress] = useState(0);

    // Initial load
    useEffect(() => {
        const load = async () => {
            const [n, t, a] = await Promise.all([
                getBridgeConfiguration(),
                getHybridTransactions(),
                getVaultAssets()
            ]);
            setNodes(n);
            setTxs(t);
            setAssets(a);
            setLoading(false);
        };
        load();
    }, []);

    // Formatted currency utils
    const formatCOP = (num: number) => {
        return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(num);
    };

    // JIT Conversion Flow execution
    const handleJITConversion = () => {
        if (convertAmount <= 0) return;
        setIsConverting(true);
        setConversionStep(1);
        setConversionLogs([]);

        const log = (msg: string) => {
            setConversionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        };

        const totalCOP = convertAmount * COP_RATES[convertAsset];

        setTimeout(() => {
            log(`INICIANDO MOTOR DE LIQUIDACIÓN JIT - VINCULADO AL NIT 1042422227-1`);
            setConversionStep(2);
            setTimeout(() => {
                log(`PATRÓN MIRROR PRIVACY: Creando contenedor volatil en memoria sin persistencia...`);
                log(`COTIZACIÓN BLOQUEADA: 1 ${convertAsset} = ${formatCOP(COP_RATES[convertAsset])}`);
                setConversionStep(3);
                setTimeout(() => {
                    log(`EVALUACIÓN DE COMPLIANCE: Validando KYC y políticas AML del Banco de la República...`);
                    log(`COMPLIANCE OK: Fondos de orígen lícito validados para Jhoana Cabana.`);
                    setConversionStep(4);
                    setTimeout(() => {
                        log(`GENERANDO LOTE DE DISPERSIÓN ACH: Preparando canalización bancaria BaaS...`);
                        log(`FIRMA CRIPTOGRÁFICA: Transmitiendo Webhook firmado seguro a la pasarela nacional...`);
                        setConversionStep(5);
                        setTimeout(() => {
                            log(`SOCIOS DE RED: Liquidación completada con éxito.`);
                            log(`DÉBITO BILLETERA: -${convertAmount} ${convertAsset}`);
                            log(`CRÉDITO FIAT DETECTADO: +${formatCOP(totalCOP)} COP transferido exitosamente.`);

                            // Deduct from wallet & add hybrid transaction
                            setWalletCrypto(prev => ({
                                ...prev,
                                [convertAsset]: Math.max(0, prev[convertAsset] - convertAmount)
                            }));

                            const newTx: HybridTransaction = {
                                id: `TX-JIT-${Date.now().toString().substring(7)}`,
                                date: new Date().toISOString().split('T')[0],
                                type: 'Fiat',
                                amount: totalCOP,
                                currency: 'COP',
                                description: `Conversión JIT de ${convertAmount} ${convertAsset} a Moneda Nacional`,
                                status: 'Settled'
                            };

                            setTxs(prev => [newTx, ...prev]);
                            setIsConverting(false);
                            setConversionStep(6);
                        }, 1800);
                    }, 1500);
                }, 1500);
            }, 1200);
        }, 500);
    };

    // Simulated QR Artificial Vision Scan
    const handleQRScan = () => {
        setIsScanning(true);
        setScannedPayload(null);
        setScanLog([]);

        const log = (msg: string) => {
            setScanLog(prev => [...prev, msg]);
        };

        log("Iniciando bus de visión artificial...");
        log("Calibrando matriz de escaneo para códigos colombianos...");

        setTimeout(() => {
            log("Enfoque fijado. Cuadrícula verde unificada.");
            log(`QR DETECTADO: Proveedor ${selectedQR.provider}`);
            log(`PROCESANDO PAYLOAD: ${selectedQR.rawPayload}`);
            
            setTimeout(() => {
                log("DECODIFICANDO ESTRUCTURA DIAN / ESTANDAR NACIONAL...");
                log(`Estableciendo conexión segura con ${selectedQR.shopName} (NIT: ${selectedQR.city})`);
                
                setTimeout(() => {
                    log("LECTURA COMPLETA. Análisis de impuestos y tarifas exitoso.");
                    setScannedPayload(selectedQR);
                    setIsScanning(false);
                }, 1000);
            }, 1000);
        }, 1200);
    };

    // Execute payment of decrypted QR
    const handlePayScannedQR = () => {
        if (!scannedPayload) return;
        setIsProcessingQRAction(true);

        const neededAssetAmount = scannedPayload.amountCOP / COP_RATES[paymentFundAsset];

        setTimeout(() => {
            // Deduct funds
            setWalletCrypto(prev => ({
                ...prev,
                [paymentFundAsset]: Math.max(0, prev[paymentFundAsset] - neededAssetAmount)
            }));

            // Add payment transaction
            const newTx: HybridTransaction = {
                id: `TX-PAY-${Date.now().toString().substring(7)}`,
                date: new Date().toISOString().split('T')[0],
                type: 'Service Token',
                amount: scannedPayload.amountCOP,
                currency: 'COP',
                description: `Pago Interoperable en ${scannedPayload.shopName} con ${paymentFundAsset}`,
                status: 'Settled'
            };

            setTxs(prev => [newTx, ...prev]);
            setIsProcessingQRAction(false);
            setScannedPayload(null);
        }, 1500);
    };

    // Generate Custom Stress Test
    const handleRunStressTest = () => {
        setIsStressTesting(true);
        setStressProgress(0);
        setStressLogs([]);

        const log = (msg: string) => {
            setStressLogs(prev => [...prev, `[STRESS-TEST] ${msg}`]);
        };

        log("INICIANDO PRUEBAS DE ESTRÉS DE MOTOR DE LIQUIDACIÓN DE ALTA VELOCIDAD...");
        log("Midiendo latencias concurrentes con simulación de 500 hilos por nodo principal...");

        const interval = setInterval(() => {
            setStressProgress(prev => {
                const next = prev + 5;
                
                // Dynamic stat updates during progress
                setStressTPS(Math.floor(120 + (next / 100) * 4380));
                setStressCpuLoad(Math.floor(34 + (next / 100) * 58));
                setStressMemFootprint(Math.floor(145 + (next / 100) * 312));

                if (next === 20) {
                    log("Nodo Edge-Primary-East escalando a su capacidad máxima sin fugas de caché.");
                } else if (next === 50) {
                    log("Validando políticas de 'Mirror Privacy'. Memoria temporal purgada después de cada ciclo en memoria volatil.");
                } else if (next === 80) {
                    log("Tolerancia del bus de eventos de ACH verificada. Enrutamiento BaaS responde a < 14ms.");
                }

                if (next >= 100) {
                    clearInterval(interval);
                    log("AUDITORÍA DE ESTRÉS FINALIZADA CON ÉXITO: 0% de errores de estado.");
                    log("Certificado de resiliencia firmado criptográficamente para Jhoana Cabana.");
                    setIsStressTesting(false);
                    return 100;
                }
                return next;
            });
        }, 150);
    };

    if (loading) return <div className="text-emerald-400 font-mono p-8 animate-pulse">Sincronizando Nodo de Enlace...</div>;

    return (
        <div className="space-y-8 bg-[#E4E3E0] text-[#141414] p-4 sm:p-8 rounded-none border-4 border-[#141414] shadow-none font-sans">
            
            {/* Minimal Header Accent */}
            <div className="flex flex-wrap items-center justify-between border-b-4 border-[#141414] pb-6 gap-4">
                <div>
                    <span className="bg-[#141414] text-[#E4E3E0] px-3 py-1 text-[10px] uppercase font-mono tracking-widest">
                        Core System - Unificado
                    </span>
                    <h1 className="text-4xl font-extrabold tracking-tighter uppercase mt-2">
                        Lumina Bridge
                    </h1>
                    <p className="text-sm font-medium tracking-tight text-[#141414] opacity-80 mt-1 uppercase max-w-xl">
                        Puente de Liquidez en Tiempo Real: Convirtiendo Activos Digitales en Libertad Financiera
                    </p>
                </div>
                <div className="flex flex-col text-right font-mono text-xs border-l-2 md:border-l-4 border-[#141414] pl-4">
                    <span>SUPERVISOR: JHOANA CABANA</span>
                    <span>NIT: 1042422227-1</span>
                    <span className="text-emerald-600 font-bold">● ESTADO DIAN: CONECTADO</span>
                </div>
            </div>

            {/* Balances & Live Market Rates Strip */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 border-b-4 border-[#141414] pb-6">
                {Object.entries(walletCrypto).map(([key, val]) => (
                    <div key={key} className="bg-white/50 border-2 border-[#141414] p-4 flex flex-col justify-between">
                        <span className="text-xs font-mono uppercase text-gray-600 tracking-wider flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> {key} Balance
                        </span>
                        <div className="mt-2">
                            <div className="text-xl font-bold font-mono">
                                {val.toLocaleString()} {key}
                            </div>
                            <div className="text-xs text-gray-500 font-mono mt-0.5">
                                ≈ {formatCOP(Number(val) * (COP_RATES[key as keyof typeof COP_RATES] || 0))} COP
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Major Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* COLUMN 1: JIT Liquidator & ACH BaaS */}
                <div className="space-y-6 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-[#141414] pb-8 lg:pb-0 lg:pr-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#141414] text-[#E4E3E0] p-2">
                                <ArrowRightLeft className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-extrabold uppercase tracking-tight">Liquidación JIT a COP</h2>
                        </div>
                        <p className="text-xs text-gray-650 text-gray-700 leading-relaxed uppercase font-semibold">
                            Convierte activos tecnológicos líquidos de forma instantánea a cuentas bancarias BaaS nacionales sin almacenar saldos.
                        </p>

                        <div className="space-y-4">
                            {/* Asset Select */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-mono uppercase font-bold text-gray-600">Activo Digital</label>
                                <select 
                                    value={convertAsset}
                                    onChange={(e) => setConvertAsset(e.target.value as any)}
                                    className="bg-white border-2 border-[#141414] p-3 text-xs font-mono font-bold focus:outline-none"
                                    disabled={isConverting}
                                >
                                    {Object.keys(walletCrypto).map((name) => (
                                        <option key={name} value={name}>{name} (1 = {formatCOP(COP_RATES[name as keyof typeof COP_RATES])} COP)</option>
                                    ))}
                                </select>
                            </div>

                            {/* Amount input */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-mono uppercase font-bold text-gray-600">Monto a Enviar</label>
                                <div className="relative">
                                    <input 
                                        type="number" 
                                        value={convertAmount} 
                                        onChange={(e) => setConvertAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                                        className="w-full bg-white border-2 border-[#141414] p-3 text-xs font-mono font-bold focus:outline-none"
                                        disabled={isConverting}
                                        placeholder="0.00"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold">{convertAsset}</span>
                                </div>
                            </div>

                            {/* Live calculation banner */}
                            <div className="bg-white p-4 border-2 border-dashed border-[#141414] rounded-none">
                                <div className="text-[10px] font-mono uppercase text-gray-500">Monto Neto Estimado en COP</div>
                                <div className="text-xl font-black mt-1 font-mono">
                                    {formatCOP(convertAmount * COP_RATES[convertAsset])} COP
                                </div>
                                <div className="flex justify-between text-[9px] font-mono text-gray-400 mt-2">
                                    <span>TASA FIJADA: {formatCOP(COP_RATES[convertAsset])}</span>
                                    <span>COMISIÓN SPREAD: 0.00%</span>
                                </div>
                            </div>

                            {/* Initiate Button */}
                            <button
                                onClick={handleJITConversion}
                                disabled={isConverting || convertAmount <= 0 || convertAmount > walletCrypto[convertAsset]}
                                className="w-full py-4 bg-[#141414] text-[#E4E3E0] text-xs font-extrabold uppercase tracking-widest hover:bg-[#2d2d2d] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                            >
                                <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                                {isConverting ? 'Procesando Conversión JIT...' : 'Dispersar Liquidación JIT'}
                            </button>
                        </div>
                    </div>

                    {/* Progress Monitor Terminal */}
                    <div className="space-y-2 mt-6">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="font-bold text-gray-600 uppercase">Resonador de Enlace logs</span>
                            <span className="text-[#141414] opacity-60">Status: {isConverting ? 'Active' : 'Idle'}</span>
                        </div>
                        <div className="bg-slate-950 text-emerald-400 p-4 rounded-none font-mono text-[10px] h-40 overflow-y-auto space-y-1.5 border-2 border-[#141414]">
                            {conversionLogs.length === 0 && (
                                <div className="text-gray-500">Listo para ejecutar conversión JIT libre de persistencia (Mirror Privacy)...</div>
                            )}
                            {conversionLogs.map((log, idx) => (
                                <div key={idx} className="animate-in">{log}</div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* COLUMN 2: Artificial Vision QR & Store Buying */}
                <div className="space-y-6 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-[#141414] pb-8 lg:pb-0 lg:pr-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#141414] text-[#E4E3E0] p-2">
                                <QrCode className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-extrabold uppercase tracking-tight">Escáner QR Interoperable</h2>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed uppercase font-semibold">
                            Simula comprar en tiendas colombianas decodificando códigos estándar (Redeban, Bancolombia, Bold, Nequi). Enlaza directo con el DIAN.
                        </p>

                        {/* Interactive Store Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono uppercase font-bold text-gray-600">1. Seleccionar Tienda Colombiana de Prueba</label>
                            <div className="grid grid-cols-2 gap-2">
                                {COLOMBIAN_SHOPS.map((shop) => (
                                    <button
                                        key={shop.id}
                                        onClick={() => {
                                            setSelectedQR(shop);
                                            setScannedPayload(null);
                                        }}
                                        className={`p-3 text-left border-2 text-xs transition-all ${
                                            selectedQR.id === shop.id 
                                            ? 'bg-amber-400 border-[#141414] font-bold' 
                                            : 'bg-white/50 border-[#141414]/10 hover:border-[#141414] text-gray-600 hover:text-[#141414]'
                                        }`}
                                    >
                                        <div className="font-bold truncate">{shop.shopName}</div>
                                        <div className="text-[9px] font-mono opacity-85 mt-1">{formatCOP(shop.amountCOP)} • {shop.provider}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Camera Simulator */}
                        <div className="relative bg-slate-950 aspect-video rounded-none overflow-hidden flex flex-col items-center justify-center border-4 border-[#141414]">
                            
                            {/* Scanning Grid Background */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_49%,rgba(34,197,94,0.1)_50%,rgba(34,197,94,0.1)_51%,transparent_52%)] bg-[size:100%_40px] opacity-20" />
                            
                            {/* Scanner laser Animation */}
                            {isScanning && (
                                <div className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_15px_rgba(52,111,230,1)] z-10 animate-pulse" style={{
                                    animation: 'slideLaser 2s linear infinite'
                                }} />
                            )}

                            {/* Center Target Box */}
                            <div className="relative w-28 h-28 border-2 border-dashed border-emerald-400/60 flex items-center justify-center">
                                <QrCode className={`w-14 h-14 ${isScanning ? 'text-emerald-400 animate-pulse' : 'text-gray-500'}`} />
                                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-400" />
                                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-400" />
                                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-400" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-400" />
                            </div>

                            {/* Camera View Overlay Text */}
                            <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-[8px] font-mono text-emerald-400">
                                <span className="flex items-center gap-1">
                                    <Smartphone className="w-2.5 h-2.5" /> CAM_STREAM: ACTIVE
                                </span>
                                <span>REDEBAN INTEROP v4.2</span>
                            </div>

                            {/* Action overlay */}
                            <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center p-4 text-center z-20 transition-opacity" style={{
                                opacity: isScanning ? 1 : 0,
                                pointerEvents: isScanning ? 'auto' : 'none'
                            }}>
                                <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin mb-2" />
                                <div className="text-xs font-mono text-emerald-400 font-bold uppercase">Procesando Visión Artificial...</div>
                                <div className="text-[9px] font-mono text-gray-400 mt-1">Leyendo payload de transacción mercantil</div>
                            </div>
                        </div>

                        {/* Scan trigger */}
                        <button
                            onClick={handleQRScan}
                            disabled={isScanning}
                            className="w-full py-3 bg-[#141414] hover:bg-[#2d2d2d] text-[#E4E3E0] text-xs font-extrabold uppercase tracking-wide transition-all"
                        >
                            Ejecutar Escaneo de Visión Artificial
                        </button>
                    </div>

                    {/* Results panel & payment execution if scanner decrypted a payload */}
                    <div className="mt-4 bg-white p-4 border-2 border-[#141414]">
                        {scannedPayload ? (
                            <div className="space-y-3">
                                <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs uppercase font-mono">
                                    <CheckCircle2 className="w-4 h-4" /> QR DECODIFICADO EXCELENTE
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono border-b border-[#141414] pb-2">
                                    <div>
                                        <span className="text-gray-500 block uppercase">Establecimiento</span>
                                        <span className="font-bold">{scannedPayload.shopName}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 block uppercase">Ciudad</span>
                                        <span className="font-bold">{scannedPayload.city}</span>
                                    </div>
                                    <div className="mt-1">
                                        <span className="text-gray-500 block uppercase">NIT Tributario</span>
                                        <span className="font-bold">{scannedPayload.nit}</span>
                                    </div>
                                    <div className="mt-1">
                                        <span className="text-gray-500 block uppercase">Canal / Red</span>
                                        <span className="font-bold text-blue-600">{scannedPayload.provider} Link</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center bg-gray-100 p-2 border border-[#141414] font-mono text-xs">
                                    <span className="font-bold uppercase">Total Factura:</span>
                                    <span className="font-extrabold text-[#141414]">{formatCOP(scannedPayload.amountCOP)} COP</span>
                                </div>

                                {/* Fund selection */}
                                <div className="space-y-1">
                                    <label className="text-[8px] font-mono uppercase font-bold text-gray-500">Pagar con Activo Digital (JIT Swap):</label>
                                    <div className="grid grid-cols-3 gap-1">
                                        {Object.keys(walletCrypto).slice(0, 3).map((token) => {
                                            const amtNeeded = scannedPayload.amountCOP / COP_RATES[token as keyof typeof COP_RATES];
                                            const hasEnough = walletCrypto[token as keyof typeof COP_RATES] >= amtNeeded;
                                            return (
                                                <button
                                                    key={token}
                                                    disabled={!hasEnough}
                                                    onClick={() => setPaymentFundAsset(token as any)}
                                                    className={`p-1.5 text-[10px] font-mono uppercase border transition-all flex flex-col items-center ${
                                                        paymentFundAsset === token 
                                                        ? 'bg-[#141414] text-[#E4E3E0] font-bold border-[#141414]' 
                                                        : 'bg-white text-gray-600 border-gray-350 border-gray-300 hover:border-[#141414]'
                                                    }`}
                                                >
                                                    <span>{token}</span>
                                                    <span className="text-[8px] opacity-75">{amtNeeded.toFixed(token === 'BTC' ? 4 : 2)}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <button
                                    onClick={handlePayScannedQR}
                                    disabled={isProcessingQRAction}
                                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold uppercase text-xs tracking-wider flex items-center justify-center gap-1"
                                >
                                    <Check className="w-4 h-4" />
                                    {isProcessingQRAction ? 'Autorizando con Biometría...' : 'Confirmar Pago Mediante FaceID'}
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-6 text-gray-400 font-mono text-[10px] uppercase">
                                Selecciona una tienda y presiona escanear para decodificar los datos fiscales XML
                            </div>
                        )}
                    </div>
                </div>

                {/* COLUMN 3: Contactless Virtual Cards & System Audit */}
                <div className="space-y-6">
                    
                    {/* Visual Card Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#141414] text-[#E4E3E0] p-2">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-extrabold uppercase tracking-tight">Tarjetas Virtuales JIT</h2>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed uppercase font-semibold">
                            Emite de forma instantánea tarjetas debit contactless vinculadas a tus bovedas de activos descentralizados libres de custodia.
                        </p>

                        {/* Interactive Credit Card Mockup (Reversed & front) */}
                        <div 
                            className="relative w-full aspect-[1.586/1] rounded-none border-2 border-[#141414] cursor-pointer"
                            onClick={() => setIsFlipped(!isFlipped)}
                            title="Haz clic para voltear la tarjeta"
                        >
                            {/* Card Body Front */}
                            <div className={`absolute inset-0 p-6 flex flex-col justify-between transition-all duration-500 ${
                                cardTheme === 'matrix' 
                                ? 'bg-gradient-to-br from-[#1b2a26] to-[#0d1614] text-emerald-400' 
                                : cardTheme === 'obsidian'
                                ? 'bg-gradient-to-br from-[#1e1e1e] to-black text-[#E4E3E0]'
                                : 'bg-gradient-to-br from-[#caa758] to-[#513c12] text-amber-200'
                            }`}
                            style={{
                                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                backfaceVisibility: 'hidden',
                                transformStyle: 'preserve-3d'
                            }}>
                                <div className="flex justify-between items-start">
                                    <div className="flex flex-col">
                                        <span className="text-[8px] font-mono uppercase tracking-[0.2em] opacity-80">SOVEREIGN NETWORK</span>
                                        <span className="text-sm font-bold uppercase tracking-tight">LuminaX Sentinel</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 font-black text-sm uppercase">
                                        <Zap className="w-4 h-4 fill-current" /> OMNIPULSE
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <div className="text-[9px] font-mono uppercase opacity-75">Respaldo de Cobro JIT</div>
                                    <div className="text-lg font-bold font-mono tracking-widest mt-1">
                                        **** **** **** 7762
                                    </div>
                                    <div className="flex justify-between items-end mt-4">
                                        <div>
                                            <p className="text-[8px] font-mono uppercase opacity-60">Titular</p>
                                            <p className="text-xs font-bold font-mono uppercase">Jhoana Cabana</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[8px] font-mono uppercase opacity-60">Fondeo Backup</p>
                                            <p className="text-xs font-bold font-mono text-white tracking-widest">{backingAsset}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Body Back */}
                            <div className={`absolute inset-0 p-6 flex flex-col justify-between transition-all duration-500 ${
                                cardTheme === 'matrix' 
                                ? 'bg-gradient-to-br from-[#0d1614] to-[#121f1c] text-emerald-400' 
                                : cardTheme === 'obsidian'
                                ? 'bg-slate-900 border-2 border-dashed border-[#141414] text-white'
                                : 'bg-gradient-to-br from-[#513c12] to-[#3a2a0d] text-amber-100'
                            }`}
                            style={{
                                transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(-180deg)',
                                backfaceVisibility: 'hidden',
                                transformStyle: 'preserve-3d'
                            }}>
                                {/* Magnetic strip */}
                                <div className="bg-black/80 h-10 -mx-6 mt-2" />

                                <div className="flex items-center gap-4 mt-4">
                                    <div className="bg-white/10 px-3 py-1 text-xs font-mono font-bold tracking-widest flex-1 text-right">
                                        3221 1140 9012 7762
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[7px] font-mono opacity-50 uppercase">CVV2</span>
                                        <span className="font-mono text-sm font-black text-rose-450 text-rose-500">{showCVV ? "582" : "***"}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-end text-[8px] font-mono">
                                    <div>
                                        <p className="opacity-55">NIT ASOCIADO: 1042422227-1</p>
                                        <p className="opacity-55">EXPIRES: 12/31</p>
                                    </div>
                                    <div className="bg-[#141414]/90 text-white font-black text-[9px] px-2.5 py-1 uppercase rounded-none border border-emerald-500/20">
                                        MIRROR PRIVACY
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Card Settings */}
                        <div className="bg-white p-4 border-2 border-[#141414] space-y-3 text-xs font-mono">
                            <div className="flex justify-between items-center">
                                <span className="uppercase text-gray-500 font-bold">Estilo Visual:</span>
                                <div className="flex gap-1.5">
                                    {['matrix', 'obsidian', 'gold'].map((theme) => (
                                        <button 
                                            key={theme}
                                            onClick={() => setCardTheme(theme as any)}
                                            className={`px-2 py-1 uppercase text-[9px] border-2 font-black ${
                                                cardTheme === theme ? 'bg-[#141414] text-[#E4E3E0] border-[#141414]' : 'bg-white border-gray-300 text-gray-500'
                                            }`}
                                        >
                                            {theme}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-t border-[#141414]/10 pt-2">
                                <span className="uppercase text-gray-500 font-bold">Autenticación JIT Fondeo:</span>
                                <select 
                                    value={backingAsset}
                                    onChange={(e) => setBackingAsset(e.target.value as any)}
                                    className="bg-transparent font-bold border-none text-[#141414] cursor-pointer hover:underline focus:outline-none"
                                >
                                    {Object.keys(walletCrypto).map((name) => (
                                        <option key={name} value={name}>{name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex justify-between items-center border-t border-[#141414]/10 pt-2">
                                <span className="uppercase text-gray-500 font-bold">Límite COP Mensual:</span>
                                <input 
                                    type="range" 
                                    min="500000" 
                                    max="10000000" 
                                    step="500000"
                                    value={cardLimit}
                                    onChange={(e) => setCardLimit(parseInt(e.target.value))}
                                    className="w-24 accent-[#141414]"
                                />
                                <span className="font-bold">{formatCOP(cardLimit)}</span>
                            </div>

                            <div className="flex justify-between items-center border-t border-[#141414]/10 pt-2">
                                <button 
                                    className="text-[9px] uppercase hover:underline text-rose-600 font-bold"
                                    onClick={() => setCardLocked(!cardLocked)}
                                >
                                    {cardLocked ? '🔓 Desbloquear Tarjeta' : '🔒 Bloquear Tarjeta Virtual'}
                                </button>
                                <button 
                                    className="text-[9px] uppercase hover:underline text-blue-600 font-bold"
                                    onClick={() => setShowCVV(!showCVV)}
                                >
                                    {showCVV ? 'Ocultar CVV Código' : 'Revelar CVV Código'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Stress Testing & Audit Platform */}
                    <div className="bg-white p-5 border-2 border-[#141414] space-y-4 pt-5 mt-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                                <Activity className="w-5 h-5 text-red-600 fill-red-100" />
                                <h3 className="text-sm font-extrabold uppercase tracking-tight">Pruebas de Estrés</h3>
                            </div>
                            <span className="bg-red-500/10 border border-red-500/30 text-red-600 text-[8px] font-mono px-2 py-0.5 uppercase">
                                Real-Time Stress Auditor
                            </span>
                        </div>

                        <p className="text-[10px] text-gray-500 font-medium uppercase leading-relaxed">
                            Analiza la tolerancia del enrutador de pagos ante picos masivos de dispersión local vía APIs corporativas ACH.
                        </p>

                        {/* Benchmark Status indicators */}
                        <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#141414]/10 text-center">
                            <div>
                                <span className="text-[8px] font-mono text-gray-400 uppercase block">Performance TPS</span>
                                <span className="text-sm font-black font-mono text-emerald-600">{stressTPS.toLocaleString()} tps</span>
                            </div>
                            <div>
                                <span className="text-[8px] font-mono text-gray-400 uppercase block">Carga CPU Hilos</span>
                                <span className="text-sm font-black font-mono text-blue-600">{stressCpuLoad}%</span>
                            </div>
                            <div>
                                <span className="text-[8px] font-mono text-gray-400 uppercase block">Huella Memoria</span>
                                <span className="text-sm font-black font-mono text-purple-600">{stressMemFootprint} mb</span>
                            </div>
                        </div>

                        {/* Stress test progress slider */}
                        {isStressTesting && (
                            <div className="space-y-1">
                                <div className="flex justify-between text-[8px] font-mono text-gray-500">
                                    <span>AUDITANDO FLUJO ACH...</span>
                                    <span>{stressProgress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-1.5">
                                    <div className="bg-red-600 h-full transition-all duration-300" style={{ width: `${stressProgress}%` }} />
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleRunStressTest}
                            disabled={isStressTesting}
                            className={`w-full py-2.5 text-xs font-black uppercase tracking-wider transition-all border-2 border-[#141414] ${
                                isStressTesting 
                                ? 'bg-transparent text-gray-400 cursor-not-allowed' 
                                : 'bg-[#141414] text-[#E4E3E0] hover:bg-neutral-800'
                            }`}
                        >
                            {isStressTesting ? 'Simulando Transacciones masivas...' : 'Ejecutar Prueba de Capacidad'}
                        </button>

                        {/* Mini terminal */}
                        {stressLogs.length > 0 && (
                            <div className="bg-black text-[#E4E3E0] font-mono text-[9px] p-3 h-24 overflow-y-auto space-y-1 border border-[#141414]">
                                {stressLogs.map((log, i) => (
                                    <div key={i} className="text-[#E4E3E0] opacity-90 animate-in">{log}</div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* Sincronizados Edge Nodes and Privacy Logs */}
            <div className="mt-8 pt-6 border-t-4 border-[#141414] grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Mirror Sync Log */}
                <div className="bg-white p-5 border-2 border-[#141414] md:col-span-2 space-y-4">
                    <h3 className="text-sm font-extrabold uppercase tracking-tight flex items-center gap-1.5">
                        <Terminal className="w-4 h-4 text-emerald-600" />
                        Historial de Transacciones Mirror Privacy y ACH Abierto
                    </h3>
                    
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                        {txs.map((tx) => (
                            <div key={tx.id} className="p-3 bg-gray-50 border border-[#141414]/15 flex items-center justify-between text-xs font-mono">
                                <div className="flex items-center gap-3">
                                    <div className={`p-1.5 border border-[#141414]/20 ${tx.type === 'Fiat' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-800'}`}>
                                        <ArrowRightLeft className="w-3.5 h-3.5" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{tx.description}</p>
                                        <p className="text-[9px] text-gray-500 uppercase mt-0.5">{tx.date} • ID: {tx.id} • {tx.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-950">
                                        {tx.currency === 'COP' ? formatCOP(tx.amount) : `${tx.amount} ${tx.currency}`}
                                    </p>
                                    <span className="text-[8px] bg-emerald-100 text-emerald-800 border border-emerald-500/20 px-1 py-0.5 font-bold uppercase rounded">
                                        Soberano
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Edge Infrastructures & Resonance details */}
                <div className="bg-white p-5 border-2 border-[#141414] space-y-4">
                    <h3 className="text-sm font-extrabold uppercase tracking-tight flex items-center gap-1.5">
                        <Database className="w-4 h-4 text-blue-600" />
                        Nodos Distribuidos
                    </h3>
                    
                    <div className="space-y-3 text-xs font-mono">
                        {nodes.map(node => (
                            <div key={node.id} className="p-3 bg-gray-50 border border-[#141414]/15 rounded-none flex items-center justify-between">
                                <div>
                                    <p className="font-bold text-[#141414]">{node.location}</p>
                                    <div className="flex gap-2 text-[9px] text-gray-500 uppercase mt-1">
                                        <span>Latency: {node.latency}ms</span>
                                        <span>Resonance: {node.resonanceFilter}%</span>
                                    </div>
                                </div>
                                <span className={`text-[9px] font-black uppercase px-2 py-0.5 border ${
                                    node.status === 'Active' ? 'bg-emerald-105 bg-emerald-100 border-emerald-500 text-emerald-700' : 'bg-amber-100 border-amber-500 text-amber-700'
                                }`}>
                                    {node.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default LuminaBridgeDashboard;
