import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface CandlestickData {
    date: Date;
    open: number;
    high: number;
    low: number;
    close: number;
}

export const EliteCandlestickChart: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        // Generate realistic high-level trading data
        const generateData = (): CandlestickData[] => {
            const data: CandlestickData[] = [];
            let currentClose = 150;
            const now = new Date();
            
            for (let i = 0; i < 40; i++) {
                const date = new Date(now.getTime() - (40 - i) * 24 * 60 * 60 * 1000);
                const open = currentClose + (Math.random() - 0.5) * 10;
                const close = open + (Math.random() - 0.5) * 15;
                const high = Math.max(open, close) + Math.random() * 5;
                const low = Math.min(open, close) - Math.random() * 5;
                
                data.push({ date, open, high, low, close });
                currentClose = close;
            }
            return data;
        };

        const data = generateData();
        
        // Clear previous SVG content
        d3.select(svgRef.current).selectAll('*').remove();

        const width = 800;
        const height = 400;
        const margin = { top: 20, right: 50, bottom: 30, left: 50 };

        const svg = d3.select(svgRef.current)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMidYMid meet');

        const x = d3.scaleBand()
            .domain(data.map(d => d.date.toLocaleDateString()))
            .range([margin.left, width - margin.right])
            .padding(0.2);

        const y = d3.scaleLinear()
            .domain([
                d3.min(data, d => d.low)! * 0.95,
                d3.max(data, d => d.high)! * 1.05
            ])
            .range([height - margin.bottom, margin.top]);

        // Add Grid Lines
        svg.append('g')
            .attr('class', 'grid')
            .attr('transform', `translate(0, ${height - margin.bottom})`)
            .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(() => ''))
            .attr('stroke', '#1e293b')
            .attr('stroke-opacity', 0.1);

        svg.append('g')
            .attr('class', 'grid')
            .attr('transform', `translate(${margin.left}, 0)`)
            .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(() => ''))
            .attr('stroke', '#1e293b')
            .attr('stroke-opacity', 0.1);

        // Add Axes
        svg.append('g')
            .attr('transform', `translate(0,${height - margin.bottom})`)
            .call(d3.axisBottom(x).tickValues(x.domain().filter((d, i) => !(i % 5))))
            .attr('color', '#64748b')
            .attr('font-size', '8px');

        svg.append('g')
            .attr('transform', `translate(${width - margin.right}, 0)`)
            .call(d3.axisRight(y))
            .attr('color', '#64748b')
            .attr('font-size', '8px');

        // Candlesticks
        const candlesticks = svg.append('g')
            .selectAll('g')
            .data(data)
            .enter()
            .append('g')
            .attr('transform', d => `translate(${x(d.date.toLocaleDateString())}, 0)`);

        // Wick
        candlesticks.append('line')
            .attr('y1', d => y(d.high))
            .attr('y2', d => y(d.low))
            .attr('x1', x.bandwidth() / 2)
            .attr('x2', x.bandwidth() / 2)
            .attr('stroke', d => d.close > d.open ? '#10b981' : '#ef4444')
            .attr('stroke-width', 1);

        // Body
        candlesticks.append('rect')
            .attr('y', d => y(Math.max(d.open, d.close)))
            .attr('height', d => Math.abs(y(d.open) - y(d.close)) || 1)
            .attr('width', x.bandwidth())
            .attr('fill', d => d.close > d.open ? '#10b981' : '#ef4444')
            .attr('rx', 1);

        // Tooltip interaction
        candlesticks.append('rect')
            .attr('width', x.bandwidth())
            .attr('height', height)
            .attr('fill', 'transparent')
            .on('mouseover', function(event, d) {
                d3.select(this.parentNode as any).select('rect:not(:last-child)')
                    .attr('stroke', '#fff')
                    .attr('stroke-width', 1);
            })
            .on('mouseout', function() {
                d3.select(this.parentNode as any).select('rect:not(:last-child)')
                    .attr('stroke', 'none');
            })
            .append('title')
            .text(d => `Date: ${d.date.toLocaleDateString()}\nOpen: ${d.open.toFixed(2)}\nHigh: ${d.high.toFixed(2)}\nLow: ${d.low.toFixed(2)}\nClose: ${d.close.toFixed(2)}`);

    }, []);

    return (
        <div className="w-full bg-[#020617]/80 border border-amber-500/10 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-4 left-6 z-10 flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Global Elite Market Data (Live)</h4>
            </div>
            
            <div className="mt-8">
                <svg ref={svgRef} className="w-full h-auto" />
            </div>
            
            <div className="mt-4 flex justify-between items-center text-[8px] font-mono uppercase text-slate-500">
                <div className="flex gap-4">
                    <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500" /> Bullish</span>
                    <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-rose-500" /> Bearish</span>
                </div>
                <div>Algorithm: LuminaX Alpha-Prime v4.2</div>
            </div>
        </div>
    );
};
