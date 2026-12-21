import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from './Icon';

interface AuditDecision {
    id: string;
    timestamp: string;
    category: 'Privacy' | 'Compliance' | 'Social' | 'Security' | 'Finance';
    title: string;
    description: string;
    confidenceScore: number; // 0 - 100
    model: string;
    transparencyMetadata: {
        groundingCitations: string[];
        zkpHash: string;
        standardChecked: string;
        intentionSaved: boolean;
        temperature: number;
        certificationKey: string;
    };
    status: 'Verified' | 'Monitoring' | 'Alert';
}

const initialDecisions: AuditDecision[] = [
    {
        id: "DEC-2026-001",
        timestamp: "2026-06-13 12:44:12 UTC",
        category: "Privacy",
        title: "Anonimizar inferencia neural de la boveda conversacional",
        description: "Exclusión proactiva de almacenamiento de intenciones conversacionales y purga automática de trazas de pensamiento efímero en la memoria del core.",
        confidenceScore: 99.8,
        model: "gemini-2.5-pro (Neural Core)",
        transparencyMetadata: {
            groundingCitations: ["Soberanía de Mente Protocolo v1.1", "GDPR Art 17 Rec-Proof"],
            zkpHash: "zkp_0x9eab88cf329addef",
            standardChecked: "Sovereignty of Mind Shield",
            intentionSaved: false,
            temperature: 0.1,
            certificationKey: "CERT-LUM-9981-AF"
        },
        status: "Verified"
    },
    {
        id: "DEC-2026-002",
        timestamp: "2026-06-13 11:32:05 UTC",
        category: "Compliance",
        title: "Validación de firma de ADN de regalías ancestrales",
        description: "Ajuste de distribución tributaria y canon ecológico antes de la liquidación en el ledger para respetar convenios de los territorios caribeños.",
        confidenceScore: 98.4,
        model: "gemini-2.1-pro (Fiscal Audit)",
        transparencyMetadata: {
            groundingCitations: ["DIAN Codigo de Comercio", "UNESCO Heritage Integrity v4.2"],
            zkpHash: "zkp_0x3df0a2839912bcff",
            standardChecked: "Colombia Legal Readiness Framework",
            intentionSaved: false,
            temperature: 0.0,
            certificationKey: "CERT-LUM-2831-XY"
        },
        status: "Verified"
    },
    {
        id: "DEC-2026-003",
        timestamp: "2026-06-13 09:15:33 UTC",
        category: "Security",
        title: "Bloqueo preventivo de exportación de telemetría sin firma MFA",
        description: "Rechazo de solicitud externa de descarga de balances consolidados debido a una firma de agente no reconocida en el nodo perimetral.",
        confidenceScore: 100.0,
        model: "gemini-2.1-pro (Integrity Control)",
        transparencyMetadata: {
            groundingCitations: ["Zero-Trust Identity Directive", "NIST Sovereign Access v3"],
            zkpHash: "zkp_0x54cc00ddeeffaa11",
            standardChecked: "Sovereign Asset Protection Protocol",
            intentionSaved: false,
            temperature: 0.05,
            certificationKey: "CERT-LUM-1000-SE"
        },
        status: "Verified"
    },
    {
        id: "DEC-2026-004",
        timestamp: "2026-06-13 08:24:19 UTC",
        category: "Finance",
        title: "Acondicionamiento de tarifas del puente LuminaOfSol ($LUM)",
        description: "Compensación de fluctuaciones en el pool de liquidez con un factor ético para evitar arbitraje especulativo agresivo que canibalice balances locales.",
        confidenceScore: 96.5,
        model: "gemini-2.1-flash (Lumina Bridge)",
        transparencyMetadata: {
            groundingCitations: ["Estrategia de Liquidez Justa v1.0", "Liquidity Pool Protection Treaty"],
            zkpHash: "zkp_0xbc229988ffdd1100",
            standardChecked: "Ethical Liquidity Standard",
            intentionSaved: false,
            temperature: 0.2,
            certificationKey: "CERT-LUM-9650-LI"
        },
        status: "Monitoring"
    },
    {
        id: "DEC-2026-005",
        timestamp: "2026-06-12 18:04:44 UTC",
        category: "Social",
        title: "Filtración selectiva de inversiones de capital en sectores de alto carbono",
        description: "Desvío automático de un porcentaje de reinversión fiscal hacia portafolios de mitigación ambiental y restauración hidro-marina.",
        confidenceScore: 97.2,
        model: "gemini-2.1-flash (Ecorithm)",
        transparencyMetadata: {
            groundingCitations: ["Acuerdo Global Verde", "Green Reinvestment Standard v2.1"],
            zkpHash: "zkp_0xca773344ddee9988",
            standardChecked: "Sustentabilidad Ambiental LuminaX",
            intentionSaved: true,
            temperature: 0.15,
            certificationKey: "CERT-LUM-9720-CO"
        },
        status: "Verified"
    }
];

