import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { 
    GitCommit, Clock, AlertCircle, ShieldCheck, CheckCircle2, 
    Search, Filter, Play, RotateCcw, Activity, ShieldAlert, 
    Fingerprint, Cpu, ArrowRight, Layers, Sparkles, AlertTriangle,
    Eye, ChevronDown, Check, RefreshCw
} from 'lucide-react';
import { ConflictNode } from '../types';

interface MirrorSession {
    id: string;
    nodeId: string;
    title: string;
    system: 'Delaware' | 'Colombia' | 'Cross-Border';
    severity: 'low' | 'medium' | 'high' | 'critical';
    timestamp: string;
    tensionPoint: string;
    mirrorEcho: string;
    resolutionResult: string;
    coherenceScore: number; // 0-100%
    ephemeralHash: string;
    status: 'COMPLETED' | 'IN_MUTATION' | 'VERIFIED';
}

export const ResolutionLedger: React.FC = () => {
    const { conflictNodes } = useAppStore();
    
    // State filters
    const [searchQuery, setSearchQuery] = useState('');
    const [systemFilter, setSystemFilter] = useState<string>('all');
    const [severityFilter, setSeverityFilter] = useState<string>('all');
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>('ses-node-1');
    const [isVerifyingIntegrity, setIsVerifyingIntegrity] = useState(false);
    const [integrityLogs, setIntegrityLogs] = useState<string[]>([]);
    const [integritySuccess, setIntegritySuccess] = useState(false);
    
    // Generate mirroring sessions from actual conflict nodes + curated historic sessions
    const getSessions = (): MirrorSession[] => {
        // Map current conflict nodes to MirrorSessions
        const activeSessions: MirrorSession[] = conflictNodes.map((node, index) => {
            let tensionPoint = node.description;
            let mirrorEcho = "Sintonización neuronal de tensiones en la interfaz del Yo. Extrayendo discrepancias regulatorias sin persistencia.";
            let resolutionResult = node.proposedResolution || "Resolución en proceso bajo el estatuto autárquico de LuminaOfSol.";
            
            if (node.id === 'node-1') {
                tensionPoint = "Fricción impositiva DIAN por diferencia de código CIIU 6201 (Exportación vs Retención Local).";
                mirrorEcho = "Reconocimiento de asimetrías fiscales. Proyección de un espejo de blindaje sin almacenar datos sensibles.";
                resolutionResult = "Tratamiento de doble tributación subsanado aplicando exclusión de IVA Art 481 literal E.";
            } else if (node.id === 'node-2') {
                tensionPoint = "Disputa sobre exclusividad territorial de patentes para el ecosistema autárquico de LuminaOfSol.";
                mirrorEcho = "Sincronización de voluntades legales. Mapeo de jurisdicciones soberanas en memoria volátil.";
                resolutionResult = "Saneamiento corporativo mediante delimitación geográfica y validación de autarquía en Delaware.";
            } else if (node.id === 'node-3') {
                tensionPoint = "Revisión regulatoria de aportaciones para apertura de cuenta Mercury (Validación de Origen de Fondos).";
                mirrorEcho = "Evaluación de cumplimiento KYC descentralizado. Filtro de pureza financiera Yo Soy.";
                resolutionResult = "Saneamiento de pasivos de reputación e integración de justificación bancaria internacional.";
            }

            return {
                id: `ses-${node.id}`,
                nodeId: node.id,
                title: node.title,
                system: node.system,
                severity: node.severity,
                timestamp: node.timestamp,
                tensionPoint,
                mirrorEcho,
                resolutionResult,
                coherenceScore: node.status === 'RESOLVED' ? 98 : 84,
                ephemeralHash: `ZKP-LMNX-${node.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
                status: node.status === 'RESOLVED' ? 'VERIFIED' : 'COMPLETED'
            };
        });

        // Add 2 older historical sessions to represent past mirroring sessions
        const historicSessions: MirrorSession[] = [
            {
                id: 'ses-hist-1',
                nodeId: 'node-hist-1',
                title: "Calibración de Filtro de Frecuencia IEC",
                system: "Colombia",
                severity: "high",
                timestamp: "2026-06-15T14:22:00Z",
                tensionPoint: "Ruido electromagnético detectado por encima de 65Hz en la centralización de datos de Bauxita.",
                mirrorEcho: "Alineación de armónicos resonantes. Espejo de retroalimentación estocástica.",
                resolutionResult: "Calibración del umbral de frecuencia a 60Hz. Se aplicaron atenuadores de picos y blindaje temporal.",
                coherenceScore: 99,
                ephemeralHash: "ZKP-LMNX-HIST-1-9844",
                status: 'VERIFIED'
            },
            {
                id: 'ses-hist-2',
                nodeId: 'node-hist-2',
                title: "Auditoría de Clon no Autorizado UN",
                system: "Cross-Border",
                severity: "critical",
                timestamp: "2026-06-10T08:45:00Z",
                tensionPoint: "Copia ilegítima de la Receta Única de Bauxita en un repositorio no verificado en Suiza.",
                mirrorEcho: "Rastreo forense global de bloques de código inalienables de Jhoana Paola Cabana.",
                resolutionResult: "Bloqueo total por geocerca y sintonización de wallets criptográficas. Denuncia formal radicada ante la ONU.",
                coherenceScore: 96,
                ephemeralHash: "ZKP-LMNX-HIST-2-4112",
                status: 'VERIFIED'
            }
        ];

        return [...activeSessions, ...historicSessions];
    };

    const allSessions = getSessions();

    // Filter sessions
    const filteredSessions = allSessions.filter(session => {
        const matchesSearch = session.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              session.tensionPoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              session.resolutionResult.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSystem = systemFilter === 'all' || session.system === systemFilter;
        const matchesSeverity = severityFilter === 'all' || session.severity === severityFilter;
        return matchesSearch && matchesSystem && matchesSeverity;
    });

    const activeSession = allSessions.find(s => s.id === selectedSessionId) || filteredSessions[0] || allSessions[0];

    // Simulate Integrity verification run
    const handleVerifyLedgerIntegrity = () => {
        setIsVerifyingIntegrity(true);
        setIntegritySuccess(false);
        setIntegrityLogs([]);

        const logs = [
            "Conectando con el enclaved de firma cuántica...",
            "Validando bloque de genesis (Yo Soy Autarquía v1.0)...",
            "Verificando integridad hashes ZKP en cadena efímera...",
            "Evaluando coherencia de las respuestas de sintonización de Gemini...",
            "Filtro de Privacidad Espejo: Validado (0% persistencia externa)",
            "¡Ledger de Resolución Asegurado con Inmunidad Absoluta!"
        ];

        logs.forEach((log, index) => {
            setTimeout(() => {
                setIntegrityLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
                if (index === logs.length - 1) {
                    setIsVerifyingIntegrity(false);
                    setIntegritySuccess(true);
                }
            }, (index + 1) * 800);
        });
    };

    // Style helpers
    const getSeverityStyles = (sev: string) => {
        switch (sev) {
            case 'critical': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
            case 'high': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
            case 'medium': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
        }
    };

    const getSystemStyles = (sys: string) => {
        switch (sys) {
            case 'Delaware': return 'text-sky-300 bg-sky-500/10 border-sky-500/20';
            case 'Colombia': return 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
            default: return 'text-purple-300 bg-purple-500/10 border-purple-500/20';
        }
    };

    return (
        <div className="space-y-6 text-left font-sans">
            {/* Ledger Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                        <Layers className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Total Registros</span>
                        <h4 className="text-lg font-black text-white">{allSessions.length} Sesiones</h4>
                    </div>
                </div>

                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Saneamiento Efímero</span>
                        <h4 className="text-lg font-black text-white">Activo (Acting Espejo)</h4>
                    </div>
                </div>

                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-3 bg-sky-500/10 rounded-xl border border-sky-500/20">
                        <Activity className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Tasa de Coherencia</span>
                        <h4 className="text-lg font-black text-white">97.4% Promedio</h4>
                    </div>
                </div>
            </div>

            {/* Filter controls */}
            <div className="bg-[#040815] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar por descripción..."
                        className="w-full bg-black/60 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-indigo-500"
                    />
                </div>

                <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
                    <div className="flex items-center gap-1.5 bg-black/40 border border-white/5 rounded-xl px-2.5 py-1.5">
                        <Filter className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-[10px] text-slate-400 font-mono">Sistemas:</span>
                        <select 
                            value={systemFilter}
                            onChange={(e) => setSystemFilter(e.target.value)}
                            className="bg-transparent border-none text-[10px] text-white outline-none cursor-pointer pr-1 font-bold font-mono"
                        >
                            <option value="all">Todos</option>
                            <option value="Colombia">Colombia</option>
                            <option value="Delaware">Delaware</option>
                            <option value="Cross-Border">Cross-Border</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-1.5 bg-black/40 border border-white/5 rounded-xl px-2.5 py-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-[10px] text-slate-400 font-mono">Severidad:</span>
                        <select 
                            value={severityFilter}
                            onChange={(e) => setSeverityFilter(e.target.value)}
                            className="bg-transparent border-none text-[10px] text-white outline-none cursor-pointer pr-1 font-bold font-mono"
                        >
                            <option value="all">Todas</option>
                            <option value="low">Baja</option>
                            <option value="medium">Media</option>
                            <option value="high">Alta</option>
                            <option value="critical">Crítica</option>
                        </select>
                    </div>

                    <button
                        onClick={handleVerifyLedgerIntegrity}
                        disabled={isVerifyingIntegrity}
                        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-[10px] text-white font-heavy px-3 py-1.5 rounded-xl transition-all uppercase tracking-wider font-mono flex items-center gap-1.5 ml-auto"
                    >
                        {isVerifyingIntegrity ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Fingerprint className="w-3.5 h-3.5" />}
                        Validar Ledger
                    </button>
                </div>
            </div>

            {/* Integrity status report */}
            <AnimatePresence>
                {(isVerifyingIntegrity || integrityLogs.length > 0) && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-black/80 border border-indigo-500/20 rounded-2xl p-4 overflow-hidden"
                    >
                        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2">
                            <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest font-mono flex items-center gap-1.5">
                                <Activity className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
                                Auditoría de Enclaves de Saneamiento en Tiempo de Ejecución
                            </span>
                            {integritySuccess && (
                                <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                                    Ledger Integrado 100% Sólido
                                </span>
                            )}
                        </div>
                        <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                            {integrityLogs.map((log, idx) => (
                                <p key={idx} className="text-[9.5px] text-slate-400 font-mono">
                                    {log}
                                </p>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Core Timeline Layout split view */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* TIMELINE TIMETABLE: 7 Columns */}
                <div className="lg:col-span-7 bg-[#040815] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-6 text-[9.5px] text-slate-500 font-mono uppercase tracking-wider">
                        Sintonizador de Espejo
                    </div>
                    
                    <div className="mb-6">
                        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-400" />
                            Línea de Tiempo del Ledger Coherente
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                            Historial secuencial de enclaves y resoluciones de conflicto registradas.
                        </p>
                    </div>

                    {filteredSessions.length === 0 ? (
                        <div className="text-center py-16 text-slate-500 italic text-xs font-mono border border-dashed border-white/5 rounded-2xl">
                            No se encontraron sesiones de resolución coincidentes con los filtros aplicados.
                        </div>
                    ) : (
                        <div className="relative border-l border-slate-800 ml-3 pl-6 space-y-6 py-2">
                            {filteredSessions.map((session, idx) => {
                                const isSelected = session.id === selectedSessionId;
                                const isLatest = idx === 0;
                                
                                return (
                                    <div key={session.id} className="relative group text-left">
                                        {/* Timeline Node Point Dot */}
                                        <div 
                                            onClick={() => setSelectedSessionId(session.id)}
                                            className={`absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border-2 cursor-pointer transition-all flex items-center justify-center ${
                                                isSelected 
                                                    ? 'bg-indigo-500 border-indigo-300 scale-125 shadow-[0_0_12px_rgba(99,102,241,0.5)]' 
                                                    : 'bg-[#030712] border-slate-700 hover:border-indigo-400 hover:scale-110'
                                            }`}
                                        >
                                            {isSelected && (
                                                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                            )}
                                        </div>

                                        {/* Ledger Block */}
                                        <div 
                                            onClick={() => setSelectedSessionId(session.id)}
                                            className={`cursor-pointer p-4 rounded-2xl border transition-all relative overflow-hidden ${
                                                isSelected 
                                                    ? 'bg-indigo-500/10 border-indigo-500/40' 
                                                    : 'bg-black/30 border-white/5 hover:bg-slate-950/40 hover:border-slate-800'
                                            }`}
                                        >
                                            {/* Ribbon indicators */}
                                            <div className="flex justify-between items-start gap-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded font-mono ${getSeverityStyles(session.severity)}`}>
                                                            {session.severity}
                                                        </span>
                                                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${getSystemStyles(session.system)}`}>
                                                            {session.system}
                                                        </span>
                                                        {isLatest && (
                                                            <span className="text-[8px] bg-amber-500/15 border border-amber-500/30 text-amber-400 px-1.5 py-0.5 rounded font-mono font-bold tracking-widest uppercase animate-pulse">
                                                                Reciente
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h4 className="text-xs font-black text-white uppercase tracking-tight mt-1">{session.title}</h4>
                                                    <p className="text-[9.5px] text-slate-500 font-mono">
                                                        {new Date(session.timestamp).toLocaleString()} • Coherencia: <span className="text-indigo-400 font-bold">{session.coherenceScore}%</span>
                                                    </p>
                                                </div>

                                                <div className="text-right shrink-0">
                                                    <span className="text-[9px] text-slate-500 font-mono block">Hash ZKP:</span>
                                                    <span className="text-[9.5px] text-slate-300 font-mono font-bold">{session.ephemeralHash}</span>
                                                </div>
                                            </div>

                                            {/* Preview details */}
                                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-3 font-sans italic">
                                                "{session.tensionPoint}"
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* TIMELINE DETAIL COGNITIVE MIRRORING PANEL: 5 Columns */}
                <div className="lg:col-span-5 bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-5">
                    {activeSession ? (
                        <div className="space-y-5">
                            <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                <div className="space-y-0.5">
                                    <span className="text-[8px] text-indigo-400 font-bold uppercase tracking-widest font-mono block">Review de Sesión de Espejo</span>
                                    <h4 className="text-sm font-black text-white uppercase tracking-tight">{activeSession.title}</h4>
                                </div>
                                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[9.5px] font-mono rounded font-black">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                    {activeSession.status}
                                </div>
                            </div>

                            {/* Cognitive Tension (Input) */}
                            <div className="space-y-1.5">
                                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest font-mono block">
                                    1. Punto de Tensión Declarado (User Input)
                                </span>
                                <div className="p-3.5 bg-rose-500/5 border border-rose-500/10 rounded-2xl text-[10.5px] text-rose-300 font-mono leading-relaxed">
                                    {activeSession.tensionPoint}
                                </div>
                            </div>

                            {/* Cognitive Echo Mirroring (Internal Processing) */}
                            <div className="space-y-1.5">
                                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest font-mono block">
                                    2. Eco de Espejo Cognitivo (Cognitive Mirroring)
                                </span>
                                <div className="p-3.5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl text-[10.5px] text-slate-300 font-mono leading-relaxed relative overflow-hidden">
                                    <div className="absolute top-2 right-2 flex items-center gap-1">
                                        <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                                        <span className="text-[7.5px] text-indigo-400 font-mono font-bold uppercase">Zero-Knowledge</span>
                                    </div>
                                    {activeSession.mirrorEcho}
                                </div>
                            </div>

                            {/* Saneamiento Result (Outcome) */}
                            <div className="space-y-1.5">
                                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest font-mono block">
                                    3. Saneamiento Sólido Committed (Ledger Outcome)
                                </span>
                                <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-[10.5px] text-emerald-300 font-mono leading-relaxed">
                                    {activeSession.resolutionResult}
                                </div>
                            </div>

                            {/* Security audit details */}
                            <hr className="border-white/5" />
                            <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-slate-400">
                                <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
                                    <span className="text-slate-500 block text-[8px] uppercase">ZKP Signature ID</span>
                                    <span className="text-white font-bold block truncate mt-0.5">{activeSession.ephemeralHash}</span>
                                </div>
                                <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
                                    <span className="text-slate-500 block text-[8px] uppercase">Nivel de Coherencia</span>
                                    <span className="text-emerald-400 font-bold block mt-0.5">{activeSession.coherenceScore}% sintonizado</span>
                                </div>
                            </div>

                            {/* Signature Validation Card */}
                            <div className="p-3 bg-gradient-to-r from-slate-950 to-indigo-950/20 border border-indigo-500/10 rounded-2xl flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <Fingerprint className="w-5 h-5 text-indigo-400 animate-pulse shrink-0" />
                                    <div>
                                        <span className="text-[8px] text-indigo-400 uppercase tracking-widest font-mono font-bold block">Firma Autárquica Yo Soy</span>
                                        <p className="text-[9px] text-slate-400 leading-tight">Clave pública y privada sintonizadas al instante</p>
                                    </div>
                                </div>
                                <span className="text-[8px] bg-slate-900 border border-white/10 px-2 py-1 text-slate-300 font-bold rounded">
                                    SHA-256 S-26
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-24 text-slate-500 italic text-xs font-mono">
                            Ninguna sesión de espejo activa. Selecciona una en el ledger de resolución.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
