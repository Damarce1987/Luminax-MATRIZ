import React, { useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../services/firebaseInit';
import { analyzeConflicts } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { 
    BrainCircuit, AlertTriangle, ShieldCheck, CheckCircle2, 
    Zap, Activity, Sparkles, GitPullRequest, ArrowRight, Clock, 
    User, AlertCircle, ShieldAlert, Cpu, Layers, HelpCircle, 
    Bookmark, Play, RotateCcw, Compass, Plus, Minimize2, Eye,
    Sparkle, Info, Flame
} from 'lucide-react';
import { ConflictNode } from '../types';
import { ResolutionLedger } from './ResolutionLedger';
import { ConflictForceGraph } from './ConflictForceGraph';
import ConflictHeatmap from './ConflictHeatmap';

const GRAPH_STAGES = [
  { 
    id: 'INITIATED', 
    label: 'Iniciado', 
    desc: 'Registrado via Chat / Formulario', 
    color: 'text-amber-400', 
    bg: 'bg-amber-950/30 border-amber-500/20 text-amber-300', 
    glow: 'rgba(245, 158, 11, 0.25)', 
    icon: Play, 
    x: 60, 
    y: 70 
  },
  { 
    id: 'ANALYZING', 
    label: 'Escrutinio Core AI', 
    desc: 'Análisis semántico del Ecosistema', 
    color: 'text-cyan-400', 
    bg: 'bg-cyan-950/30 border-cyan-500/20 text-cyan-300', 
    glow: 'rgba(6, 182, 212, 0.25)', 
    icon: BrainCircuit, 
    x: 195, 
    y: 70 
  },
  { 
    id: 'SANEAMIENTO', 
    label: 'Filtro de Saneamiento', 
    desc: 'Verificación ética de autarquía', 
    color: 'text-purple-400', 
    bg: 'bg-purple-950/30 border-purple-500/20 text-purple-300', 
    glow: 'rgba(168, 85, 247, 0.25)', 
    icon: ShieldCheck, 
    x: 330, 
    y: 70 
  },
  { 
    id: 'RESOLVING', 
    label: 'Orquestación / Parche', 
    desc: 'Mitigación técnica de pasivos', 
    color: 'text-blue-400', 
    bg: 'bg-blue-950/30 border-blue-500/20 text-blue-300', 
    glow: 'rgba(59, 130, 246, 0.25)', 
    icon: Cpu, 
    x: 465, 
    y: 70 
  },
  { 
    id: 'RESOLVED', 
    label: 'Inmunidad Absoluta', 
    desc: 'Exoneración y Saneamiento 100%', 
    color: 'text-emerald-400', 
    bg: 'bg-emerald-950/30 border-emerald-500/10 text-emerald-300', 
    glow: 'rgba(16, 185, 129, 0.25)', 
    icon: CheckCircle2, 
    x: 600, 
    y: 70 
  }
];

const ConflictResolutionDashboard: React.FC = () => {
    // Access global conflict state & actions
    const { 
        conflictNodes, 
        addConflictNode, 
        updateConflictNodeStatus,
        messages
    } = useAppStore();

    // Local state for feedbacks from Firestore
    const [feedbacks, setFeedbacks] = useState<any[]>([]);
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [importSuccess, setImportSuccess] = useState(false);

    // Selected node ID for graph detailed viewer
    const [selectedNodeId, setSelectedNodeId] = useState<string>('node-2');

    // Tab State: Graph view vs Ledger Timeline view vs D3 Map vs Heatmap
    const [activeTab, setActiveTab] = useState<'graph' | 'ledger' | 'map' | 'heatmap'>('graph');

    // Manual Form Inputs
    const [newTitle, setNewTitle] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newSeverity, setNewSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
    const [newSystem, setNewSystem] = useState<'Delaware' | 'Colombia' | 'Cross-Border'>('Cross-Border');
    const [formError, setFormError] = useState<string | null>(null);

    // Fetch feedbacks on mount
    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const q = query(collection(db, 'feedback'));
                const snapshot = await getDocs(q);
                setFeedbacks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            } catch (err) {
                console.error("Error fetching feedbacks for conflict hub:", err);
            }
        };
        fetchFeedbacks();
    }, []);

    // Set fallback selected node if original is missing
    useEffect(() => {
        if (!conflictNodes.some(n => n.id === selectedNodeId) && conflictNodes.length > 0) {
            setSelectedNodeId(conflictNodes[0].id);
        }
    }, [conflictNodes, selectedNodeId]);

    // Import feedbacks from Firestore as conflict nodes in our graph
    const handleImportFeedbacks = () => {
        let importedCount = 0;
        feedbacks.forEach((f, idx) => {
            const nodeId = `node-feedback-${f.id || idx}`;
            if (!conflictNodes.some(n => n.id === nodeId)) {
                // Determine severity from data or fallback
                const severity = f.severity || 'medium';
                // Determine system
                const system = f.type === 'bug' ? 'Delaware' : 'Colombia';
                
                const newNode: ConflictNode = {
                    id: nodeId,
                    title: `Feedback: ${f.type?.toUpperCase() || 'Sugerencia'}`,
                    description: f.message || "Feedback sin descripción.",
                    status: f.severity === 'critical' ? 'RESOLVING' : 'RESOLVED',
                    severity: severity as any,
                    system: system as any,
                    timestamp: f.timestamp || new Date().toISOString(),
                    proposedResolution: f.severity === 'critical' 
                        ? "Mitigando mediante optimización de caché local en Ram." 
                        : "Saneado de manera autónoma sin telemetría corporativa."
                };
                addConflictNode(newNode);
                importedCount++;
            }
        });
        
        setImportSuccess(true);
        setTimeout(() => setImportSuccess(false), 3000);
        if (importedCount > 0 && conflictNodes.length > 0) {
            setSelectedNodeId(`node-feedback-${feedbacks[0].id || '0'}`);
        }
    };

    // Run AI Gemini analysis on all loaded feedbacks
    const runAnalysis = async () => {
        setIsLoading(true);
        try {
            const result = await analyzeConflicts(feedbacks);
            setAnalysis(result);
            
            // Initiate a master conflict resolution node for the analysis report!
            const reportNodeId = `node-analysis-${Date.now()}`;
            const analysisNode: ConflictNode = {
                id: reportNodeId,
                title: "Reporte de Análisis Consolidado Core AI",
                description: "Evaluación integral de feedbacks y fricción operativa del Ecosistema LuminaX.",
                status: 'SANEAMIENTO',
                severity: 'high',
                system: 'Cross-Border',
                timestamp: new Date().toISOString(),
                proposedResolution: result
            };
            addConflictNode(analysisNode);
            setSelectedNodeId(reportNodeId);
        } catch (e) {
            console.error("Gemini Conflict analysis error:", e);
        } finally {
            setIsLoading(false);
        }
    };

    // Create custom conflict node manually
    const handleCreateCustomNode = (e: React.FormEvent) => {
        e.preventDefault();
        setFormError(null);

        if (!newTitle.trim() || !newDesc.trim()) {
            setFormError("Por favor completa el título y la descripción.");
            return;
        }

        const newNodeId = `node-custom-${Date.now()}`;
        const newNode: ConflictNode = {
            id: newNodeId,
            title: newTitle.trim(),
            description: newDesc.trim(),
            status: 'INITIATED',
            severity: newSeverity,
            system: newSystem,
            timestamp: new Date().toISOString()
        };

        addConflictNode(newNode);
        setSelectedNodeId(newNodeId);

        // Reset fields
        setNewTitle('');
        setNewDesc('');

        // Progress simulation
        setTimeout(() => {
            updateConflictNodeStatus(newNodeId, 'ANALYZING');
        }, 5000);

        setTimeout(() => {
            updateConflictNodeStatus(newNodeId, 'SANEAMIENTO');
        }, 11000);

        setTimeout(() => {
            updateConflictNodeStatus(newNodeId, 'RESOLVING');
        }, 17000);

        setTimeout(() => {
            updateConflictNodeStatus(newNodeId, 'RESOLVED', "Saneado al 100%. Autonomía y autarquía salvaguardadas por LuminaOfSol AI.");
        }, 24000);
    };

    // Find currently active/selected conflict node
    const activeNode = conflictNodes.find(n => n.id === selectedNodeId) || conflictNodes[0];

    // Helper: find index of current stage to animate correct flow
    const activeStageIndex = GRAPH_STAGES.findIndex(s => s.id === (activeNode?.status || 'INITIATED'));

    // Helper colors for severity
    const getSeverityBadge = (sev: string) => {
        switch (sev) {
            case 'critical': return 'bg-rose-500/15 border-rose-500/30 text-rose-400';
            case 'high': return 'bg-amber-500/15 border-amber-500/30 text-amber-400';
            case 'medium': return 'bg-blue-500/15 border-blue-500/30 text-blue-400';
            default: return 'bg-slate-500/15 border-slate-500/20 text-slate-400';
        }
    };

    // Helper colors for jurisdiction
    const getSystemBadge = (sys: string) => {
        switch (sys) {
            case 'Delaware': return 'bg-sky-500/10 border-sky-500/20 text-sky-300';
            case 'Colombia': return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300';
            default: return 'bg-purple-500/10 border-purple-500/20 text-purple-300';
        }
    };

    return (
        <div className="bg-[#030712] border-2 border-slate-800 rounded-[35px] p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)] relative overflow-hidden text-left space-y-8 font-sans">
            {/* Ambient decorative glowing particles */}
            <div className="absolute top-0 left-12 w-[350px] h-[350px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-12 w-[400px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Header Block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6 relative z-10">
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 animate-pulse">
                            <GitPullRequest className="w-8 h-8 text-indigo-400" />
                        </div>
                        <div>
                            <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[8px] font-mono rounded font-black uppercase tracking-wider">
                                TRACKER DE ENCLAVES SOBERANOS
                            </span>
                            <h2 className="text-2xl font-black text-white uppercase tracking-tight mt-0.5">
                                Mapeo y Saneamiento de Conflictos
                            </h2>
                        </div>
                    </div>
                    <p className="text-[11px] text-slate-400 max-w-2xl leading-relaxed">
                        Control visual de solicitudes de mitología, deudas simuladas e incidencias detectadas en la interfaz de chat. Sintonización y resolución descentralizada en tiempo de ejecución.
                    </p>
                </div>

                {/* DB Feedback integrations */}
                <div className="flex gap-2 shrink-0">
                    <button
                        onClick={handleImportFeedbacks}
                        disabled={feedbacks.length === 0}
                        className="p-3 bg-white/5 hover:bg-white/10 text-[10px] font-bold text-gray-300 border border-white/10 rounded-xl transition-all uppercase tracking-wider flex items-center gap-2"
                        title="Integrar quejas/feedbacks registrados en Firestore como nodos"
                    >
                        <Layers className="w-4 h-4 text-emerald-400" />
                        Sincronizar Firestore ({feedbacks.length})
                    </button>
                    
                    <button
                        onClick={runAnalysis}
                        disabled={isLoading || feedbacks.length === 0}
                        className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-[10px] text-white font-heavy rounded-xl transition-all uppercase tracking-widest font-black flex items-center gap-2"
                    >
                        {isLoading ? <Activity className="w-4 h-4 animate-spin text-white" /> : <BrainCircuit className="w-4 h-4 text-sky-300" />}
                        Analizar con Gemini
                    </button>
                </div>
            </div>

            {/* Direct Confirmation Toast */}
            {importSuccess && (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 text-xs rounded-xl flex items-center gap-2 font-mono"
                >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Sincronización finalizada: feedbacks de Firestore mapeados como nodos en el grafo de resolución.
                </motion.div>
            )}

            {/* Tab Selection */}
            <div className="flex border-b border-white/5 pb-2 gap-4">
                <button 
                    onClick={() => setActiveTab('graph')}
                    className={`pb-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                        activeTab === 'graph' 
                            ? 'border-indigo-500 text-white font-extrabold' 
                            : 'border-transparent text-slate-400 hover:text-white'
                    }`}
                >
                    Grafo de Saneamiento
                </button>
                <button 
                    onClick={() => setActiveTab('map')}
                    className={`pb-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === 'map' 
                            ? 'border-indigo-500 text-white font-extrabold' 
                            : 'border-transparent text-slate-400 hover:text-white'
                    }`}
                >
                    Mapa Topológico (D3)
                    <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                        Live
                    </span>
                </button>
                <button 
                    onClick={() => setActiveTab('ledger')}
                    className={`pb-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === 'ledger' 
                            ? 'border-indigo-500 text-white font-extrabold' 
                            : 'border-transparent text-slate-400 hover:text-white'
                    }`}
                >
                    Ledger de Resolución (Timeline AI)
                    <span className="bg-indigo-500/20 text-indigo-400 text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                        Nuevo
                    </span>
                </button>
                <button 
                    onClick={() => setActiveTab('heatmap')}
                    className={`pb-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === 'heatmap' 
                            ? 'border-rose-500 text-rose-300 font-extrabold' 
                            : 'border-transparent text-slate-400 hover:text-white'
                    }`}
                >
                    <Flame className="w-3.5 h-3.5 text-rose-500" />
                    Mapa de Calor (Unidades)
                    <span className="bg-rose-500/20 text-rose-400 text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                        Hot
                    </span>
                </button>
            </div>

            {activeTab === 'map' ? (
                <div className="space-y-6">
                    <ConflictForceGraph />
                    <div className="bg-[#040815] border border-white/5 rounded-3xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Activity className="w-5 h-5 text-indigo-400" />
                            <div>
                                <h3 className="text-xs font-black text-white uppercase tracking-wider">Topología de Resolución D3</h3>
                                <p className="text-[9px] text-slate-500 font-mono">Mapa de interconexiones y flujo de saneamiento dinámico</p>
                            </div>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                            Este mapa visualiza los conflictos como nodos en un campo de fuerza gravitacional. 
                            Los nodos están vinculados a sus respectivos sistemas regulatorios (Delaware, Colombia, Cross-Border) 
                            que convergen en el Core AI de LuminaX. La proximidad y el color indican la severidad y el estado de saneamiento actual.
                        </p>
                    </div>
                </div>
            ) : activeTab === 'graph' ? (
                <>
                    {/* --- GRAFO DIRIGIDO VISUAL --- */}
                    <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-4 right-6 flex items-center gap-4 text-[9px] text-gray-500 font-mono">
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                        <span className="text-indigo-400">Canal de Inferencia Activo</span>
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                        <Activity className="w-4 h-4 text-sky-400" />
                        Grafo Dirigido del Flujo de Saneamiento
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
                        Sección de control cuántico. El estado del nodo seleccionado se sintoniza dinámicamente en memoria volátil.
                    </p>
                </div>

                {/* SVG Directed Graph Canvas Wrapper */}
                <div className="overflow-x-auto scrollbar-hide py-3">
                    <div className="min-w-[660px] relative h-[150px] mx-auto">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minWidth: '660px' }}>
                            {/* SVG Definitions for Gradients, Markers, Filters */}
                            <defs>
                                <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                                    <stop offset="25%" stopColor="#06b6d4" stopOpacity="0.5" />
                                    <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
                                    <stop offset="75%" stopColor="#3b82f6" stopOpacity="0.5" />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
                                </linearGradient>
                                <linearGradient id="active-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="1" />
                                    <stop offset="25%" stopColor="#06b6d4" stopOpacity="1" />
                                    <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
                                    <stop offset="75%" stopColor="#3b82f6" stopOpacity="1" />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="1" />
                                </linearGradient>
                                
                                <marker id="arrow" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                                </marker>
                                <marker id="arrow-active" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1" />
                                </marker>
                            </defs>

                            {/* Base connecting lines */}
                            <path 
                                d="M 60 70 C 127 40, 127 100, 195 70 C 262 40, 262 100, 330 70 C 397 40, 397 100, 465 70 C 532 40, 532 100, 600 70" 
                                fill="none" 
                                stroke="url(#flow-grad)" 
                                strokeWidth="3" 
                                strokeDasharray="6 4"
                                className="opacity-40"
                            />

                            {/* Accent Neon pulse connecting path up to active node stage */}
                            {activeStageIndex > 0 && (
                                <motion.path 
                                    initial={{ strokeDashoffset: 100 }}
                                    animate={{ strokeDashoffset: 0 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                                    d={`M 60 70 C 127 40, 127 100, 195 70 ${
                                        activeStageIndex >= 2 ? 'C 262 40, 262 100, 330 70 ' : ''
                                    }${
                                        activeStageIndex >= 3 ? 'C 397 40, 397 100, 465 70 ' : ''
                                    }${
                                        activeStageIndex >= 4 ? 'C 532 40, 532 100, 600 70' : ''
                                    }`}
                                    fill="none" 
                                    stroke="url(#active-flow-grad)" 
                                    strokeWidth="4" 
                                    strokeDasharray="14 10"
                                    className="opacity-90 shadow-[0_0_10px_#6366f1]"
                                    markerEnd="url(#arrow-active)"
                                />
                            )}
                        </svg>

                        {/* Node Bubble Buttons */}
                        {GRAPH_STAGES.map((s, idx) => {
                            const isPassed = idx <= activeStageIndex;
                            const isActive = idx === activeStageIndex;
                            const StageIcon = s.icon;

                            return (
                                <div 
                                    key={s.id} 
                                    className="absolute text-center select-none"
                                    style={{ left: `${s.x - 30}px`, top: `${s.y - 30}px`, width: '60px' }}
                                >
                                    {/* Circular node container */}
                                    <div className="relative flex justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all relative z-10 ${
                                                isActive 
                                                    ? `bg-slate-900 border-indigo-500 ${s.glow}` 
                                                    : isPassed 
                                                        ? 'bg-slate-950 border-slate-700 text-slate-350' 
                                                        : 'bg-black/60 border-slate-900 text-slate-600'
                                            }`}
                                            style={{
                                                boxShadow: isActive ? `0 0 25px ${s.glow}` : undefined
                                            }}
                                        >
                                            {/* Glowing indicator aura inside if active */}
                                            {isActive && (
                                                <div 
                                                    className="absolute inset-0.5 rounded-full animate-ping opacity-45 pointer-events-none"
                                                    style={{ border: `2px solid ${s.glow.replace('0.25', '1')}` }}
                                                />
                                            )}

                                            <StageIcon className={`w-6 h-6 ${
                                                isActive 
                                                    ? s.color 
                                                    : isPassed 
                                                        ? 'text-indigo-400/80' 
                                                        : 'text-slate-600'
                                            } ${isActive ? 'animate-pulse' : ''}`} />
                                        </motion.div>
                                    </div>

                                    {/* Text Description underneath the node */}
                                    <div className="mt-2.5">
                                        <p className={`text-[10px] font-black uppercase tracking-wider ${
                                            isActive 
                                                ? 'text-white font-extrabold' 
                                                : isPassed 
                                                    ? 'text-slate-400' 
                                                    : 'text-slate-600'
                                        }`}>
                                            {s.label}
                                        </p>
                                        <p className="text-[8px] text-slate-500 font-mono scale-90 whitespace-nowrap -mx-4 leading-none mt-0.5">
                                            {idx + 1}/5
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* --- CUADRO PRINCIPAL DE DETALLE Y LISTAS --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* COLUMNA IZQUIERDA: Selector e Iniciador de Nodos (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                    {/* Active Nodes List */}
                    <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                        <div className="flex justify-between items-center border-b border-white/5 pb-3">
                            <div>
                                <h3 className="text-xs font-black text-white uppercase tracking-wider">Historial de Nodos</h3>
                                <p className="text-[9px] text-slate-500 font-mono">Iniciados via Chat Neural & Sincronización</p>
                            </div>
                            <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-[9px] font-mono rounded-lg">
                                {conflictNodes.length} Nodos
                            </span>
                        </div>

                        <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                            {conflictNodes.length === 0 ? (
                                <div className="text-center py-8 text-xs text-slate-500 font-mono">
                                    No hay enclaves registrados. Introduce una inquietud en el chat.
                                </div>
                            ) : (
                                conflictNodes.map((n) => {
                                    const isSelected = n.id === selectedNodeId;
                                    const stage = GRAPH_STAGES.find(s => s.id === n.status) || GRAPH_STAGES[0];
                                    return (
                                        <button
                                            key={n.id}
                                            onClick={() => setSelectedNodeId(n.id)}
                                            className={`w-full text-left p-3.5 rounded-2xl border transition-all flex justify-between items-center gap-3 relative overflow-hidden ${
                                                isSelected 
                                                    ? 'bg-indigo-500/10 border-indigo-500/40 shadow-sm' 
                                                    : 'bg-black/40 border-white/5 hover:border-slate-800'
                                            }`}
                                        >
                                            {/* Left visual priority strip based on status */}
                                            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                                                n.status === 'RESOLVED' ? 'bg-emerald-500' :
                                                n.status === 'RESOLVING' ? 'bg-blue-400' : 'bg-amber-400'
                                            }`} />

                                            <div className="pl-1.5 space-y-1 truncate flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded font-mono ${getSeverityBadge(n.severity)}`}>
                                                        {n.severity}
                                                    </span>
                                                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${getSystemBadge(n.system)}`}>
                                                        {n.system}
                                                    </span>
                                                </div>
                                                <div className="text-xs font-bold text-white uppercase truncate tracking-tight">{n.title}</div>
                                                <p className="text-[10px] text-slate-400 font-mono">
                                                    {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Status: <span className="text-indigo-400 font-bold">{stage.label}</span>
                                                </p>
                                            </div>

                                            <div className="shrink-0">
                                                <ArrowRight className={`w-4 h-4 text-slate-600 transition-all ${isSelected ? 'translate-x-1 text-indigo-400' : ''}`} />
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Manual Incident Form */}
                    <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                        <div>
                            <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <Plus className="w-4 h-4 text-emerald-400" />
                                Formulario de Inicio Manual
                            </h3>
                            <p className="text-[9px] text-slate-500 font-mono">Declarar conflicto estructural para simular saneamiento en vivo</p>
                        </div>
                        <hr className="border-white/5" />

                        <form onSubmit={handleCreateCustomNode} className="space-y-4 font-sans text-xs">
                            <div className="space-y-1">
                                <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Título de la Incidencia</label>
                                <input 
                                    type="text" 
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="Ej. Discrepancia Wise Delaware"
                                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white placeholder-slate-700 outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Severidad</label>
                                    <select 
                                        value={newSeverity}
                                        onChange={(e: any) => setNewSeverity(e.target.value)}
                                        className="w-full bg-black/60 border border-white/15 rounded-xl p-2 text-xs text-white outline-none focus:border-indigo-500"
                                    >
                                        <option value="low">Baja</option>
                                        <option value="medium">Media</option>
                                        <option value="high">Alta</option>
                                        <option value="critical">Crítica</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Locus Legal</label>
                                    <select 
                                        value={newSystem}
                                        onChange={(e: any) => setNewSystem(e.target.value)}
                                        className="w-full bg-black/60 border border-white/15 rounded-xl p-2 text-xs text-white outline-none focus:border-indigo-500"
                                    >
                                        <option value="Colombia">Colombia</option>
                                        <option value="Delaware">Delaware</option>
                                        <option value="Cross-Border">Cross-Border</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Descripción de Hechos</label>
                                <textarea 
                                    value={newDesc}
                                    onChange={(e) => setNewDesc(e.target.value)}
                                    placeholder="Relate la disputa o incoherencia..."
                                    className="w-full h-16 bg-black/60 border border-white/15 rounded-xl p-2 text-xs text-emerald-400 font-mono placeholder-slate-700 outline-none focus:border-indigo-500 resize-none"
                                />
                            </div>

                            {formError && <p className="text-[9px] text-rose-500 font-mono font-bold uppercase">{formError}</p>}

                            <button
                                type="submit"
                                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-[10px] tracking-wider rounded-xl transition-all"
                            >
                                Registrar e Iniciar Automatismo
                            </button>
                        </form>
                    </div>
                </div>

                {/* COLUMNA DERECHA: Detalle del Nodo Seleccionado y Respuestas Gemini (7 cols) */}
                <div className="lg:col-span-7 bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-5">
                    {/* Selected Node Details */}
                    {activeNode ? (
                        <div className="space-y-5">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded font-mono ${getSeverityBadge(activeNode.severity)}`}>
                                            Severidad {activeNode.severity}
                                        </span>
                                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${getSystemBadge(activeNode.system)}`}>
                                            Locus: {activeNode.system}
                                        </span>
                                        {activeNode.id.startsWith('node-chat-') && (
                                            <span className="text-[8px] bg-sky-500/10 border border-sky-500/20 text-sky-400 px-1.5 py-0.5 rounded font-mono font-black uppercase tracking-wider">
                                                ORIGEN: CHAT WINDOW
                                            </span>
                                        )}
                                    </div>
                                    <h4 className="text-base font-black text-white uppercase tracking-tight">{activeNode.title}</h4>
                                    <p className="text-[10px] text-slate-500 font-mono">
                                        Registrado el: {new Date(activeNode.timestamp).toLocaleString()}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-xl font-mono text-[10px]">
                                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                                    <span>Pila: {activeNode.status}</span>
                                </div>
                            </div>

                            {/* Node Description text */}
                            <div className="space-y-2">
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest font-mono block">Detalle de la Declaratoria</span>
                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-xs text-slate-300 leading-relaxed max-h-[140px] overflow-y-auto font-mono">
                                    {activeNode.description}
                                </div>
                            </div>

                            {/* Dynamic Step Status Meter */}
                            <div className="p-4 bg-indigo-500/5 border border-indigo-500/15 rounded-2xl space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-[9.5px] text-indigo-400 font-bold uppercase tracking-wider block">Avance de Saneamiento</span>
                                    <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[9px] font-mono rounded font-black">
                                        Fase {activeStageIndex + 1} de 5
                                    </span>
                                </div>
                                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden flex">
                                    {GRAPH_STAGES.map((s, i) => (
                                        <div 
                                            key={s.id}
                                            className={`h-full border-r border-black/40 transition-all duration-500 ${
                                                i <= activeStageIndex 
                                                    ? i === 4 ? 'bg-emerald-500' : 'bg-indigo-500'
                                                    : 'bg-transparent'
                                            }`}
                                            style={{ width: '20%' }}
                                        />
                                    ))}
                                </div>
                                <div className="text-[10px] text-slate-400 leading-normal font-sans">
                                    <strong>Estado de Procesamiento:</strong>{' '}
                                    <span className="text-white font-mono font-black">{GRAPH_STAGES[activeStageIndex]?.desc}</span>
                                </div>
                            </div>

                            {/* Resolution suggestions or outcomes */}
                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-[10px]">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                    <span>Resolución y Blindaje Legal (Estatuto Autárquico)</span>
                                </div>
                                
                                <div className="p-5 bg-gradient-to-br from-black/80 to-[#0e1f1a]/40 border border-emerald-500/10 rounded-2xl font-mono text-[11px] leading-relaxed relative min-h-[80px]">
                                    {activeNode.proposedResolution ? (
                                        <div className="text-emerald-300 whitespace-pre-wrap">
                                            {activeNode.proposedResolution}
                                        </div>
                                    ) : (
                                        <div className="text-slate-500 italic flex items-center justify-center h-16 uppercase text-[9px] tracking-widest gap-2">
                                            <Activity className="w-4 h-4 text-amber-500 animate-spin" />
                                            Resolución en proceso... Esperando sintonización de enclaves.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-20 text-slate-500 italic text-xs font-mono">
                            Ningún nodo seleccionado para visualización detallada.
                        </div>
                    )}

                    {/* Consolidation Gemini Output if any exists */}
                    {analysis && (
                        <div className="pt-4 border-t border-white/5 space-y-3">
                            <h4 className="text-[10px] text-sky-400 font-bold uppercase tracking-widest font-mono flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-sky-400" />
                                Diagnóstico de Conflictos Gemini AI
                            </h4>
                            <div className="p-4 bg-slate-950 rounded-2xl border border-sky-500/10 text-[11px] text-slate-300 leading-relaxed font-mono max-h-[200px] overflow-y-auto whitespace-pre-line">
                                {analysis}
                            </div>
                        </div>
                    )}
                </div>
            </div>
                </>
            ) : activeTab === 'ledger' ? (
                <ResolutionLedger />
            ) : (
                <ConflictHeatmap />
            )}

            {/* Explanatory Info footer */}
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono">
                <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Mapeamos conflictos y reclamos desde el chat para sintonizar blindajes y evitar conspiraciones de falsación.</span>
                </div>
                <span>Sentinel Core v14.22</span>
            </div>
        </div>
    );
};

export default ConflictResolutionDashboard;