const EthicalAuditLogDashboard: React.FC = () => {
    const [decisions, setDecisions] = useState<AuditDecision[]>(initialDecisions);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedDecision, setSelectedDecision] = useState<AuditDecision | null>(initialDecisions[0]);
    
    // Live certification simulation states
    const [isCertifying, setIsCertifying] = useState(false);
    const [certProgress, setCertProgress] = useState(0);
    const [certLogs, setCertLogs] = useState<string[]>([]);

    const categories = ['All', 'Privacy', 'Compliance', 'Security', 'Finance', 'Social'];

    const filteredDecisions = decisions.filter(d => {
        const matchesSearch = d.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              d.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              d.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const triggerLiveAuditSimulation = () => {
        if (isCertifying) return;
        setIsCertifying(true);
        setCertProgress(5);
        setCertLogs(["[0s] Inicializando motor de certificación de alta precisión...", "[1s] Cargando esquemas del manifiesto LuminaOfSol..."]);
        
        let currentProgress = 5;
        const interval = setInterval(() => {
            currentProgress += 15;
            if (currentProgress >= 100) {
                clearInterval(interval);
                setCertProgress(100);
                setIsCertifying(false);
                
                // Create a random new audit entry
                const categoriesList: ('Privacy' | 'Compliance' | 'Social' | 'Security' | 'Finance')[] = ['Privacy', 'Compliance', 'Security', 'Finance', 'Social'];
                const chosenCategory = categoriesList[Math.floor(Math.random() * categoriesList.length)];
                
                const simulatedTitles = {
                    Privacy: "Calibración del límite de retención selectiva de intenciones",
                    Compliance: "Auditoría de consistencia de pasarela contra la regulación Dian",
                    Security: "Análisis forense de acceso concurrente por nodos regionales",
                    Finance: "Compensación descentralizada de regalías por tokens LuminaOfSol",
                    Social: "Indexación de impacto en bauxita y yacimientos auríferos ancestrales"
                };

                // Use functional update to ensure exact unique sequence
                setDecisions(prev => {
                    const nextNum = prev.length + 1;
                    const randomId = `DEC-2026-${String(nextNum).padStart(3, '0')}`;
                    
                    const newDecision: AuditDecision = {
                        id: randomId,
                        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
                        category: chosenCategory,
                        title: simulatedTitles[chosenCategory],
                        description: `Decisión automatizada calibrada éticamente durante la auditoría neural dinámica para el módulo ${chosenCategory}. Se descartan trazas redundantes.`,
                        confidenceScore: Number((95 + Math.random() * 5).toFixed(1)),
                        model: "gemini-2.5-pro (Autonomous Verifier)",
                        transparencyMetadata: {
                            groundingCitations: [`LuminaX Ethical Standard v3.${Math.floor(Math.random() * 9)}`, "Sovereign Framework Audit"],
                            zkpHash: `zkp_0x${Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
                            standardChecked: "Real-Time Neural Alignment Protocol",
                            intentionSaved: false,
                            temperature: 0.1,
                            certificationKey: `CERT-LUM-RAND-${Math.floor(1000 + Math.random() * 9000)}`
                        },
                        status: "Verified"
                    };
                    
                    setTimeout(() => {
                        setSelectedDecision(newDecision);
                    }, 0);
                    
                    return [newDecision, ...prev];
                });
                
                setCertLogs(logs => [...logs, "[Complete] Decision registrada y validada con firma criptográfica."]);
            } else {
                setCertProgress(currentProgress);
                // Add progressive simulation logs
                if (currentProgress === 20) {
                    setCertLogs(logs => [...logs, "[2s] Escaneando árbol de inferencia generativa...", "[3s] Verificando tokens de sesion efímeros..."]);
                } else if (currentProgress === 50) {
                    setCertLogs(logs => [...logs, "[4s] Calculando score de alineación ética...", "[5s] Comparando intenciones frente al Hub de Soberanía..."]);
                } else if (currentProgress === 80) {
                    setCertLogs(logs => [...logs, "[6s] Generando prueba criptográfica de conocimiento cero (ZKP)...", "[7s] Firmando certificado inmutable con llave de la Diástasis..."]);
                }
            }
        }, 800);
    };

    const getScoreColor = (score: number) => {
        if (score >= 98) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
        if (score >= 95) return 'text-teal-400 bg-teal-500/10 border-teal-500/20';
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'Privacy': return 'lock';
            case 'Compliance': return 'shieldCheck';
            case 'Security': return 'cpu';
            case 'Finance': return 'creditCard';
            case 'Social': return 'globe';
            default: return 'wrench';
        }
    };

    return (
        <div id="ethical-audit-log-view" className="w-full glass rounded-[36px] p-8 relative overflow-hidden border border-white/10 shadow-2xl bg-slate-950/40 backdrop-blur-md">
            
            {/* Visual Header Grid Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Dashboard Title */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                        <Icon name="shieldCheck" className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-tight">Ethical Audit Log</h2>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Registro de Decisiones Éticas de Alta Precisión e Inferencia Clara</p>
                    </div>
                </div>

                {/* Simulated Verification Button */}
                <button
                    onClick={triggerLiveAuditSimulation}
                    disabled={isCertifying}
                    className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                        isCertifying 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse' 
                        : 'bg-slate-100 text-slate-950 hover:bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)]'
                    }`}
                >
                    <Icon name="refresh" className={`w-3.5 h-3.5 ${isCertifying ? 'animate-spin' : ''}`} />
                    {isCertifying ? `Auditoría en Curso (${certProgress}%)` : 'Ejecutar Auditoría en Caliente'}
                </button>
            </div>

            {/* Certification Status bar */}
            <AnimatePresence>
                {isCertifying && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-8 p-5 bg-slate-900/60 border border-emerald-500/10 rounded-2xl space-y-3 overflow-hidden font-mono text-[10px]"
                    >
                        <div className="flex justify-between items-center text-emerald-400">
                            <span className="uppercase font-bold tracking-widest">Procedimiento Forense Activo:</span>
                            <span>{certProgress}%</span>
                        </div>
                        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                            <motion.div 
                                className="bg-emerald-500 h-full" 
                                initial={{ width: '0%' }}
                                animate={{ width: `${certProgress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                        <div className="space-y-1 text-slate-400 max-h-24 overflow-y-auto pr-1">
                            {certLogs.map((log, idx) => (
                                <div key={idx} className="transition-all duration-300">{log}</div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Controls Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
                {/* Search */}
                <div className="relative md:col-span-4">
                    <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Buscar por ID, título de decisión..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-emerald-500/30 rounded-2xl py-3 pl-12 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition-all duration-300"
                    />
                </div>

                {/* Categories */}
                <div className="md:col-span-8 flex flex-wrap gap-2 items-center justify-end">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all duration-300 ${
                                selectedCategory === cat 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-black shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                                : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/10 hover:text-white'
                            }`}
                        >
                            {cat === 'All' ? 'Todos' : cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Decisions List */}
                <div className="lg:col-span-6 space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredDecisions.length === 0 ? (
                        <div className="py-12 text-center border border-dashed border-white/5 rounded-2xl">
                            <Icon name="warning" className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">No se encontraron decisiones registradas.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredDecisions.map(dec => (
                                <motion.div
                                    key={dec.id}
                                    layout
                                    onClick={() => setSelectedDecision(dec)}
                                    className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                                        selectedDecision?.id === dec.id 
                                        ? 'bg-emerald-500/5 border-emerald-500/30 shadow-lg' 
                                        : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/[0.07]'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex gap-2.5 items-center">
                                            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{dec.id}</span>
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded-full border border-white/5 text-[8px] text-slate-300 font-bold uppercase tracking-widest">
                                                <Icon name={getCategoryIcon(dec.category)} className="w-2.5 h-2.5 text-slate-400" />
                                                <span>{dec.category}</span>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-0.5 border rounded-full text-[8.5px] font-black uppercase tracking-widest font-mono ${getScoreColor(dec.confidenceScore)}`}>
                                            Score: {dec.confidenceScore}%
                                        </span>
                                    </div>

                                    <h3 className="text-xs font-bold text-slate-100 mb-1.5 tracking-tight line-clamp-1">{dec.title}</h3>
                                    <p className="text-[10px] text-slate-400 font-light leading-relaxed line-clamp-2">{dec.description}</p>
                                    
                                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-[8px] text-slate-500 font-mono">
                                        <span>{dec.timestamp}</span>
                                        <span className="flex items-center gap-1 text-slate-400 font-semibold">
                                            <span className={`w-1.5 h-1.5 rounded-full ${dec.status === 'Verified' ? 'bg-emerald-500' : 'bg-amber-400'} animate-pulse`} />
                                            {dec.status.toUpperCase()}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Transparency Metadata & Deep View */}
                <div className="lg:col-span-6">
                    <AnimatePresence mode="wait">
                        {selectedDecision ? (
                            <motion.div
                                key={selectedDecision.id}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="p-6 bg-white/[0.03] border border-white/10 rounded-3xl h-full flex flex-col justify-between"
                            >
                                <div>
                                    {/* Action Header */}
                                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                                        <div>
                                            <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">Certificación Activa</span>
                                            <h3 className="text-sm font-bold text-white tracking-tight mt-1">{selectedDecision.title}</h3>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[9.5px] text-slate-400 font-mono">{selectedDecision.id}</div>
                                            <div className="text-[8px] text-slate-500 font-mono mt-0.5">{selectedDecision.timestamp}</div>
                                        </div>
                                    </div>

                                    {/* Subheader summary stats */}
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                                            <span className="text-[8px] text-slate-500 uppercase font-mono block">Modelo Empleado</span>
                                            <span className="text-[10px] font-bold text-slate-200 mt-1 block truncate font-mono">{selectedDecision.model}</span>
                                        </div>
                                        <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                                            <span className="text-[8px] text-slate-500 uppercase font-mono block">Coeficiente de Confianza</span>
                                            <div className="flex items-center gap-2 mt-1">
                                                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                                    <div className="bg-emerald-500 h-full" style={{ width: `${selectedDecision.confidenceScore}%` }} />
                                                </div>
                                                <span className="text-[10px] font-extrabold text-white font-mono">{selectedDecision.confidenceScore}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Core description details */}
                                    <div className="space-y-4 mb-6">
                                        <div>
                                            <span className="text-[8px] text-slate-500 uppercase font-mono block mb-1">Impacto Ético de la Decisión</span>
                                            <p className="text-[10.5px] text-slate-300 font-light leading-relaxed bg-[#0b0c13] p-4 rounded-xl border border-white/5">
                                                {selectedDecision.description}
                                            </p>
                                        </div>

                                        {/* Metadata Attributes table */}
                                        <div className="space-y-2.5">
                                            <span className="text-[8px] text-slate-500 uppercase font-mono block">Metadatos de Transparencia</span>
                                            
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9.5px]">
                                                {/* ZKP Hash */}
                                                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xl">
                                                    <span className="text-slate-500 font-mono">ZKP Seed Hash:</span>
                                                    <span className="text-slate-300 font-mono group hover:text-white transition-colors cursor-copy" title="Copiar firma ZKP">
                                                        {selectedDecision.transparencyMetadata.zkpHash.substring(4, 12)}...
                                                    </span>
                                                </div>

                                                {/* Inmutable certification */}
                                                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xl">
                                                    <span className="text-slate-500 font-mono">Certificado:</span>
                                                    <span className="text-emerald-400 font-bold font-mono">{selectedDecision.transparencyMetadata.certificationKey}</span>
                                                </div>

                                                {/* No intent storage */}
                                                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xl">
                                                    <span className="text-slate-500 font-mono">Persistencia Intención:</span>
                                                    <span className={`font-bold uppercase tracking-wider font-mono text-[8px] px-2 py-0.5 rounded-full ${selectedDecision.transparencyMetadata.intentionSaved ? 'text-amber-400 bg-amber-400/5' : 'text-emerald-400 bg-emerald-500/5'}`}>
                                                        {selectedDecision.transparencyMetadata.intentionSaved ? 'PERSISTIDO' : 'EXCLUIDO (Zero)'}
                                                    </span>
                                                </div>

                                                {/* Temperature parameter */}
                                                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xl">
                                                    <span className="text-slate-500 font-mono">Inferencia Temp:</span>
                                                    <span className="text-teal-400 font-bold font-mono">{selectedDecision.transparencyMetadata.temperature}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Standard Verified */}
                                        <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Icon name="shieldCheck" className="w-4 h-4 text-emerald-400" />
                                                <div>
                                                    <span className="text-[8px] text-slate-500 uppercase font-mono block">Estándar de Control Validado</span>
                                                    <span className="text-[10px] font-bold text-slate-200">{selectedDecision.transparencyMetadata.standardChecked}</span>
                                                </div>
                                            </div>
                                            <span className="text-[8px] font-bold uppercase tracking-wider px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg">Cumplido</span>
                                        </div>

                                        {/* Grounding Source citations */}
                                        <div>
                                            <span className="text-[8px] text-slate-500 uppercase font-mono block mb-2">Fundamentos & Citaciones de Origen</span>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedDecision.transparencyMetadata.groundingCitations.map((cit, i) => (
                                                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[9px] text-slate-300 font-mono">
                                                        <Icon name="book" className="w-3 h-3 text-emerald-400" />
                                                        {cit}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[9px] text-slate-500 uppercase tracking-widest font-mono">
                                    <span>Certificación Lumina Neural</span>
                                    <span className="text-slate-400 font-bold select-all">SIGNATURE: OK_REG_APPROVED_HASH_SHA256</span>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-full flex items-center justify-center p-6 border border-dashed border-white/5 rounded-3xl">
                                <p className="text-xs text-slate-500 font-mono">Seleccione una decisión del panel de la izquierda para ver su reporte forense.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            
            {/* Disclaimer of intentional architecture */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[8px] text-slate-500 font-mono uppercase tracking-widest">
                <span>Plataforma con enfoque ético de alta precisión con cero almacenamiento persistente de intenciones</span>
                <span>Filtro de Privacidad: Activo (Aislamiento de la Privacidad del Yo)</span>
            </div>
        </div>
    );
};

export default EthicalAuditLogDashboard;
