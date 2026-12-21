import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LuminaSovereigntyReportView from './LuminaSovereigntyReportView';
import { 
    Lock, 
    Unlock, 
    Database, 
    ShieldCheck, 
    Scale, 
    Coins, 
    Cpu, 
    Terminal, 
    FileText, 
    RefreshCw, 
    AlertTriangle, 
    TrendingUp, 
    UserCheck,
    CheckCircle2,
    Eye,
    Globe,
    Zap,
    Share2,
    Award
} from 'lucide-react';

const LuminaOfSolMineralLedgerDashboard: React.FC = () => {
    // Contract base parameters
    const contractId = 'LMX-TXT-865209';
    const emissionDate = '06/09/2026';
    const originNode = 'Red WireGuard Encapsulada 192.41.42.221';
    
    // Interactive state
    const [toneladas, setToneladas] = useState<number>(0);
    const [purity, setPurity] = useState<number>(85); // 85% pureza
    const pricePerTon = 12070; // $12,070 USD por Tonelada
    const royaltyRate = 0.18; // 18% Tasa de regalía
    const activeMarginRate = 0.65; // 65% Margen proyectado de operación activa
    
    // Dynamic calculations
    const grossValMultiplier = (purity / 85); // Normalizar pureza base contratada
    const estimacionBruta = toneladas * pricePerTon * grossValMultiplier;
    const regaliaPasivaProyectada = estimacionBruta * royaltyRate;
    const margenOperativoEstimado = estimacionBruta * activeMarginRate;
    
    // Audit WebRTC Simulation State
    const [auditState, setAuditState] = useState<'IDLE' | 'CONNECTING' | 'STREAMING' | 'VERIFIED'>('IDLE');
    const [auditLogs, setAuditLogs] = useState<string[]>([]);
    const [auditProgress, setAuditProgress] = useState<number>(0);
    
    // Tab controls
    const [activeSection, setActiveSection] = useState<'agreement' | 'calculator' | 'audit' | 'sovereignty_report'>('agreement');
    
    // Signatures Passkey
    const [operatorSigned, setOperatorSigned] = useState<boolean>(true);
    const [partnerSigned, setPartnerSigned] = useState<boolean>(true);

    // Simulated WebRTC Audit Logs stream
    const handleRunP2PAudit = () => {
        if (auditState !== 'IDLE') return;
        setAuditState('CONNECTING');
        setAuditProgress(0);
        setAuditLogs([
            'Iniciando protocolo de auditoría remota directa p2p...',
            `Intentando negociar canal de datos WebRTC con el nodo: ${originNode}`,
            'Estableciendo túnel encapsulado seguro WireGuard en puerto 51820...'
        ]);

        setTimeout(() => {
            setAuditState('STREAMING');
            setAuditLogs(prev => [
                ...prev,
                'Conectado de forma segura al SQLite SQLCipher descentralizado local',
                'ZKP Challenge: passkey autorizada y firmada localmente',
                'Comenzando extracción efímera de libros de contabilidad de boca-mina en memoria RAM volátil...'
            ]);
            
            let logSteps = [
                'Verificando registros de pesaje de báscula en boca-mina...',
                `Comparando tonelaje físico registrado vs tonelaje declarado (${toneladas} Ton)`,
                'Validando que la tasa de regalía se mantenga inalterable en el 18.00%...',
                'Calculando retenciones proyectadas según valor global regulado ($12,070 USD/Ton)...',
                'Saneando historial temporal: Triturando logs periféricos en el nodo del socio...',
                'Auditoría completada de forma inmutable sin fugas a bases de datos de terceros en la nube.'
            ];

            let stepIdx = 0;
            const logInterval = setInterval(() => {
                if (stepIdx < logSteps.length) {
                    const progressVal = Math.floor(((stepIdx + 1) / logSteps.length) * 100);
                    setAuditProgress(progressVal);
                    setAuditLogs(prev => [...prev, `[AUDIT-LOG] ${logSteps[stepIdx]}`]);
                    stepIdx++;
                } else {
                    clearInterval(logInterval);
                    setAuditState('VERIFIED');
                    setAuditProgress(100);
                    setAuditLogs(prev => [
                        ...prev,
                        '✔ VERIFICACIÓN COMPLETA - JUSTICIA CONTRACTUAL ASEGURADA (100% Coincidencia)'
                    ]);
                }
            }, 800);
        }, 1500);
    };

    const resetAudit = () => {
        setAuditState('IDLE');
        setAuditLogs([]);
        setAuditProgress(0);
    };

    return (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-[40px] p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden" id="sovereign-mineral-ledger-dashboard">
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none -ml-32 -mb-32" />

            {/* Header branding */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-white/5 pb-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                        <Scale className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Fideicomiso de Regalías & Explotación</h2>
                            <span className="text-[8px] px-2 py-0.5 bg-emerald-550/20 text-emerald-300 rounded border border-emerald-500/30 font-extrabold uppercase font-mono">
                                LMX-TXT-865209
                            </span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                            Acuerdo Soberano de Recursos Mineros • Gestión Efímera & Auditoría Descentralizada P2P
                        </p>
                    </div>
                </div>

                {/* Sub-navigation Tabs */}
                <div className="flex flex-wrap gap-1.5 bg-black/60 border border-white/5 p-1 rounded-2xl self-start xl:self-center">
                    {[
                        { id: 'agreement', label: 'Ver Acuerdo', icon: FileText },
                        { id: 'calculator', label: 'Simulador', icon: Coins },
                        { id: 'audit', label: 'Auditoría P2P', icon: ShieldCheck },
                        { id: 'sovereignty_report', label: 'Reporte de Soberanía', icon: Award }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveSection(tab.id as any)}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                activeSection === tab.id
                                ? 'bg-emerald-500 text-slate-950 font-black shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <tab.icon className="w-3.5 h-3.5" />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Interactive container */}
            <AnimatePresence mode="wait">
                {activeSection === 'agreement' && (
                    <motion.div
                        key="agreement-panel"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* Legal document wrapper */}
                        <div className="bg-black/40 border border-white/5 rounded-3xl p-6 md:p-8 font-sans relative overflow-hidden">
                            <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-25">
                                <Globe className="w-3 h-3 text-slate-400 animate-pulse" />
                                <span className="font-mono text-[7px] text-white">RED WIREGUARD 192.41.42.221</span>
                            </div>
                            
                            <div className="text-center max-w-2xl mx-auto mb-8 border-b border-white/10 pb-6 text-slate-300">
                                <h3 className="text-sm font-black text-white tracking-widest uppercase mb-1 font-mono">
                                    ACUERDO SOBERANO DE EXPLOTACIÓN MINERAL Y FIDEICOMISO DE REGALÍAS
                                </h3>
                                <p className="text-[10px] text-slate-500 uppercase font-mono font-bold">
                                    Documento ID: {contractId} • Fecha de Emisión: 6/9/2026
                                </p>
                            </div>

                            {/* Contract sections */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] text-slate-300 leading-relaxed max-h-[350px] overflow-y-auto pr-2 custom-scrollbar border-b border-white/5 pb-6">
                                <div className="space-y-4">
                                    <div>
                                        <span className="font-black text-emerald-400 font-mono tracking-widest uppercase block mb-1">PARTES INTERVENIENTES:</span>
                                        <p className="font-medium text-white">1. Concedente de Tecnología y Custodio de Red:</p>
                                        <p className="text-slate-400 ml-3 italic">Operador Soberano LuminaX (Firmante: jhoanacabana16@gmail.com)</p>
                                        <br />
                                        <p className="font-medium text-white">2. Socio Adquiriente de Explotación:</p>
                                        <p className="text-slate-400 ml-3 italic">ORGANIZACIÓN SOCIETARIA DE EXPLOTACIÓN</p>
                                    </div>

                                    <div>
                                        <span className="font-black text-emerald-400 font-mono tracking-widest uppercase block mb-1">PRÁCTICA I: OBJETO DEL CONTRATO</span>
                                        <p>
                                            Las partes establecen un flete técnico y financiero de explotación e infraestructura para el yacimiento clasificado como:
                                        </p>
                                        <ul className="list-disc pl-5 mt-1 text-slate-400 space-y-0.5">
                                            <li>Recurso: <strong className="text-slate-200">Litio Grado Batería (Li2CO3)</strong></li>
                                            <li>Volumen Estimado: <strong className="text-slate-200">{toneladas} Toneladas</strong></li>
                                            <li>Pureza Declarada del Mineral: <strong className="text-slate-200">{purity}%</strong></li>
                                            <li>Valorización Justa de Referencia Global: <strong className="text-slate-200">${pricePerTon.toLocaleString()} USD por Tonelada</strong></li>
                                            <li>Estimación Activa Bruta: <strong className="text-emerald-400">${estimacionBruta.toLocaleString()} USD</strong></li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <span className="font-black text-emerald-400 font-mono tracking-widest uppercase block mb-1">PRÁCTICA II: SISTEMA METODOLÓGICO Y BALANCE ROYALTY</span>
                                        <p>
                                            El Socio Adquiriente operará la zona y reservará una <strong className="text-white">Regalía Pasiva Inalterable del 18%</strong> calculada mensualmente sobre el valor comercial bruto de boca-mina del material extraído.
                                        </p>
                                        <ul className="list-disc pl-5 mt-1 text-slate-400 space-y-0.5">
                                            <li>Margen Estimado para Operación Activa: <strong className="text-slate-200">{activeMarginRate * 100}%</strong></li>
                                            <li>Tasa de Retorno Proyectada para Regalías Pasivas: <strong className="text-emerald-400">${regaliaPasivaProyectada.toLocaleString()} USD netos</strong></li>
                                        </ul>
                                    </div>

                                    <div>
                                        <span className="font-black text-amber-500 font-mono tracking-widest uppercase block mb-1">PRÁCTICA III: POLÍTICA HABEAS DATA & PRIVACIDAD DEL YO</span>
                                        <p className="italic text-slate-400">
                                            ✓ REQUISITO DE EFIMERALIDAD EXTREMA: Queda terminantemente prohibida la transmisión de telemetría de uso periférico, video, pantallas de control o coordenadas geográficas a bases de datos en la nube centralizada de terceros. Todo análisis y procesamiento del flujo de datos se ejecutará de forma efímera en la memoria RAM volátil del operador, autodestruyéndose periódicamente al apagar el nodo.
                                        </p>
                                    </div>

                                    <div>
                                        <span className="font-black text-emerald-400 font-mono tracking-widest uppercase block mb-1">PRÁCTICA IV: AUDITORÍA DE NODO CON FINES DE JUSTICIA CONTRACTUAL</span>
                                        <p className="italic text-slate-400">
                                            ✓ AUDITORÍA P2P DIRECTA: El Concedente se reserva el derecho de auditar remotamente mediante canales directos WebRTC seguros los libros de contabilidad criptográficos almacenados en el SQLite SQLCipher local del Socio, garantizando que el pago de regalías refleje el tonelaje de explotación verídico.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Section V & Signatures Area */}
                            <div className="pt-6 font-mono text-[10px] space-y-4">
                                <div>
                                    <span className="font-black text-emerald-400 tracking-wider uppercase block mb-1">PRÁCTICA V: VALIDEZ DE FIRMA SOBERANA</span>
                                    <p className="text-slate-400">Este acuerdo adquiere exigibilidad legal descentralizada al estamparse las firmas criptográficas de WebAuthn / Passkeys de ambos participantes.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    <div className="border border-emerald-500/20 bg-emerald-500/5 p-4 rounded-xl flex items-center justify-between">
                                        <div>
                                            <span className="text-slate-500 text-[8px] font-bold block uppercase tracking-wider">FIRMA OPERADOR (LUMINA X CONCEDENTE)</span>
                                            <span className="text-white text-[9.5px] font-bold block mt-0.5">jhoanacabana16@gmail.com</span>
                                            <span className="text-emerald-400 text-[9px] font-bold flex items-center gap-1 mt-1">
                                                <UserCheck className="w-3.5 h-3.5" /> FIRMA CRIPTOGRÁFICA VERIFICADA
                                            </span>
                                        </div>
                                        <span className="text-emerald-500/30 text-3xl font-black">ZKP</span>
                                    </div>

                                    <div className="border border-indigo-500/20 bg-indigo-500/5 p-4 rounded-xl flex items-center justify-between">
                                        <div>
                                            <span className="text-slate-500 text-[8px] font-bold block uppercase tracking-wider">FIRMA SOCIO EXPLOTADOR (ADQUIRIENTE)</span>
                                            <span className="text-white text-[9.5px] font-bold block mt-0.5">ORGANIZACIÓN SOCIETARIA DE EXPLOTACIÓN</span>
                                            <span className="text-indigo-400 text-[9px] font-bold flex items-center gap-1 mt-1">
                                                <UserCheck className="w-3.5 h-3.5" /> PASSPHRASE AUTENTICADA
                                            </span>
                                        </div>
                                        <span className="text-indigo-500/30 text-3xl font-black">PKCS</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSection === 'calculator' && (
                    <motion.div
                        key="calculator-panel"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Sliders and control widgets */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="bg-slate-900/45 border border-white/5 p-6 rounded-3xl space-y-5">
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-2">Variables de Explotación Real</h4>
                                    
                                    {/* Volume slider */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-mono">
                                            <span className="text-slate-400 uppercase">VOLUMEN DECLARADO</span>
                                            <span className="text-emerald-400 font-bold">{toneladas.toLocaleString()} Toneladas</span>
                                        </div>
                                        <input 
                                            type="range"
                                            min={0}
                                            max={15000}
                                            step={100}
                                            value={toneladas}
                                            onChange={(e) => setToneladas(Number(e.target.value))}
                                            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
                                        />
                                        <div className="flex justify-between text-[8px] text-slate-5 font-mono">
                                            <span>0 Ton (Mínimo Base)</span>
                                            <span>7,500 Ton</span>
                                            <span>15,000 Ton (Pico)</span>
                                        </div>
                                    </div>

                                    {/* Purity Slider */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-mono">
                                            <span className="text-slate-400 uppercase font-bold">PUREZA DEL MINERAL</span>
                                            <span className="text-amber-400 font-bold">{purity}% (Muestreo)</span>
                                        </div>
                                        <input 
                                            type="range"
                                            min={50}
                                            max={100}
                                            step={1}
                                            value={purity}
                                            onChange={(e) => setPurity(Number(e.target.value))}
                                            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
                                        />
                                        <div className="flex justify-between text-[8px] text-slate-5 font-mono">
                                            <span>50%</span>
                                            <span>85% (Base Acuerdo)</span>
                                            <span>100% (Purísimo)</span>
                                        </div>
                                    </div>

                                    {/* Fixed Price Reference info */}
                                    <div className="bg-black/40 border border-white/5 p-4 rounded-xl flex items-center justify-between text-[10.5px]">
                                        <div>
                                            <span className="text-slate-500 text-[8px] block uppercase font-mono">Referencia Precio Fijo Global</span>
                                            <span className="text-white font-bold block mt-0.5">${pricePerTon.toLocaleString()} USD / Ton</span>
                                        </div>
                                        <span className="text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded font-mono text-[9px] font-bold">Li2CO3 - Grado Batería</span>
                                    </div>
                                </div>
                            </div>

                            {/* Financial output metrics cards */}
                            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-slate-500 text-[8.5px] uppercase font-mono tracking-widest block mb-1">ESTIMACIÓN ACTIVA BRUTA</span>
                                        <h3 className="text-2xl font-black text-white font-mono">${estimacionBruta.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                                        <p className="text-[9.5px] text-slate-400 mt-2">Valor bruto de boca-mina según pureza declarada y tonelaje extraído.</p>
                                    </div>
                                    <TrendingUp className="w-6 h-6 text-slate-600 mt-4 self-end" />
                                </div>

                                <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-emerald-400 text-[8.5px] uppercase font-mono tracking-widest block mb-1">REGALÍA PASIVA TRUST (18%)</span>
                                        <h3 className="text-2xl font-black text-emerald-400 font-mono">${regaliaPasivaProyectada.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                                        <p className="text-[9.5px] text-emerald-300/80 mt-2">Monto inalterable reservado en el fideicomiso para el Operador Soberano LuminaX.</p>
                                    </div>
                                    <Coins className="w-6 h-6 text-emerald-450 mt-4 self-end" />
                                </div>

                                <div className="bg-indigo-500/5 border border-indigo-500/20 p-6 rounded-3xl flex flex-col justify-between col-span-1 sm:col-span-2">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-indigo-400 text-[8.5px] uppercase font-mono tracking-widest block mb-1">MARGEN ESTIMADO ADQUIRIENTE (65%)</span>
                                            <h3 className="text-xl font-bold text-white font-mono">${margenOperativoEstimado.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                                        </div>
                                        <div className="text-right text-[10px]">
                                            <span className="text-slate-500 block uppercase">PAGO REGALÍAS</span>
                                            <span className="text-emerald-450 font-bold">18% Retención</span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 mt-3 leading-relaxed">
                                        Calculado sobre el valor del mineral libre de fletes periféricos, reteniendo de forma pasiva el 18% para el fideicomiso antes de gastos operacionales internos.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSection === 'audit' && (
                    <motion.div
                        key="audit-panel"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            <div className="lg:col-span-5 space-y-5">
                                <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl space-y-4">
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <Cpu className="w-5 h-5" />
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">PRÁCTICA IV: Protocolo Auditoría P2P</h4>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                                        Auditoría remota directa mediante canales WebRTC integrados al SQLite SQLCipher local del socio. El proceso respeta la extrema efimeralidad al no transferir datos a servidores en la nube centralizados.
                                    </p>

                                    <div className="bg-black/30 p-4.5 rounded-2xl border border-white/5 space-y-2 text-[10px] text-slate-300">
                                        <div className="flex justify-between">
                                            <span className="text-slate-500 font-mono">ENLACE CANAL:</span>
                                            <span className="text-sky-400 font-mono font-semibold">WebRTC wg0 secure (UDP)</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-500 font-mono">MÉTODO DE CIFRADO:</span>
                                            <span className="text-emerald-400 font-mono">SQLCipher AES-256</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-500 font-mono font-bold">AUTENTICACIÓN:</span>
                                            <span className="text-indigo-400 font-mono">WebAuthn Efímero</span>
                                        </div>
                                    </div>

                                    {auditState === 'IDLE' ? (
                                        <button
                                            onClick={handleRunP2PAudit}
                                            className="w-full bg-emerald-500 text-slate-950 font-black uppercase tracking-wider py-3.5 rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10"
                                        >
                                            <Zap className="w-4 h-4 fill-current animate-pulse" />
                                            <span>Ejecutar Auditoría WebRTC</span>
                                        </button>
                                    ) : (
                                        <button
                                            onClick={resetAudit}
                                            className="w-full bg-slate-800 text-slate-350 hover:bg-slate-700 font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/5"
                                        >
                                            <RefreshCw className="w-4 h-4" />
                                            <span>Reiniciar Panel</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Live logs and console */}
                            <div className="lg:col-span-7 flex flex-col bg-slate-900/50 border border-white/5 rounded-3xl p-6 h-[320px]">
                                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Terminal className="w-4.5 h-4.5 text-emerald-400" />
                                        <span className="text-xs font-black text-white uppercase tracking-wider">Monitor de Auditoría Directo</span>
                                    </div>
                                    {auditState === 'STREAMING' && (
                                        <span className="flex items-center gap-1 text-[8.5px] text-amber-400 font-bold font-mono animate-pulse uppercase">
                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Extrayendo libros...
                                        </span>
                                    )}
                                    {auditState === 'VERIFIED' && (
                                        <span className="flex items-center gap-1 text-[8.5px] text-emerald-400 font-black font-mono uppercase bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                                            ✔ SQLcipher verificado
                                        </span>
                                    )}
                                    {auditState === 'IDLE' && (
                                        <span className="text-[8.5px] text-slate-500 font-bold font-mono uppercase">
                                            Búfer Vacío
                                        </span>
                                    )}
                                </div>

                                {/* Progress bar */}
                                {auditState !== 'IDLE' && (
                                    <div className="mb-4 space-y-1.5 font-mono">
                                        <div className="flex justify-between text-[8px] text-slate-400 uppercase">
                                            <span>Tránsito de Auditoría</span>
                                            <span>{auditProgress}%</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-800 rounded-lg overflow-hidden">
                                            <div 
                                                className="h-full bg-emerald-400 transition-all duration-300"
                                                style={{ width: `${auditProgress}%` }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Logs stream */}
                                <div className="flex-1 bg-black/60 border border-white/5 rounded-2xl p-4 overflow-y-auto custom-scrollbar font-mono text-[9px] leading-relaxed text-slate-300 space-y-1.5">
                                    {auditLogs.length > 0 ? (
                                        auditLogs.map((log, lIdx) => (
                                            <div key={lIdx} className="whitespace-pre-wrap break-all border-l-2 border-emerald-500/10 pl-2">
                                                {log}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-center text-slate-600">
                                            <ShieldCheck className="w-8 h-8 opacity-20 mb-2" />
                                            <p className="uppercase text-[8px] tracking-wider italic">
                                                Esperando inicialización de auditoría...
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSection === 'sovereignty_report' && (
                    <motion.div
                        key="sovereignty-report-panel"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        <LuminaSovereigntyReportView embedded={true} />
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* Disclaimer & Policy Notice bottom */}
            <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[8.5px] text-slate-550 gap-4 font-mono">
                <span className="uppercase">EMISIÓN GLOBAL DIGITAL SEGURA • LMX-TXT-865209</span>
                <span className="text-amber-500/65 flex items-center gap-1 uppercase">
                    <Lock className="w-3.5 h-3.5 mb-0.5" /> Arquitectura inmune a telemetría centralizada de terceros.
                </span>
            </div>
        </div>
    );
};

export default LuminaOfSolMineralLedgerDashboard;
