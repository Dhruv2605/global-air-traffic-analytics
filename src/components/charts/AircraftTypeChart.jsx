import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const COLORS = ['#60a5fa', '#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#fb923c', '#f87171', '#38bdf8'];

const AircraftTypeChart = ({ currentData }) => {
  const svgRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (!currentData || currentData.length === 0) return;

    // Count by type
    const typeCounts = {};
    currentData.forEach(d => {
      const t = d.type || 'Unknown';
      typeCounts[t] = (typeCounts[t] || 0) + 1;
    });
    const pieData = Object.entries(typeCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const container = containerRef.current;
    const size = Math.min(container.clientWidth, 200);
    const radius = size / 2 - 10;
    const innerRadius = radius * 0.55;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', container.clientWidth).attr('height', size + 60);

    const g = svg.append('g')
      .attr('transform', `translate(${container.clientWidth / 2},${size / 2})`);

    const color = d3.scaleOrdinal().domain(pieData.map(d => d.name)).range(COLORS);
    const pie = d3.pie().value(d => d.value).sort(null).padAngle(0.02);
    const arc = d3.arc().innerRadius(innerRadius).outerRadius(radius);
    const arcHover = d3.arc().innerRadius(innerRadius).outerRadius(radius + 4);

    const arcs = g.selectAll('.arc').data(pie(pieData)).join('g').attr('class', 'arc');

    arcs.append('path')
      .attr('d', arc)
      .attr('fill', d => color(d.data.name))
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .style('transition', 'all 0.2s')
      .on('mouseenter', function(event, d) {
        d3.select(this).attr('d', arcHover);
      })
      .on('mouseleave', function(event, d) {
        d3.select(this).attr('d', arc);
      });

    // Center text
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.2em')
      .attr('fill', '#f1f5f9')
      .attr('font-size', '1.2rem')
      .attr('font-weight', '700')
      .text(currentData.length);

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.2em')
      .attr('fill', '#64748b')
      .attr('font-size', '0.55rem')
      .attr('font-weight', '600')
      .text('FLIGHTS');

    // Legend below
    const legend = svg.append('g')
      .attr('transform', `translate(10,${size + 8})`);

    pieData.slice(0, 4).forEach((d, i) => {
      const lg = legend.append('g')
        .attr('transform', `translate(${i * (container.clientWidth / 4)}, 0)`);
      lg.append('rect').attr('width', 8).attr('height', 8).attr('rx', 2).attr('fill', color(d.name));
      lg.append('text')
        .attr('x', 12).attr('y', 8)
        .attr('fill', '#94a3b8')
        .attr('font-size', '8px')
        .text(`${d.name.split(' ').pop()} (${d.value})`);
    });

  }, [currentData]);

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <svg ref={svgRef} className="chart-svg" />
    </div>
  );
};

export default AircraftTypeChart;
