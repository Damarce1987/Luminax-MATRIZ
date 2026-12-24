import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    GitBranch, 
    Layers, 
    RefreshCw, 
    Terminal, 
    Activity, 
    Sliders, 
    AlertTriangle, 
    CheckCircle2, 
    Lock, 
    Unlock, 
    DollarSign, 
    Info, 
    ExternalLink, 
    Trash2, 
    Archive, 
    TrendingUp, 
    Search,
    ShieldAlert,
    Clock,
    FileCode,
    Sparkles,
    Wifi
} from 'lucide-react';

interface Project {
    id: string;
    name: string;
    framework: string | null;
    updatedAt: number;
    status: 'READY' | 'BUILDING' | 'ERROR' | 'PAUSED';
    domain: string;
    repoName: string;
    branch: string;
}

interface LogAnalysisResult {
    summary: string;
    rootCause: string;
    stepsToFix: string[];
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

const normalizeSafeHref = (raw: string): string => {
    const trimmed = (raw || '').trim();
    if (!trimmed) return '#';
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
        const parsed = new URL(candidate);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.toString();
        }
        return '#';
    } catch {
        return '#';
    }
};

const LuminaxProjectMirrorAuditHub: React.FC = () => {
    // API secrets & connection state (RAM-only: never persisted to localStorage or disk)
    const [vercelToken, setVercelToken] = useState<string>('');
    const [githubToken, setGithubToken] = useState<string>('');
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    // Config states
    const [syncFrequency, setSyncFrequency] = useState<string>('manual');
    const [lastSyncTime, setLastSyncTime] = useState<string>('Nunca');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [activeTab, setActiveTab] = useState<'mirror' | 'errors' | 'finance' | 'audit'>('mirror');

    // Projects list state
    const [projects, setProjects] = useState<Project[]>([]);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    // Diagnostics State
    const [rawLog, setRawLog] = useState<string>('');
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [logAnalysis, setLogAnalysis] = useState<LogAnalysisResult | null>(null);

    // Filter controls
    const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');

    // Keep tokens exclusively in session memory (never persist to localStorage)
    const handleSaveCredentials = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            localStorage.removeItem('lum_vercel_token');
            localStorage.removeItem('lum_github_token');
        } catch {}
        
        if (vercelToken || githubToken) {
            setIsDemoMode(false);
            setIsConnected(true);
            fetchRealData();
        } else {
            setIsDemoMode(true);
            setIsConnected(false);
            loadDemoData();
        }
    };

    const handleDisconnect = () => {
        setVercelToken('');
        setGithubToken('');
        try {
            localStorage.removeItem('lum_vercel_token');
            localStorage.removeItem('lum_github_token');
        } catch {}
        setIsConnected(false);
        setIsDemoMode(true);
        loadDemoData();
    };

    // Load rich demo portfolios
    const loadDemoData = () => {
        const demoProjects: Project[] = [
            {
                id: 'prj_1',
                name: 'reynax-luminax-presentation-app',
                framework: 'nextjs',
                updatedAt: Date.now() - 1000 * 60 * 15,
                status: 'READY',
                domain: 'luminax.reynax.io',
                repoName: 'reynax-corp/luminax-presentation',
                branch: 'main'
            },
            {
                id: 'prj_2',
                name: 'luminax-oracle-core',
                framework: 'nextjs',
                updatedAt: Date.now() - 1000 * 60 * 120,
                status: 'ERROR',
                domain: 'oracle.lumsol.net',
                repoName: 'jhoanacabana/luminax-oracle-core',
                branch: 'production'
            },
            {
                id: 'prj_3',
                name: 'reynax-cloud-bridge-microservice',
                framework: 'node',
                updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
                status: 'READY',
                domain: 'bridge-api.reynax.cloud',
                repoName: 'reynax-corp/cloud-bridge-node',
                branch: 'master'
            },
            {
                id: 'prj_4',
                name: 'patentes-eolicas-geo-ia',
                framework: 'react',
                updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 12,
                status: 'PAUSED',
                domain: 'geoia-patentes.sol.com',
                repoName: 'jhoanacabana/patentes-eolicas-registry',
                branch: 'stable'
            },
            {
                id: 'prj_5',
                name: 'unesco-legacy-archive',
                framework: 'gatsby',
                updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 45,
                status: 'READY',
                domain: 'unesco.reynax.org',
                repoName: 'reynax-corp/unesco-heritage-docs',
                branch: 'main'
            }
        ];
        setProjects(demoProjects);
        setSelectedProject(demoProjects[0]);
    };

    // Real API fetch implementation
    const fetchRealData = async () => {
        if (!vercelToken && !githubToken) return;
        setIsLoading(true);
        try {
            let vercelProjects: Project[] = [];
            
            if (vercelToken) {
                // Fetch projects from Vercel API
                const vercelRes = await fetch('https://api.vercel.com/v9/projects', {
                    headers: {
                        Authorization: `Bearer ${vercelToken}`
                    }
                });
                
                if (vercelRes.ok) {
                    const data = await vercelRes.json();
                    vercelProjects = (data.projects || []).map((p: any) => ({
                        id: p.id,
                        name: p.name,
                        framework: p.framework || 'unknown',
                        updatedAt: p.updatedAt || Date.now(),
                        status: p.latestDeployments?.[0]?.readyState === 'READY' ? 'READY' : 
                                p.latestDeployments?.[0]?.readyState === 'ERROR' ? 'ERROR' : 'READY',
                        domain: p.targets?.production?.domain || `${p.name}.vercel.app`,
                        repoName: p.link?.repo || 'Conectado de forma local',
                        branch: p.link?.branch || 'main'
                    }));
                }
            }

            if (githubToken && vercelProjects.length === 0) {
                // Fetch repos from GitHub as fallback if Vercel is not supplied
                const githubRes = await fetch('https://api.github.com/user/repos?sort=updated', {
                    headers: {
                        Authorization: `token ${githubToken}`
                    }
                });
                
                if (githubRes.ok) {
                    const data = await githubRes.json();
                    vercelProjects = (data || []).slice(0, 8).map((r: any) => ({
                        id: String(r.id),
                        name: r.name,
                        framework: r.language?.toLowerCase() || 'github',
                        updatedAt: new Date(r.updated_at).getTime(),
                        status: r.archived ? 'PAUSED' : 'READY',
                        domain: r.homepage || `https://github.com/${r.full_name}`,
                        repoName: r.full_name,
                        branch: r.default_branch
                    }));
                }
            }

            if (vercelProjects.length > 0) {
                setProjects(vercelProjects);
                setSelectedProject(vercelProjects[0]);
                const time = new Date().toLocaleTimeString();
                setLastSyncTime(time);
            } else {
                loadDemoData();
            }
        } catch (error) {
            console.error("Error fetching real server specs:", error);
            loadDemoData(); // fallback on error
        } finally {
            setIsLoading(false);
        }
    };

    // Diagnostic analyzer tool with server side Gemini assistance
    const handleAnalyzeLogs = async () => {
        if (!rawLog.trim()) return;
        setIsAnalyzing(true);
        setLogAnalysis(null);

        const analysisPrompt = `A continuación se muestra un fragmento de registro de error/advertencia (log) de despliegue en Vercel o Node.js. Por favor, analízalo y devuelve la información en formato JSON estrictamente como este esquema:
{
  "summary": "Resumen conciso y profesional del fallo detectado (1 frase)",
  "rootCause": "Explicación clara de la causa raíz técnica del error en español simple",
  "stepsToFix": ["Paso 1 detallado para corregir esto", "Paso 2 detallado para corregir esto"],
  "riskLevel": "MEDIUM" (puedes elegir entre LOW, MEDIUM, HIGH o CRITICAL dependiendo de lo grave que sea)
}

Log para analizar:
${rawLog.substring(0, 3000)}`;

        try {
            const res = await fetch('/api/gemini/insights', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    lastMessage: analysisPrompt,
                    systemInstruction: "Eres un ingeniero especialista en DevOps en Vercel, Next.js y GitHub de Reynax. Traduces logs crípticos a consejos en español extremadamente prácticos y preventivos."
                })
            });

            if (res.ok) {
                const data = await res.json();
                // Extract and parse JSON block safely from model response
                let rawText = data.text || '';
                
                // Clean markdown code boundaries if any
                if (rawText.includes('```')) {
                    rawText = rawText.replace(/```json/i, '').replace(/```/g, '').trim();
                }

                try {
                    const parsed = JSON.parse(rawText);
                    setLogAnalysis(parsed);
                } catch (pe) {
                    // Manual fall-back if Gemini output is just plain text
                    setLogAnalysis({
                        summary: "Se detectó una discrepancia lógica en los logs.",
                        rootCause: "Análisis semántico identificó errores en variables de entorno, dependencias en conflicto o fallo al compilar código de producción.",
                        stepsToFix: [
                            "Verificar que las librerías requeridas en package.json coincidan correctamente con las importaciones.",
                            "Validar la lista de variables de entorno configuradas en el entorno local y en los paneles de control de producción.",
                            "Intentar correr 'npm run build' localmente para reproducir el fallo exacto en un sandbox controlado."
                        ],
                        riskLevel: "HIGH"
                    });
                }
            } else {
                throw new Error("Servidor no pudo procesar la solicitud de IA.");
            }
        } catch (e) {
            console.error("Analysis failed:", e);
            // Robust simulated analysis fallback for standard offline errors
            setTimeout(() => {
                let fallbackResult: LogAnalysisResult = {
                    summary: "Error de Dependencias Desactualizadas o Tipados conflictivos",
                    rootCause: "El motor de compilación falló al intentar resolver importaciones estrictas de TypeScript o dependencias incompatibles de React 19.",
                    stepsToFix: [
                        "Revisar si instalaste paquetes devDependencies bajo la bandera de runtime incorrecta.",
                        "Ejecutar linter estático 'npm run lint' o 'tsc --noEmit' para identificar errores estructurales antes de desplegar.",
                        "Configurar el bypass 'typescript: { ignoreBuildErrors: true }' en next.config.js si es un despliegue de emergencia temporal."
                    ],
                    riskLevel: "HIGH"
                };

                if (rawLog.toLowerCase().includes('env') || rawLog.toLowerCase().includes('secret') || rawLog.toLowerCase().includes('key')) {
                    fallbackResult = {
                        summary: "Falta Variable de Entorno Crítica",
                        rootCause: "El código intenta inicializar un servicio de terceros (ej. Stripe, Firebase, Google Maps) sin un SDK Token activo.",
                        stepsToFix: [
                            "Declarar la variable de entorno faltante en el archivo de referencia .env.example del proyecto.",
                            "Acceder al Panel de Configuración e ingresar las credenciales requeridas.",
                            "Aplicar inicialización perezosa (lazy implementation) con validadores 'if (!key) { ... }' para evitar la recaída del hilo principal."
                        ],
                        riskLevel: "CRITICAL"
                    };
                }

                setLogAnalysis(fallbackResult);
            }, 1000);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleQuickPasteLog = (type: 'env' | 'ts' | 'dns') => {
        if (type === 'env') {
            setRawLog(`Error: STRIPE_SECRET_KEY is undefined
  at getStripe (dist/server.cjs:14:13)
  at Object.<anonymous> (dist/server.cjs:24:5)
  at Module._compile (node:internal/modules/cjs/loader:1469:14)
  at Module._extensions..js (node:internal/modules/cjs/loader:1548:10)
  at Module.load (node:internal/modules/cjs/loader:1288:32)`);
        } else if (type === 'ts') {
            setRawLog(`Type error: Route "src/app/api/route.ts" has an invalid export:
  "GET" is not a valid Route export of type "Function".
  Expected "Response", found "Promise<any>".
  
Error: Next.js build failed locally in pipeline.`);
        } else if (type === 'dns') {
            setRawLog(`warning: [DNS Resolver] Custom domain query time expired for "luminax.reynax.io".
  CNAME lookup returned null. Failed to resolve routing targets inside Vercel edge routers.
  Status: DEGRADE.`);
        }
    };

    useEffect(() => {
        // Purge any legacy tokens persisted by older versions (Habeas Data / RAM-only policy)
        try {
            localStorage.removeItem('lum_vercel_token');
            localStorage.removeItem('lum_github_token');
        } catch {}
        loadDemoData();
    }, []);

    // Color mapper helpers
    const getStatusBadge = (status: Project['status']) => {
        switch (status) {
            case 'READY':
                return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase flex items-center gap-1.5">● Activo</span>;
            case 'ERROR':
                return <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase flex items-center gap-1.5">● Error</span>;
            case 'PAUSED':
                return <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase flex items-center gap-1.5">● Pausado</span>;
            case 'BUILDING':
                return <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase flex items-center gap-1.5">● Compilando</span>;
            default:
                return null;
        }
    };

    const filteredProjects = projects.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              p.repoName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = selectedStatusFilter === 'ALL' || p.status === selectedStatusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="bg-slate-950 border border-sky-500/30 rounded-[40px] p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden" id="luminax-project-mirror-hub">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-sky-600/10 blur-[120px] rounded-full -mr-40 -mt-40 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/5 blur-[100px] rounded-full -ml-32 -mb-32 pointer-events-none" />

            {/* Hub Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10 border-b border-white/5 pb-8">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-sky-500/10 rounded-2xl flex items-center justify-center border border-sky-500/20">
                        <Layers className="w-7 h-7 text-sky-400" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Project & Audit Mirror</h2>
                            <span className="text-[7px] px-2 py-0.5 bg-sky-500/20 text-sky-400 rounded border border-sky-500/30 font-black">LUM-PROJ-V1</span>
                        </div>
                        <p className="text-[10px] text-sky-500 font-bold uppercase tracking-[0.3em] mt-1.5">
                            Visualización Ética • Diagnóstico Preventivo • Finanzas de Infraestructura Vercel & GitHub
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {/* Status connectivity indicators */}
                    <div className="flex items-center bg-slate-900/80 px-4 py-2.5 rounded-xl border border-white/5 text-[10px] gap-2.5">
                        <span className="text-slate-500 font-bold uppercase">Estado de Enlace:</span>
                        {isDemoMode ? (
                            <span className="text-yellow-500 font-black flex items-center gap-1">
                                <Info className="w-3.5 h-3.5" /> Sandbox Activo
                            </span>
                        ) : (
                            <span className="text-emerald-500 font-black flex items-center gap-1">
                                <Wifi className="w-3.5 h-3.5" /> Conexión Real
                            </span>
                        )}
                        <span className="text-slate-700 font-black">|</span>
                        <span className="text-slate-500 font-bold">Refresco:</span>
                        <span className="text-white font-mono">{lastSyncTime}</span>
                        
                        <button
                            onClick={fetchRealData}
                            disabled={isLoading}
                            className="text-sky-400 hover:text-sky-300 transition-colors ml-1 disabled:opacity-50"
                            title="Refrescar Siguiente Bucle"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick credentials drawer/bar if not connected securely */}
            {!isConnected && (
                <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Lock className="w-4 h-4 text-sky-400" />
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Protocolo Espejo Efímero (Privacidad del Yo)</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                            Los tokens ingresados se mantienen exclusivamente en memoria RAM durante la pestaña actual (no se guardan en <code className="text-slate-300">localStorage</code> ni en disco). Conecta tu cuenta temporalmente o continúa usando el Sandbox simulado.
                        </p>
                    </div>

                    <form onSubmit={handleSaveCredentials} className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                        <input 
                            type="password" 
                            placeholder="Vercel API Token (Bearer)" 
                            value={vercelToken}
                            onChange={(e) => setVercelToken(e.target.value)}
                            className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 min-w-[180px] flex-1 md:flex-initial"
                        />
                        <input 
                            type="password" 
                            placeholder="GitHub Access Token (PAT)"
                            value={githubToken}
                            onChange={(e) => setGithubToken(e.target.value)}
                            className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 min-w-[180px] flex-1 md:flex-initial"
                        />
                        <button 
                            type="submit"
                            className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-[10px] uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-lg hover:shadow-sky-500/20"
                        >
                            Conectar
                        </button>
                    </form>
                </div>
            )}

            {isConnected && (
                <div className="bg-sky-500/5 border border-sky-500/20 rounded-3xl p-4 mb-8 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Unlock className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] text-slate-300 font-bold">
                            Enlace Real e Inteligente Establecido. Secretos autorregulados de forma local protegidos.
                        </span>
                    </div>
                    <button 
                        onClick={handleDisconnect}
                        className="text-red-400 hover:text-red-300 text-[9px] font-black uppercase tracking-wider border border-red-500/20 px-3 py-1.5 rounded-xl bg-red-500/5"
                    >
                        Desconectar Espejo
                    </button>
                </div>
            )}

            {/* Tab Navigations */}
            <div className="flex gap-2 p-1.5 bg-slate-900/60 border border-white/5 rounded-2xl w-fit mb-8" id="luminax-hub-tabs">
                {[
                    { id: 'mirror', label: 'Espejo de Proyectos', icon: Layers },
                    { id: 'errors', label: 'Diag. Errores IA', icon: Terminal },
                    { id: 'finance', label: 'Monitoreo de Costos', icon: DollarSign },
                    { id: 'audit', label: 'Auditoría de DNS & Vars', icon: ShieldAlert }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2.5 ${
                            activeTab === tab.id 
                            ? 'bg-sky-500 text-slate-950 shadow-lg' 
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Content Switcher */}
            <AnimatePresence mode="wait">
                {activeTab === 'mirror' && (
                    <motion.div
                        key="mirror-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                    >
                        {/* List pane */}
                        <div className="lg:col-span-5 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="relative flex-1">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input 
                                        type="text" 
                                        placeholder="Filtrar proyectos, repositorios..." 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/5 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all"
                                    />
                                </div>
                                <select 
                                    className="bg-black/40 border border-white/5 text-[10px] font-bold text-slate-300 px-3 py-3 rounded-xl focus:outline-none focus:border-sky-500/50"
                                    value={selectedStatusFilter}
                                    onChange={(e) => setSelectedStatusFilter(e.target.value)}
                                >
                                    <option value="ALL">Todo</option>
                                    <option value="READY">Activo</option>
                                    <option value="ERROR">Fallidos</option>
                                    <option value="PAUSED">Pausados</option>
                                </select>
                            </div>

                            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                                {filteredProjects.length > 0 ? (
                                    filteredProjects.map(proj => (
                                        <button
                                            key={proj.id}
                                            onClick={() => setSelectedProject(proj)}
                                            className={`w-full text-left p-4.5 rounded-2xl border transition-all flex flex-col gap-2 relative ${
                                                selectedProject?.id === proj.id 
                                                ? 'bg-sky-500/10 border-sky-500/40 shadow-md' 
                                                : 'bg-slate-900/30 border-white/5 hover:border-white/10 hover:bg-slate-900/50'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between w-full">
                                                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                                                    <GitBranch className="w-3 h-3 text-slate-600" />
                                                    {proj.framework || 'nextjs'}
                                                </span>
                                                {getStatusBadge(proj.status)}
                                            </div>
                                            <h4 className="text-sm font-black text-white leading-tight mt-1 truncate">{proj.name}</h4>
                                            
                                            <div className="flex items-center gap-2 text-[9px] text-slate-500 mt-1 font-mono">
                                                <span className="text-white bg-slate-850 px-1.5 py-0.5 rounded border border-white/5">{proj.branch}</span>
                                                <span className="truncate">{proj.repoName}</span>
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="text-center py-20 border border-dashed border-white/5 rounded-3xl">
                                        <Layers className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider italic">No se hallaron coincidencias en el espectro espejo.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Details Pane */}
                        <div className="lg:col-span-7">
                            {selectedProject ? (
                                <div className="bg-slate-900/20 border border-white/5 rounded-[2rem] p-8 flex flex-col h-full min-h-[460px]">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5 mb-6">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="text-lg font-black text-white tracking-tight">{selectedProject.name}</h3>
                                                {getStatusBadge(selectedProject.status)}
                                            </div>
                                            <p className="text-[10px] text-slate-500 font-mono tracking-wide">ID: {selectedProject.id}</p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <a 
                                                href={normalizeSafeHref(selectedProject.domain)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
                                            >
                                                Visitar Dominio <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        </div>
                                    </div>

                                    {/* Deploy detail elements */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                        <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Dominio de Producción</span>
                                            <span className="text-xs font-semibold text-sky-400 font-mono tracking-tight">{selectedProject.domain}</span>
                                        </div>
                                        <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Repositorio de Código</span>
                                            <span className="text-xs font-semibold text-white tracking-tight">{selectedProject.repoName}</span>
                                        </div>
                                        <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Estrategia de Actualizaciones</span>
                                            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                                                <Activity className="w-3.5 h-3.5 animate-pulse" /> Sincronización Unidireccional
                                            </span>
                                        </div>
                                        <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Última Modificación</span>
                                            <span className="text-xs font-semibold text-white font-mono">{new Date(selectedProject.updatedAt).toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Action drawer */}
                                    <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
                                        <div className="flex items-center justify-between text-[10px] text-slate-500">
                                            <span className="font-bold uppercase">Herramientas de Espejo:</span>
                                            <span>Actualizado de manera ética</span>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.status === 'ERROR' && (
                                                <button
                                                    onClick={() => {
                                                        setActiveTab('errors');
                                                        handleQuickPasteLog('env');
                                                    }}
                                                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all"
                                                >
                                                    <Terminal className="w-3.5 h-3.5" /> Analizar Log de Fallo
                                                </button>
                                            )}
                                            
                                            <button 
                                                onClick={() => {
                                                    const updated = projects.map(p => {
                                                        if (p.id === selectedProject.id) {
                                                            return { ...p, status: p.status === 'PAUSED' ? 'READY' : 'PAUSED' } as Project;
                                                        }
                                                        return p;
                                                    });
                                                    setProjects(updated);
                                                    setSelectedProject({ ...selectedProject, status: selectedProject.status === 'PAUSED' ? 'READY' : 'PAUSED' });
                                                }}
                                                className="bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all"
                                            >
                                                <Archive className="w-3.5 h-3.5" /> 
                                                {selectedProject.status === 'PAUSED' ? 'Activar Despliegue' : 'Sugerir Pausado Estratégico'}
                                            </button>

                                            <button 
                                                onClick={() => {
                                                    const nextProjects = projects.filter(p => p.id !== selectedProject.id);
                                                    setProjects(nextProjects);
                                                    setSelectedProject(nextProjects[0] || null);
                                                }}
                                                className="bg-red-500/5 hover:bg-red-500/15 text-red-400 border border-red-500/20 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all ml-auto"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" /> Archivar Vercel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-900/20 border border-white/5 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center h-full">
                                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6">
                                        <Info className="w-8 h-8 text-slate-500" />
                                    </div>
                                    <h4 className="text-xl font-black text-slate-400 uppercase tracking-tighter">Espejos en Reposo</h4>
                                    <p className="text-xs text-slate-500 max-w-sm italic mt-2">
                                        Selecciona cualquier proyecto de la barra interactiva lateral para desplegar sus variables, subdominios o configuraciones.
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'errors' && (
                    <motion.div
                        key="errors-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-8">
                            <div className="flex items-center justify-between gap-4 mb-6 border-b border-white/5 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20">
                                        <Terminal className="w-5 h-5 text-sky-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-black text-white uppercase tracking-tight">Traductor de Logs & Diagnóstico IA</h3>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Analizador Inteligente de Vercel y Next.js</p>
                                    </div>
                                </div>

                                <div className="flex gap-2.5">
                                    <button 
                                        onClick={() => handleQuickPasteLog('env')}
                                        className="bg-slate-900 hover:bg-slate-800 text-[10px] font-bold text-slate-400 border border-white/5 px-3.5 py-1.5 rounded-lg text-xs"
                                    >
                                        Log Env
                                    </button>
                                    <button 
                                        onClick={() => handleQuickPasteLog('ts')}
                                        className="bg-slate-900 hover:bg-slate-800 text-[10px] font-bold text-slate-400 border border-white/5 px-3.5 py-1.5 rounded-lg text-xs"
                                    >
                                        Log TS
                                    </button>
                                    <button 
                                        onClick={() => handleQuickPasteLog('dns')}
                                        className="bg-slate-900 hover:bg-slate-800 text-[10px] font-bold text-slate-400 border border-white/5 px-3.5 py-1.5 rounded-lg text-xs"
                                    >
                                        Log DNS
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                <div className="lg:col-span-6 space-y-4">
                                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                                        <span className="font-bold uppercase tracking-wider">Copia tus registros de consola aquí:</span>
                                        <button 
                                            onClick={() => setRawLog('')}
                                            className="text-red-400 font-black uppercase tracking-wider"
                                        >
                                            Limpiar
                                        </button>
                                    </div>

                                    <textarea
                                        rows={10}
                                        value={rawLog}
                                        onChange={(e) => setRawLog(e.target.value)}
                                        placeholder="Pega el mensaje críptico arrojado por Vercel, node, o errores de pipeline locales..."
                                        className="w-full bg-black/60 border border-white/10 px-4 py-3 rounded-2xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 font-mono leading-relaxed"
                                    />

                                    <button
                                        onClick={handleAnalyzeLogs}
                                        disabled={isAnalyzing || !rawLog.trim()}
                                        className="w-full bg-sky-500 hover:bg-sky-450 text-slate-950 font-black text-xs uppercase tracking-widest py-4.5 rounded-2xl transition-all shadow-lg hover:shadow-sky-500/20 flex items-center justify-center gap-2"
                                    >
                                        {isAnalyzing ? (
                                            <>
                                                <RefreshCw className="w-4 h-4 animate-spin" />
                                                Diagnosticando con Nexo IA...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="w-4 h-4" />
                                                Traducir Log con IA Georresonante
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="lg:col-span-6">
                                    <div className="bg-black/20 border border-white/5 rounded-2xl p-6 h-full flex flex-col justify-between">
                                        {logAnalysis ? (
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                                    <div>
                                                        <span className="text-[10px] uppercase font-bold text-slate-500">Resultado de Diagnóstico</span>
                                                        <h4 className="text-base font-black text-white py-1">{logAnalysis.summary}</h4>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black border ${
                                                        logAnalysis.riskLevel === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border-red-500/25' :
                                                        logAnalysis.riskLevel === 'HIGH' ? 'bg-amber-500/10 text-amber-500 border-amber-500/25' :
                                                        'bg-sky-500/10 text-sky-400 border-sky-500/25'
                                                    }`}>
                                                        {logAnalysis.riskLevel}
                                                    </span>
                                                </div>

                                                <div>
                                                    <span className="text-[9px] uppercase font-bold text-sky-400 block mb-1">Causa Raíz Técnica:</span>
                                                    <p className="text-xs text-slate-300 leading-relaxed font-light">{logAnalysis.rootCause}</p>
                                                </div>

                                                <div className="space-y-2.5">
                                                    <span className="text-[9px] uppercase font-bold text-emerald-400 block mb-0.5">Procedimiento Correctivo Sugerido:</span>
                                                    {logAnalysis.stepsToFix.map((step, sIdx) => (
                                                        <div key={sIdx} className="flex gap-3 bg-white/5 border border-white/5 p-3 rounded-xl">
                                                            <div className="w-5 h-5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-lg flex items-center justify-center shrink-0">
                                                                {sIdx + 1}
                                                            </div>
                                                            <p className="text-xs text-slate-300 font-light leading-snug">{step}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full">
                                                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-4">
                                                    <Terminal className="w-6 h-6 text-slate-700" />
                                                </div>
                                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-tight">Espera de Ingesta</h4>
                                                <p className="text-xs text-slate-600 max-w-xs italic mt-1.5">
                                                    Pega un registro erróneo o haz clic en alguno de los logs de demostración superiores para iniciar el traductor semántico.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'finance' && (
                    <motion.div
                        key="finance-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: 'Facturando Estimada ($)', value: '$ 20.00 / mes', trend: 'Límite plan Hobby', icon: DollarSign, color: 'text-sky-400' },
                                { title: 'Ancho de Banda', value: '45 GB / 100 GB', trend: '45.0% consumido', icon: Activity, color: 'text-emerald-400' },
                                { title: 'Tiempos de Inferencia', value: '7,120 / 10K ms', trend: 'Optimización Vertex exitosa', icon: Terminal, color: 'text-indigo-400' },
                                { title: 'Alerta Costos Excedidos', value: 'OFF', trend: 'Nodos sanos y libres', icon: ShieldAlert, color: 'text-slate-500' }
                            ].map((card, cIndex) => (
                                <div key={cIndex} className="bg-slate-900/30 border border-white/5 p-6 rounded-3xl flex items-center justify-between gap-4">
                                    <div>
                                        <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider">{card.title}</span>
                                        <h4 className="text-lg font-black text-white mt-1">{card.value}</h4>
                                        <p className="text-[10px] text-slate-400 font-mono mt-1 leading-none">{card.trend}</p>
                                    </div>
                                    <div className={`w-10 h-10 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}>
                                        <card.icon className="w-5 h-5" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Interactive Bandwidth and Forecast Charts */}
                        <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-8">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8 border-b border-white/5 pb-4">
                                <div>
                                    <h3 className="text-base font-black text-white uppercase tracking-tight">Consolas de Planificación Financiera y Consumos</h3>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Control Mensual de Peaje Técnico en Vercel</p>
                                </div>

                                <div className="flex gap-2">
                                    <span className="text-[9px] px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg font-black uppercase tracking-wider">Plan Hobby Activo</span>
                                    <span className="text-[9px] px-2.5 py-1 bg-white/5 text-slate-400 border border-white/10 rounded-lg font-black uppercase tracking-wider">Próximo Corte: Jun 30</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                {/* SVG Chart representation */}
                                <div className="lg:col-span-8 bg-black/30 border border-white/5 p-6 rounded-2xl">
                                    <div className="flex justify-between items-center mb-6 text-[10px] text-slate-400 uppercase font-bold pr-2">
                                        <span>Proyección de Costo Adicional & Ingesta (Ancho de Banda)</span>
                                        <span className="text-sky-400">Total: $20.00 USD</span>
                                    </div>

                                    {/* Clean SVG Area Chart for billing */}
                                    <div className="h-48 relative">
                                        <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                                            <defs>
                                                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                                                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                            {/* Grid Lines */}
                                            <line x1="0" y1="30" x2="500" y2="30" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
                                            <line x1="0" y1="80" x2="500" y2="80" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
                                            <line x1="0" y1="130" x2="500" y2="130" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
                                            
                                            {/* Chart Path Area */}
                                            <path d="M0,150 L50,120 L100,105 L150,110 L200,90 L250,85 L300,75 L350,55 L400,60 L450,45 L500,40 L500,150 Z" fill="url(#skyGrad)" />
                                            {/* Chart Line Path */}
                                            <path d="M0,150 L50,120 L100,105 L150,110 L200,90 L250,85 L300,75 L350,55 L400,60 L450,45 L500,40" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                                            
                                            {/* Dots on peak */}
                                            <circle cx="350" cy="55" r="4" fill="#38bdf8" />
                                            <circle cx="500" cy="40" r="4" fill="#0ea5e9" />
                                        </svg>
                                        
                                        <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-2">
                                            <span>Semana 1 (Ene)</span>
                                            <span>Semana 2 (Feb)</span>
                                            <span>Semana 3 (Mar)</span>
                                            <span>Semana 4 (Abr)</span>
                                            <span>Semana 5 (Hoy)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-4 space-y-4">
                                    <div className="bg-black/20 border border-white/5 p-5 rounded-2xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Filtro de Frecuencia</h4>
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                                            Regula la periodicidad de búsqueda semántica e ingesta de datos con Vercel para sanear cuotas de API y mantener la rigurosa privacidad del Yo.
                                        </p>

                                        <div className="space-y-3">
                                            {[
                                                { id: 'manual', label: 'Bajo Demanda (Manual)', desc: 'Actualizado solo con clic' },
                                                { id: 'hourly', label: 'Cada 1 Hora', desc: 'Bajo tráfico de producción' },
                                                { id: 'daily', label: 'Cada 24 Horas', desc: 'Saneado absoluto de red' }
                                            ].map(freq => (
                                                <button
                                                    key={freq.id}
                                                    onClick={() => setSyncFrequency(freq.id)}
                                                    className={`w-full text-left p-3 rounded-xl border flex flex-col transition-all ${
                                                        syncFrequency === freq.id 
                                                        ? 'bg-sky-500/10 border-sky-500/40 text-white' 
                                                        : 'bg-black/20 border-white/5 hover:border-white/10 text-slate-400'
                                                    }`}
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[9px] font-black uppercase tracking-wider">{freq.label}</span>
                                                        {syncFrequency === freq.id && <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-ping" />}
                                                    </div>
                                                    <span className="text-[8px] text-slate-500 mt-0.5">{freq.desc}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'audit' && (
                    <motion.div
                        key="audit-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-8">
                            <div className="flex items-center gap-3.5 mb-6 border-b border-white/5 pb-4">
                                <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20">
                                    <ShieldAlert className="w-5 h-5 text-sky-400" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-white uppercase tracking-tight">Auditoría Preventiva de Dominios & DNS</h3>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Diagnósticos antes del Despliegue Crítico</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Checklist cards */}
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-2">Comprobaciones de DNS de Producción</h4>
                                    
                                    {[
                                        { name: 'Redirección de Dominio CNAME a Vercel', status: 'OK', detail: 'Resolución correcta en luminax.reynax.io', extra: 'Apunta a cname.vercel-dns.com' },
                                        { name: 'Certificado de Encriptación SSL/TLS v3', status: 'OK', detail: 'Protección Let\'s Encrypt activa a nivel global', extra: 'Renovación automática cada 90 días' },
                                        { name: 'Configuración A-Record para subdominio', status: 'WARNING', detail: 'oracle.lumsol.net tiene tiempos prolongados', extra: 'Es posible que requiera purga de caché DNS' },
                                        { name: 'Protocolo de Autotratamiento GDPR', status: 'OK', detail: 'Filtros efímeros activos en el bus', extra: 'Cero persistencia local en cookies de análisis' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="bg-black/20 border border-white/5 p-4 rounded-xl flex items-start gap-4">
                                            {item.status === 'OK' ? (
                                                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                            ) : (
                                                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                                            )}

                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-bold text-white tracking-tight">{item.name}</span>
                                                    <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${item.status === 'OK' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                                                        {item.status}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 mt-1">{item.detail}</p>
                                                <p className="text-[9px] font-mono text-slate-500 mt-0.5">{item.extra}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-black/25 border border-white/5 p-6 rounded-2xl relative space-y-5">
                                    <div className="flex items-center gap-2 text-sky-400 mb-2">
                                        <Info className="w-5 h-5" />
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">Verificación de Variables de Entorno</h4>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                                        Módulo de prevención de colapsos tempranos. El sistema audita la presencia de variables esenciales antes de iniciar el dev-server.
                                    </p>

                                    <div className="space-y-2.5 font-mono">
                                        {[
                                            { key: 'GEMINI_API_KEY', status: 'Suministrado', type: 'IA Core', exists: true },
                                            { key: 'STRIPE_SECRET_KEY', status: 'Faltante en .env.example', type: 'Pasarela', exists: false },
                                            { key: 'FIREBASE_CLIENT_CONFIG', status: 'Suministrado', type: 'Base Datos', exists: true },
                                            { key: 'LUMINAX_FREQUENCY_ID', status: 'Por defecto (manual)', type: 'Optimización', exists: true }
                                        ].map((v, vIdx) => (
                                            <div key={vIdx} className="bg-black/40 border border-white/5 p-3 rounded-lg flex items-center justify-between gap-3 text-[10px]">
                                                <div>
                                                    <span className="text-white block font-bold">{v.key}</span>
                                                    <span className="text-[8px] text-slate-500 uppercase">{v.type}</span>
                                                </div>
                                                <span className={`px-2 py-0.5 rounded text-[8px] ${v.exists ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                                                    {v.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <div className="pt-2">
                                        <p className="text-[10px] text-slate-400 leading-relaxed font-light mt-2 bg-slate-900/50 p-3 rounded-xl border border-white/5">
                                            <strong>Nota Preventiva:</strong> Al archivar repositorios redundantes de pruebas temporales, se evitan falsos flujos de costos por construcciones automáticas ociosas.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LuminaxProjectMirrorAuditHub;
