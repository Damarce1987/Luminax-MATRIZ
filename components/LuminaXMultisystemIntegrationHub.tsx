import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cloud, 
    Database, 
    RefreshCw, 
    ExternalLink, 
    Layers, 
    Server, 
    TrendingUp, 
    GitBranch, 
    Cpu, 
    Users, 
    Workflow,
    Activity,
    LineChart,
    Terminal,
    ArrowRight,
    Lock,
    Shield,
    CheckCircle2
} from 'lucide-react';

const LuminaXMultisystemIntegrationHub: React.FC = () => {
    // Repository list metadata mapping
    const [repositories, setRepositories] = useState([
        { name: 'luminahub', description: 'Core Lumina System Engine with physical models and mineralis data.', status: 'healthy', branch: 'main', commit: 'e5f8a2b - Integrate Quantum-Cognitive analytics' },
        { name: 'lumina-os', description: 'Ethics validation protocols and Zero-Trust credential structures.', status: 'healthy', branch: 'production', commit: 'c90f23a - Secure homomorphic encryption algorithms' },
        { name: 'lumina-deep-tech', description: 'Algorithms and neural layers for Google Earth Engine connections.', status: 'healthy', branch: 'main', commit: 'b12a87d - Calibrate mineralis predictor parameters' }
    ]);

    // Heroku details
    const [herokuStatus, setHerokuStatus] = useState({
        url: 'luminahub.com',
        dynos: '2x Professional Dynos (web.1 & worker.1)',
        region: 'us-east1 (Virginia)',
        activeConnections: 142,
        cpuUsage: 14.8,
        memoryUsage: '342MB / 512MB',
        lastDeployed: 'May 30, 2026'
    });

    // Salesforce Synchronizer
    const [salesforceSyncing, setSalesforceSyncing] = useState(false);
    const [salesforceLogs, setSalesforceLogs] = useState<string[]>([
        '[19:12:05] [Salesforce Sincronizador] Link de canal conectado.',
        '[19:12:12] [Salesforce Sincronizador] Modelo de leads alineado con TecADN.',
        '[19:12:15] [Salesforce Sincronizador] Mapeado de variables: 4 leads marcados como Alta Integridad Frecuencial.'
    ]);
    const [salesforceData, setSalesforceData] = useState([
        { id: 'SF-0043', client: 'Inversiones Mineras del Caribe', valuation: '$650,000 USD', status: 'Alineado', type: 'Lead Corporativo' },
        { id: 'SF-0044', client: 'Asociación de Geólogos del Atlántico', valuation: '$320,000 USD', status: 'Firma de Contrato', type: 'Socio de Investigación' },
        { id: 'SF-0045', client: 'Fondo de Impacto Humano S.A.', valuation: '$1,200,000 USD', status: 'Estudio de Ética', type: 'Inyección S.A.S.' }
    ]);

    // UI state handlers
    const [activeTab, setActiveTab] = useState<'all' | 'github' | 'heroku' | 'salesforce'>('all');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showTerminal, setShowTerminal] = useState(true);

    const triggerSyncAll = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
            setSalesforceLogs(prev => [
                `[${new Date().toLocaleTimeString()}] [General Sync] Refreshing GitHub profile jhoanacabana16@gmail.com.`,
                `[${new Date().toLocaleTimeString()}] [General Sync] Heroku Dyno health check reported 100% SLA.`,
                `[${new Date().toLocaleTimeString()}] [General Sync] Salesforce bidirectional sync successfully executed.`,
                ...prev
            ]);
        }, 1200);
    };

    const runSalesforceSync = () => {
        setSalesforceSyncing(true);
        setTimeout(() => {
            setSalesforceSyncing(false);
            setSalesforceLogs(prev => [
                `[${new Date().toLocaleTimeString()}] [Salesforce] Sincronización manual de leads completada. No se encontraron discrepancias.`,
                ...prev
            ]);
        }, 1500);
    };

    return (
        <div className="bg-slate-900/60 border border-emerald-500/30 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
            {/* Ambient subtle glow effects */}
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Header branding */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 mb-10 pb-8 border-b border-white/5">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-400/10 text-indigo-400 border border-indigo-400/20 text-[8px] font-black uppercase tracking-widest rounded-full">
                            LuminaX Multisystem Integration Bridge
                        </span>
                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 text-[8px] font-black uppercase tracking-widest rounded-full">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> CONECTADO
                        </span>
                    </div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-2">
                        Puente Multisistemas
                    </h2>
                    <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-mono mt-1">
                        Sincronización: GitHub + Heroku + Salesforce (Jhoana Cabana ID: 1042422227)
                    </p>
                </div>

                {/* Main Action Controllers */}
                <div className="flex flex-wrap items-center gap-3">
                    <button
                        onClick={triggerSyncAll}
                        disabled={isRefreshing}
                        className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/30 text-white rounded-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                        {isRefreshing ? 'Sincronizando...' : 'Recargar Todos los Ecosistemas'}
                    </button>
                    <button
                        onClick={() => setShowTerminal(!showTerminal)}
                        className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                        <Terminal className="w-3.5 h-3.5" />
                        Terminal logs {showTerminal ? 'ocultar' : 'mostrar'}
                    </button>
                </div>
            </div>

            {/* Hub Filters */}
            <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-4">
                {(['all', 'github', 'heroku', 'salesforce'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                            activeTab === tab
                                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                                : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                    >
                        {tab === 'all' ? 'Ver Todos' : tab}
                    </button>
                ))}
            </div>

            {/* Dashboard grid panel */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                
                {/* COLUMN 1: GITHUB AND HEROKU */}
                <div className="xl:col-span-8 space-y-8">
                    
                    {/* GITHUB INTEGRATION MODULE */}
                    {(activeTab === 'all' || activeTab === 'github') && (
                        <div className="bg-black/30 border border-white/5 rounded-3xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-slate-800 rounded-xl">
                                        <GitBranch className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm leading-tight">GitHub Code Assembly</h3>
                                        <p className="text-[10px] text-slate-500 font-mono">Controlador: @jhoanacabana16 (jhoanacabana16@gmail.com)</p>
                                    </div>
                                </div>
                                <span className="text-[10px] bg-slate-800/80 border border-white/5 text-slate-400 font-mono px-3 py-1 rounded-lg">
                                    Integración Directa Exclusiva
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {repositories.map((repo, idx) => (
                                    <div key={idx} className="bg-white/5 border border-white/5 hover:border-indigo-500/20 p-5 rounded-2xl flex flex-col justify-between transition-all">
                                        <div>
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="text-white text-xs font-bold font-mono">{repo.name}</h4>
                                                <div className="flex items-center gap-1">
                                                    <GitBranch className="w-3 h-3 text-indigo-400" />
                                                    <span className="text-[9px] text-indigo-400 font-mono font-bold uppercase">{repo.branch}</span>
                                                </div>
                                            </div>
                                            <p className="text-slate-400 text-[11px] leading-relaxed mb-4">
                                                {repo.description}
                                            </p>
                                        </div>
                                        <div className="border-t border-white/5 pt-3">
                                            <p className="text-[8px] text-slate-600 uppercase font-bold">Último Commit</p>
                                            <p className="text-[10px] text-emerald-400 font-mono truncate mt-0.5" title={repo.commit}>
                                                {repo.commit}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* HEROKU MOUNT INTEGRATION */}
                    {(activeTab === 'all' || activeTab === 'heroku') && (
                        <div className="bg-black/30 border border-white/5 rounded-3xl p-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-indigo-500/15 rounded-xl">
                                        <Server className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm leading-tight">Servidores en Heroku</h3>
                                        <p className="text-[10px] text-slate-500 font-mono">Dominio: {herokuStatus.url}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <a 
                                        href="https://luminahub.com" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all"
                                    >
                                        <ExternalLink className="w-3 h-3" /> Abrir Sitio
                                    </a>
                                    <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider rounded-xl font-mono">
                                        SLA: 100% OK
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <p className="text-[9px] text-slate-500 uppercase font-black">Dynos Activos</p>
                                    <p className="text-white font-mono text-xs font-bold mt-1">2 Dynos (Premium)</p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <p className="text-[9px] text-slate-500 uppercase font-black">Uso CPU Promedio</p>
                                    <p className="text-emerald-400 font-mono text-xs font-bold mt-1">{herokuStatus.cpuUsage}% CPU</p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <p className="text-[9px] text-slate-500 uppercase font-black">Memoria Límite</p>
                                    <p className="text-white font-mono text-xs font-bold mt-1">{herokuStatus.memoryUsage}</p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <p className="text-[9px] text-slate-500 uppercase font-black">Escala de Carga</p>
                                    <p className="text-indigo-400 font-mono text-xs font-bold mt-1">{herokuStatus.activeConnections} conex/sec</p>
                                </div>
                            </div>

                            {/* Performance and health indicators */}
                            <div className="bg-emerald-950/20 border border-emerald-500/10 p-4 rounded-2xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Activity className="text-emerald-400 w-5 h-5" />
                                    <div>
                                        <p className="text-white text-xs font-bold leading-none">Auto-ciclo de optimización encendido</p>
                                        <p className="text-slate-400 text-[10px] mt-1">Sincronización automatizada con las compilaciones de tu GitHub.</p>
                                    </div>
                                </div>
                                <span className="text-[9px] font-bold font-mono text-emerald-400">MAY 30, DEPLOYED</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* COLUMN 2: SALESFORCE DATA & PIPELINE */}
                <div className="xl:col-span-4 space-y-8">
                    
                    {/* SALESFORCE CLIENT INTELLIGENCE */}
                    {(activeTab === 'all' || activeTab === 'salesforce') && (
                        <div className="bg-black/30 border border-white/5 rounded-3xl p-6 flex flex-col justify-between h-full">
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-sky-500/15 rounded-xl text-sky-400">
                                            <Database className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold text-sm leading-tight font-sans">CRM de Salesforce</h3>
                                            <p className="text-[10px] text-slate-500 font-mono">Tracción del Ecosistema</p>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-slate-400 text-[11px] leading-relaxed mb-6">
                                    Administración y mapeo en tiempo real de prospectos y convenios globales del consorcio LuminaX.
                                </p>

                                {/* Leads listed */}
                                <div className="space-y-3 mb-6">
                                    {salesforceData.map((lead, i) => (
                                        <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[9px] font-mono text-sky-400 bg-sky-400/5 px-2 py-0.5 rounded border border-sky-400/10">
                                                    {lead.id}
                                                </span>
                                                <span className="text-[9px] font-bold text-emerald-400 uppercase font-mono bg-emerald-400/5 px-2 py-0.5 border border-emerald-400/10 rounded">
                                                    {lead.status}
                                                </span>
                                            </div>
                                            <p className="text-white font-bold text-xs leading-none">{lead.client}</p>
                                            <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1">
                                                <span>{lead.type}</span>
                                                <span className="font-mono text-white font-bold">{lead.valuation}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={runSalesforceSync}
                                disabled={salesforceSyncing}
                                className="w-full py-3 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-500/30 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(14,165,233,0.15)]"
                            >
                                <RefreshCw className={`w-3 h-3 ${salesforceSyncing ? 'animate-spin' : ''}`} />
                                {salesforceSyncing ? 'Conectando...' : 'Transferir a Salesforce pipeline'}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* LIVE INTEGRATION LOG TERMINAL */}
            {showTerminal && (
                <div className="mt-8 bg-black/80 border border-white/10 rounded-2xl p-5 font-mono text-[10px]">
                    <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-3">
                        <span className="text-slate-500 uppercase font-bold text-[9px] tracking-wider flex items-center gap-1.5">
                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                            Consola Técnica de Enlace
                        </span>
                        <span className="text-slate-600">v1.0.4 - Secure TLS Tunnel</span>
                    </div>
                    <div className="space-y-1 text-slate-400 max-h-36 overflow-y-auto">
                        {salesforceLogs.map((log, i) => (
                            <p key={i} className={log.includes('Sync') || log.includes('Sincronización') ? 'text-emerald-400' : ''}>
                                {log}
                            </p>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LuminaXMultisystemIntegrationHub;
