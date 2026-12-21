import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cpu, 
    Layers, 
    RefreshCw, 
    Activity, 
    AlertTriangle, 
    CheckCircle2, 
    XCircle, 
    CreditCard, 
    Globe, 
    Zap, 
    TrendingUp, 
    ShieldAlert, 
    Clock, 
    Database, 
    Server, 
    ArrowRight, 
    Terminal, 
    Sliders,
    Play
} from 'lucide-react';

interface PaymentPayload {
    id: string;
    client: string;
    country: string;
    method: 'PSE' | 'Nequi' | 'Daviplata' | 'CreditCard_Int' | 'CreditCard_Col';
    amount: number;
    currency: 'COP' | 'USD';
}

interface QueuedInvoice {
    id: string;
    paymentId: string;
    client: string;
    amount: number;
    currency: 'COP' | 'USD';
    gateway: 'Wompi' | 'PayU';
    attempts: number;
    status: 'enqueued' | 'processing' | 'dian_retrying' | 'completed' | 'failed';
    log: string[];
}

export const LuminaXOrchestratorGateway: React.FC = () => {
    // ----------------------------------------------------
    // INITIAL PAYMENTS PRESETS
    // ----------------------------------------------------
    const [clientName, setClientName] = useState<string>('Carbones del Cerrejón S.A.');
    const [country, setCountry] = useState<string>('CO');
    const [paymentMethod, setPaymentMethod] = useState<'PSE' | 'Nequi' | 'Daviplata' | 'CreditCard_Int' | 'CreditCard_Col'>('PSE');
    const [amount, setAmount] = useState<number>(3500000);
    const [currency, setCurrency] = useState<'COP' | 'USD'>('COP');

    // ----------------------------------------------------
    // METRICS STATE (PROMETHEUS/GRAFANA SIMULATION)
    // ----------------------------------------------------
    const [cpuLoad, setCpuLoad] = useState<number>(14);
    const [memLoad, setMemLoad] = useState<number>(42);
    const [queueDepth, setQueueDepth] = useState<number>(0);
    const [processedRate, setProcessedRate] = useState<number>(0);
    const [activeConnections, setActiveConnections] = useState<number>(12);
    const [rateLimitActive, setRateLimitActive] = useState<boolean>(false);
    const [totalSuccessInvoices, setTotalSuccessInvoices] = useState<number>(142);
    const [totalFailedInvoices, setTotalFailedInvoices] = useState<number>(2);

    // ----------------------------------------------------
    // QUEUE & WEBHOOK CONSOLE STATE
    // ----------------------------------------------------
    const [paymentLogs, setPaymentLogs] = useState<string[]>([
        '[SISTEMA] Ecosistema LuminaX inicializado exitosamente en puerto 3000.',
        '[GATEWAY] Escuchando webhooks híbridos de Wompi y PayU.',
        '[MONITOR] Servidor Prometheus escuchando en puerto 9090.'
    ]);
    const [queueList, setQueueList] = useState<QueuedInvoice[]>([]);
    const [isProcessingQueue, setIsProcessingQueue] = useState<boolean>(false);
    const [dianFailureRate, setDianFailureRate] = useState<number>(20); // Simulated DIAN transient error chance %

    // Refs for keeping state inside intervals
    const queueListRef = useRef<QueuedInvoice[]>([]);
    queueListRef.current = queueList;

    const dianFailureRateRef = useRef<number>(dianFailureRate);
    dianFailureRateRef.current = dianFailureRate;

    // ----------------------------------------------------
    // AUTO ADJUST CURRENCY BY PAYMENT METHOD
    // ----------------------------------------------------
    useEffect(() => {
        if (paymentMethod === 'CreditCard_Int') {
            setCurrency('USD');
            if (amount > 100000) {
                setAmount(450); // Set reasonable USD amount
            }
            if (country === 'CO') {
                setCountry('US');
            }
        } else {
            setCurrency('COP');
            if (amount < 10000) {
                setAmount(3500000); // Set reasonable COP amount
            }
            if (country !== 'CO') {
                setCountry('CO');
            }
        }
    }, [paymentMethod]);

    // ----------------------------------------------------
    // TELEMETRY SIMULATOR TICKER
    // ----------------------------------------------------
    useEffect(() => {
        const interval = setInterval(() => {
            const currentQueueSize = queueListRef.current.filter(q => q.status === 'enqueued' || q.status === 'processing' || q.status === 'dian_retrying').length;
            setQueueDepth(currentQueueSize);

            // Jitter metrics based on activity
            setCpuLoad(prev => {
                const base = currentQueueSize > 0 ? 35 : 12;
                const noise = Math.floor(Math.random() * 8) - 4;
                return Math.max(5, Math.min(98, base + noise));
            });

            setMemLoad(prev => {
                const base = currentQueueSize > 0 ? 55 : 41;
                const noise = Math.floor(Math.random() * 2) - 1;
                return Math.max(30, Math.min(90, base + noise));
            });

            setActiveConnections(prev => {
                const noise = Math.floor(Math.random() * 3) - 1;
                return Math.max(4, prev + noise);
            });
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    // ----------------------------------------------------
    // SUBMIT TRANSACTION & RUN HYBRID DECISION
    // ----------------------------------------------------
    const handleSimulatePayment = () => {
        const paymentId = `PAY-${Date.now().toString().slice(-4)}`;
        
        // 1. Core routing logic
        // Colombia local with low-cost digital wallets -> WOMPI
        // International or US dollar operations -> PayU
        const isLocalMethod = ['PSE', 'Nequi', 'Daviplata', 'CreditCard_Col'].includes(paymentMethod);
        const isCO = country === 'CO';
        const gatewayDecision: 'Wompi' | 'PayU' = (isLocalMethod && isCO) ? 'Wompi' : 'PayU';

        const gatewayReason = gatewayDecision === 'Wompi' 
            ? 'Método de pago local (Colombia/Pesos) detectado. Enrutado a WOMPI para reducir tasas de intermediación al 1.5% + PSE.' 
            : 'Transacción internacional o tarjeta extranjera detectada. Enrutado a PayU para conversión multi-moneda dinámica.';

        addLog(`[PASARELA] Nueva solicitud de pago: ${paymentId} de ${clientName} por ${amount.toLocaleString()} ${currency}.`);
        addLog(`[DECISIÓN HÍBRIDA] ${gatewayReason}`);

        // Add to live queue list
        const newInvoice: QueuedInvoice = {
            id: `INV-${Date.now().toString().slice(-4)}`,
            paymentId,
            client: clientName,
            amount,
            currency,
            gateway: gatewayDecision,
            attempts: 0,
            status: 'enqueued',
            log: [
                `[${new Date().toLocaleTimeString()}] Factura generada por pasarela híbrida ${gatewayDecision}.`,
                `[${new Date().toLocaleTimeString()}] Encolada en RabbitMQ 'facturas_dian_queue'. Estatus: PENDIENTE.`
            ]
        };

        setQueueList(prev => [...prev, newInvoice]);
        addLog(`[RABBITMQ] Mensaje encolado en 'facturas_dian_queue'. ID Factura: ${newInvoice.id}.`);
    };

    // ----------------------------------------------------
    // LAUNCH BATCH BURST (INDUCIR CARGA MÁXIMA)
    // ----------------------------------------------------
    const handleInduceBurst = () => {
        addLog(`[TEST DE RESILIENCIA] Induciendo ráfaga de 8 facturas concurrentes en la cola de RabbitMQ.`);
        const clients = [
            'Empresas Públicas de Medellín S.A.',
            'Cervecería Unión S.A.',
            'Nutresa Alimentos S.A.S.',
            'Bancolombia Internacional',
            'Sovereign Wealth Switzerland',
            'Anglogold Ashanti Colombia',
            'Almacenes Éxito S.A.',
            'Comfenalco Antioquia'
        ];

        const burstInvoices: QueuedInvoice[] = clients.map((client, idx) => {
            const isLocal = idx % 2 === 0;
            const gateway = isLocal ? 'Wompi' : 'PayU';
            return {
                id: `INV-BST-${100 + idx}`,
                paymentId: `PAY-BST-${100 + idx}`,
                client,
                amount: isLocal ? 1200000 + idx * 50000 : 350 + idx * 25,
                currency: isLocal ? 'COP' : 'USD',
                gateway,
                attempts: 0,
                status: 'enqueued',
                log: [
                    `[${new Date().toLocaleTimeString()}] Generado automáticamente por simulador de ráfaga.`,
                    `[${new Date().toLocaleTimeString()}] Encolada en RabbitMQ 'facturas_dian_queue'.`
                ]
            };
        });

        setQueueList(prev => [...prev, ...burstInvoices]);
    };

    // ----------------------------------------------------
    // PROCESS QUEUE WORKER SIMULATOR
    // ----------------------------------------------------
    const processNextQueueItem = async () => {
        if (isProcessingQueue) return;

        // Find first item that is enqueued or needs retrying
        const itemToProcess = queueListRef.current.find(q => q.status === 'enqueued' || q.status === 'dian_retrying');
        if (!itemToProcess) return;

        setIsProcessingQueue(true);

        // Update status of the invoice to processing
        setQueueList(prev => prev.map(inv => {
            if (inv.id === itemToProcess.id) {
                return {
                    ...inv,
                    status: 'processing',
                    log: [...inv.log, `[${new Date().toLocaleTimeString()}] Worker consumió de la cola. Procesando validación UBL 2.1 y firma GSE.`]
                };
            }
            return inv;
        }));

        addLog(`[WORKER] Iniciando procesamiento de Factura ${itemToProcess.id} encola.`);
        
        // Rate limiter throttle to protect SIIGO/DIAN from 429 Errors
        // Wait 1500ms to mimic controlled rate consumption
        setRateLimitActive(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setRateLimitActive(false);

        // Check if transient failure happens (simulated rate exceed/timeout from DIAN API)
        const rollDice = Math.random() * 100;
        const isDianOverloaded = rollDice < dianFailureRateRef.current;

        if (isDianOverloaded) {
            // Simulated Transient failure! Trigger Exponential Backoff Retry Policy
            const nextAttempt = itemToProcess.attempts + 1;
            const maxAttempts = 3;

            if (nextAttempt >= maxAttempts) {
                // Hard Fail
                setQueueList(prev => prev.map(inv => {
                    if (inv.id === itemToProcess.id) {
                        return {
                            ...inv,
                            status: 'failed',
                            attempts: nextAttempt,
                            log: [
                                ...inv.log,
                                `[${new Date().toLocaleTimeString()}] ❌ ERROR 429 DIAN: Cuota de peticiones excedida.`,
                                `[${new Date().toLocaleTimeString()}] ❌ Límite de reintentos alcanzado (${maxAttempts}/${maxAttempts}). Factura marcada como FALLIDA.`
                            ]
                        };
                    }
                    return inv;
                }));
                setTotalFailedInvoices(prev => prev + 1);
                addLog(`[ERROR SOBERANO] Factura ${itemToProcess.id} falló de forma persistente tras ${maxAttempts} intentos. Escalar a soporte técnico.`);
            } else {
                // Resilient Retry Scheduling with Backoff
                const backoffTimeMs = nextAttempt * 3000; // 3s, 6s backoff
                setQueueList(prev => prev.map(inv => {
                    if (inv.id === itemToProcess.id) {
                        return {
                            ...inv,
                            status: 'dian_retrying',
                            attempts: nextAttempt,
                            log: [
                                ...inv.log,
                                `[${new Date().toLocaleTimeString()}] ⚠️ ADVERTENCIA DIAN: Excedió tasa de transmisión estándar (Simulación Quota Limit).`,
                                `[${new Date().toLocaleTimeString()}] Resiliencia LuminaX: Programando reintento #${nextAttempt + 1} con Backoff de ${backoffTimeMs / 1000}s.`
                            ]
                        };
                    }
                    return inv;
                }));
                addLog(`[RESILIENCIA] Factura ${itemToProcess.id} rebotó. Tasa de reintentos activada (#${nextAttempt}). Programando en ${backoffTimeMs / 1000}s.`);
            }
        } else {
            // Success Transmission!
            const cufeHex = Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
            setQueueList(prev => prev.map(inv => {
                if (inv.id === itemToProcess.id) {
                    return {
                        ...inv,
                        status: 'completed',
                        log: [
                            ...inv.log,
                            `[${new Date().toLocaleTimeString()}] Estructura XML de factura compilada de forma impecable.`,
                            `[${new Date().toLocaleTimeString()}] Firma Digital de Jhoana Paola Cabana (GSE) estampada criptográficamente.`,
                            `[${new Date().toLocaleTimeString()}] Transmitido exitosamente a la DIAN.`,
                            `[${new Date().toLocaleTimeString()}] ✔️ Aprobado DIAN. CUFE: ${cufeHex.substring(0, 32)}...`
                        ]
                    };
                }
                return inv;
            }));
            setTotalSuccessInvoices(prev => prev + 1);
            setProcessedRate(prev => prev + 1);
            addLog(`[DIAN SUCCESS] Factura ${itemToProcess.id} validada y autorizada por la DIAN con CUFE.`);
        }

        setIsProcessingQueue(false);
    };

    // Keep running queue consumer loop when items are available
    useEffect(() => {
        const queueLoop = setInterval(() => {
            processNextQueueItem();
        }, 1000);

        return () => clearInterval(queueLoop);
    }, [isProcessingQueue]);

    // ----------------------------------------------------
    // CONSOLE LOGGER UTILITY
    // ----------------------------------------------------
    const addLog = (msg: string) => {
        setPaymentLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`].slice(-40)); // Keep last 40 logs
    };

    const handleClearLogs = () => {
        setPaymentLogs([`[SISTEMA] Logs de auditoría reiniciados.`]);
    };

    return (
        <div id="luminax-orchestrator-gateway" className="space-y-8 text-left">
            {/* INTRO TITLE BANNER */}
            <div className="bg-gradient-to-r from-indigo-950/40 via-slate-950 to-emerald-950/20 border border-white/5 rounded-3xl p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                    <Layers className="w-48 h-48 text-indigo-500" />
                </div>
                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">
                    Centro de Carga y Resiliencia • Matriz Luminax
                </span>
                <h2 className="text-2xl font-light text-white mb-2 leading-tight">
                    Pasarela Híbrida Inteligente & <span className="font-bold text-emerald-400">Control de Telemetría</span>
                </h2>
                <p className="text-slate-400 text-xs max-w-3xl leading-relaxed">
                    Visualiza y simula cómo el ecosistema <strong>LuminaOfSol</strong> enruta dinámicamente pagos locales (Wompi) e internacionales (PayU), gestiona la cola de facturación electrónica DIAN a través de RabbitMQ y previene cuotas saturadas (Rate Exceeded 429) mediante limitadores de tasa y políticas auto-recuperables con backoff exponencial.
                </p>
            </div>

            {/* LIVE PROMETHEUS / GRAFANA STYLE MONITORING DASHBOARD */}
            <div className="bg-slate-950 border border-white/5 rounded-[2rem] p-6 relative">
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                        <span className="text-white text-xs font-black uppercase tracking-widest font-mono">
                            LuminaX Telemetry Node • Live Prometheus & Grafana Metrics
                        </span>
                    </div>
                    <span className="text-slate-500 text-[10px] font-mono uppercase">Refresh: 1.5s</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* CPU LOAD GAUGE */}
                    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">CPU Core Saturation</span>
                            <Cpu className={`w-4 h-4 ${cpuLoad > 70 ? 'text-rose-500 animate-pulse' : 'text-indigo-400'}`} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-black font-mono text-white">{cpuLoad}%</span>
                                <span className="text-[9px] text-slate-500 font-mono">Max: 100%</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full transition-all duration-1000 ${
                                        cpuLoad > 75 ? 'bg-rose-500' : cpuLoad > 45 ? 'bg-amber-400' : 'bg-indigo-500'
                                    }`}
                                    style={{ width: `${cpuLoad}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* MEMORY USAGE */}
                    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Node Heap Memory</span>
                            <Server className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-black font-mono text-white">{memLoad}%</span>
                                <span className="text-[9px] text-slate-500 font-mono">Allocated: 512MB</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-emerald-500 transition-all duration-1000"
                                    style={{ width: `${memLoad}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* RABBITMQ QUEUE DEPTH */}
                    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">RabbitMQ Queue Depth</span>
                            <Layers className={`w-4 h-4 ${queueDepth > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-black font-mono text-white">{queueDepth}</span>
                                <span className="text-[9px] text-slate-400 font-mono">facturas_dian_queue</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-amber-500 transition-all duration-300"
                                    style={{ width: `${Math.min(100, queueDepth * 10)}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* DIAN TRANSMISSION SUCCESS RATE */}
                    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Transmission SLA</span>
                            <Activity className="w-4 h-4 text-sky-400" />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-500">Aprobados DIAN:</span>
                                <span className="text-emerald-400 font-mono font-bold">#{totalSuccessInvoices}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-500">Fallos Totales:</span>
                                <span className="text-rose-500 font-mono font-bold">#{totalFailedInvoices}</span>
                            </div>
                            <div className="border-t border-white/5 mt-1 pt-1 flex justify-between text-xs">
                                <span className="text-slate-400">Disponibilidad:</span>
                                <span className="text-white font-mono font-bold">
                                    {((totalSuccessInvoices / (totalSuccessInvoices + totalFailedInvoices || 1)) * 100).toFixed(2)}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RATE LIMITING ACTIVE BANNER ALERT */}
                <AnimatePresence>
                    {rateLimitActive && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-between gap-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg animate-pulse">
                                    <Clock className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="text-white text-xs font-black uppercase tracking-wider m-0">Consumo de Tasa Controlado Activado (Rate Limiter Safe)</h4>
                                    <p className="text-slate-400 text-[10px] m-0">El limitador de Express frena el worker a máximo 1 petición por 1.5 segundos para respetar los rate limits de SIIGO/DIAN.</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-amber-500 text-black text-[9px] font-black uppercase tracking-wider rounded-md animate-pulse">
                                THROTTLED ACTIVE
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* TWO COLUMNS: PAYMENT FORM + QUEUE MONITOR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* COLUMN 1: INTERACTIVE HYBRID GATEWAY SIMULATOR */}
                <div className="lg:col-span-5 bg-slate-950 border border-white/5 rounded-[2rem] p-6 relative flex flex-col justify-between">
                    <div>
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">
                            Simulador de Cobro Inteligente
                        </span>
                        <h3 className="text-white text-base font-black uppercase mb-2">Simular Transacción de Cliente</h3>
                        <p className="text-slate-400 text-[11px] leading-relaxed mb-6">
                            Lanza un pago para observar cómo el algoritmo híbrido decide el enrutamiento más económico y resiliente hacia <strong>Wompi</strong> o <strong>PayU</strong>.
                        </p>

                        <div className="space-y-4">
                            {/* Client input */}
                            <div>
                                <label className="block text-[9px] text-slate-500 uppercase font-black mb-1.5 font-mono">Razón Social del Cliente</label>
                                <input 
                                    type="text"
                                    value={clientName}
                                    onChange={(e) => setClientName(e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                                    placeholder="Ej. Carbones del Cerrejón S.A."
                                />
                            </div>

                            {/* Medios de pago / payment method */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[9px] text-slate-500 uppercase font-black mb-1.5 font-mono">Medio de Pago</label>
                                    <select 
                                        value={paymentMethod}
                                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/50 cursor-pointer font-semibold"
                                    >
                                        <option value="PSE">PSE Colombia (Débito Local)</option>
                                        <option value="Nequi">Nequi (Billetera Digital)</option>
                                        <option value="Daviplata">Daviplata (Billetera Digital)</option>
                                        <option value="CreditCard_Col">Tarjeta de Crédito Local (COP)</option>
                                        <option value="CreditCard_Int">Tarjeta Internacional (USD)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[9px] text-slate-500 uppercase font-black mb-1.5 font-mono">País de Facturación</label>
                                    <select 
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                        disabled={paymentMethod === 'CreditCard_Int'}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/50 cursor-pointer disabled:opacity-50 font-semibold"
                                    >
                                        <option value="CO">Colombia (CO)</option>
                                        <option value="US">Estados Unidos (US)</option>
                                        <option value="ES">España (ES)</option>
                                        <option value="CH">Suiza (CH)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Amount input */}
                            <div>
                                <label className="block text-[9px] text-slate-500 uppercase font-black mb-1.5 font-mono">Valor Transacción</label>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-2.5 text-xs text-slate-500 font-mono font-bold">{currency === 'COP' ? '$' : 'USD $'}</span>
                                    <input 
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl pl-14 pr-3.5 py-2.5 text-xs font-mono font-bold text-white focus:outline-none focus:border-indigo-500/50"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/5 space-y-3">
                        <button 
                            onClick={handleSimulatePayment}
                            className="w-full py-3 bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-black uppercase text-[10px] tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                        >
                            <CreditCard className="w-3.5 h-3.5" />
                            Procesar Pago & Encolar Factura
                        </button>

                        <button 
                            onClick={handleInduceBurst}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase text-[10px] tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
                        >
                            <Zap className="w-3.5 h-3.5 animate-pulse" />
                            Inducir Ráfaga de Alta Carga
                        </button>
                    </div>
                </div>

                {/* COLUMN 2: RABBITMQ LIVE QUEUE & COMPLIANCE PIPELINE */}
                <div className="lg:col-span-7 bg-slate-950 border border-white/5 rounded-[2rem] p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                            <div className="flex items-center gap-2">
                                <Database className="w-4 h-4 text-amber-500" />
                                <span className="text-white text-xs font-black uppercase tracking-wider font-mono">RabbitMQ Live Queue Monitor</span>
                            </div>
                            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[8px] font-bold px-2 py-0.5 rounded-full font-mono">
                                queue: facturas_dian_queue
                            </span>
                        </div>

                        {/* LIVE QUEUE SLIDER BAR */}
                        <div className="mb-6">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono mb-2">Representación Visual de la Cola de Mensajes:</p>
                            <div className="bg-slate-900 border border-white/5 rounded-xl p-3.5 min-h-[75px] flex items-center gap-3 overflow-x-auto custom-scrollbar whitespace-nowrap">
                                <AnimatePresence>
                                    {queueList.filter(q => q.status === 'enqueued' || q.status === 'processing' || q.status === 'dian_retrying').length === 0 ? (
                                        <div className="text-center w-full text-slate-600 text-[10px] font-mono py-2 italic">
                                            RabbitMQ vacío. Sin facturas pendientes de transmisión.
                                        </div>
                                    ) : (
                                        queueList.filter(q => q.status === 'enqueued' || q.status === 'processing' || q.status === 'dian_retrying').map((inv, idx) => (
                                            <motion.div
                                                key={inv.id}
                                                initial={{ scale: 0.8, opacity: 0, x: 50 }}
                                                animate={{ scale: 1, opacity: 1, x: 0 }}
                                                exit={{ scale: 0.8, opacity: 0, x: -50 }}
                                                className={`p-2.5 rounded-lg border text-left flex flex-col justify-between min-w-[130px] select-none ${
                                                    inv.status === 'processing' 
                                                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400 animate-pulse'
                                                        : inv.status === 'dian_retrying'
                                                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 animate-pulse'
                                                            : 'bg-slate-950 border-white/5 text-slate-300'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[9px] font-black font-mono">{inv.id}</span>
                                                    <span className={`text-[7px] font-bold font-mono uppercase px-1 rounded ${
                                                        inv.status === 'processing' 
                                                            ? 'bg-indigo-500/20' 
                                                            : inv.status === 'dian_retrying'
                                                                ? 'bg-amber-500/20'
                                                                : 'bg-white/10'
                                                    }`}>{inv.status}</span>
                                                </div>
                                                <p className="text-[8px] font-bold text-slate-400 truncate max-w-[100px] m-0">{inv.client}</p>
                                                <span className="text-[8px] font-bold text-emerald-400 font-mono mt-1 block">
                                                    {inv.amount.toLocaleString()} {inv.currency}
                                                </span>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* HISTORIC TRANSMISSION LOG TABLE */}
                        <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono mb-2">Historial de Transmisión del Pipeline:</p>
                            <div className="bg-slate-900 border border-white/5 rounded-xl max-h-[220px] overflow-y-auto custom-scrollbar">
                                <table className="w-full text-left text-[10px] font-mono border-collapse">
                                    <thead>
                                        <tr className="bg-slate-950 text-slate-500 border-b border-white/5 font-black uppercase tracking-wider">
                                            <th className="p-3">Factura</th>
                                            <th className="p-3">Gateway</th>
                                            <th className="p-3">Cliente</th>
                                            <th className="p-3">Importe</th>
                                            <th className="p-3">Intentos</th>
                                            <th className="p-3 text-right">Estatus</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {queueList.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="p-4 text-center text-slate-650 italic">Sin datos de transmisión histórica en esta sesión.</td>
                                            </tr>
                                        ) : (
                                            [...queueList].reverse().map(inv => (
                                                <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                                                    <td className="p-3 font-bold text-white">{inv.id}</td>
                                                    <td className="p-3">
                                                        <span className={`px-1.5 py-0.5 text-[8px] font-black rounded ${
                                                            inv.gateway === 'Wompi' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                                                        }`}>{inv.gateway}</span>
                                                    </td>
                                                    <td className="p-3 text-slate-300 font-sans font-medium truncate max-w-[140px]">{inv.client}</td>
                                                    <td className="p-3 text-emerald-400 font-bold">{inv.amount.toLocaleString()} {inv.currency}</td>
                                                    <td className="p-3 text-slate-400">{inv.attempts} / 3</td>
                                                    <td className="p-3 text-right">
                                                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                                                            inv.status === 'completed' 
                                                                ? 'bg-emerald-500/10 text-emerald-400'
                                                                : inv.status === 'failed'
                                                                    ? 'bg-rose-500/10 text-rose-400 font-black'
                                                                    : inv.status === 'dian_retrying'
                                                                        ? 'bg-amber-500/10 text-amber-400'
                                                                        : 'bg-indigo-500/10 text-indigo-400 animate-pulse'
                                                        }`}>{inv.status}</span>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* INTERACTIVE CONTROLS FOR TRANSIENT FAILURE (SLIDER) */}
                    <div className="mt-6 p-4 bg-slate-900 border border-white/5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                            <Sliders className="w-4 h-4 text-slate-400" />
                            <div>
                                <span className="text-white text-xs font-black uppercase tracking-wider block font-mono">Tasa de Error DIAN (Simulada)</span>
                                <p className="text-slate-500 text-[9px] m-0">Afecta la posibilidad de rebotar la transmisión para probar reintentos de Backoff</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
                            <span className="text-[10px] text-slate-400 font-mono font-bold">{dianFailureRate}%</span>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={dianFailureRate}
                                onChange={(e) => setDianFailureRate(parseInt(e.target.value))}
                                className="w-[120px] h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                            <span className="text-[8px] text-indigo-400 font-black uppercase tracking-wider border border-indigo-500/30 px-1.5 py-0.5 rounded">
                                {dianFailureRate > 50 ? 'ALTA SOBRECARGA' : 'ESTABLE'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* LIVE CONSOLE LOGS FOR FULL TRACEABILITY */}
            <div className="bg-[#020617] border border-white/5 rounded-[2rem] p-6 relative">
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                    <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-emerald-400" />
                        <span className="text-white text-xs font-black uppercase tracking-widest font-mono">
                            Audit Trace Log Console (Capa de Microservicios)
                        </span>
                    </div>
                    <button 
                        onClick={handleClearLogs}
                        className="px-3 py-1 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg text-[9px] uppercase font-mono font-black transition-all"
                    >
                        Limpiar Consola
                    </button>
                </div>
                
                <div className="bg-black/80 font-mono text-[9px] md:text-[10px] text-emerald-500 p-5 rounded-2xl max-h-[220px] overflow-y-auto custom-scrollbar space-y-1.5 text-left border border-emerald-500/10">
                    {paymentLogs.map((log, index) => (
                        <div key={index} className="leading-relaxed hover:bg-white/5 py-0.5 px-1.5 rounded transition-all">
                            {log}
                        </div>
                    ))}
                </div>
            </div>

            {/* ARCHITECTURAL EDUCATION CARD */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/30 border border-white/5 p-6 rounded-3xl">
                <div>
                    <h4 className="text-white text-xs font-black uppercase tracking-widest flex items-center gap-1.5 mb-2 text-indigo-400">
                        <ShieldAlert className="w-4 h-4" />
                        ¿Cómo esta arquitectura previene el "Rate Exceeded"?
                    </h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                        Cuando miles de usuarios intentan pagar a la vez, tu servidor Express puede saturarse intentando generar XMLs y haciendo llamadas API de firma digital a la DIAN. Nuestra solución separa el <strong>cobro inmediato</strong> de la <strong>transmisión fiscal</strong> usando RabbitMQ. 
                        El webhook de pago (Wompi o PayU) simplemente responde de forma asíncrona un "OK 200" rápido y mete la tarea a la cola, permitiendo que tu backend procese las facturas a un ritmo saludable (Rate Limiting de Express) sin colapsar.
                    </p>
                </div>
                <div>
                    <h4 className="text-white text-xs font-black uppercase tracking-widest flex items-center gap-1.5 mb-2 text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                        Políticas de Recuperación Automática (Backoff)
                    </h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                        Si los servidores de la DIAN están caídos o lentos, la llamada API fallará. En lugar de descartar la factura o devolver un error al comprador final, la política de resiliencia LuminaX retiene el mensaje en cola y programa un reintento utilizando <strong>Backoff Exponencial</strong> (retardos incrementales de 3s, 6s, 12s...). De esta manera, el sistema reintenta la transmisión de forma autónoma una vez se normaliza el servicio.
                    </p>
                </div>
            </div>
        </div>
    );
};
