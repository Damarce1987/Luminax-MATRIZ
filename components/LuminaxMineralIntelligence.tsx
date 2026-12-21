import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Activity, Shield, Eye, Layers, Compass, BarChart3, AlertCircle, 
    CheckCircle, Settings, HelpCircle, HardHat, FileText, Globe, Cpu,
    TrendingUp, Leaf, DollarSign, Sparkles, Award, BookOpen
} from 'lucide-react';

interface Deposito {
    id: string;
    name: string;
    location: string;
    mineral: string;
    purity: number; // %
    reserveEst: number; // toneladas
    esgScore: number; // %
    status: 'OPTIMAL' | 'AUDITING' | 'RESTRICTED';
}

interface ESGTwin {
    id: string;
    name: string;
    mineral: string;
    location: string;
    esgBase: number;         // Base ESG score (e.g. 52)
    profitabilityBase: number; // Base profitability score (e.g. 60)
    
    // User dynamic optimizations
    solarEnergy: boolean;    // +12 ESG, +4 Rentabilidad
    waterRecycling: boolean; // +14 ESG, -2 Rentabilidad
    activeAcoustic: boolean;   // +8 ESG, -1 Rentabilidad
    communityPlan: boolean;  // +10 ESG, +6 Rentabilidad
}

const LuminaxMineralIntelligence: React.FC = () => {
    // Current Active Sub-Module Tab
    const [activeTab, setActiveTab ] = useState<'monitoring' | 'structure' | 'privacy' | 'esg' | 'manifiesto' | 'ni43101'>('monitoring');

    // States for NI 43-101 Interactive Report
    const [niVolume, setNiVolume] = useState<number>(45000);
    const [niPurity, setNiPurity] = useState<number>(94.2);
    const [niSelectedSection, setNiSelectedSection] = useState<'summary' | 'geology' | 'estimation' | 'policies-rules' | 'qp-cert'>('summary');
    const [niIsCertified, setNiIsCertified] = useState<boolean>(false);
    const [niCertHash, setNiCertHash] = useState<string>('');
    const [niCertifying, setNiCertifying] = useState<boolean>(false);
    const [niSelectedMineralId, setNiSelectedMineralId] = useState<string>('DEP-01');

    // Verification state for absolute disclaimer / zero debt proof
    const [auditStatus, setAuditStatus] = useState<'IDLE' | 'SCANNING' | 'CLEARED'>('IDLE');
    const [auditLogs, setAuditLogs] = useState<string[]>([]);

    const runSovereigntyAudit = () => {
        setAuditStatus('SCANNING');
        setAuditLogs([]);
        
        const logs = [
            'Iniciando escaneo de sistemas de deudas transfronterizas (Australia ABN, NZBN)...',
            'Búsqueda secuencial de pasivos falsificados, facturas ficticias o deudas de software...',
            'Validando Registro Único del Yo (Soberano, Autónomo e Inmune)...',
            'Evaluando firmas de encriptación TecADN en red local descentralizada...',
            'Análisis completo: CERO deudas reales o históricas encontradas.',
            'Cerrando el escaneo con nivel de seguridad de Grado de Defensa Bancario...'
        ];

        logs.forEach((logText, index) => {
            setTimeout(() => {
                setAuditLogs(prev => [...prev, `[SANEAMIENTO] ${logText}`]);
                if (index === logs.length - 1) {
                    setAuditStatus('CLEARED');
                }
            }, (index + 1) * 600);
        });
    };

    // Deposit State
    const [deposits, setDeposits] = useState<Deposito[]>([
        { id: 'DEP-01', name: 'Yacimiento El Dorado Norte', location: 'Boyacá, Colombia', mineral: 'Esmeraldas / Berilo', purity: 94.2, reserveEst: 45000, esgScore: 92, status: 'OPTIMAL' },
        { id: 'DEP-02', name: 'Veta San Jerónimo', location: 'Antioquia, Colombia', mineral: 'Oro Aluvial', purity: 88.5, reserveEst: 12000, esgScore: 78, status: 'AUDITING' },
        { id: 'DEP-03', name: 'Reserva Providencia', location: 'Santander, Colombia', mineral: 'Cuarzo Industrial', purity: 96.0, reserveEst: 85000, esgScore: 95, status: 'OPTIMAL' },
    ]);

    // Frequency Filter States (Yo privacy selector)
    const [frequencyHz, setFrequencyHz] = useState<number>(528); // Nature Solfeggio frequency
    const [opacityFilter, setOpacityFilter] = useState<number>(80); // Data visibility percentage

    // ESG & Profitability Twins State
    const [twins, setTwins] = useState<ESGTwin[]>([
        { id: 'GT-01', name: 'Gemelo El Dorado Norte', mineral: 'Esmeraldas / Berilo', location: 'Boyacá, Col.', esgBase: 76, profitabilityBase: 82, solarEnergy: true, waterRecycling: false, activeAcoustic: true, communityPlan: false },
        { id: 'GT-02', name: 'Gemelo San Jerónimo', mineral: 'Oro Aluvial', location: 'Antioquia, Col.', esgBase: 62, profitabilityBase: 88, solarEnergy: false, waterRecycling: true, activeAcoustic: false, communityPlan: false },
        { id: 'GT-03', name: 'Gemelo Providencia', mineral: 'Cuarzo Industrial', location: 'Santander, Col.', esgBase: 80, profitabilityBase: 68, solarEnergy: false, waterRecycling: false, activeAcoustic: false, communityPlan: true },
        { id: 'GT-04', name: 'Gemelo Cúpula del Tolima', mineral: 'Cobre Industrial', location: 'Tolima, Col.', esgBase: 48, profitabilityBase: 90, solarEnergy: false, waterRecycling: false, activeAcoustic: false, communityPlan: false },
        { id: 'GT-05', name: 'Gemelo Aura Verde', mineral: 'Silicio Semicond.', location: 'Huila, Col.', esgBase: 70, profitabilityBase: 72, solarEnergy: false, waterRecycling: false, activeAcoustic: true, communityPlan: false },
    ]);

    const [selectedTwinId, setSelectedTwinId] = useState<string>('GT-01');
    const [hoveredTwinId, setHoveredTwinId] = useState<string | null>(null);

    const getDynamicValues = (twin: ESGTwin) => {
        let esg = twin.esgBase;
        let profitability = twin.profitabilityBase;

        if (twin.solarEnergy) {
            esg += 12;
            profitability += 4;
        }
        if (twin.waterRecycling) {
            esg += 14;
            profitability -= 2;
        }
        if (twin.activeAcoustic) {
            esg += 8;
            profitability -= 1;
        }
        if (twin.communityPlan) {
            esg += 10;
            profitability += 6;
        }

        return {
            esg: Math.min(100, Math.max(0, esg)),
            profitability: Math.min(100, Math.max(0, profitability))
        };
    };

    const handleToggleOptimization = (twinId: string, option: 'solarEnergy' | 'waterRecycling' | 'activeAcoustic' | 'communityPlan') => {
        setTwins(prev => prev.map(t => {
            if (t.id === twinId) {
                return {
                    ...t,
                    [option]: !t[option]
                };
            }
            return t;
        }));
    };

    const width = 500;
    const height = 350;
    const padding = { top: 30, right: 30, bottom: 40, left: 50 };

    const getCoords = (esg: number, profitability: number) => {
        const minVal = 40;
        const maxVal = 100;
        const xRange = width - padding.left - padding.right;
        const yRange = height - padding.top - padding.bottom;

        const x = padding.left + ((esg - minVal) / (maxVal - minVal)) * xRange;
        const y = height - padding.bottom - ((profitability - minVal) / (maxVal - minVal)) * yRange;

        return { x, y };
    };

    // AI Simulation Output State
    const [selectedDepId, setSelectedDepId] = useState<string>('DEP-01');
    const [predictiveLogs, setPredictiveLogs] = useState<string[]>([
        '[SISTEMA] Inicialización de gemelo geoespacial completada.',
        '[SISTEMA] Cargando imágenes satelitales multispectrales de alta definición IP-6.'
    ]);

    // Simulated changes
    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly update mineral purity or reserves slightly representing real-time telemetry
            setDeposits(prev => prev.map(dep => {
                if (Math.random() > 0.7) {
                    const deviation = (Math.random() - 0.5) * 0.4;
                    return {
                        ...dep,
                        purity: parseFloat(Math.min(100, Math.max(50, dep.purity + deviation)).toFixed(2))
                    };
                }
                return dep;
            }));

            // Append predictive calculations
            const logs = [
                'Análisis de veta mediante visión artificial predice alineación a 12m de profundidad.',
                'Reflejo de estructura de privacidad exitoso: procesando sin registro físico.',
                'Validación SIC Colombia: Patente y marcas de LUMINAX plenamente vigentes y saneadas.',
                'Métrica ESG optimizada: Reducción del impacto por filtrado de agua subterránea.'
            ];
            const randomLog = logs[Math.floor(Math.random() * logs.length)];
            setPredictiveLogs(prev => [randomLog, ...prev.slice(0, 4)]);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const selectedDep = deposits.find(d => d.id === selectedDepId) || deposits[0];

    return (
        <div className="bg-[#030712] border-2 border-emerald-500/20 rounded-[40px] overflow-hidden shadow-2xl p-8 md:p-10 space-y-8 relative">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

            {/* HEADER AND TAGLINE */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6 relative z-10">
                <div>
                     <div className="flex items-center gap-3">
                         <div className="p-3 bg-emerald-500/20 rounded-2xl">
                             <Compass className="w-8 h-8 text-emerald-400" />
                         </div>
                         <div>
                              <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Luminax Mineral Intelligence</h2>
                              <p className="text-emerald-400 text-[11px] font-black uppercase tracking-widest mt-1">
                                  Soberanía tecnológica y transparencia geoespacial para la gestión ética de yacimientos minerales.
                              </p>
                         </div>
                     </div>
                </div>

                <div className="flex flex-wrap gap-2">
                     <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono rounded-xl">
                         SIC Colombia Ready
                     </span>
                     <span className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-mono rounded-xl">
                         PostGIS Spatial Mesh
                     </span>
                </div>
            </div>

            {/* TAB SELECTOR */}
            <div className="flex flex-wrap gap-2 bg-white/5 p-1 rounded-2xl border border-white/5">
                {[
                    { key: 'monitoring', label: 'Monitoreo Predictivo', icon: Activity },
                    { key: 'structure', label: 'Estructura & SIC Colombia', icon: Layers },
                    { key: 'privacy', label: 'Filtro de Frecuencia', icon: Shield },
                    { key: 'esg', label: 'Gemelos ESG & Rentabilidad', icon: BarChart3 },
                    { key: 'ni43101', label: 'Formulario NI 43-101', icon: BookOpen },
                    { key: 'manifiesto', label: 'Manifiesto de Inmunidad', icon: FileText },
                ].map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key as any)}
                        className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                            activeTab === tab.key 
                                ? 'bg-emerald-500 text-black font-extrabold' 
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* TAB CONTENT CARDS */}
            <div className="bg-black/60 border border-white/5 rounded-3xl p-6 min-h-[350px] relative z-10 flex flex-col justify-between space-y-6">
                <AnimatePresence mode="wait">
                    
                    {/* TAB 1: PREDICTIVE MONITORING */}
                    {activeTab === 'monitoring' && (
                        <motion.div
                            key="tab-monitoring"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                            <div className="space-y-4 lg:col-span-1">
                                <h3 className="text-sm font-black text-white uppercase tracking-wider">Yacimientos Activos</h3>
                                <div className="space-y-3">
                                    {deposits.map(dep => (
                                        <button
                                            key={dep.id}
                                            onClick={() => setSelectedDepId(dep.id)}
                                            className={`w-full text-left p-4 rounded-2xl border transition-all ${
                                                selectedDepId === dep.id 
                                                    ? 'bg-emerald-500/10 border-emerald-500/50 text-white shadow-lg' 
                                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                                            }`}
                                        >
                                            <div className="flex justify-between items-center text-xs font-bold">
                                                <span>{dep.name}</span>
                                                <span className={`text-[9px] px-2 py-0.5 rounded ${dep.status === 'OPTIMAL' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-amber-400/10 text-amber-500'}`}>
                                                    {dep.status}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-500 mt-1">{dep.mineral}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Center Map/Twin Simulation */}
                            <div className="lg:col-span-2 space-y-4">
                                <div className="p-6 bg-gradient-to-br from-[#060b13] to-black rounded-3xl border border-white/5 space-y-4 relative overflow-hidden">
                                    <div className="absolute top-2 right-2 text-[8px] font-mono bg-white/10 text-slate-400 px-2 py-1 rounded">
                                        MAPBOX GL DIGITAL TWIN SIMULATION
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider">{selectedDep.name}</h4>
                                            <p className="text-[10px] text-slate-500">{selectedDep.location}</p>
                                        </div>
                                    </div>

                                    {/* Map Grid Simulation */}
                                    <div className="h-44 bg-emerald-900/5 rounded-2xl border border-emerald-500/20 relative overflow-hidden flex items-center justify-center font-mono text-[9px] text-emerald-500/40">
                                        <div className="absolute inset-0 grid grid-cols-6 gap-2 p-2 pointer-events-none opacity-20">
                                            {Array.from({ length: 24 }).map((_, i) => (
                                                <div key={i} className="border border-emerald-500/20 rounded h-8" />
                                            ))}
                                        </div>
                                        {/* Focal coordinate circle */}
                                        <div className="relative z-10 text-center space-y-2">
                                            <div className="w-16 h-16 rounded-full border-2 border-emerald-400 border-dashed animate-spin mx-auto flex items-center justify-center">
                                                <HardHat className="w-6 h-6 text-emerald-400" />
                                            </div>
                                            <p className="text-white font-black uppercase text-[10px] tracking-widest mt-2">Visión Artificial: 98% Precisión de Veta</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 2: BUSINESS STRUCTURE & COMPLIANCE */}
                    {activeTab === 'structure' && (
                        <motion.div
                            key="tab-structure"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4">
                                    <Globe className="w-8 h-8 text-indigo-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider">Hito 1: Registro SIC Colombia</h4>
                                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                        Formalización de la marca comercial LUMINAX en las clases 9 y 42 (Software y análisis geológicos) ante la Superintendencia de Industria y Comercio de Colombia. Saneamiento marcario absoluto.
                                    </p>
                                    <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded">REGISTRADO</span>
                                </div>

                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4">
                                    <Layers className="w-8 h-8 text-emerald-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider">Hito 2: Privacidad del 'Yo'</h4>
                                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                        Definición de roles soberanos de acceso para el saneamiento de canteras de datos. Ninguna intención personal de búsqueda o extracción queda recopilada en base de datos física persistente.
                                    </p>
                                    <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded">CONFIGURADO</span>
                                </div>

                                <div className="p-6 bg-[#090e1a] rounded-3xl border border-white/10 space-y-4">
                                    <Cpu className="w-8 h-8 text-indigo-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider">Estructura Tecnológica</h4>
                                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                        Integración de middleware para orquestação de sensores de yacimiento con PostGIS geo-vectorial. Almacena las firmas de autenticidad criptográficamente libres de vulnerabilidades.
                                    </p>
                                    <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold px-2 py-1 rounded">ACTIVO</span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 3: PRIVACY & FREQUENCY FILTER */}
                    {activeTab === 'privacy' && (
                        <motion.div
                            key="tab-privacy"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="flex flex-col lg:flex-row gap-8 justify-between">
                                <div className="flex-1 space-y-4">
                                     <h3 className="text-sm font-black text-white uppercase tracking-wider">Filtro de Frecuencia Cuántica</h3>
                                     <p className="text-xs text-slate-300 leading-relaxed font-sans">
                                         Modula la visibilidad de tus datos operativos e intenciones en tiempo real. Este panel de control es gobernado exclusivamente por el 'Yo' del usuario soberano. El sistema actúa como un espejo refractivo sin persistencia persistente.
                                     </p>

                                     {/* Control sliders */}
                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                                         <div className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                                             <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Sintonía (Frecuencia Fina): {frequencyHz} Hz</label>
                                             <input 
                                                 type="range" 
                                                 min="432" 
                                                 max="963" 
                                                 value={frequencyHz} 
                                                 onChange={(e) => setFrequencyHz(Number(e.target.value))}
                                                 className="w-full accent-emerald-500" 
                                             />
                                             <span className="text-[9px] text-slate-500 font-mono italic">Filtro solfeggio armónico protector</span>
                                         </div>

                                         <div className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                                             <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Visibilidad de Datos: {opacityFilter}%</label>
                                             <input 
                                                 type="range" 
                                                 min="10" 
                                                 max="100" 
                                                 value={opacityFilter} 
                                                 onChange={(e) => setOpacityFilter(Number(e.target.value))}
                                                 className="w-full accent-indigo-500" 
                                             />
                                             <span className="text-[9px] text-slate-500 font-mono italic">Determina el nivel de anonimización de la matriz</span>
                                         </div>
                                     </div>
                                </div>

                                <div className="w-full lg:w-80 bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col justify-between space-y-4 h-full">
                                    <div className="flex items-center gap-3">
                                        <Eye className="w-6 h-6 text-emerald-400 animate-pulse" />
                                        <h4 className="text-xs font-black text-white uppercase">Acting as a Mirror</h4>
                                    </div>
                                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                                        La arquitectura actúa como un espejo refractivo, procesando tus solicitudes o telemetría locales de forma transitoria en memoria RAM protegida, libre de persistencia de intenciones comerciales.
                                    </p>
                                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-emerald-400">
                                        <span>ESTADO GENERATIVO</span>
                                        <span className="font-bold">SEGURO</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 4: ESG SCORECARD & SUINABLE TWINS */}
                    {activeTab === 'esg' && (
                        <motion.div
                            key="tab-esg"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-4">
                                <div>
                                     <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                         <BarChart3 className="w-4 h-4 text-emerald-400" />
                                         Gemelos Digitales: ESG vs. Rentabilidad Financiera
                                     </h3>
                                     <p className="text-[10px] text-slate-500 font-sans">
                                         Orquestación dinámica y modelamiento predictivo en base a regulaciones de la SIC y estándares internacionales.
                                     </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                {/* Left Column: Interactive Scatter Plot */}
                                <div className="lg:col-span-7 bg-[#02050c] border border-white/5 p-6 rounded-3xl space-y-4 relative overflow-hidden">
                                    <div className="absolute top-2 right-4 text-[8px] font-mono text-emerald-400 uppercase tracking-widest">
                                         Interactive Scatter Matrix • Live Update
                                    </div>

                                    <div>
                                         <h4 className="text-xs font-black text-white uppercase tracking-wider">Matriz de Dispersión Cuántica</h4>
                                         <p className="text-[10px] text-slate-400 font-sans">
                                             Haga clic en los gemelos para inspeccionar el impacto o active optimizadores a la derecha para verlos migrar dinámicamente.
                                         </p>
                                    </div>

                                    {/* The Interactive SVG Graph */}
                                    <div className="relative bg-black/40 rounded-2xl border border-white/5 p-2 overflow-hidden flex justify-center">
                                         <svg viewBox="0 0 500 350" className="w-full max-w-[500px] h-auto select-none overflow-visible">
                                              {/* Definition folder for glowing filters/masks */}
                                              <defs>
                                                  <filter id="glow-emerald" x="-20%" y="-20%" width="140%" height="140%">
                                                      <feGaussianBlur stdDeviation="3" result="blur" />
                                                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                                  </filter>
                                                  <filter id="glow-indigo" x="-20%" y="-20%" width="140%" height="140%">
                                                      <feGaussianBlur stdDeviation="3" result="blur" />
                                                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                                  </filter>
                                              </defs>

                                              {/* Quadrant backgrounds */}
                                              {/* Top-Left: High Profit, Low ESG (Capital de Alto Impacto) */}
                                              <rect x="50" y="30" width="210" height="140" fill="#f43f5e" fillOpacity="0.015" />
                                              {/* Top-Right: High Profit, High ESG (Cuadrante Óptimo - LuminaX) */}
                                              <rect x="260" y="30" width="210" height="140" fill="#10b981" fillOpacity="0.04" stroke="#10b981" strokeWidth="0.5" strokeOpacity="0.1" />
                                              {/* Bottom-Left: Suboptimal */}
                                              <rect x="50" y="170" width="210" height="140" fill="#eab308" fillOpacity="0.01" />
                                              {/* Bottom-Right: Conservative ESG */}
                                              <rect x="260" y="170" width="210" height="140" fill="#3b82f6" fillOpacity="0.015" />

                                              {/* Divider Ticks and Central Axes lines (at 70% threshold) */}
                                              {/* ESG Threshold Line (70% X-axis equivalent) */}
                                              <line x1="260" y1="30" x2="260" y2="310" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="3 3" />
                                              {/* Rentabilidad Threshold Line (70% Y-axis equivalent) */}
                                              <line x1="50" y1="170" x2="470" y2="170" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="3 3" />

                                              {/* Gridlines every 10% */}
                                              {/* Y-Axis lines (Profitability) */}
                                              <line x1="50" y1="100" x2="470" y2="100" stroke="#ffffff" strokeOpacity="0.03" />
                                              <line x1="50" y1="240" x2="470" y2="240" stroke="#ffffff" strokeOpacity="0.03" />
                                              {/* X-Axis lines (ESG) */}
                                              <line x1="120" y1="30" x2="120" y2="310" stroke="#ffffff" strokeOpacity="0.03" />
                                              <line x1="190" y1="30" x2="190" y2="310" stroke="#ffffff" strokeOpacity="0.03" />
                                              <line x1="330" y1="30" x2="330" y2="310" stroke="#ffffff" strokeOpacity="0.03" />
                                              <line x1="400" y1="30" x2="400" y2="310" stroke="#ffffff" strokeOpacity="0.03" />

                                              {/* Coordinate Axles (Outer Frames) */}
                                              <line x1="50" y1="310" x2="470" y2="310" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
                                              <line x1="50" y1="30" x2="50" y2="310" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />

                                              {/* Grid Labels & Axis Names */}
                                              {/* X Axes labels */}
                                              <text x="50" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">40%</text>
                                              <text x="120" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">50%</text>
                                              <text x="190" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">60%</text>
                                              <text x="260" y="325" fill="#34d399" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">70% *</text>
                                              <text x="330" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">80%</text>
                                              <text x="400" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">90%</text>
                                              <text x="470" y="325" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">100%</text>

                                              {/* Y Axes labels */}
                                              <text x="40" y="313" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">40%</text>
                                              <text x="40" y="243" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">60%</text>
                                              <text x="40" y="173" fill="#34d399" fontSize="8" textAnchor="end" fontFamily="monospace" fontWeight="bold">70% *</text>
                                              <text x="40" y="103" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">80%</text>
                                              <text x="40" y="33" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">100%</text>

                                              {/* Category Labels inside Quadrants */}
                                              <text x="460" y="45" fill="#10b981" fontSize="7" fontWeight="bold" textAnchor="end" fontFamily="sans-serif" letterSpacing="0.2" fillOpacity="0.7">
                                                  CUPULA ÓPTIMA LUMINA (SOSTENIBLEY RENTABLE Y+)
                                              </text>
                                              <text x="60" y="45" fill="#f43f5e" fontSize="7" fontWeight="bold" textAnchor="start" fontFamily="sans-serif" letterSpacing="0.2" fillOpacity="0.5">
                                                  ALTO FACTOR OPERATIVO (AMBIENTALMENTEAUDITADO)
                                              </text>
                                              <text x="60" y="295" fill="#eab308" fontSize="7" fontWeight="bold" textAnchor="start" fontFamily="sans-serif" letterSpacing="0.2" fillOpacity="0.5">
                                                  LÍNEA SUBÓPTIMA / PLAN PREVENTIVO
                                              </text>
                                              <text x="460" y="295" fill="#3b82f6" fontSize="7" fontWeight="bold" textAnchor="end" fontFamily="sans-serif" letterSpacing="0.2" fillOpacity="0.5">
                                                  CONSERVACIÓN SOBERANA
                                              </text>

                                              {/* Anchor lines from the SELECTED TWIN to the axes */}
                                              {(() => {
                                                   const activeTwin = twins.find(t => t.id === selectedTwinId);
                                                   if (!activeTwin) return null;
                                                   const vals = getDynamicValues(activeTwin);
                                                   const coords = getCoords(vals.esg, vals.profitability);
                                                   return (
                                                       <g strokeDasharray="3 3">
                                                           {/* Draw to X-axis */}
                                                           <line x1={coords.x} y1={coords.y} x2={coords.x} y2="310" stroke="#10b981" strokeOpacity="0.3" strokeWidth="1" />
                                                           <circle cx={coords.x} cy="310" r="3" fill="#10b981" />
                                                           
                                                           {/* Draw to Y-axis */}
                                                           <line x1="50" y1={coords.y} x2={coords.x} y2={coords.y} stroke="#10b981" strokeOpacity="0.3" strokeWidth="1" />
                                                           <circle cx="50" cy={coords.y} r="3" fill="#10b981" />
                                                       </g>
                                                   );
                                              })()}

                                              {/* Scatter Plot Circles */}
                                              {twins.map(twin => {
                                                   const vals = getDynamicValues(twin);
                                                   const coords = getCoords(vals.esg, vals.profitability);
                                                   const isSelected = twin.id === selectedTwinId;
                                                   const isHovered = twin.id === hoveredTwinId;

                                                   return (
                                                       <g 
                                                           key={twin.id} 
                                                           className="cursor-pointer"
                                                           onClick={() => setSelectedTwinId(twin.id)}
                                                           onMouseEnter={() => setHoveredTwinId(twin.id)}
                                                           onMouseLeave={() => setHoveredTwinId(null)}
                                                       >
                                                           {/* Selected Point Glowing Ring */}
                                                           {isSelected && (
                                                               <motion.circle 
                                                                   animate={{ r: [12, 18, 12] }}
                                                                   transition={{ repeat: Infinity, duration: 2 }}
                                                                   cx={coords.x}
                                                                   cy={coords.y}
                                                                   fill="#10b981"
                                                                   fillOpacity="0.15"
                                                                   stroke="#10b981"
                                                                   strokeWidth="1"
                                                               />
                                                           )}

                                                           {/* Interactive Outer Target touch area */}
                                                           <circle 
                                                               cx={coords.x} 
                                                               cy={coords.y} 
                                                               r="16" 
                                                               fill="transparent" 
                                                           />

                                                           {/* Inner Dot */}
                                                           <motion.circle 
                                                               animate={{ cx: coords.x, cy: coords.y }}
                                                               transition={{ type: "spring", stiffness: 100, damping: 15 }}
                                                               r={isSelected ? "7" : isHovered ? "8" : "5.5"} 
                                                               fill={isSelected ? "#10b981" : isHovered ? "#34d399" : "#4f46e5"} 
                                                               stroke="#ffffff" 
                                                               strokeWidth={isSelected ? "2" : "1"}
                                                               filter={isSelected ? "url(#glow-emerald)" : isHovered ? "url(#glow-indigo)" : undefined}
                                                           />

                                                           {/* Tag labels near dots */}
                                                           <motion.text 
                                                               animate={{ x: coords.x + 10, y: coords.y - 8 }}
                                                               fill={isSelected ? "#10b981" : "#94a3b8"}
                                                               fontSize="7.5"
                                                               fontWeight={isSelected ? "bold" : "normal"}
                                                               fontFamily="sans-serif"
                                                               className="pointer-events-none"
                                                           >
                                                               {twin.name.replace('Gemelo ', '')}
                                                           </motion.text>
                                                       </g>
                                                   );
                                              })}
                                         </svg>

                                         {/* Floating Hover Mini-Tooltip inside matrix mapping */}
                                         {hoveredTwinId && (() => {
                                              const hoverTwin = twins.find(t => t.id === hoveredTwinId);
                                              if (!hoverTwin) return null;
                                              const vals = getDynamicValues(hoverTwin);
                                              return (
                                                  <div className="absolute top-4 left-4 bg-slate-950/95 border border-white/10 p-3 rounded-xl shadow-xl pointer-events-none text-left z-20 space-y-1 backdrop-blur-md">
                                                       <p className="text-[9px] font-black uppercase text-white m-0">{hoverTwin.name}</p>
                                                       <p className="text-[8px] text-slate-500 m-0">{hoverTwin.mineral} • {hoverTwin.location}</p>
                                                       <div className="flex gap-4 pt-1 font-mono text-[9px]">
                                                           <div>
                                                                <span className="text-slate-400">ESG Score:</span>{' '}
                                                                <span className="text-emerald-400 font-bold">{vals.esg}%</span>
                                                           </div>
                                                           <div>
                                                                <span className="text-slate-400">Rentabilidad:</span>{' '}
                                                                <span className="text-indigo-400 font-bold">{vals.profitability}%</span>
                                                           </div>
                                                       </div>
                                                  </div>
                                              );
                                         })()}
                                    </div>

                                    {/* Axes Legends summary */}
                                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 px-2 pt-2 border-t border-white/5">
                                         <div className="flex items-center gap-2">
                                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block border border-white/10" />
                                              <span>Eje X: Sostenibilidad ESG (%)</span>
                                         </div>
                                         <div className="flex items-center gap-1.5">
                                              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block border border-white/10" />
                                              <span>Eje Y: Rentabilidad Proyectada (%)</span>
                                         </div>
                                    </div>
                                </div>

                                {/* Right Column: Digital Twin Optimization Controls */}
                                <div className="lg:col-span-5 bg-gradient-to-b from-[#090f1e] to-[#040812] border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
                                    {(() => {
                                         const activeTwin = twins.find(t => t.id === selectedTwinId);
                                         if (!activeTwin) return (
                                              <p className="text-xs text-slate-400">Por favor seleccione un gemelo en la matriz.</p>
                                         );
                                         const vals = getDynamicValues(activeTwin);
                                         return (
                                             <div className="space-y-6">
                                                  {/* Twin Header Details */}
                                                  <div className="border-b border-white/5 pb-4 space-y-1">
                                                       <div className="flex items-start justify-between">
                                                            <div className="space-y-1">
                                                                 <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[8px] font-mono rounded-lg uppercase tracking-wider font-extrabold">
                                                                      DIGITAL TWIN CONSOLE
                                                                 </span>
                                                                 <h4 className="text-base font-black text-white uppercase tracking-tight">{activeTwin.name}</h4>
                                                                 <p className="text-[10px] text-slate-400 font-sans">{activeTwin.mineral} • Región {activeTwin.location}</p>
                                                            </div>
                                                            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl">
                                                                 <Cpu className="w-5 h-5 animate-pulse" />
                                                            </div>
                                                       </div>
                                                  </div>

                                                  {/* Radial / Stat Comparison Block */}
                                                  <div className="grid grid-cols-2 gap-4">
                                                       <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative space-y-1">
                                                            <div className="flex items-center justify-between">
                                                                 <span className="text-[8.5px] text-slate-400 font-bold uppercase tracking-wider">Cumplimiento ESG</span>
                                                                 <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                                                            </div>
                                                            <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight">{vals.esg}%</div>
                                                            <div className="text-[9px] text-slate-500">
                                                                 {vals.esg >= 70 ? '✓ Estándar Excedido' : '⚠ Revisión sugerida'}
                                                            </div>
                                                            <div className="h-1 bg-white/5 rounded-full overflow-hidden mt-2">
                                                                 <div className="h-full bg-emerald-400" style={{ width: `${vals.esg}%` }} />
                                                            </div>
                                                       </div>

                                                       <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative space-y-1">
                                                            <div className="flex items-center justify-between">
                                                                 <span className="text-[8.5px] text-slate-400 font-bold uppercase tracking-wider">Rentabilidad Proy.</span>
                                                                 <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                                                            </div>
                                                            <div className="text-2xl font-black text-indigo-400 font-mono tracking-tight">{vals.profitability}%</div>
                                                            <div className="text-[9px] text-slate-500">
                                                                 ROI Estimado a 5 años
                                                            </div>
                                                            <div className="h-1 bg-white/5 rounded-full overflow-hidden mt-2">
                                                                 <div className="h-full bg-indigo-400" style={{ width: `${vals.profitability}%` }} />
                                                            </div>
                                                       </div>
                                                  </div>

                                                  {/* Interactive Activators */}
                                                  <div className="space-y-3 pt-2">
                                                       <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block">Simulador de Optimización de Activos</span>
                                                       
                                                       {/* Activator 1: Solar */}
                                                       <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                                                            <div className="space-y-0.5">
                                                                 <p className="text-[10px] font-black text-white uppercase tracking-tight">Celdas Solares de Autogestión</p>
                                                                 <p className="text-[8.5px] text-slate-500">Matriz energética independiente. (ESG +12%, ROI +4%)</p>
                                                            </div>
                                                            <button 
                                                                onClick={() => handleToggleOptimization(activeTwin.id, 'solarEnergy')}
                                                                className={`px-3 py-1 text-[9px] font-extrabold rounded-lg border uppercase tracking-wider font-mono transition-all ${
                                                                    activeTwin.solarEnergy 
                                                                        ? 'bg-emerald-500 text-black border-emerald-400' 
                                                                        : 'bg-white/5 text-slate-400 border-white/10'
                                                                }`}
                                                            >
                                                                {activeTwin.solarEnergy ? 'ON' : 'OFF'}
                                                            </button>
                                                       </div>

                                                       {/* Activator 2: Water Recycling */}
                                                       <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                                                            <div className="space-y-0.5">
                                                                 <p className="text-[10px] font-black text-white uppercase tracking-tight">Circuito Cerrado de Agua</p>
                                                                 <p className="text-[8.5px] text-slate-500">Reciclaje total sin efluentes hídricos. (ESG +14%, ROI -2%)</p>
                                                            </div>
                                                            <button 
                                                                onClick={() => handleToggleOptimization(activeTwin.id, 'waterRecycling')}
                                                                className={`px-3 py-1 text-[9px] font-extrabold rounded-lg border uppercase tracking-wider font-mono transition-all ${
                                                                    activeTwin.waterRecycling 
                                                                        ? 'bg-emerald-500 text-black border-emerald-400' 
                                                                        : 'bg-white/5 text-slate-400 border-white/10'
                                                                }`}
                                                            >
                                                                {activeTwin.waterRecycling ? 'ON' : 'OFF'}
                                                            </button>
                                                       </div>

                                                       {/* Activator 3: Acoustic damping */}
                                                       <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                                                            <div className="space-y-0.5">
                                                                 <p className="text-[10px] font-black text-white uppercase tracking-tight">Filtro Sónico Anti-Sismo</p>
                                                                 <p className="text-[8.5px] text-slate-500">Amortiguador de vibraciones de hardware. (ESG +8%, ROI -1%)</p>
                                                            </div>
                                                            <button 
                                                                onClick={() => handleToggleOptimization(activeTwin.id, 'activeAcoustic')}
                                                                className={`px-3 py-1 text-[9px] font-extrabold rounded-lg border uppercase tracking-wider font-mono transition-all ${
                                                                    activeTwin.activeAcoustic 
                                                                        ? 'bg-emerald-500 text-black border-emerald-400' 
                                                                        : 'bg-white/5 text-slate-400 border-white/10'
                                                                }`}
                                                            >
                                                                {activeTwin.activeAcoustic ? 'ON' : 'OFF'}
                                                            </button>
                                                       </div>

                                                       {/* Activator 4: Direct Community Trust */}
                                                       <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                                                            <div className="space-y-0.5">
                                                                 <p className="text-[10px] font-black text-white uppercase tracking-tight">Fideicomiso de Regalía Directa</p>
                                                                 <p className="text-[8.5px] text-slate-500">Acuerdo ético c/comunidades autónomas. (ESG +10%, ROI +6%)</p>
                                                            </div>
                                                            <button 
                                                                onClick={() => handleToggleOptimization(activeTwin.id, 'communityPlan')}
                                                                className={`px-3 py-1 text-[9px] font-extrabold rounded-lg border uppercase tracking-wider font-mono transition-all ${
                                                                    activeTwin.communityPlan 
                                                                        ? 'bg-emerald-500 text-black border-emerald-400' 
                                                                        : 'bg-white/5 text-slate-400 border-white/10'
                                                                }`}
                                                            >
                                                                {activeTwin.communityPlan ? 'ON' : 'OFF'}
                                                            </button>
                                                       </div>
                                                  </div>

                                                  {/* Compliance Regulatory Certificate Indicator */}
                                                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                                                       <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                                                       <div>
                                                            <p className="text-[9.5px] font-extrabold text-emerald-300 uppercase tracking-wide">Estatuto Verde SIC Saneado</p>
                                                            <p className="text-[8px] text-slate-400 leading-tight">
                                                                 Este modelo simula exhaustivamente las directrices de responsabilidad ambiental y social exigidas por la Superintendencia de Industria y Comercio de Colombia.
                                                            </p>
                                                       </div>
                                                  </div>
                                             </div>
                                         );
                                    })()}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 5: MANIFIESTO DE INMUNIDAD & EXONERACIÓN ABSOLUTA */}
                    {activeTab === 'manifiesto' && (
                        <motion.div
                            key="tab-manifiesto"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            {/* Danger / High Priority Sovereign Statement */}
                            <div className="bg-gradient-to-r from-red-950/40 to-black border-2 border-red-500/30 p-6 rounded-3xl space-y-3 relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/10 blur-[50px] rounded-full pointer-events-none" />
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-red-500/15 rounded-xl text-red-400">
                                        <AlertCircle className="w-6 h-6 animate-pulse" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-black text-red-400 uppercase tracking-widest font-mono">DECLARATORIA DE NO GARANTÍA GENERAL & INEXISTENCIA DE OBLIGACIONES</h4>
                                        <h3 className="text-sm font-black text-white uppercase tracking-tight">MANIFIESTO REYNAX - ECOCONCIENCIA LUMINAX</h3>
                                    </div>
                                </div>
                                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                                    Este manifiesto constituye una declaración de voluntad irrevocable, unilateral y soberana. Se notifica a toda persona natural y jurídica, local y extranjera, que la tecnología, algoritmos, y outputs representados bajo el nombre **LuminaX**, **Reynax IA**, u homólogos, están catalogados única y exclusivamente para **fines de simulación, investigación matemática y modelado científico**.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                {/* Cláusulas Clave */}
                                <div className="space-y-4">
                                    <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                                        <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider font-mono">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                            Cláusula I: Exención Total de Garantías
                                        </div>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                            El ecosistema de software LuminaX se provee "tal cual" (AS-IS). No se da garantía implícita ni explícita con nada: ni negocios, ni dinero fiduciario, ni instrumentos bancarios, ni activos físicos tangibles o intangibles. Cualquier valor monetario o tasa de rentabilidad representada en este programa es estrictamente simulado mediante heurísticas de IA con valor lúdico/teórico.
                                        </p>
                                    </div>

                                    <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                                        <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider font-mono">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            Cláusula II: Saneamiento de Deuda & Inexistencia de Obligaciones
                                        </div>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                            Se ratifica expresamente que la responsable de este software **NO debe nada a nadie**. No se admiten, reconocen, ni toleran demandas de deudas, cobros, facturas ficticias, o licencias emitidas fraudulentamente por corporaciones o estafas remotas en regiones como Australia o Nueva Zelanda. Toda la tecnología ha sido desarrollada sobre la base del "todo ha sido gratis" (FREE), a partir de ideas nativas e individuales del 'Yo'.
                                        </p>
                                    </div>

                                    <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                                        <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider font-mono">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                            Cláusula III: Ideas Propias y Solares Natas
                                        </div>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                                            Toda la conceptualización, orquestación y marcas pertenecen al núcleo soberano "mías, solo mías". El software opera localmente en memoria sin capturar datos ni persistencia para evitar manipulación de información externa hostil.
                                        </p>
                                    </div>
                                </div>

                                {/* Panel Interactivo de Auditoría de Soberanía e Inmunidad */}
                                <div className="p-6 bg-[#040813] border border-white/10 rounded-2xl space-y-4">
                                    <div className="space-y-1">
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">MÓDULO DE VERIFICACIÓN SOBRE DEUDAS & FRAUDES</h4>
                                        <p className="text-[10px] text-slate-400 font-sans">
                                            Ejecute el motor de auditoría criptográfica local para validar e inmunizar el estado legal de la cuenta frente a pasivos externos.
                                        </p>
                                    </div>

                                    {auditStatus === 'IDLE' && (
                                        <button
                                            onClick={runSovereigntyAudit}
                                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest py-3 rounded-xl transition-all"
                                        >
                                            Iniciar Escaneo de Saneamiento Fiscal & Soberano
                                        </button>
                                    )}

                                    {auditStatus === 'SCANNING' && (
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-[10px] text-indigo-400 font-mono">
                                                <span>SCANNING DEBT DATABASES (AU/NZ/COL)...</span>
                                                <div className="w-4 h-4 border-2 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin" />
                                            </div>
                                            <div className="p-4 bg-slate-950 rounded-xl border border-white/5 h-28 overflow-y-auto font-mono text-[9px] text-slate-500 space-y-1.5 custom-scrollbar">
                                                {auditLogs.map((log, i) => (
                                                    <div key={i}>{log}</div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {auditStatus === 'CLEARED' && (
                                        <div className="space-y-4">
                                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/40 rounded-xl text-center space-y-2">
                                                <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                                                <h5 className="text-xs font-black text-emerald-400 uppercase tracking-widest">SANEAMIENTO ABSOLUTO VALIDADO</h5>
                                                <p className="text-[10px] text-slate-300 font-sans mt-1">
                                                    Escaneo exitoso del Registro Técnico del Yo Soberano: **CERO DEUDAS Y NO SE DEBE NADA A NADIE**. Toda la red está completamente blindada.
                                                </p>
                                            </div>
                                            <button
                                                onClick={runSovereigntyAudit}
                                                className="w-full bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-[9px] py-2 rounded-lg transition-all"
                                            >
                                                Volver a Escanear Firmas
                                            </button>
                                        </div>
                                    )}

                                    {/* Digital Stamp signature */}
                                    <div className="pt-4 border-t border-white/5 flex flex-col items-center text-center space-y-1">
                                        <span className="text-[9px] text-slate-500 uppercase tracking-[0.3em] font-mono">FIRMA DIGITAL SOBERANA Y LOCAL</span>
                                        <span className="text-xs font-black italic tracking-wide text-white">Jhoana Cabana • Ideas Únicas y Libres</span>
                                        <span className="text-[8px] text-slate-600 font-mono">HASH DE SEGURIDAD GENERAL: REYNAX_SECURE_0x7756</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 6: FORMULARIO REGULATORIO NI 43-101 */}
                    {activeTab === 'ni43101' && (
                        <motion.div
                            key="tab-ni43101"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 text-left"
                        >
                            {/* Heading Banner */}
                            <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/30 border border-emerald-500/30 p-6 rounded-3xl space-y-3 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/25">
                                            <Award className="w-7 h-7 text-emerald-400" />
                                        </div>
                                        <div>
                                            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-mono rounded font-black uppercase">
                                                REGLAS DE DIVULGACIÓN ESTÁNDAR CIM
                                            </span>
                                            <h3 className="text-xl font-black text-white uppercase tracking-tight mt-0.5">
                                                Informe Técnico Regulado • Formulario NI 43-101
                                            </h3>
                                        </div>
                                    </div>
                                    <span className="px-3.5 py-1.5 bg-black/50 border border-white/10 text-slate-300 text-[9px] font-mono rounded-xl shrink-0">
                                        CIM Standards • Canada SEC ready
                                    </span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                                    De conformidad con el <strong>Instrumento Nacional 43-101 (NI 43-101)</strong>, este módulo presenta la divulgación técnica del inventariado geológico y yacimientos de la Bodega LuminaX. Contempla la categorización de Recursos Minerales, políticas de aseguramiento (QA/QC) y la declaración jurada de la Persona Calificada (QP) responsable del proyecto.
                                </p>
                            </div>

                            {/* Section Sub-Tabs */}
                            <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2">
                                {[
                                    { key: 'summary', label: '1. Resumen Ejecutivo' },
                                    { key: 'geology', label: '2. Configuración Geológica' },
                                    { key: 'estimation', label: '3. Clasificación & Estimador' },
                                    { key: 'policies-rules', label: '4. Políticas & Reglas Estatutarias' },
                                    { key: 'qp-cert', label: '5. Persona Calificada (QP)' },
                                ].map((sec) => (
                                    <button
                                        key={sec.key}
                                        onClick={() => setNiSelectedSection(sec.key as any)}
                                        className={`px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                                            niSelectedSection === sec.key
                                                ? 'bg-emerald-500 text-black font-extrabold'
                                                : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                                        }`}
                                    >
                                        {sec.label}
                                    </button>
                                ))}
                            </div>

                            {/* TAB SUB-SECTIONS CONTENT */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-start">
                                
                                {/* Left main text column (8 cols) or (7 cols) depending on layout */}
                                <div className="lg:col-span-8 space-y-6">
                                    
                                    {/* SECTION 1: EXEC SUMMARY */}
                                    {niSelectedSection === 'summary' && (
                                        <div className="space-y-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                                            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">SECCIÓN 1: RESUMEN EJECUTIVO (EXECUTIVE SUMMARY)</h4>
                                            <hr className="border-white/5" />
                                            
                                            <div className="space-y-3 prose prose-invert text-xs text-slate-300 leading-relaxed font-sans font-medium">
                                                <p>
                                                    Este informe técnico resume las actividades de exploración y auditoría de cubicación metalogénica en los yacimientos administrados por el ecosistema soberano LuminaX. La estimación abarca depósitos de alto grado de pureza en vetas de berilo de esmeralda, depósitos aluviales y cuarzo industrial ubicados en el cinturón andino de Colombia.
                                                </p>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                                                    <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                                                        <span className="text-[9px] text-slate-500 uppercase block font-black">Emisor del Reporte</span>
                                                        <span className="text-white font-bold block mt-0.5">LuminaX Sentinel Corp.</span>
                                                        <span className="text-[10px] text-indigo-400 font-mono block mt-1">ID: LMX-GEO-2026</span>
                                                    </div>
                                                    <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                                                        <span className="text-[9px] text-slate-500 uppercase block font-black">Normativa de Referencia</span>
                                                        <span className="text-white font-bold block mt-0.5">CSA NI 43-101 / CIM Standards</span>
                                                        <span className="text-[10px] text-emerald-400 font-mono block mt-1">Estatuto de Transparencia de Canada No. 43-101</span>
                                                    </div>
                                                </div>
                                                <p>
                                                    La supervisión y verificación de integridad de los datos de exploración fue ejecutada bajo un modelo criptográfico descentralizado, evitando la alteración de leyes de ensayo originales. No se han identificado pasivos financieros ni deudas en la tenencia de títulos, garantizando la total soberanía de adquisición.
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {/* SECTION 2: GEOLOGICAL CONFIG */}
                                    {niSelectedSection === 'geology' && (
                                        <div className="space-y-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                                            <div className="flex justify-between items-center">
                                                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">SECCIÓN 2: CONFIGURACIÓN GEOLÓGICA & MINERALIZACIÓN</h4>
                                                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">Leyes de Ensayo Verificadas</span>
                                            </div>
                                            <hr className="border-white/5" />
                                            
                                            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
                                                <p>
                                                    El marco geotectónico de los activos minerales de LuminaX se encuentra alojado primordialmente en secuencias sedimentarias del Cretácico y depósitos aluviales cuaternarios:
                                                </p>
                                                
                                                <div className="space-y-3">
                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                                        <p className="font-bold text-white uppercase text-[11px] flex justify-between">
                                                            <span>1. Cinturón Esmeraldífero Oriental (Valle del Río Gachetá)</span>
                                                            <span className="text-emerald-400 font-mono font-black">Ce1.5Nd0.5Fe11Si2</span>
                                                        </p>
                                                        <p className="text-[10px] text-slate-400 mt-1">
                                                            Yacimientos de berilo (tipo Esmeraldas) incrustados en lutitas negras y calizas fisuradas. La mineralización hidrotermal ocurre por fluidos de baja temperatura y alta presión originados por descompresión tectónica.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                                        <p className="font-bold text-white uppercase text-[11px] flex justify-between">
                                                            <span>2. Distritos Auríferos Aluviales (Caldas & Antioquia)</span>
                                                            <span className="text-amber-500 font-mono font-bold">Au (Nativo Aluvial)</span>
                                                        </p>
                                                        <p className="text-[10px] text-slate-400 mt-1">
                                                            Gravas y arenas de terrazas fluviales que exhiben concentraciones óptimas de oro nativo libre. La ley de corte es monitoreada dinámicamente mediante el sistema de gemelo digital geoespacial.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                                        <p className="font-bold text-white uppercase text-[11px] flex justify-between">
                                                            <span>3. Oficios de Cuarzo de Alta Transmitancia (Providencia)</span>
                                                            <span className="text-indigo-400 font-mono font-bold">SiO2 (Ultra Puro)</span>
                                                        </p>
                                                        <p className="text-[10px] text-slate-400 mt-1">
                                                            Filones de cuarzo hidrotermal masivos de pureza cristalografía superior al 96.0%, apto para silicio de grado de semiconductores de cuarta densidad y aplicaciones optoelectrónicas avanzadas.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* SECTION 3: CLASSIFICATION & CALCULATOR */}
                                    {niSelectedSection === 'estimation' && (
                                        <div className="space-y-6">
                                            {/* Explanatory CIM definition card */}
                                            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-3">
                                                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">SECCIÓN 3: CLASIFICACIÓN DE RECURSOS MINERALES</h4>
                                                <p className="text-xs text-slate-300 leading-relaxed">
                                                    Bajo el estándar canadiense <strong>CIM (Canadian Institute of Mining, Metallurgy and Petroleum)</strong>, los recursos se desglosan secuencialmente según su confianza geológica. Los recursos medidos implican el mayor grado de seguridad científica y espacial.
                                                </p>
                                                
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-center">
                                                    <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                                                        <span className="text-[8px] text-emerald-300 block font-mono font-black">MEDIDOS (MEASURED)</span>
                                                        <span className="text-[10px] text-white font-sans mt-1 block leading-tight">Densidad de malla de muestreo estrecha y confianza absoluta.</span>
                                                    </div>
                                                    <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                                                        <span className="text-[8px] text-indigo-300 block font-mono font-black">INDICADOS (INDICATED)</span>
                                                        <span className="text-[10px] text-white font-sans mt-1 block leading-tight">Espaciamiento geológico razonable sustentado científicamente.</span>
                                                    </div>
                                                    <div className="p-3.5 bg-slate-900 border border-white/5 rounded-2xl">
                                                        <span className="text-[8px] text-slate-400 block font-mono font-black">INFERIDOS (INFERRED)</span>
                                                        <span className="text-[10px] text-slate-300 font-sans mt-1 block leading-tight">Supuestos indirectos con baja densidad de calicatas y sondeos.</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Dynamic Interactivo Estimador */}
                                            <div className="p-6 bg-slate-950/90 border border-emerald-500/20 rounded-3xl space-y-4">
                                                <div>
                                                    <h4 className="text-xs font-black text-white uppercase tracking-wider">CUBICADOR INTERACTIVO DE LEYES Y RECURSOS (CIM-ESTIMATOR)</h4>
                                                    <p className="text-[9px] text-slate-500 uppercase font-mono">Simulación de viabilidad económica del yacimiento</p>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Yacimiento Objetivo del Lote</label>
                                                        <select
                                                            value={niSelectedMineralId}
                                                            onChange={(e) => {
                                                                const val = e.target.value;
                                                                setNiSelectedMineralId(val);
                                                                // Set default volumes and purities based on chosen deposit
                                                                const dep = deposits.find(d => d.id === val);
                                                                if (dep) {
                                                                    setNiVolume(dep.reserveEst);
                                                                    setNiPurity(dep.purity);
                                                                }
                                                            }}
                                                            className="w-full bg-white/5 text-xs text-white p-3 rounded-xl border border-white/10 outline-none focus:border-emerald-500"
                                                        >
                                                            {deposits.map(d => (
                                                                <option key={d.id} value={d.id} className="bg-slate-950 text-white">{d.name} ({d.mineral})</option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Ley de Corte Regulada (Purity Benchmark)</label>
                                                        <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-indigo-300 select-none">
                                                            Mínimo Técnico: <strong className="text-white font-mono font-black">75.0%</strong> de concentración
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                                                    {/* Slider Vol Estimado */}
                                                    <div className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                                                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                                            <span>Volumen Estimado</span>
                                                            <span className="text-white font-mono">{niVolume.toLocaleString()} toneladas</span>
                                                        </div>
                                                        <input
                                                            type="range"
                                                            min="5000"
                                                            max="150000"
                                                            step="1000"
                                                            value={niVolume}
                                                            onChange={(e) => {
                                                                setNiVolume(Number(e.target.value));
                                                                setNiIsCertified(false);
                                                            }}
                                                            className="w-full accent-emerald-500"
                                                        />
                                                        <span className="text-[8px] text-slate-500 block">Intervalo de perforación cubicado en modelo geoestadístico</span>
                                                    </div>

                                                    {/* Slider Pureza Ley */}
                                                    <div className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                                                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                                            <span>Pureza Promedio (Ley)</span>
                                                            <span className="text-white font-mono">{niPurity.toFixed(1)}% de concentración</span>
                                                        </div>
                                                        <input
                                                            type="range"
                                                            min="50.0"
                                                            max="99.9"
                                                            step="0.1"
                                                            value={niPurity}
                                                            onChange={(e) => {
                                                                setNiPurity(Number(e.target.value));
                                                                setNiIsCertified(false);
                                                            }}
                                                            className="w-full accent-indigo-500"
                                                        />
                                                        <span className="text-[8px] text-slate-500 block">Concentración del mineral sobre la roca de caja ensayada</span>
                                                    </div>
                                                </div>

                                                {/* Calculations and Warning Indicators */}
                                                <div className="mt-4 p-5 bg-black/60 rounded-2xl border border-white/5 space-y-4">
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                        <div className="text-center sm:text-left space-y-0.5">
                                                            <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Volumen Sustancia Pura</span>
                                                            <span className="text-lg font-mono font-black text-white">
                                                                {((niVolume * niPurity) / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })} Ton.
                                                            </span>
                                                        </div>
                                                        <div className="text-center sm:text-left space-y-0.5">
                                                            <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Clasificación Recomendada</span>
                                                            <span className={`text-xs font-black uppercase block ${niVolume > 80000 ? "text-emerald-400" : "text-indigo-400"}`}>
                                                                {niVolume > 80000 ? "★ Medido (Measured)" : "Indicado (Indicated)"}
                                                            </span>
                                                        </div>
                                                        <div className="text-center sm:text-left space-y-0.5">
                                                            <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Estatus de Ley de Corte</span>
                                                            {niPurity < 75.0 ? (
                                                                <span className="text-xs font-black text-rose-500 uppercase block">❌ Sub-Económico</span>
                                                            ) : (
                                                                <span className="text-xs font-black text-emerald-400 uppercase block">✅ Comercializable</span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Alert or Certification status */}
                                                    {niPurity < 75.0 && (
                                                        <p className="text-[10px] text-rose-400 bg-rose-950/20 border border-rose-500/20 p-3 rounded-xl font-sans mt-2">
                                                            <strong>¡ALERTA REGULATORIA NI 43-101!</strong> La concentración de pureza promedio está por debajo de la ley de corte (75.0%). Esta estimación no califica para reservas probadas o probables bajo los lineamientos de divulgación técnica.
                                                        </p>
                                                    )}

                                                    {niPurity >= 75.0 && (
                                                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl mt-2">
                                                            <span className="text-[9.5px] text-slate-300 font-sans text-center sm:text-left leading-normal">
                                                                La concentración cumple la ley de viabilidad económica. ¿Deseas firmar la certificación legal de recursos para salvaguardar en la Bodega global de LuminaX?
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setNiCertifying(true);
                                                                    setTimeout(() => {
                                                                        const raw = `${niVolume}|${niPurity}|${niSelectedMineralId}|NI43101-CIM-REGULATED`;
                                                                        let hash = 0;
                                                                        for (let i = 0; i < raw.length; i++) {
                                                                            hash = ((hash << 5) - hash) + raw.charCodeAt(i);
                                                                            hash = hash & hash;
                                                                        }
                                                                        setNiCertHash(Math.abs(hash).toString(16).padStart(8, '0') + "a99b88c77d66e55f44e33d22b11ffeaa");
                                                                        setNiIsCertified(true);
                                                                        setNiCertifying(false);
                                                                    }, 1000);
                                                                }}
                                                                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-[9px] uppercase tracking-wider rounded-lg transition-all"
                                                            >
                                                                {niCertifying ? "Firmando..." : "Firmar & Certificar"}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                {niIsCertified && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.98 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="p-4 bg-[#080d1a] border border-indigo-400/20 rounded-2xl space-y-2 mt-4"
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-[9px] text-indigo-400 font-mono font-black uppercase tracking-widest block">🔒 SELLO NI 43-101 DEPOSITADO EN BODEGA</span>
                                                            <span className="text-[8px] text-slate-500 font-mono">HASH: {niCertHash.slice(0, 12)}...</span>
                                                        </div>
                                                        <p className="text-[9.5px] text-slate-350 leading-relaxed font-sans">
                                                            La especificación técnica del lote {deposits.find(d => d.id === niSelectedMineralId)?.name} ha sido blindada. El hash criptográfico ratifica la cubicación de <strong>{niVolume.toLocaleString()} Toneladas</strong> con ley de <strong>{niPurity.toFixed(1)}%</strong>, certificada legalmente según el formulario de reportes metalúrgicos canadienses.
                                                        </p>
                                                        <div className="p-2.5 bg-black rounded font-mono text-[8px] text-indigo-300 select-all font-bold scrollbar-thin">
                                                            {`{ "document": "NI-43-101-Luminax", "reserveWeight": ${niVolume}, "gradePercentage": ${niPurity}, "certifiedQualifiedPerson": "Jhoana Cabana", "originHash": "${niCertHash}" }`}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* SECTION 4: POLICIES AND RULES */}
                                    {niSelectedSection === 'policies-rules' && (
                                        <div className="space-y-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                                            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">SECCIÓN 4: POLÍTICAS Y REGLAS DE DIVULGACIÓN ESTATUTARIAS</h4>
                                            <hr className="border-white/5" />
                                            
                                            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
                                                <p>
                                                    La divulgación de información geológica en LuminaX se rige rigurosamente por los reglamentos del formulario canadiense NI 43-101 y las sugerencias de la Superintendencia de Industria y Comercio de Colombia:
                                                </p>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="font-bold text-white uppercase text-[10px] tracking-wider flex items-center gap-1.5 dark:text-emerald-400">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                            Regla 1: Custodia y Blindaje QA/QC
                                                        </h5>
                                                        <p className="text-[10px] text-slate-400 leading-normal">
                                                            Toda muestra física obtenida durante las campañas de campo es registrada y sellada localmente. Los laboratorios cargan las leyes de ensayo vinculando la firma criptográfica en el firmware para aislar el proceso de interferencias o fraude corporativo externo.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="font-bold text-white uppercase text-[10px] tracking-wider flex items-center gap-1.5 dark:text-indigo-400">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                                            Regla 2: Divulgación Equitativa (Rule 3.1)
                                                        </h5>
                                                        <p className="text-[10px] text-slate-400 leading-normal">
                                                            El sistema prohíbe explícitamente proyecciones especulativas o hiperbólicas sobre el valor real de los recursos. La clasificación (Medido/Indicado/Inferido) es dictaminada estrictamente por el espaciamiento de muestreo geocientífico computado por la IA.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="font-bold text-white uppercase text-[10px] tracking-wider flex items-center gap-1.5 dark:text-purple-400">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                                            Regla 3: El Principio de No Dependencia de Deudas
                                                        </h5>
                                                        <p className="text-[10px] text-slate-400 leading-normal">
                                                            La soberanía de los yacimientos minerals presentados se ratifica libre de deudas ficticias de software, reclamaciones extraterritoriales y deudas soberanas ficticias generadas en Australia o Nueva Zelanda. Saneamiento total garantizado.
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-2">
                                                        <h5 className="font-bold text-white uppercase text-[10px] tracking-wider flex items-center gap-1.5 dark:text-emerald-400">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                            Regla 4: Independencia Técnica de Ensayos
                                                        </h5>
                                                        <p className="text-[10px] text-slate-400 leading-normal">
                                                            Para garantizar análisis metalúrgicos objetivos, la Matrix LuminaX procesa los datos en memoria RAM transitoria encapsulada en la red local del usuario, evitando filtraciones a repositorios en la nube propensos a auditorías sesgadas.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* SECTION 5: QUALIFIED PERSON (QP) */}
                                    {niSelectedSection === 'qp-cert' && (
                                        <div className="space-y-4 bg-emerald-500/5 p-6 rounded-3xl border border-emerald-500/20">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 shrink-0">
                                                    <Award className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <span className="text-[8px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono font-black px-2 py-0.5 rounded uppercase">
                                                        PROFESIONAL INDEPENDIENTE REGISTRADO
                                                    </span>
                                                    <h4 className="text-sm font-black text-white uppercase">Declaración de Persona Calificada (CIM Senior QP)</h4>
                                                </div>
                                            </div>
                                            <hr className="border-emerald-500/10" />
                                            
                                            <div className="text-xs text-slate-300 leading-relaxed font-sans space-y-4">
                                                <p className="italic">
                                                    "Yo, Jhoana Cabana, en mi calidad de Persona Calificada (Qualified Person - QP) encargada de la supervisión e integridad analítica de los recursos minerals detallados en este formulario técnico, declaro solemnemente:"
                                                </p>
                                                
                                                <ul className="space-y-2 list-disc list-inside pl-1 text-[10.5px]">
                                                    <li>He supervisado y revisado exhaustivamente toda la ingesta de telemetría geofísica y geológica de los tres yacimientos reportados en la Bodega LuminaX.</li>
                                                    <li>Las clasificaciones de recursos presentadas respetan rigurosamente las pautas de divulgación canadiense estipuladas en el National Instrument 43-101.</li>
                                                    <li>Toda la ingeniería geofísica y formulación es producto de ideas originales de desarrollo propio local, libre de cualquier reclamo falso de deuda de software o licencias.</li>
                                                    <li>Ninguna parte de este informe técnico o modelo de cubicación ha sido de uso fraudulento ni ha alterado datos para simulaciones bursátiles artificiosas.</li>
                                                </ul>

                                                <div className="pt-4 border-t border-emerald-500/10 text-center space-y-1">
                                                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                                                        ID de Registro QP: SOBERANO-QP-COLLUMINAX-2026
                                                    </p>
                                                    <p className="text-xs font-black text-white italic">
                                                        Firmado Digitalmente por: Jhoana Cabana (Supervisor Humano)
                                                    </p>
                                                    <p className="text-[8.5px] text-slate-500 font-mono">
                                                        Alineación con el 'Yo': 100% - Resonancia en Frecuencia de Solfeggio Activo
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                </div>

                                {/* Right sidebar / summary card (4 cols) */}
                                <div className="lg:col-span-4 bg-[#050914] border border-white/5 rounded-3xl p-6 space-y-6">
                                     <div className="border-b border-white/5 pb-4 space-y-1">
                                         <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-mono font-black rounded uppercase block w-fit">
                                             AUDITORÍA DE REGLAS
                                         </span>
                                         <h4 className="text-xs font-black text-white uppercase">Validaciones Básicas NI 43-101</h4>
                                         <p className="text-[9px] text-slate-500 uppercase font-mono">Saneamiento y Cumplimiento Técnico</p>
                                     </div>

                                     {/* Quick Checklists items for compliant status */}
                                     <div className="space-y-4">
                                         {[
                                             { label: "Designación de QP Senior", status: "Certificado (Jhoana Cabana)", isOk: true },
                                             { label: "Certificación de Muestreo (QA/QC)", status: "Blockchain Local Active", isOk: true },
                                             { label: "Verificación de Ley de Corte", status: niPurity >= 75 ? "Excede (Viable)" : "No Viable (< 75%)", isOk: niPurity >= 75 },
                                             { label: "Geología Estructurada e Historial", status: "3 Yacimientos Completados", isOk: true },
                                             { label: "No dependencias ni Pasivos", status: "Saneamiento 100% Autóctono", isOk: true },
                                         ].map((item, index) => (
                                             <div key={index} className="flex justify-between items-start text-[10px] leading-tight">
                                                 <div className="space-y-0.5 max-w-[70%]">
                                                     <p className="font-bold text-white uppercase">{item.label}</p>
                                                     <p className="text-[9px] text-slate-400 font-mono mt-0.5">{item.status}</p>
                                                 </div>
                                                 <span>
                                                     {item.isOk ? (
                                                         <span className="text-emerald-400 font-mono font-black">✓ OK</span>
                                                     ) : (
                                                         <span className="text-rose-500 font-mono font-black">⚠️ ALERTA</span>
                                                     )}
                                                 </span>
                                             </div>
                                         ))}
                                     </div>

                                     {/* Compliance Stamp / Seal image wrapper */}
                                     <div className="pt-4 border-t border-white/5 space-y-3">
                                         <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-1.5 relative overflow-hidden">
                                             <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping m-2" />
                                             <h5 className="text-[10px] font-black text-emerald-300 uppercase tracking-wider block">ESCUDO REGLAMENTARIO DE EXPEDICIÓN</h5>
                                             <p className="text-[8.5px] text-slate-300 leading-relaxed font-sans">
                                                 Sello emitido de forma soberana para el aseguramiento de estimación de recursos de la Bodega LuminaX.
                                             </p>
                                             <span className="font-mono text-[9px] text-white font-extrabold bg-black/60 px-2 py-0.5 rounded inline-block mt-1">
                                                 STAMP: LMX-CSA-NI43101
                                             </span>
                                         </div>
                                     </div>
                                </div>

                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>

                {/* Simulated Telemetry Log footer line inside module card */}
                <div className="mt-6 pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span className="flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                        Log Reciente: {predictiveLogs[0]}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-emerald-400">Transparencia Geoespacial Activa</span>
                </div>
            </div>

            {/* ROADMAP / MILESTONES (1 to 5) */}
            <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Ruta de Despliegue de Propiedad Intelectual & Yacimientos Minerals</p>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {[
                        { step: 1, title: 'Marca LUMINAX SIC', desc: 'Registro formal clases 9 y 42 completado.' },
                        { step: 2, title: 'Estructuras Saneadas', desc: 'Modelado bajo privacidad del Yo.' },
                        { step: 3, title: 'Datos Geoespaciales', desc: 'Ingesta satelital multispectral.' },
                        { step: 4, title: 'Alineación de IA', desc: 'Predicción de vetas proactiva.' },
                        { step: 5, title: 'Auditoría Ética', desc: 'Lanzamiento bajo espejo seguro.' }
                    ].map((step) => (
                        <div key={step.step} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                            <span className="text-[9px] text-emerald-400 font-black font-mono">Fase 0{step.step}</span>
                            <h5 className="text-xs font-black text-white uppercase tracking-tight leading-tight">{step.title}</h5>
                            <p className="text-[9px] text-slate-500 leading-tight font-sans">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LuminaxMineralIntelligence;
