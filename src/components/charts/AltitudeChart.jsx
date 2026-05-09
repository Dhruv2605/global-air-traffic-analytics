import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const ALT_COLORS = [
  { max: 10000, color: '#3c82ff', label: '< 10k' },
  { max: 20000, color: '#3cdcf0', label: '10-20k' },
  { max: 30000, color: '#64ff82', label: '20-30k' },
  { max: 40000, color: '#ffc83c', label: '30-40k' },
  { max: 50000, color: '#ff5050', label: '40-50k' },
];

const AltitudeChart = ({ currentData }) => {
  const svgRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (!currentData || currentData.length === 0) return;

    const bins = ALT_COLORS.map(b => ({
      ...b,
      count: currentData.filter(d => d.alt <= b.max && d.alt > (b.max - 10000)).length
    }));

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = 180;
    const margin = { top: 10, right: 12, bottom: 30, left: 40 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', width).attr('height', height);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
      .domain(bins.map(b => b.label))
      .range([0, innerW])
      .padding(0.25);

    const y = d3.scaleLinear()
      .domain([0, d3.max(bins, b => b.count) * 1.15])
      .range([innerH, 0]);

    // Grid
    g.append('g').attr('class', 'grid')
      .call(d3.axisLeft(y).ticks(4).tickSize(-innerW).tickFormat(''));

    // Bars with rounded tops
    g.selectAll('.bar').data(bins).join('rect')
      .attr('x', d => x(d.label))
      .attr('y', d => y(d.count))
      .attr('width', x.bandwidth())
      .attr('height', d => Math.max(0, innerH - y(d.count)))
      .attr('rx', 4)
      .attr('fill', d => d.color)
      .attr('opacity', 0.85)
      .style('cursor', 'pointer')
      .on('mouseenter', function() { d3.select(this).attr('opacity', 1); })
      .on('mouseleave', function() { d3.select(this).attr('opacity', 0.85); });

    // Count labels on bars
    g.selectAll('.bar-label').data(bins).join('text')
      .attr('x', d => x(d.label) + x.bandwidth() / 2)
      .attr('y', d => y(d.count) - 4)
      .attr('text-anchor', 'middle')
      .attr('fill', '#f1f5f9')
      .attr('font-size', '10px')
      .attr('font-weight', '600')
      .text(d => d.count > 0 ? d.count : '');

    // Axes
    g.append('g').attr('class', 'axis')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x));

    g.append('g').attr('class', 'axis')
      .call(d3.axisLeft(y).ticks(4).tickFormat(d3.format('d')));

    // Y label
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -innerH / 2).attr('y', -30)
      .attr('text-anchor', 'middle')
      .attr('fill', '#64748b')
      .attr('font-size', '8px')
      .text('Flights');

  }, [currentData]);

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <svg ref={svgRef} className="chart-svg" />
    </div>
  );
};

export default AltitudeChart;
