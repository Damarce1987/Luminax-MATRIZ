import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    BookOpen, 
    Sparkles, 
    Headphones, 
    FileText, 
    ExternalLink, 
    Share2, 
    Search, 
    Copy, 
    Check, 
    Play, 
    Pause, 
    RotateCcw, 
    Volume2, 
    VolumeX, 
    Bookmark, 
    Download, 
    Layers, 
    Cpu, 
    Shield, 
    Database, 
    ArrowUpRight, 
    RefreshCw, 
    Sliders, 
    ChevronDown, 
    ChevronUp, 
    Info, 
    List, 
    MessageSquare, 
    Send, 
    Clock, 
    Compass, 
    HelpCircle, 
    FolderArchive, 
    Hash, 
    Calendar, 
    FileCheck,
    Radio,
    TrendingUp,
    Scale,
    Coins,
    Lock,
    Eye,
    Infinity,
    ShieldCheck,
    Activity,
    Dna
} from 'lucide-react';
import { 
    NOTEBOOKS, 
    NotebookDefinition, 
    NotebookSource, 
    PodcastEpisode,
    NotebookSourceCitation
} from './nexusNotebooksData';
import { InternalAuditDashboard } from './InternalAuditDashboard';
import { EliteCandlestickChart } from './EliteCandlestickChart';
import { FunctionalDnaViz } from './FunctionalDnaViz';

export interface NexusResearchHubProps {
    initialNotebookKey?: 'luminaofsol' | 'oraculos' | 'omnipulse' | 'ledger' | 'sentinel' | 'aegis' | 'forensic' | 'scientific' | 'aether' | 'audit' | 'trading' | 'dna';
}

