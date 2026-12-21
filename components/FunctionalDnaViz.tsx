import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export const FunctionalDnaViz: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        const width = 800;
        const height = 500;
        const margin = { top: 40, right: 40, bottom: 40, left: 40 };

        const svg = d3.select(svgRef.current)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMidYMid meet');

        // Clear previous content
        svg.selectAll('*').remove();

        const numPairs = 24;
        const helixWidth = 100;
        const stepHeight = (height - margin.top - margin.bottom) / numPairs;

        const dnaData = d3.range(numPairs).map(i => ({
            i,
            angle: (i / numPairs) * Math.PI * 4,
            y: margin.top + i * stepHeight,
            bases: ['A', 'C', 'G', 'T'][Math.floor(Math.random() * 4)],
            binary: Math.random() > 0.5 ? '1' : '0'
        }));

        const g = svg.append('g');

        // Draw connections (backbone steps)
        g.selectAll('.step')
            .data(dnaData)
            .enter()
            .append('line')
            .attr('class', 'step')
            .attr('x1', d => width / 2 + Math.sin(d.angle) * helixWidth)
            .attr('y1', d => d.y)
            .attr('x2', d => width / 2 + Math.sin(d.angle + Math.PI) * helixWidth)
            .attr('y2', d => d.y)
            .attr('stroke', 'rgba(255, 255, 255, 0.1)')
            .attr('stroke-width', 2);

        // Draw strand 1
        g.selectAll('.strand1')
            .data(dnaData)
            .enter()
            .append('circle')
            .attr('class', 'strand1')
            .attr('cx', d => width / 2 + Math.sin(d.angle) * helixWidth)
            .attr('cy', d => d.y)
            .attr('r', 6)
            .attr('fill', d => d.bases === 'A' || d.bases === 'T' ? '#f472b6' : '#818cf8')
            .append('title')
            .text(d => `Base: ${d.bases} | Binary: ${d.binary}`);

        // Draw strand 2
        g.selectAll('.strand2')
            .data(dnaData)
            .enter()
            .append('circle')
            .attr('class', 'strand2')
            .attr('cx', d => width / 2 + Math.sin(d.angle + Math.PI) * helixWidth)
            .attr('cy', d => d.y)
            .attr('r', 6)
            .attr('fill', d => d.bases === 'A' || d.bases === 'T' ? '#818cf8' : '#f472b6')
            .append('title')
            .text(d => `Base: ${d.bases} | Binary: ${d.binary}`);

        // Add binary labels
        g.selectAll('.binary-label')
            .data(dnaData)
            .enter()
            .append('text')
            .attr('class', 'binary-label')
            .attr('x', d => width / 2 + Math.sin(d.angle) * (helixWidth + 20))
            .attr('y', d => d.y + 4)
            .text(d => d.binary)
            .attr('fill', '#f472b6')
            .attr('font-size', '10px')
            .attr('font-family', 'monospace')
            .attr('font-weight', 'bold');

        g.selectAll('.binary-label-2')
            .data(dnaData)
            .enter()
            .append('text')
            .attr('class', 'binary-label-2')
            .attr('x', d => width / 2 + Math.sin(d.angle + Math.PI) * (helixWidth + 20))
            .attr('y', d => d.y + 4)
            .text(d => d.binary === '1' ? '0' : '1')
            .attr('fill', '#818cf8')
            .attr('font-size', '10px')
            .attr('font-family', 'monospace')
            .attr('font-weight', 'bold');

        // Animations
        const animate = () => {
            const time = Date.now() / 1000;
            
            g.selectAll('.strand1')
                .attr('cx', d => width / 2 + Math.sin((d as any).angle + time) * helixWidth);
                
            g.selectAll('.strand2')
                .attr('cx', d => width / 2 + Math.sin((d as any).angle + Math.PI + time) * helixWidth);
                
            g.selectAll('.step')
                .attr('x1', d => width / 2 + Math.sin((d as any).angle + time) * helixWidth)
                .attr('x2', d => width / 2 + Math.sin((d as any).angle + Math.PI + time) * helixWidth);

            g.selectAll('.binary-label')
                .attr('x', d => width / 2 + Math.sin((d as any).angle + time) * (helixWidth + 20))
                .attr('opacity', d => Math.cos((d as any).angle + time) > 0 ? 1 : 0.2);

            g.selectAll('.binary-label-2')
                .attr('x', d => width / 2 + Math.sin((d as any).angle + Math.PI + time) * (helixWidth + 20))
                .attr('opacity', d => Math.cos((d as any).angle + Math.PI + time) > 0 ? 1 : 0.2);

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="w-full bg-[#020617]/60 border border-fuchsia-500/20 rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-transparent pointer-events-none" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <span className="w-3 h-3 bg-fuchsia-500 rounded-full animate-ping" />
                        LuminaOfSol Functional DNA Core
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-1">
                        Secuenciación de binarios únicos en sustrato biológico sintético.
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-[10px] font-black text-fuchsia-400 uppercase tracking-widest">Secret Industrial</div>
                    <div className="text-[8px] font-mono text-slate-600 mt-1 uppercase tracking-tighter">Cipher: TECADN-v4.0.2</div>
                </div>
            </div>

            <div className="relative">
                <svg ref={svgRef} className="w-full h-auto cursor-crosshair" />
                
                {/* Floating DNA Base Data */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4 space-y-6">
                    <DnaDataPoint label="A" value="Adenine / 00" color="bg-fuchsia-400" />
                    <DnaDataPoint label="T" value="Thymine / 11" color="bg-fuchsia-600" />
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-4 space-y-6">
                    <DnaDataPoint label="C" value="Cytosine / 01" color="bg-indigo-400" />
                    <DnaDataPoint label="G" value="Guanine / 10" color="bg-indigo-600" />
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-6 justify-center text-[9px] font-mono uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-fuchsia-500 rounded-sm" />
                    <span>Inmutable Storage</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-sm" />
                    <span>Multi-Sig Encryption</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-slate-500 rounded-sm" />
                    <span>Biological Cipher</span>
                </div>
            </div>
        </div>
    );
};

const DnaDataPoint: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
    <div className="flex items-center gap-3 group">
        <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center text-white font-black text-sm shadow-lg shadow-black/40 group-hover:scale-110 transition-transform`}>
            {label}
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
            <span className="text-[10px] text-white whitespace-nowrap">{value}</span>
        </div>
    </div>
);
