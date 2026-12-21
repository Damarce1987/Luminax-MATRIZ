import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ConflictNode } from '../types';
import { useAppStore } from '../store/useAppStore';

interface GraphNode extends d3.SimulationNodeDatum {
    id: string;
    title: string;
    severity: string;
    status: string;
    system: string;
    type: 'root' | 'system' | 'conflict';
    proposedResolution?: string;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
    source: string;
    target: string;
}

export const ConflictForceGraph: React.FC = () => {
    const { conflictNodes } = useAppStore();
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current || conflictNodes.length === 0) return;

        // Clear previous SVG content
        d3.select(svgRef.current).selectAll('*').remove();

        const width = 800;
        const height = 500;

        const svg = d3.select(svgRef.current)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMidYMid meet');

        // Prepare data
        const nodes: GraphNode[] = [
            { id: 'CORE_AI', title: 'LuminaX Core AI', severity: 'none', status: 'ACTIVE', system: 'CORE', type: 'root' },
            { id: 'SYS_DELAWARE', title: 'Delaware', severity: 'none', status: 'ACTIVE', system: 'Delaware', type: 'system' },
            { id: 'SYS_COLOMBIA', title: 'Colombia', severity: 'none', status: 'ACTIVE', system: 'Colombia', type: 'system' },
            { id: 'SYS_CROSS', title: 'Cross-Border', severity: 'none', status: 'ACTIVE', system: 'Cross-Border', type: 'system' }
        ];

        const links: GraphLink[] = [
            { source: 'CORE_AI', target: 'SYS_DELAWARE' },
            { source: 'CORE_AI', target: 'SYS_COLOMBIA' },
            { source: 'CORE_AI', target: 'SYS_CROSS' }
        ];

        conflictNodes.forEach(node => {
            nodes.push({
                ...node,
                type: 'conflict'
            });

            let systemId = 'SYS_CROSS';
            if (node.system === 'Delaware') systemId = 'SYS_DELAWARE';
            if (node.system === 'Colombia') systemId = 'SYS_COLOMBIA';

            links.push({
                source: systemId,
                target: node.id
            });
        });

        // Simulation
        const simulation = d3.forceSimulation<GraphNode>(nodes)
            .force('link', d3.forceLink<GraphNode, GraphLink>(links).id(d => d.id).distance(80))
            .force('charge', d3.forceManyBody().strength(-300))
            .force('center', d3.forceCenter(width / 2, height / 2))
            .force('collision', d3.forceCollide().radius(40));

        // Links
        const link = svg.append('g')
            .selectAll('line')
            .data(links)
            .enter()
            .append('line')
            .attr('stroke', '#1e293b')
            .attr('stroke-width', 2)
            .attr('stroke-dasharray', d => (d.source as any).type === 'root' ? '0' : '5,5');

        // Nodes
        const node = svg.append('g')
            .selectAll('g')
            .data(nodes)
            .enter()
            .append('g')
            .call(d3.drag<SVGGElement, GraphNode>()
                .on('start', dragstarted)
                .on('drag', dragged)
                .on('end', dragended) as any);

        // Node Circles
        node.append('circle')
            .attr('r', d => {
                if (d.type === 'root') return 25;
                if (d.type === 'system') return 18;
                return 12;
            })
            .attr('fill', d => {
                if (d.type === 'root') return '#6366f1';
                if (d.type === 'system') return '#334155';
                if (d.status === 'RESOLVED') return '#10b981';
                if (d.status === 'RESOLVING') return '#3b82f6';
                if (d.severity === 'critical') return '#ef4444';
                if (d.severity === 'high') return '#f59e0b';
                return '#94a3b8';
            })
            .attr('stroke', d => d.type === 'root' ? '#fff' : '#1e293b')
            .attr('stroke-width', 2);

        // Labels
        node.append('text')
            .text(d => d.title)
            .attr('font-size', d => d.type === 'root' ? '12px' : '9px')
            .attr('font-weight', 'bold')
            .attr('fill', '#e2e8f0')
            .attr('dx', d => d.type === 'root' ? 30 : 15)
            .attr('dy', 4)
            .attr('font-family', 'sans-serif');

        // Tooltips
        node.append('title')
            .text(d => {
                let text = `${d.title}\nSystem: ${d.system}\nStatus: ${d.status}\nSeverity: ${d.severity}`;
                if (d.proposedResolution) {
                    text += `\n\nResolution History/Outcome:\n${d.proposedResolution}`;
                }
                return text;
            });

        simulation.on('tick', () => {
            link
                .attr('x1', (d: any) => d.source.x)
                .attr('y1', (d: any) => d.source.y)
                .attr('x2', (d: any) => d.target.x)
                .attr('y2', (d: any) => d.target.y);

            node
                .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
        });

        function dragstarted(event: any) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
        }

        function dragged(event: any) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
        }

        function dragended(event: any) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
        }

        return () => {
            simulation.stop();
        };
    }, [conflictNodes]);

    return (
        <div className="w-full bg-[#020617]/50 border border-white/5 rounded-3xl overflow-hidden relative min-h-[500px]">
            <div className="absolute top-4 left-6 z-10 pointer-events-none">
                <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                    Mapa de Conflictos D3 Force-Directed
                </h3>
                <p className="text-[9px] text-slate-500 font-mono mt-1">
                    Visualización dinámica de la topología de fricción y saneamiento global.
                </p>
            </div>
            
            <div className="absolute bottom-4 right-6 z-10 flex gap-4 text-[8px] font-mono uppercase tracking-tighter">
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#6366f1] rounded-full" />
                    <span className="text-indigo-400">Core AI</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#334155] rounded-full" />
                    <span className="text-slate-400">Sistema</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#10b981] rounded-full" />
                    <span className="text-emerald-400">Saneado</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#ef4444] rounded-full" />
                    <span className="text-rose-400">Crítico</span>
                </div>
            </div>

            <svg ref={svgRef} className="w-full h-full cursor-move" />
        </div>
    );
};