export const NexusResearchHub: React.FC<NexusResearchHubProps> = ({ initialNotebookKey = 'oraculos' }) => {
    // Current Active Notebook Selection
    const [activeNotebookKey, setActiveNotebookKey] = useState<'luminaofsol' | 'oraculos' | 'omnipulse' | 'ledger' | 'sentinel' | 'aegis' | 'forensic' | 'scientific' | 'aether' | 'audit' | 'trading' | 'dna'>(initialNotebookKey);
    const currentNotebook: NotebookDefinition = NOTEBOOKS[activeNotebookKey];

    // Top Navigation Tabs State
    const [activeTab, setActiveTab] = useState<'overview' | 'audio-deep-dive' | 'sources' | 'chat' | 'studio' | 'preview-embed' | 'interactive-audit' | 'elite-trading' | 'functional-dna'>('overview');
    
    // Search & Filter in Sources
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [activeSourceId, setActiveSourceId] = useState<string>(currentNotebook.sources[0]?.id || '');

    // Reset active source when notebook changes
    useEffect(() => {
        if (currentNotebook.sources.length > 0) {
            setActiveSourceId(currentNotebook.sources[0].id);
        }
        setCurrentEpisodeIndex(0);
        setCurrentTime(0);
        setIsPlaying(false);
    }, [activeNotebookKey]);

    // Audio Overview Podcast State
    const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(15);
    const [playbackRate, setPlaybackRate] = useState<number>(1.0);
    const [isMuted, setIsMuted] = useState(false);
    const [audioVolume, setAudioVolume] = useState<number>(85);
    const [copiedLink, setCopiedLink] = useState(false);

    // Interactive Grounded Chat State
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState<Array<{
        role: 'user' | 'assistant';
        text: string;
        citations?: Array<{ sourceId: string; sourceTitle: string; quote: string }>;
        timestamp: string;
    }>>([
        {
            role: 'assistant',
            text: currentNotebook.welcomeMessage,
            citations: currentNotebook.sources.slice(0, 2).map(s => ({
                sourceId: s.id,
                sourceTitle: s.title,
                quote: s.citations[0]?.quote || s.title
            })),
            timestamp: '08:38'
        }
    ]);
    const [isChatThinking, setIsChatThinking] = useState(false);

    // Re-initialize welcome message when notebook changes
    useEffect(() => {
        setChatMessages([
            {
                role: 'assistant',
                text: currentNotebook.welcomeMessage,
                citations: currentNotebook.sources.slice(0, 2).map(s => ({
                    sourceId: s.id,
                    sourceTitle: s.title,
                    quote: s.citations[0]?.quote || s.title
                })),
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]);
    }, [activeNotebookKey]);

    // Studio Document Generator State
    const [studioTab, setStudioTab] = useState<'briefing' | 'study-guide' | 'timeline' | 'faq'>('briefing');
    const [copiedStudioDoc, setCopiedStudioDoc] = useState(false);

    // Audio Playback Simulation
    useEffect(() => {
        let interval: any = null;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentTime(prev => {
                    const activeEp = currentNotebook.episodes[currentEpisodeIndex] || currentNotebook.episodes[0];
                    if (!activeEp) return 0;
                    if (prev >= activeEp.seconds) {
                        setIsPlaying(false);
                        return 0;
                    }
                    return prev + 1;
                });
            }, 1000 / playbackRate);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isPlaying, playbackRate, currentEpisodeIndex, currentNotebook]);

    const formatSeconds = (sec: number) => {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleCopyNotebookLink = () => {
        navigator.clipboard.writeText(currentNotebook.previewUrl);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
    };

    const handleCopyStudioText = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedStudioDoc(true);
        setTimeout(() => setCopiedStudioDoc(false), 2500);
    };

    // Filter sources for active notebook
    const categories = Array.from(new Set(currentNotebook.sources.map(s => s.category)));
    const filteredSources = currentNotebook.sources.filter(src => {
        const matchesCategory = selectedCategory === 'all' || src.category === selectedCategory;
        const matchesSearch = src.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            src.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
            src.fullText.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const activeSource = currentNotebook.sources.find(s => s.id === activeSourceId) || currentNotebook.sources[0];
    const currentEp = currentNotebook.episodes[currentEpisodeIndex] || currentNotebook.episodes[0];

    // Handle Grounded Chat Answering
    const handleSendQuestion = (questionText?: string) => {
        const q = (questionText || chatInput).trim();
        if (!q) return;

        const userMsg = {
            role: 'user' as const,
            text: q,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatMessages(prev => [...prev, userMsg]);
        setChatInput('');
        setIsChatThinking(true);

        setTimeout(() => {
            let reply = '';
            let cites: Array<{ sourceId: string; sourceTitle: string; quote: string }> = [];
            const lowerQ = q.toLowerCase();

            if (activeNotebookKey === 'omnipulse') {
                // OMNIPULSE SPECIFIC GROUNDING
                if (lowerQ.includes('bayesi') || lowerQ.includes('filtro') || lowerQ.includes('ruido') || lowerQ.includes('confianza')) {
                    reply = 'De acuerdo con [SRC-OMNI-01: Framework de Inteligencia de Negocios Global], el motor OmniPulse aplica un "filtro de ruido bayesiano" para limpiar señales de baja fidelidad en más de 120 mercados. Este proceso asegura que las decisiones estratégicas de la Dra. Jhoana Cabana se basen en datos depurados con un intervalo de confianza superior al 98.5%, eliminando la volatilidad irrelevante y las manipulaciones algorítmicas externas.';
                    cites = [
                        { sourceId: 'SRC-OMNI-01', sourceTitle: 'LuminaX OmniPulse: Framework de Inteligencia de Negocios Global 2026', quote: 'Intervalo de confianza superior al 98.5% mediante filtro bayesiano' }
                    ];
                } else if (lowerQ.includes('dashboard') || lowerQ.includes('acción') || lowerQ.includes('crítica') || lowerQ.includes('liquidez') || lowerQ.includes('riesgo') || lowerQ.includes('oportunidad')) {
                    reply = 'Citando el [SRC-OMNI-02: Manual de Operaciones Estratégicas], LuminaX sintetiza miles de variables operativas en el "Dashboard de Acción Crítica". Este panel presenta tres indicadores maestros: LIQUIDEZ (capacidad de maniobra inmediata), RIESGO (exposición actual ante volatilidad) y OPORTUNIDAD (vectores de crecimiento detectados). Este sistema reduce la latencia decisional a milisegundos.';
                    cites = [
                        { sourceId: 'SRC-OMNI-02', sourceTitle: 'Manual de Operaciones Estratégicas & Optimización de Cadenas de Valor', quote: 'Sintetiza variables en tres indicadores: LIQUIDEZ, RIESGO y OPORTUNIDAD' }
                    ];
                } else if (lowerQ.includes('inflación') || lowerQ.includes('patrimonio') || lowerQ.includes('protección') || lowerQ.includes('cobertura') || lowerQ.includes('hedging')) {
                    reply = 'Según [SRC-OMNI-03: Análisis Macroeconómico & Protección Patrimonial], la estrategia de cobertura utiliza activos refugio como la Plata (reserva física ANM) y contratos de energía para neutralizar la depreciación de monedas fiduciarias. El sistema monitorea el índice VIX y rebalancea automáticamente la tesorería soberana para garantizar la independencia de deuda y el crecimiento orgánico.';
                    cites = [
                        { sourceId: 'SRC-OMNI-03', sourceTitle: 'Análisis Macroeconómico & Protección Patrimonial contra Inflación', quote: 'Uso de la Plata (reserva ANM) para neutralizar la depreciación fiduciaria' }
                    ];
                } else if (lowerQ.includes('café') || lowerQ.includes('commodities') || lowerQ.includes('agrícolas') || lowerQ.includes('carbono')) {
                    reply = 'Basado en [SRC-OMNI-04: Inteligencia de Mercados], el sistema realiza un seguimiento de futuros en el ICE y Chicago para predecir fluctuaciones en el precio del café y su impacto en la balanza comercial. Además, integra un registro de blockchain verde para la trazabilidad de créditos de carbono, certificando la huella de carbono neutral de las operaciones industriales de la Dra. Cabana.';
                    cites = [
                        { sourceId: 'SRC-OMNI-04', sourceTitle: 'Inteligencia de Mercados: Commodities Agrícolas & Energía Limpia', quote: 'Seguimiento de futuros de café y trazabilidad de créditos de carbono en blockchain' }
                    ];
                } else if (lowerQ.includes('ética') || lowerQ.includes('gobernanza') || lowerQ.includes('auditoría') || lowerQ.includes('explicable')) {
                    reply = 'Con base en [SRC-OMNI-05: Gobernanza Corporativa Sostenible], cada decisión de OmniPulse es auditable mediante protocolos de AI Explicable (XAI). El modelo de gobernanza es soberano y unipersonal, permitiendo a la Dra. Jhoana Cabana supervisar directamente los parámetros de riesgo sin intermediarios, garantizando transparencia radical y responsabilidad ética absoluta.';
                    cites = [
                        { sourceId: 'SRC-OMNI-05', sourceTitle: 'Gobernanza Corporativa Sostenible & Auditoría Ética LuminaX', quote: 'Decisiones de AI auditables y explicables bajo supervisión soberana directa' }
                    ];
                } else if (lowerQ.includes('2035') || lowerQ.includes('singapur') || lowerQ.includes('suiza') || lowerQ.includes('expansión')) {
                    reply = 'Citando la [SRC-OMNI-06: Visión Prospectiva 2035], la hoja de ruta contempla el establecimiento de nodos soberanos en Singapur, Suiza y Emiratos Árabes Unidos. Estos centros estarán interconectados por el protocolo Lumina-Nexus, evolucionando hacia una inteligencia de negocios proactiva que ejecuta pre-posicionamientos estratégicos antes de que las tendencias globales se consoliden.';
                    cites = [
                        { sourceId: 'SRC-OMNI-06', sourceTitle: 'Visión Prospectiva 2035: Expansión Transcontinental de LuminaX', quote: 'Establecer centros de datos soberanos en Singapur, Suiza y Emiratos Árabes Unidos' }
                    ];
                } else {
                    reply = `He analizado su consulta contra las 6 fuentes estratégicas del cuaderno "LuminaX OmniPulse: Global BI & Strategic Ops". El ecosistema OmniPulse optimiza la toma de decisiones mediante filtrado bayesiano de señales globales, protege el patrimonio soberano contra la inflación con activos reales y proyecta la expansión transcontinental de la marca Dra. Jhoana Paola Cabana hacia 2035 con transparencia radical y ética auditada.`;
                    cites = [
                        { sourceId: 'SRC-OMNI-01', sourceTitle: 'LuminaX OmniPulse Core', quote: 'Inteligencia de Negocios Global de Alta Fidelidad' },
                        { sourceId: 'SRC-OMNI-02', sourceTitle: 'Manual de Operaciones Estratégicas', quote: 'Optimización de la cadena de valor y latencia mínima' }
                    ];
                }
            } else if (activeNotebookKey === 'oraculos') {
                // ORACLES SPECIFIC GROUNDING
                if (lowerQ.includes('aislamiento') || lowerQ.includes('bots') || lowerQ.includes('flujo') || lowerQ.includes('agents')) {
                    reply = 'Citando [SRC-ORC-02: Protocolo de Aislamiento de Flujos LuminaX Core], el sistema impone una regla absoluta: "Mantener los bots de trading y los oráculos aislados en sus respectivas capas lógicas". La comunicación es estrictamente unidireccional y asíncrona mediante IPC en memoria de solo lectura. Ningún bot de trading puede tener permisos de escritura sobre los feeds de precios, erradicando el front-running interno, sesgos circulares y exploits de MEV.';
                    cites = [
                        { sourceId: 'SRC-ORC-02', sourceTitle: 'Protocolo de Aislamiento de Flujos & Enclave Criptográfico', quote: 'Mantener los bots de trading y los oráculos aislados en sus respectivas capas lógicas' },
                        { sourceId: 'SRC-ORC-01', sourceTitle: 'Lumina Oracles Core: Arquitectura de Inteligencia Financiera', quote: 'Firmas Ed25519 en enclaves seguros' }
                    ];
                } else if (lowerQ.includes('solana') || lowerQ.includes('pyth') || lowerQ.includes('quórum') || lowerQ.includes('flash loan') || lowerQ.includes('sub-segundo')) {
                    reply = 'De acuerdo con [SRC-ORC-01: Lumina Oracles Core], el quórum opera sobre la red Solana con una latencia de 400 ms sincronizada con sus slots. Agrega feeds de alta fidelidad de Pyth Network, Chainlink y nodos propietarios. Aplica una media Winsorizada al 15% que descarta outliers a más de 3 desviaciones estándar (3 sigma), neutralizando cualquier intento de manipulación instantánea mediante flash loans.';
                    cites = [
                        { sourceId: 'SRC-ORC-01', sourceTitle: 'Lumina Oracles Core: Arquitectura de Inteligencia Financiera Descentralizada', quote: 'Latencia de 400 ms en Solana con media Winsorizada al 15%' }
                    ];
                } else if (lowerQ.includes('bauxita') || lowerQ.includes('plata') || lowerQ.includes('anm') || lowerQ.includes('minería') || lowerQ.includes('regalía')) {
                    reply = 'Según [SRC-ORC-03: Oráculo de Commodities & Índice de Bauxita/Plata], el oráculo se conecta con el Catastro Minero Colombiano (Anna Minería) de la ANM. Valúa reservas probadas de 15,000,000 Oz de plata (con extracción anual base de 450,000 Oz) y yacimientos de bauxita grado metalúrgico (Al2O3 >= 48%). Aplica de forma automática la regalía legal del 4.0% para la ANM y sincroniza precios con COMEX y la LBMA.';
                    cites = [
                        { sourceId: 'SRC-ORC-03', sourceTitle: 'Oráculo de Commodities & Índice de Bauxita y Plata (ANM Colombia)', quote: 'Sincronización del Catastro Minero ANM con precios LBMA/COMEX y regalía del 4%' }
                    ];
                } else if (lowerQ.includes('arbitraje') || lowerQ.includes('lbot') || lowerQ.includes('bodega') || lowerQ.includes('reserva') || lowerQ.includes('triangular')) {
                    reply = 'Con base en [SRC-ORC-04: Motor de Arbitraje Algorítmico LBot], se ejecutan flash swaps atómicos cuando el spread triangular (LMX-A / USDC / COP / SOL) supera el 0.42% neto. El rendimiento histórico auditado es del 2.4% mensual. La política de seguridad preserva un 30% del capital intocable en "La Bodega" (bóveda fría física), protegiendo la plataforma contra contingencias de liquidez externa.';
                    cites = [
                        { sourceId: 'SRC-ORC-04', sourceTitle: 'Motor de Arbitraje Algorítmico LBot & Pools Multi-Token', quote: 'Arbitraje triangular atómico y 30% de reserva física en La Bodega' }
                    ];
                } else if (lowerQ.includes('zkp') || lowerQ.includes('solvencia') || lowerQ.includes('pasivos') || lowerQ.includes('herencia') || lowerQ.includes('privacidad')) {
                    reply = 'Citando [SRC-ORC-05: Zero-Knowledge Financial Proofs], el sistema cumple la directriz: "No almacenar credenciales de herencias ni pasivos ajenos. Operaciones orientadas 100% a la marca unipersonal e independiente de la Dra. Jhoana Paola Cabana". Mediante circuitos zk-SNARK PLONK, se certifica solvencia y ratios de liquidez superiores a 2.0x ante licitaciones sin revelar balances bancarios privados.';
                    cites = [
                        { sourceId: 'SRC-ORC-05', sourceTitle: 'Zero-Knowledge Financial Proofs & Procesamiento Efímero', quote: 'Demostración de solvencia patrimonial sin revelar balances bancarios' }
                    ];
                } else if (lowerQ.includes('trm') || lowerQ.includes('dian') || lowerQ.includes('formulario 160') || lowerQ.includes('cambio') || lowerQ.includes('banco')) {
                    reply = 'Basado en [SRC-ORC-06: Oráculo Cambiario TRM & DIAN F.160], el oráculo captura diariamente a las 18:00 COT la TRM oficial certificada por la Superintendencia Financiera. Liquida automáticamente el diferencial cambiario (Art. 288 E.T.) y genera los anexos para el Formulario 160 de la DIAN y el reporte de cuentas de compensación ante el Banco de la República.';
                    cites = [
                        { sourceId: 'SRC-ORC-06', sourceTitle: 'Oráculo Cambiario TRM, Banco de la República & Conciliación DIAN', quote: 'Ingesta de TRM oficial de la SFC y conciliación tributaria F.160' }
                    ];
                } else {
                    reply = `He analizado su consulta contra las 6 fuentes indexadas del cuaderno "Lumina Oráculos: The Decentralized Financial Intelligence Ecosystem". El ecosistema consolida la ingesta sub-segundo en Solana con quórum multi-fuente, blindaje criptográfico de Aislamiento de Flujos (LuminaX Core), tokenización minera con la ANM y pruebas de solvencia ZKP orientadas con absoluta transparencia a la marca soberana de la Dra. Jhoana Paola Cabana.`;
                    cites = [
                        { sourceId: 'SRC-ORC-01', sourceTitle: 'Lumina Oracles Core', quote: 'Inteligencia Financiera Descentralizada' },
                        { sourceId: 'SRC-ORC-02', sourceTitle: 'Protocolo de Aislamiento de Flujos', quote: 'Cortafuegos estricto entre bots y oráculos' }
                    ];
                }
            } else {
                // LUMINAOFSOL GENERAL GROUNDING
                if (lowerQ.includes('cune') || lowerQ.includes('nómina') || lowerQ.includes('dian') || lowerQ.includes('cuds') || lowerQ.includes('radian')) {
                    reply = 'Con base en [SRC-03: Matriz DIAN-NSR Enterprise], el CUNE se calcula bajo la Resolución DIAN 000013/2021 concatenando: NumNE + FecNE + HorNE + ValDev + ValDed + ValTolNE + NitEmisor + DocEmp + ClTec + TipoAmb, procesado bajo SHA-384. Para Documento Soporte se genera el CUDS (Res. 000167/2021) garantizando deducción en Renta (Art. 771-2 E.T.), mientras que RADIAN orquesta los eventos 030, 031 y 032/033 para dotar a la factura de exigibilidad ejecutiva como título valor apto para factoring.';
                    cites = [
                        { sourceId: 'SRC-03', sourceTitle: 'Matriz DIAN-NSR Enterprise 2026-2030', quote: 'Concatenación CUNE SHA-384 oficial' },
                        { sourceId: 'SRC-06', sourceTitle: 'Tesorería Soberana y Modelo LMX', quote: 'Trazabilidad y conciliación F.160' }
                    ];
                } else if (lowerQ.includes('qubit') || lowerQ.includes('cuántico') || lowerQ.includes('2030') || lowerQ.includes('webgpu') || lowerQ.includes('rust')) {
                    reply = 'Según [SRC-01: Proyecto Lumina-Quantum Nexus], el sistema resuelve el cuello de botella cuántico industrial hacia 2030 mediante la simulación de Qubits Virtuales en memoria GPU vía WebGPU y microservicios en Rust Actix-web. No requiere hardware criogénico para cálculos de optimización combinatoria en tiempo real, operando con una latencia de sincronización inferior a 12 ms.';
                    cites = [
                        { sourceId: 'SRC-01', sourceTitle: 'Proyecto Lumina-Quantum Nexus: Arquitectura Industrial 2030', quote: 'Simulación determinística de Qubits Virtuales' },
                        { sourceId: 'SRC-02', sourceTitle: 'Protocolo de Privacidad del Yo & Mirroring', quote: 'Filtro de frecuencia y desacoplamiento de capas' }
                    ];
                } else if (lowerQ.includes('privacidad') || lowerQ.includes('espejo') || lowerQ.includes('yo') || lowerQ.includes('intención')) {
                    reply = 'De acuerdo con [SRC-02: Protocolo de Privacidad del Yo], LuminaOfSol adopta el principio "Acting as a Mirror": procesar realidades sin adueñarse de la esencia del usuario. No almacena intenciones, perfiles psicológicos ni vectores de personalidad en servidores centrales. Las operaciones se aíslan en enclaves locales y se ejecutan con Zero-Knowledge Proofs (ZKP) orientadas exclusivamente a la marca independiente de la Dra. Jhoana Paola Cabana.';
                    cites = [
                        { sourceId: 'SRC-02', sourceTitle: 'Protocolo de Privacidad del Yo & Arquitectura de Ecos', quote: 'Procesar realidades sin poseer la esencia' }
                    ];
                } else if (lowerQ.includes('esmeralda') || lowerQ.includes('mineral') || lowerQ.includes('pre-adámica') || lowerQ.includes('boyacá')) {
                    reply = 'Citando [SRC-04: Inteligencia Mineralógica Pre-Adámica], el análisis geocromático cruza firmas telúricas con bandas espectrales de cromo y vanadio para ubicar vetas hidrotermales no explotadas en Boyacá (Muzo, Chivor) a profundidades de hasta 400 m. Cada hallazgo se sella mediante hashes SHA-256 en la Bóveda de Evidencia Inmutable para proteger la propiedad intelectual previa a la solicitud de concesión.';
                    cites = [
                        { sourceId: 'SRC-04', sourceTitle: 'Inteligencia Mineralógica Pre-Adámica', quote: 'Firmas espectrales y sellado en Bóveda Inmutable' }
                    ];
                } else {
                    reply = `He analizado su consulta contra las 6 fuentes del cuaderno maestro "LUMINAOFSOL". La arquitectura de LuminaOfSol integra de forma sinérgica la ciencia de datos (cimentada en su graduación profesional), el blindaje fiscal DIAN-NSR con criptografía XAdES-EPES, la privacidad del yo sin retención de intenciones y la orquestación industrial cuántica hacia 2030.`;
                    cites = [
                        { sourceId: 'SRC-01', sourceTitle: 'Proyecto Lumina-Quantum Nexus', quote: 'Hoja de ruta industrial 2030' },
                        { sourceId: 'SRC-05', sourceTitle: 'Bitácora de Clase & Legado Profesional', quote: 'Cimiento en ciencia de datos y calidad de código' }
                    ];
                }
            }

            setChatMessages(prev => [
                ...prev,
                {
                    role: 'assistant',
                    text: reply,
                    citations: cites,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
            ]);
            setIsChatThinking(false);
        }, 1100);
    };

    return (
        <div id="nexus-research-hub" className="space-y-6">
            {/* NOTEBOOK SELECTOR TABS (SWITCH BETWEEN THE TWO OFFICIAL NOTEBOOKS) */}
            <div className="p-2 bg-slate-900/90 border border-white/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 backdrop-blur-xl shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 px-2 shrink-0">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span>CUADERNOS GOOGLE NOTEBOOKLM:</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                    {/* Notebook 1: LUMINAOFSOL */}
                    <button
                        id="select-notebook-luminaofsol"
                        onClick={() => setActiveNotebookKey('luminaofsol')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'luminaofsol'
                                ? 'bg-purple-500/25 text-purple-200 border-purple-500/60 shadow-lg shadow-purple-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">LUMINAOFSOL</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Quantum 2030</span>
                        </div>
                    </button>

                    {/* Notebook 2: Lumina Oráculos */}
                    <button
                        id="select-notebook-oraculos"
                        onClick={() => setActiveNotebookKey('oraculos')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'oraculos'
                                ? 'bg-amber-500/25 text-amber-200 border-amber-500/60 shadow-lg shadow-amber-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Oráculos</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Solana Feeds</span>
                        </div>
                    </button>

                    {/* Notebook 3: LuminaX OmniPulse */}
                    <button
                        id="select-notebook-omnipulse"
                        onClick={() => setActiveNotebookKey('omnipulse')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'omnipulse'
                                ? 'bg-emerald-500/25 text-emerald-200 border-emerald-500/60 shadow-lg shadow-emerald-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">OmniPulse</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Global BI</span>
                        </div>
                    </button>

                    {/* Notebook 4: Blockchain & Quantum Ledger */}
                    <button
                        id="select-notebook-ledger"
                        onClick={() => setActiveNotebookKey('ledger')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'ledger'
                                ? 'bg-blue-500/25 text-blue-200 border-blue-500/60 shadow-lg shadow-blue-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Database className="w-3.5 h-3.5 text-blue-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Ledger Dual</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Blockchain/Q</span>
                        </div>
                    </button>

                    {/* Notebook 5: Sentinel Bio-Techno Nexus */}
                    <button
                        id="select-notebook-sentinel"
                        onClick={() => setActiveNotebookKey('sentinel')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'sentinel'
                                ? 'bg-emerald-500/25 text-emerald-200 border-emerald-500/60 shadow-lg shadow-emerald-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Shield className="w-3.5 h-3.5 text-emerald-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Sentinel Nexus</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Bio & LoRa</span>
                        </div>
                    </button>

                    {/* Notebook 6: AEGIS Nexus Sentinel */}
                    <button
                        id="select-notebook-aegis"
                        onClick={() => setActiveNotebookKey('aegis')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'aegis'
                                ? 'bg-blue-500/25 text-blue-200 border-blue-500/60 shadow-lg shadow-blue-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">AEGIS Nexus</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Ojos de Ángel</span>
                        </div>
                    </button>

                    {/* Notebook 7: Forensic & UN Audit Nexus */}
                    <button
                        id="select-notebook-forensic"
                        onClick={() => setActiveNotebookKey('forensic')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'forensic'
                                ? 'bg-slate-500/25 text-slate-200 border-slate-500/60 shadow-lg shadow-slate-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Forensic Nexus</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">UN Audit</span>
                        </div>
                    </button>

                    {/* Notebook 8: Scientific & Techno Nexus */}
                    <button
                        id="select-notebook-scientific"
                        onClick={() => setActiveNotebookKey('scientific')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'scientific'
                                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-500/60 shadow-lg shadow-cyan-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Scientific Nexus</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Techno-Industrial</span>
                        </div>
                    </button>

                    {/* Notebook 9: Aether Nexus & Legacy */}
                    <button
                        id="select-notebook-aether"
                        onClick={() => setActiveNotebookKey('aether')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'aether'
                                ? 'bg-violet-500/25 text-violet-200 border-violet-500/60 shadow-lg shadow-violet-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Infinity className="w-3.5 h-3.5 text-violet-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Aether Nexus</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Legacy & Bio</span>
                        </div>
                    </button>

                    {/* Notebook 10: Audit & Ops Nexus */}
                    <button
                        id="select-notebook-audit"
                        onClick={() => setActiveNotebookKey('audit')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'audit'
                                ? 'bg-emerald-500/25 text-emerald-200 border-emerald-500/60 shadow-lg shadow-emerald-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Audit & Ops</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">System Integrity</span>
                        </div>
                    </button>

                    {/* Notebook 11: Elite Trading & Wealth */}
                    <button
                        id="select-notebook-trading"
                        onClick={() => setActiveNotebookKey('trading')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'trading'
                                ? 'bg-amber-500/25 text-amber-200 border-amber-500/60 shadow-lg shadow-amber-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Elite Trading</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Global Markets</span>
                        </div>
                    </button>

                    {/* Notebook 12: Functional DNA & Binary Core */}
                    <button
                        id="select-notebook-dna"
                        onClick={() => setActiveNotebookKey('dna')}
                        className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 border shrink-0 ${
                            activeNotebookKey === 'dna'
                                ? 'bg-fuchsia-500/25 text-fuchsia-200 border-fuchsia-500/60 shadow-lg shadow-fuchsia-900/30 font-black'
                                : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                        }`}
                    >
                        <Dna className="w-3.5 h-3.5 text-fuchsia-400" />
                        <div className="text-left">
                            <span className="block leading-none text-[10px]">Functional DNA</span>
                            <span className="text-[8px] font-mono text-slate-400 font-normal">Binary Core</span>
                        </div>
                    </button>
                </div>
            </div>

            {/* GOOGLE NOTEBOOKLM DYNAMIC HEADER BANNER */}
            <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${currentNotebook.theme.gradient} border ${currentNotebook.theme.border} p-6 md:p-8 shadow-2xl backdrop-blur-xl transition-all duration-300`}>
                <div className={`absolute -right-16 -top-16 w-64 h-64 ${currentNotebook.theme.glow} rounded-full blur-3xl pointer-events-none`} />
                <div className="absolute right-1/3 -bottom-16 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        {/* Gemini Notebook Logo Style - Inspired by Uploaded Image */}
                        <div className="relative shrink-0">
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
                            <div className="relative w-20 h-20 bg-white rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden border border-white/20">
                                <svg viewBox="0 0 100 100" className={`w-14 h-14 ${currentNotebook.theme.accentText.replace('text-', 'fill-') || 'fill-blue-600'}`}>
                                    <path d="M20 50 C20 20, 80 20, 80 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                                    <path d="M30 55 C30 35, 70 35, 70 55" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
                                    <path d="M40 60 C40 50, 60 50, 60 60" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
                                    <line x1="10" y1="50" x2="20" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.4" />
                                    <line x1="80" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.4" />
                                </svg>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className={`px-3 py-1 ${currentNotebook.theme.badgeBg} border ${currentNotebook.theme.border} ${currentNotebook.theme.badgeText} rounded-full text-[10px] font-mono font-bold flex items-center gap-1.5 uppercase tracking-widest`}>
                                    <Sparkles className={`w-3.5 h-3.5 ${currentNotebook.theme.accentText} animate-pulse`} />
                                    Gemini Research Notebook
                                </span>
                            <span className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-full text-[10px] font-mono font-bold">
                                TITULAR: Dra. Jhoana Paola Cabana
                            </span>
                            <span className="px-2.5 py-1 bg-white/10 text-slate-300 rounded-full text-[10px] font-mono">
                                ID: {currentNotebook.id}
                            </span>
                        </div>

                        <div>
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-none flex items-center gap-3">
                                {activeNotebookKey === 'oraculos' ? (
                                    <TrendingUp className="w-8 h-8 text-amber-400" />
                                ) : activeNotebookKey === 'ledger' ? (
                                    <Database className="w-8 h-8 text-blue-400" />
                                ) : activeNotebookKey === 'omnipulse' ? (
                                    <Layers className="w-8 h-8 text-emerald-400" />
                                ) : activeNotebookKey === 'sentinel' ? (
                                    <Shield className="w-8 h-8 text-emerald-400" />
                                ) : activeNotebookKey === 'aegis' ? (
                                    <Eye className="w-8 h-8 text-blue-400" />
                                ) : activeNotebookKey === 'forensic' ? (
                                    <Lock className="w-8 h-8 text-slate-400" />
                                ) : activeNotebookKey === 'scientific' ? (
                                    <Cpu className="w-8 h-8 text-cyan-400" />
                                ) : activeNotebookKey === 'aether' ? (
                                    <Infinity className="w-8 h-8 text-violet-400" />
                                ) : (
                                    <BookOpen className="w-8 h-8 text-purple-400" />
                                )}
                                Cuaderno: {currentNotebook.title}
                            </h1>
                            <p className="text-sm text-slate-300 font-medium leading-relaxed mt-1 max-w-2xl">
                                {currentNotebook.tagline}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                            <span className="flex items-center gap-1.5">
                                <FileCheck className={`w-3.5 h-3.5 ${currentNotebook.theme.accentText}`} />
                                {currentNotebook.sourceCount} Fuentes Documentales
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="flex items-center gap-1.5">
                                <Hash className="w-3.5 h-3.5 text-cyan-400" />
                                {currentNotebook.wordCount}
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                                Sincronizado en Vivo 2026
                            </span>
                        </div>
                    </div>
                </div>

                {/* ACTIONS: OPEN IN GOOGLE NOTEBOOKLM & QUICK TOOLS */}
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                        <a
                            id="btn-open-notebooklm-external"
                            href={currentNotebook.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`px-5 py-3 bg-gradient-to-r ${currentNotebook.theme.buttonGradient} text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all group`}
                        >
                            <span>Abrir en Google NotebookLM</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>

                        <div className="flex items-center gap-2">
                            <button
                                id="btn-copy-notebook-link"
                                onClick={handleCopyNotebookLink}
                                className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
                                title="Copiar enlace directo de NotebookLM"
                            >
                                {copiedLink ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                        <span className="text-emerald-400 font-bold">¡Copiado!</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Copiar Enlace</span>
                                    </>
                                )}
                            </button>

                            <button
                                id="btn-toggle-sandbox-embed"
                                onClick={() => setActiveTab('preview-embed')}
                                className={`px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-colors border ${
                                    activeTab === 'preview-embed'
                                        ? `${currentNotebook.theme.badgeBg} ${currentNotebook.theme.badgeText} ${currentNotebook.theme.border}`
                                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                                }`}
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Ver Sandbox</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* NAVIGATION SUB-TABS */}
                <div className="flex border-b border-white/10 mt-6 -mb-2 gap-1 overflow-x-auto scrollbar-none">
                    <button
                        id="tab-btn-overview"
                        onClick={() => setActiveTab('overview')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'overview'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <Compass className="w-4 h-4" />
                        Visión General
                    </button>

                    <button
                        id="tab-btn-audio"
                        onClick={() => setActiveTab('audio-deep-dive')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'audio-deep-dive'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <Headphones className="w-4 h-4 text-emerald-400" />
                        Audio Deep Dive (Podcast AI)
                        <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-mono rounded-full font-bold">
                            {currentNotebook.episodes.length} EPISODIOS
                        </span>
                    </button>

                    <button
                        id="tab-btn-sources"
                        onClick={() => setActiveTab('sources')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'sources'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <FolderArchive className="w-4 h-4 text-cyan-400" />
                        Fuentes Grounded ({currentNotebook.sources.length})
                    </button>

                    <button
                        id="tab-btn-chat"
                        onClick={() => setActiveTab('chat')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'chat'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <MessageSquare className="w-4 h-4 text-sky-400" />
                        Preguntas al Cuaderno (Q&A)
                    </button>

                    <button
                        id="tab-btn-studio"
                        onClick={() => setActiveTab('studio')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'studio'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        NotebookLM Studio (Artefactos)
                    </button>

                    <button
                        id="tab-btn-sandbox"
                        onClick={() => setActiveTab('preview-embed')}
                        className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                            activeTab === 'preview-embed'
                                ? `${currentNotebook.theme.badgeText} border-current font-black`
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                        }`}
                    >
                        <Radio className="w-4 h-4 text-rose-400" />
                        Iframe Sandbox
                    </button>

                    {activeNotebookKey === 'audit' && (
                        <button
                            id="tab-btn-audit"
                            onClick={() => setActiveTab('interactive-audit')}
                            className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                                activeTab === 'interactive-audit'
                                    ? 'text-emerald-400 border-emerald-500 font-black'
                                    : 'text-slate-400 border-transparent hover:text-slate-200'
                            }`}
                        >
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            Internal Audit Hub
                        </button>
                    )}

                    {activeNotebookKey === 'trading' && (
                        <button
                            id="tab-btn-trading"
                            onClick={() => setActiveTab('elite-trading')}
                            className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                                activeTab === 'elite-trading'
                                    ? 'text-amber-400 border-amber-500 font-black'
                                    : 'text-slate-400 border-transparent hover:text-slate-200'
                            }`}
                        >
                            <TrendingUp className="w-4 h-4 text-amber-400" />
                            Elite Market View
                        </button>
                    )}

                    {activeNotebookKey === 'dna' && (
                        <button
                            id="tab-btn-dna"
                            onClick={() => setActiveTab('functional-dna')}
                            className={`pb-3 px-4 text-xs uppercase font-bold tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                                activeTab === 'functional-dna'
                                    ? 'text-fuchsia-400 border-fuchsia-500 font-black'
                                    : 'text-slate-400 border-transparent hover:text-slate-200'
                            }`}
                        >
                            <Dna className="w-4 h-4 text-fuchsia-400" />
                            DNA Core Lab
                        </button>
                    )}
                </div>
            </div>

            {/* TAB CONTENT AREA */}
            <AnimatePresence mode="wait">
                {/* 8. FUNCTIONAL DNA CORE LAB */}
                {activeTab === 'functional-dna' && (
                    <motion.div
                        key={`tab-dna-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-8 bg-slate-900/40 border border-white/5 rounded-[40px] space-y-6"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                    <Dna className="w-8 h-8 text-fuchsia-400" />
                                    Functional DNA & Binary Synthesis
                                </h2>
                                <p className="text-xs text-slate-500 font-mono mt-1">
                                    Laboratorio de secuenciación genética y protección de secretos industriales.
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-fuchsia-500/10 text-fuchsia-400 text-[9px] font-bold rounded-lg border border-fuchsia-500/20 uppercase tracking-widest">Sequencing</span>
                                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[9px] font-bold rounded-lg border border-indigo-500/20 uppercase tracking-widest">Binary Mode</span>
                            </div>
                        </div>

                        <FunctionalDnaViz />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Storage Metrics</h4>
                                <div className="space-y-4">
                                    <MetricRow label="Capacity" value="215 PB/g" />
                                    <MetricRow label="Stability" value="99.999%" />
                                    <MetricRow label="Encryption" value="Quantum-Bio" />
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/5 p-6 rounded-3xl md:col-span-2">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Industrial Secret Protocol</h4>
                                <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
                                    Los binarios únicos de LuminaOfSol están codificados en la estructura helicoidal del TecADN. 
                                    Este sustrato permite una inmutabilidad de datos proyectada a 1,000 años, manteniendo 
                                    la integridad del secreto industrial mediante una red de oráculos biológicos descentralizados.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
                {/* 6. INTERACTIVE AUDIT HUB */}
                {activeTab === 'interactive-audit' && (
                    <motion.div
                        key={`tab-audit-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-8 bg-slate-900/40 border border-white/5 rounded-[40px]"
                    >
                        <InternalAuditDashboard />
                    </motion.div>
                )}

                {/* 7. ELITE TRADING HUB */}
                {activeTab === 'elite-trading' && (
                    <motion.div
                        key={`tab-trading-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-8 bg-slate-900/40 border border-white/5 rounded-[40px] space-y-6"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                    <TrendingUp className="w-8 h-8 text-amber-400" />
                                    Elite Market Intelligence
                                </h2>
                                <p className="text-xs text-slate-500 font-mono mt-1">
                                    Visualización de activos soberanos y trading de alta frecuencia.
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[9px] font-bold rounded-lg border border-emerald-500/20 uppercase tracking-widest">Market Open</span>
                                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 text-[9px] font-bold rounded-lg border border-amber-500/20 uppercase tracking-widest">Alpha Active</span>
                            </div>
                        </div>

                        <EliteCandlestickChart />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Market Sentiment</h4>
                                <div className="space-y-4">
                                    <SentimentItem label="Solana RWA" value="84%" type="bullish" />
                                    <SentimentItem label="Global Indices" value="62%" type="bullish" />
                                    <SentimentItem label="Commodities" value="41%" type="bearish" />
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/5 p-6 rounded-3xl md:col-span-2">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Elite Intelligence Feed</h4>
                                <div className="space-y-3">
                                    <p className="text-[11px] text-slate-300 font-medium border-l-2 border-amber-500/40 pl-4 py-1">
                                        Detectada micro-oportunidad en arbitraje de SOL/USDC. Ejecutando protocolo Alpha-Prime.
                                    </p>
                                    <p className="text-[11px] text-slate-300 font-medium border-l-2 border-slate-700 pl-4 py-1">
                                        Rebalanceo de cartera soberana completado. Aumento de exposición en activos inmutables.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                    <motion.div
                        key={`tab-overview-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* 3 HIGHLIGHT CARDS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 bg-slate-900/80 border border-white/10 rounded-2xl relative overflow-hidden group hover:border-purple-500/40 transition-all">
                                <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl w-fit mb-4">
                                    <Headphones className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Podcast AI Grounded</h3>
                                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                    {activeNotebookKey === 'oraculos' 
                                        ? 'Discusiones especializadas sobre oráculos en Solana, mitigación de flash loans, quórum descentralizado y aislamiento de flujos.'
                                        : 'Conversaciones naturales de audio entre dos anfitriones de IA que sintetizan el proyecto cuántico 2030, la homologación DIAN y la soberanía del yo.'
                                    }
                                </p>
                                <button
                                    onClick={() => setActiveTab('audio-deep-dive')}
                                    className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1.5 transition-colors"
                                >
                                    <span>Escuchar Deep Dives</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="p-6 bg-slate-900/80 border border-white/10 rounded-2xl relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                                <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl w-fit mb-4">
                                    <Database className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Fuentes Grounded ({currentNotebook.sourceCount})</h3>
                                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                    {activeNotebookKey === 'oraculos'
                                        ? '6 especificaciones maestras indexadas: Pyth en Solana, Aislamiento de Flujos LuminaX, Catastro ANM (Plata/Bauxita), LBot y ZKP.'
                                        : '6 documentos maestros indexados: Arquitectura cuántica industrial, protocolo de privacidad, regulaciones DIAN (CUNE, CUDS, RADIAN) y bitácora.'
                                    }
                                </p>
                                <button
                                    onClick={() => setActiveTab('sources')}
                                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors"
                                >
                                    <span>Explorar Fuentes Indexadas</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="p-6 bg-slate-900/80 border border-white/10 rounded-2xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
                                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl w-fit mb-4">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">NotebookLM Studio</h3>
                                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                    Generador instantáneo de Documentos Informativos (Briefing Docs), Guías de Estudio con cuestionarios, Líneas de Tiempo 2024-2030 y FAQs.
                                </p>
                                <button
                                    onClick={() => setActiveTab('studio')}
                                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors"
                                >
                                    <span>Abrir Generador de Artefactos</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* FEATURED PODCAST BANNER */}
                        <div className="p-6 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-purple-950/40 border border-emerald-500/30 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                                    <Headphones className="w-8 h-8 text-emerald-400" />
                                </div>
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                                        EPISODIO DESTACADO • NOTEBOOKLM AUDIO DEEP DIVE
                                    </span>
                                    <h4 className="text-base md:text-lg font-bold text-white mt-0.5">
                                        {currentNotebook.episodes[0]?.title}
                                    </h4>
                                    <p className="text-xs text-slate-400 line-clamp-1">
                                        {currentNotebook.episodes[0]?.description}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <button
                                    onClick={() => {
                                        setCurrentEpisodeIndex(0);
                                        setActiveTab('audio-deep-dive');
                                        setIsPlaying(true);
                                    }}
                                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950/40 transition-all"
                                >
                                    <Play className="w-4 h-4 fill-current" />
                                    <span>Reproducir Audio</span>
                                </button>
                            </div>
                        </div>

                        {/* SOURCES DIRECTORY PREVIEW */}
                        <div className="p-6 bg-slate-900/60 border border-white/10 rounded-2xl space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <FolderArchive className="w-5 h-5 text-cyan-400" />
                                    <h3 className="text-base font-bold text-white">
                                        Fuentes Documentales Verificadas ({currentNotebook.sources.length})
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setActiveTab('sources')}
                                    className="text-xs text-cyan-400 hover:text-cyan-300 font-mono font-bold flex items-center gap-1"
                                >
                                    <span>Ver todas las fuentes</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {currentNotebook.sources.map(source => (
                                    <div
                                        key={source.id}
                                        onClick={() => {
                                            setActiveSourceId(source.id);
                                            setActiveTab('sources');
                                        }}
                                        className="p-4 bg-slate-950/60 border border-white/5 hover:border-cyan-500/40 rounded-xl cursor-pointer transition-all group"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="px-2 py-0.5 bg-white/10 text-slate-300 rounded text-[10px] font-mono">
                                                {source.id}
                                            </span>
                                            <span className="text-[10px] font-mono text-cyan-400">
                                                {source.tokens}
                                            </span>
                                        </div>
                                        <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                                            {source.title}
                                        </h4>
                                        <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                                            {source.summary}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 2. AUDIO DEEP DIVE (PODCAST AI) */}
                {activeTab === 'audio-deep-dive' && (
                    <motion.div
                        key={`tab-audio-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* EPISODE SELECTOR CHIPS */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                            {currentNotebook.episodes.map((ep, idx) => (
                                <button
                                    key={ep.id}
                                    onClick={() => {
                                        setCurrentEpisodeIndex(idx);
                                        setCurrentTime(0);
                                    }}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
                                        currentEpisodeIndex === idx
                                            ? `${currentNotebook.theme.badgeBg} ${currentNotebook.theme.badgeText} ${currentNotebook.theme.border} shadow-md`
                                            : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-white/5'
                                    }`}
                                >
                                    <Headphones className="w-3.5 h-3.5" />
                                    <span>{ep.title.split(':')[0]}</span>
                                    <span className="text-[10px] font-mono text-slate-500">({ep.duration})</span>
                                </button>
                            ))}
                        </div>

                        {/* PODCAST PLAYER MAIN DECK */}
                        <div className="p-6 md:p-8 bg-gradient-to-b from-slate-900 via-slate-900/90 to-purple-950/40 border border-purple-500/30 rounded-3xl space-y-6 relative overflow-hidden">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2.5 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-[10px] font-mono font-bold">
                                            NOTEBOOKLM AUDIO OVERVIEW
                                        </span>
                                        <span className="text-xs text-slate-400 font-mono">
                                            Anfitriones: {currentEp.hosts.join(' & ')}
                                        </span>
                                    </div>
                                    <h2 className="text-xl md:text-2xl font-black text-white">
                                        {currentEp.title}
                                    </h2>
                                    <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                                        {currentEp.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        onClick={() => {
                                            const rates = [1.0, 1.25, 1.5, 2.0];
                                            const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
                                            setPlaybackRate(rates[nextIdx]);
                                        }}
                                        className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-slate-300 rounded-lg text-xs font-mono font-bold transition-colors"
                                    >
                                        {playbackRate}x
                                    </button>
                                    <button
                                        onClick={() => setIsMuted(!isMuted)}
                                        className="p-2 bg-white/10 hover:bg-white/15 text-slate-300 rounded-lg transition-colors"
                                    >
                                        {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* ANIMATED WAVEFORM VISUALIZER */}
                            <div className="h-20 bg-black/40 border border-white/10 rounded-2xl p-4 flex items-center justify-center gap-1 overflow-hidden relative">
                                {Array.from({ length: 64 }).map((_, i) => {
                                    const progress = currentTime / currentEp.seconds;
                                    const isPassed = i / 64 <= progress;
                                    const baseHeight = 15 + Math.sin(i * 0.25) * 12 + Math.cos(i * 0.45) * 8;
                                    const height = isPlaying
                                        ? Math.max(8, baseHeight + Math.sin(currentTime * 3 + i) * 16)
                                        : baseHeight;

                                    return (
                                        <div
                                            key={i}
                                            style={{ height: `${Math.min(100, Math.max(10, height))}%` }}
                                            className={`w-1 sm:w-1.5 rounded-full transition-all duration-150 ${
                                                isPassed
                                                    ? 'bg-gradient-to-t from-purple-500 to-emerald-400'
                                                    : 'bg-slate-700/50'
                                            }`}
                                        />
                                    );
                                })}

                                {!isPlaying && (
                                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center">
                                        <span className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-white/10">
                                            Audio en pausa • Presione reproducir para iniciar la discusión IA
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* CONTROLS & TIMELINE */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                                    <span>{formatSeconds(currentTime)}</span>
                                    <span>{currentEp.duration}</span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max={currentEp.seconds}
                                    value={currentTime}
                                    onChange={e => setCurrentTime(Number(e.target.value))}
                                    className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer"
                                />

                                <div className="flex items-center justify-center gap-4 pt-2">
                                    <button
                                        onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                                        className="p-2.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-full transition-colors"
                                        title="Retroceder 10 segundos"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                    </button>

                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="p-4 bg-gradient-to-r from-purple-500 to-emerald-500 hover:from-purple-400 hover:to-emerald-400 text-slate-950 font-black rounded-full shadow-lg shadow-purple-900/40 transition-all hover:scale-105"
                                    >
                                        {isPlaying ? (
                                            <Pause className="w-6 h-6 fill-current" />
                                        ) : (
                                            <Play className="w-6 h-6 fill-current ml-0.5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* LIVE SYNCHRONIZED TRANSCRIPT */}
                            <div className="pt-4 border-t border-white/10 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                                        <List className="w-3.5 h-3.5 text-purple-400" />
                                        Transcripción Grounded Sincronizada
                                    </span>
                                    <span className="text-[10px] font-mono text-slate-500">
                                        Citas directas de fuentes indexadas
                                    </span>
                                </div>

                                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                                    {currentEp.transcript.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="p-3.5 bg-slate-950/60 border border-white/5 rounded-xl space-y-1.5 hover:border-purple-500/30 transition-all"
                                        >
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-bold text-purple-300 font-mono">
                                                    {item.speaker}
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-mono text-slate-500">
                                                        {item.time}
                                                    </span>
                                                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded text-[9px] font-mono font-bold">
                                                        {item.sourceRef}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-xs text-slate-300 leading-relaxed">
                                                "{item.text}"
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 3. SOURCES TAB */}
                {activeTab === 'sources' && (
                    <motion.div
                        key={`tab-sources-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* SEARCH & CATEGORY BAR */}
                        <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="relative w-full md:w-96">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="Buscar en fuentes grounded..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/60"
                                />
                            </div>

                            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
                                <button
                                    onClick={() => setSelectedCategory('all')}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors ${
                                        selectedCategory === 'all'
                                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                                            : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                    }`}
                                >
                                    Todos ({currentNotebook.sources.length})
                                </button>
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors shrink-0 ${
                                            selectedCategory === cat
                                                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                                                : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* SOURCE EXPLORER TWO-PANE LAYOUT */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            {/* Left Pane: Sources List */}
                            <div className="lg:col-span-5 space-y-3">
                                {filteredSources.map(source => {
                                    const isSelected = source.id === activeSource.id;
                                    return (
                                        <div
                                            key={source.id}
                                            onClick={() => setActiveSourceId(source.id)}
                                            className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                                                isSelected
                                                    ? 'bg-slate-900 border-purple-500/60 shadow-lg shadow-purple-950/40'
                                                    : 'bg-slate-950/60 border-white/5 hover:border-white/20'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between text-xs mb-1.5">
                                                <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded font-mono font-bold text-[10px]">
                                                    {source.id}
                                                </span>
                                                <span className="text-[10px] font-mono text-slate-400">
                                                    {source.category} • {source.tokens}
                                                </span>
                                            </div>

                                            <h4 className="text-sm font-bold text-white mb-1">
                                                {source.title}
                                            </h4>
                                            <p className="text-xs text-slate-400 line-clamp-2">
                                                {source.summary}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Right Pane: Source Reader & Citations */}
                            <div className="lg:col-span-7">
                                {activeSource && (
                                    <div className="p-6 md:p-8 bg-slate-900/90 border border-white/10 rounded-3xl space-y-6">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="px-2.5 py-0.5 bg-purple-500/20 text-purple-300 rounded-full text-[10px] font-mono font-bold">
                                                        {activeSource.id}
                                                    </span>
                                                    <span className="text-xs font-mono text-slate-400">
                                                        {activeSource.category}
                                                    </span>
                                                    <span className="text-slate-600">•</span>
                                                    <span className="text-xs font-mono text-slate-400">
                                                        {activeSource.tokens}
                                                    </span>
                                                </div>
                                                <h3 className="text-lg md:text-xl font-black text-white">
                                                    {activeSource.title}
                                                </h3>
                                            </div>

                                            <a
                                                href={currentNotebook.previewUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 rounded-xl text-xs font-mono flex items-center gap-1.5 shrink-0 transition-colors"
                                            >
                                                <span>Ver en NotebookLM</span>
                                                <ArrowUpRight className="w-3.5 h-3.5" />
                                            </a>
                                        </div>

                                        {/* Grounded Citations Box */}
                                        <div className="p-4 bg-purple-950/30 border border-purple-500/30 rounded-2xl space-y-2">
                                            <span className="text-[10px] font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                                                <Bookmark className="w-3.5 h-3.5 text-purple-400" />
                                                Citas Clave Extraídas (Grounded Citations)
                                            </span>
                                            <div className="space-y-2">
                                                {activeSource.citations.map((c, i) => (
                                                    <div key={i} className="text-xs text-slate-300 bg-black/30 p-2.5 rounded-lg border border-white/5">
                                                        <p className="font-semibold text-purple-200">"{c.quote}"</p>
                                                        <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{c.context}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Full Text Document Viewer */}
                                        <div className="space-y-3">
                                            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                                                <FileText className="w-3.5 h-3.5 text-slate-400" />
                                                Texto Completo de la Fuente Indexada
                                            </span>
                                            <div className="p-5 bg-black/40 border border-white/5 rounded-2xl max-h-96 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                                                {activeSource.fullText}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 4. GROUNDED CHAT TAB */}
                {activeTab === 'chat' && (
                    <motion.div
                        key={`tab-chat-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* CHAT MESSAGES DISPLAY */}
                        <div className="p-6 bg-slate-900/90 border border-white/10 rounded-3xl space-y-4 min-h-[420px] max-h-[560px] overflow-y-auto flex flex-col justify-between">
                            <div className="space-y-4">
                                {chatMessages.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                                    >
                                        <div
                                            className={`p-4 rounded-2xl max-w-2xl text-xs leading-relaxed space-y-2.5 ${
                                                msg.role === 'user'
                                                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/30'
                                                    : 'bg-slate-950 border border-white/10 text-slate-200 shadow-xl'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-4 text-[10px] opacity-75 font-mono">
                                                <span className="font-bold uppercase">
                                                    {msg.role === 'user' ? 'Dra. Jhoana Cabana' : 'NotebookLM Grounded AI'}
                                                </span>
                                                <span>{msg.timestamp}</span>
                                            </div>

                                            <p className="whitespace-pre-wrap">{msg.text}</p>

                                            {msg.citations && msg.citations.length > 0 && (
                                                <div className="pt-2 border-t border-white/10 space-y-1">
                                                    <span className="text-[10px] font-mono text-purple-300 font-bold block">
                                                        Fuentes Consultadas:
                                                    </span>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {msg.citations.map((cite, cIdx) => (
                                                            <span
                                                                key={cIdx}
                                                                className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded text-[9px] font-mono"
                                                            >
                                                                [{cite.sourceId}] {cite.sourceTitle}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {isChatThinking && (
                                    <div className="flex items-center gap-2 text-xs font-mono text-purple-400 animate-pulse p-3 bg-purple-950/20 border border-purple-500/20 rounded-xl w-fit">
                                        <Sparkles className="w-4 h-4 animate-spin" />
                                        <span>Consultando índice vectorial de {currentNotebook.title}...</span>
                                    </div>
                                )}
                            </div>

                            {/* CHAT PROMPT SUGGESTIONS */}
                            <div className="pt-4 border-t border-white/10 space-y-2">
                                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                                    Preguntas Sugeridas Grounded:
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {currentNotebook.sampleQuestions.map((q, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSendQuestion(q)}
                                            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl text-xs transition-colors text-left"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* INPUT BOX */}
                        <div className="p-3 bg-slate-900 border border-white/10 rounded-2xl flex items-center gap-3">
                            <input
                                type="text"
                                placeholder={`Hacer una pregunta sobre ${currentNotebook.title}...`}
                                value={chatInput}
                                onChange={e => setChatInput(e.target.value)}
                                onKeyDown={e => {
                                    if (e.key === 'Enter') handleSendQuestion();
                                }}
                                className="flex-1 bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none px-3"
                            />
                            <button
                                onClick={() => handleSendQuestion()}
                                disabled={!chatInput.trim() || isChatThinking}
                                className="p-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl transition-colors shrink-0 shadow-lg shadow-purple-900/30"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* 5. STUDIO (ARTEFACTOS GENERADOS) */}
                {activeTab === 'studio' && (
                    <motion.div
                        key={`tab-studio-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        {/* STUDIO SUB-TABS */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                            <button
                                onClick={() => setStudioTab('briefing')}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                                    studioTab === 'briefing'
                                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                                        : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-white/5'
                                }`}
                            >
                                <FileText className="w-3.5 h-3.5" />
                                <span>Documento Informativo (Briefing)</span>
                            </button>

                            <button
                                onClick={() => setStudioTab('study-guide')}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                                    studioTab === 'study-guide'
                                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                                        : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-white/5'
                                }`}
                            >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>Guía de Estudio & Cuestionario</span>
                            </button>

                            <button
                                onClick={() => setStudioTab('timeline')}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                                    studioTab === 'timeline'
                                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                                        : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-white/5'
                                }`}
                            >
                                <Clock className="w-3.5 h-3.5" />
                                <span>Línea de Tiempo 2024 - 2030</span>
                            </button>

                            <button
                                onClick={() => setStudioTab('faq')}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                                    studioTab === 'faq'
                                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                                        : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-white/5'
                                }`}
                            >
                                <HelpCircle className="w-3.5 h-3.5" />
                                <span>Preguntas Frecuentes (FAQ)</span>
                            </button>
                        </div>

                        {/* STUDIO DOCUMENT VIEWER */}
                        <div className="p-6 md:p-8 bg-slate-900/90 border border-white/10 rounded-3xl space-y-4">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <div>
                                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                                        ARTEFACTO OFICIAL DE NOTEBOOKLM STUDIO
                                    </span>
                                    <h3 className="text-lg font-bold text-white mt-0.5">
                                        {studioTab === 'briefing' && 'Documento Informativo Ejecutivo'}
                                        {studioTab === 'study-guide' && 'Guía de Estudio y Protocolos de Auditoría'}
                                        {studioTab === 'timeline' && 'Línea de Tiempo Estratégica 2024-2030'}
                                        {studioTab === 'faq' && 'Preguntas Frecuentes Grounded'}
                                    </h3>
                                </div>

                                <button
                                    onClick={() => {
                                        const text = studioTab === 'briefing'
                                            ? currentNotebook.studioDocs.briefing
                                            : studioTab === 'study-guide'
                                            ? currentNotebook.studioDocs.studyGuide
                                            : studioTab === 'timeline'
                                            ? currentNotebook.studioDocs.timeline
                                            : currentNotebook.studioDocs.faq;
                                        handleCopyStudioText(text);
                                    }}
                                    className="px-4 py-2 bg-white/10 hover:bg-white/15 text-slate-200 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors"
                                >
                                    {copiedStudioDoc ? (
                                        <>
                                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                                            <span className="text-emerald-400 font-bold">¡Copiado!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                                            <span>Copiar Documento Markdown</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="p-6 bg-slate-950 rounded-2xl border border-white/5 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap max-h-[500px] overflow-y-auto">
                                {studioTab === 'briefing' && currentNotebook.studioDocs.briefing}
                                {studioTab === 'study-guide' && currentNotebook.studioDocs.studyGuide}
                                {studioTab === 'timeline' && currentNotebook.studioDocs.timeline}
                                {studioTab === 'faq' && currentNotebook.studioDocs.faq}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 6. IFRAME SANDBOX EMBED TAB */}
                {activeTab === 'preview-embed' && (
                    <motion.div
                        key={`tab-embed-${activeNotebookKey}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1">
                                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                    <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                                    Google NotebookLM Preview Link & Embed Sandbox
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Enlace oficial para: <strong>{currentNotebook.title}</strong>
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <a
                                    href={currentNotebook.previewUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-purple-900/30 transition-all"
                                >
                                    <span>Abrir en Pestaña Nueva</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        {/* SANDBOX EMBED FRAME */}
                        <div className="border border-white/10 rounded-3xl overflow-hidden bg-slate-950 shadow-2xl">
                            <div className="p-3 bg-slate-900 border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <span className="text-slate-500">|</span>
                                    <span className="text-slate-300 font-mono">{currentNotebook.previewUrl}</span>
                                </div>
                                <span className="text-[10px] text-emerald-400">SECURE GOOGLE WORKSPACE SSL</span>
                            </div>

                            <div className="p-10 text-center space-y-4">
                                <div className={`w-16 h-16 ${currentNotebook.theme.badgeBg} rounded-full flex items-center justify-center mx-auto text-amber-400`}>
                                    {activeNotebookKey === 'oraculos' ? (
                                        <TrendingUp className="w-8 h-8 text-amber-400" />
                                    ) : (
                                        <BookOpen className="w-8 h-8 text-purple-400" />
                                    )}
                                </div>
                                <div className="max-w-lg mx-auto space-y-2">
                                    <h3 className="text-xl font-bold text-white">Google NotebookLM: {currentNotebook.title}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        ID: <code>{currentNotebook.id}</code><br />
                                        Sesión autorizada para <strong>{currentNotebook.owner}</strong> ({currentNotebook.email}).<br />
                                        Debido a las directivas de seguridad CSP de las cuentas corporativas de Google Workspace, el entorno oficial de NotebookLM se lanza en una ventana segura con credenciales autorizadas.
                                    </p>
                                </div>
                                <div className="flex items-center justify-center gap-3 pt-2">
                                    <a
                                        href={currentNotebook.previewUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-900/40 transition-all"
                                    >
                                        <span>Lanzar {currentNotebook.shortTitle} en NotebookLM</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NexusResearchHub;

const SentimentItem: React.FC<{ label: string; value: string; type: 'bullish' | 'bearish' }> = ({ label, value, type }) => (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
        <span className="text-[10px] text-slate-400 uppercase font-medium">{label}</span>
        <div className="flex items-center gap-2">
            <span className={`text-[10px] font-mono font-bold ${type === 'bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {type === 'bullish' ? '↑' : '↓'} {value}
            </span>
        </div>
    </div>
);

const MetricRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
        <span className="text-[10px] text-slate-400 uppercase font-medium">{label}</span>
        <span className="text-[10px] font-mono font-bold text-white">{value}</span>
    </div>
);
