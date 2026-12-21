import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { ConflictNode } from '../types';
import { 
    BrainCircuit, Activity, Zap, ShieldAlert, 
    CheckCircle2, Info, Maximize2, MousePointer2,
    Database, Globe, Building2, Banknote, Flame
} from 'lucide-react';
import ConflictHeatmap from './ConflictHeatmap';

interface GraphNode extends d3.SimulationNodeDatum {
    id: string;
    label: string;
    type: 'core' | 'system' | 'conflict' | 'entity';
    severity?: string;
    status?: string;
    system?: string;
    description?: string;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
    source: string;
    target: string;
    value: number;
}

const AIResolutions: React.FC = () => {
    const { conflictNodes } = useAppStore();
    const svgRef = useRef<SVGSVGElement>(null);
    const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeMode, setActiveMode] = useState<'graph' | 'heatmap'>('graph');

    // Dynamic node and link generation
    const { nodes, links } = useMemo(() => {
        const nodes: GraphNode[] = [
            { id: 'core_ai', label: 'LuminaX Core AI', type: 'core' },
            { id: 'sys_colombia', label: 'Colombia (S.A.S.)', type: 'system', system: 'Colombia' },
            { id: 'sys_delaware', label: 'Delaware (LLC)', type: 'system', system: 'Delaware' },
            { id: 'sys_cross', label: 'Cross-Border', type: 'system', system: 'Cross-Border' },
            
            // Business Entities
            { id: 'ent_dian', label: 'DIAN Colombia', type: 'entity', system: 'Colombia' },
            { id: 'ent_mercury', label: 'Mercury Bank', type: 'entity', system: 'Delaware' },
            { id: 'ent_stripe', label: 'Stripe Atlas', type: 'entity', system: 'Delaware' },
            { id: 'ent_wise', label: 'Wise Global', type: 'entity', system: 'Cross-Border' }
        ];

        const links: GraphLink[] = [
            { source: 'core_ai', target: 'sys_colombia', value: 2 },
            { source: 'core_ai', target: 'sys_delaware', value: 2 },
            { source: 'core_ai', target: 'sys_cross', value: 2 },
            
            // Entity links
            { source: 'sys_colombia', target: 'ent_dian', value: 1 },
            { source: 'sys_delaware', target: 'ent_mercury', value: 1 },
            { source: 'sys_delaware', target: 'ent_stripe', value: 1 },
            { source: 'sys_cross', target: 'ent_wise', value: 1 }
        ];

        conflictNodes.forEach(c => {
            nodes.push({
                id: c.id,
                label: c.title,
                type: 'conflict',
                severity: c.severity,
                status: c.status,
                system: c.system,
                description: c.description
            });

            // Link to system
            let targetSystem = 'sys_cross';
            if (c.system === 'Colombia') targetSystem = 'sys_colombia';
            if (c.system === 'Delaware') targetSystem = 'sys_delaware';

            links.push({
                source: targetSystem,
                target: c.id,
                value: 3
            });

            // Contextual links to entities
            if (c.description.toLowerCase().includes('dian')) {
                links.push({ source: c.id, target: 'ent_dian', value: 1 });
            }
            if (c.description.toLowerCase().includes('mercury')) {
                links.push({ source: c.id, target: 'ent_mercury', value: 1 });
            }
            if (c.description.toLowerCase().includes('wise')) {
                links.push({ source: c.id, target: 'ent_wise', value: 1 });
            }
        });

        return { nodes, links };
    }, [conflictNodes]);

    useEffect(() => {
        if (!svgRef.current) return;

        const container = svgRef.current.parentElement;
        if (!container) return;

        const width = container.clientWidth;
        const height = isFullscreen ? window.innerHeight * 0.8 : 600;

        d3.select(svgRef.current).selectAll('*').remove();

        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height)
            .attr('viewBox', [0, 0, width, height]);

        // Zoom setup
        const g = svg.append('g');
        svg.call(d3.zoom<SVGSVGElement, unknown>()
            .scaleExtent([0.5, 4])
            .on('zoom', (event) => g.attr('transform', event.transform)) as any);

        const simulation = d3.forceSimulation<GraphNode>(nodes)
            .force('link', d3.forceLink<GraphNode, GraphLink>(links).id(d => d.id).distance(100))
            .force('charge', d3.forceManyBody().strength(-400))
            .force('center', d3.forceCenter(width / 2, height / 2))
            .force('collision', d3.forceCollide().radius(60));

        // Links
        const link = g.append('g')
            .selectAll('line')
            .data<GraphLink>(links)
            .join('line')
            .attr('stroke', '#1e293b')
            .attr('stroke-width', (d: any) => Math.sqrt(d.value) * 1.5)
            .attr('stroke-opacity', 0.4)
            .attr('stroke-dasharray', (d: any) => (d.source as any)?.type === 'core' ? '0' : '4 4');

        // Nodes
        const node = g.append('g')
            .selectAll('g')
            .data<GraphNode>(nodes)
            .join('g')
            .on('click', (event, d) => setSelectedNode(d as GraphNode))
            .call(d3.drag<SVGGElement, GraphNode>()
                .on('start', (event) => {
                    if (!event.active) simulation.alphaTarget(0.3).restart();
                    event.subject.fx = event.subject.x;
                    event.subject.fy = event.subject.y;
                })
                .on('drag', (event) => {
                    event.subject.fx = event.x;
                    event.subject.fy = event.y;
                })
                .on('end', (event) => {
                    if (!event.active) simulation.alphaTarget(0);
                    event.subject.fx = null;
                    event.subject.fy = null;
                }) as any);

        // Node Visuals
        node.append('circle')
            .attr('r', (d: any) => {
                if (d.type === 'core') return 35;
                if (d.type === 'system') return 25;
                if (d.type === 'entity') return 20;
                return 15;
            })
            .attr('fill', (d: any) => {
                if (d.type === 'core') return '#6366f1';
                if (d.type === 'system') return '#334155';
                if (d.type === 'entity') return '#0f172a';
                if (d.status === 'RESOLVED') return '#10b981';
                if (d.severity === 'critical') return '#ef4444';
                if (d.severity === 'high') return '#f59e0b';
                return '#3b82f6';
            })
            .attr('stroke', '#1e293b')
            .attr('stroke-width', 2)
            .attr('class', 'transition-all duration-300');

        // Glowing effect for Core and Critical
        node.filter((d: any) => d.type === 'core' || d.severity === 'critical')
            .append('circle')
            .attr('r', (d: any) => (d.type === 'core' ? 38 : 18))
            .attr('fill', 'none')
            .attr('stroke', (d: any) => (d.type === 'core' ? '#6366f1' : '#ef4444'))
            .attr('stroke-opacity', 0.5)
            .attr('stroke-width', 2)
            .attr('class', 'animate-pulse');

        // Node Labels
        node.append('text')
            .text((d: any) => d.label)
            .attr('font-size', (d: any) => d.type === 'core' ? '12px' : '10px')
            .attr('font-weight', 'bold')
            .attr('fill', '#f8fafc')
            .attr('dx', (d: any) => d.type === 'core' ? 45 : 30)
            .attr('dy', 4)
            .attr('font-family', 'Inter, system-ui, sans-serif');

        simulation.on('tick', () => {
            link
                .attr('x1', (d: any) => d.source.x)
                .attr('y1', (d: any) => d.source.y)
                .attr('x2', (d: any) => d.target.x)
                .attr('y2', (d: any) => d.target.y);

            node
                .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
        });

        return () => { simulation.stop(); };
    }, [nodes, links, isFullscreen]);

    return (
        <div className={`bg-[#020617] border border-slate-800 rounded-[32px] p-8 space-y-8 relative overflow-hidden transition-all duration-500 ${isFullscreen ? 'fixed inset-4 z-[100] h-[calc(100vh-32px)]' : 'min-h-[700px]'}`}>
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 border-b border-white/5 pb-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                            <BrainCircuit className="w-8 h-8 text-indigo-400" />
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Neural Conflict Matrix</span>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tight">AI Resolutions Hub</h2>
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 font-mono leading-relaxed max-w-2xl">
                        Mapeo topológico de fricción y saneamiento cuántico. Visualización en tiempo real de los nodos de conflicto detectados por el motor <span className="text-indigo-400 font-bold">OmniPulse</span> y sus relaciones con entidades corporativas.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl">
                        <button
                            onClick={() => setActiveMode('graph')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${
                                activeMode === 'graph'
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <BrainCircuit className="w-3.5 h-3.5" />
                            <span>Grafo D3</span>
                        </button>
                        <button
                            onClick={() => setActiveMode('heatmap')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${
                                activeMode === 'heatmap'
                                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Flame className="w-3.5 h-3.5" />
                            <span>Mapa de Calor</span>
                        </button>
                    </div>

                    <button 
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all text-slate-400"
                        title="Pantalla Completa"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                    <div className="px-3.5 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                        <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">{conflictNodes.length} Nodos</span>
                    </div>
                </div>
            </div>

            {activeMode === 'heatmap' ? (
                <div className="relative z-10">
                    <ConflictHeatmap />
                </div>
            ) : (
                <div className="grid grid-cols-12 gap-8 h-full">
                {/* Graph Area */}
                <div className="col-span-12 lg:col-span-8 bg-black/40 border border-white/5 rounded-[24px] relative h-[600px] group">
                    <div className="absolute top-4 left-6 z-10 space-y-1 pointer-events-none">
                        <div className="flex items-center gap-2">
                            <MousePointer2 className="w-4 h-4 text-slate-500" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interacción Activa: Drag & Zoom</span>
                        </div>
                    </div>
                    
                    <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

                    {/* Legend */}
                    <div className="absolute bottom-6 right-6 p-4 bg-[#020617]/80 backdrop-blur-md border border-white/10 rounded-2xl flex flex-wrap gap-6 z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#6366f1]" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Core AI</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#334155]" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sistema</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#0f172a]" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Entidad</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Crítico</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Resuelto</span>
                        </div>
                    </div>
                </div>

                {/* Info Panel */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                    <AnimatePresence mode="wait">
                        {selectedNode ? (
                            <motion.div
                                key={selectedNode.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="bg-white/5 border border-white/10 rounded-[24px] p-6 space-y-6 flex-grow"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                            selectedNode.type === 'core' ? 'bg-indigo-500/20 text-indigo-400' :
                                            selectedNode.type === 'system' ? 'bg-slate-500/20 text-slate-400' :
                                            selectedNode.type === 'entity' ? 'bg-emerald-500/20 text-emerald-400' :
                                            'bg-blue-500/20 text-blue-400'
                                        }`}>
                                            {selectedNode.type} Node
                                        </div>
                                        <button onClick={() => setSelectedNode(null)} className="text-slate-500 hover:text-white transition-colors">
                                            <Zap className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <h3 className="text-xl font-black text-white uppercase leading-tight">{selectedNode.label}</h3>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                                            <span className="text-[8px] text-slate-500 font-bold uppercase">Jurisdicción</span>
                                            <p className="text-xs text-slate-300 font-mono">{selectedNode.system || 'Global'}</p>
                                        </div>
                                        <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                                            <span className="text-[8px] text-slate-500 font-bold uppercase">Estado</span>
                                            <p className="text-xs text-slate-300 font-mono">{selectedNode.status || 'Active'}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Descripción Operativa</span>
                                        <div className="p-4 bg-black/60 border border-white/5 rounded-2xl text-[11px] text-slate-400 leading-relaxed font-mono">
                                            {selectedNode.description || 'Nodo base de la infraestructura de confianza LuminaX. Sin fricción reportada en este enlace.'}
                                        </div>
                                    </div>

                                    {selectedNode.type === 'conflict' && (
                                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-2">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Protocolo de Saneamiento</span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 leading-relaxed italic">
                                                Resolución autónoma mediante amortiguación ética LuminaOfSol AI. Licencia y pasivos saneados al 100%.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ) : (
                            <div className="bg-white/5 border border-white/10 rounded-[24px] p-12 flex flex-col items-center justify-center text-center space-y-4 flex-grow border-dashed">
                                <div className="w-16 h-16 bg-slate-500/5 rounded-full flex items-center justify-center border border-slate-500/10">
                                    <Info className="w-8 h-8 text-slate-700" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-wider">Sin Selección</h4>
                                    <p className="text-[10px] text-slate-600 font-mono">Seleccione un nodo en el grafo para ver detalles cuánticos.</p>
                                </div>
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Stats */}
                    <div className="bg-indigo-600/10 border border-indigo-600/20 rounded-[24px] p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <Database className="w-5 h-5 text-indigo-400" />
                            <span className="text-xs font-black text-white uppercase tracking-widest">Estructura Global</span>
                        </div>
                        <div className="space-y-3">
                            {[
                                { label: 'Colombia S.A.S.', icon: Globe, status: 'Active' },
                                { label: 'Delaware LLC', icon: Building2, status: 'Active' },
                                { label: 'Wise / Stripe', icon: Banknote, status: 'Linked' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5 group hover:border-indigo-500/30 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <item.icon className="w-3.5 h-3.5 text-slate-500" />
                                        <span className="text-[10px] font-bold text-slate-300">{item.label}</span>
                                    </div>
                                    <span className="text-[8px] font-mono text-indigo-400 uppercase tracking-widest font-black">{item.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            )}
        </div>
    );
};

export default AIResolutions;
