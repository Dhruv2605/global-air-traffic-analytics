import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const REGIONS = [
  { name: 'Europe', latMin: 35, latMax: 72, lonMin: -12, lonMax: 45, color: '#60a5fa' },
  { name: 'North America', latMin: 15, latMax: 72, lonMin: -170, lonMax: -50, color: '#a78bfa' },
  { name: 'East Asia', latMin: 10, latMax: 55, lonMin: 95, lonMax: 150, color: '#f472b6' },
  { name: 'Middle East', latMin: 12, latMax: 42, lonMin: 25, lonMax: 65, color: '#fbbf24' },
  { name: 'South Asia', latMin: 5, latMax: 40, lonMin: 60, lonMax: 95, color: '#34d399' },
  { name: 'SE Asia', latMin: -12, latMax: 25, lonMin: 95, lonMax: 145, color: '#fb923c' },
  { name: 'Oceania', latMin: -50, latMax: -8, lonMin: 110, lonMax: 180, color: '#38bdf8' },
  { name: 'South America', latMin: -60, latMax: 15, lonMin: -90, lonMax: -30, color: '#f87171' },
  { name: 'Africa', latMin: -38, latMax: 38, lonMin: -20, lonMax: 55, color: '#4ade80' },
];

function getRegion(lat, lon) {
  for (const r of REGIONS) {
    if (lat >= r.latMin && lat <= r.latMax && lon >= r.lonMin && lon <= r.lonMax) {
      return r.name;
    }
  }
  return 'Other';
}

const RegionChart = ({ currentData }) => {
  const svgRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (!currentData || currentData.length === 0) return;

    const regionCounts = {};
    currentData.forEach(d => {
      const r = getRegion(d.lat, d.lon);
      regionCounts[r] = (regionCounts[r] || 0) + 1;
    });

    const chartData = Object.entries(regionCounts)
      .map(([name, count]) => {
        const reg = REGIONS.find(r => r.name === name);
        return { name, count, color: reg ? reg.color : '#64748b' };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = Math.max(180, chartData.length * 28 + 20);
    const margin = { top: 6, right: 50, bottom: 6, left: 100 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', width).attr('height', height);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const y = d3.scaleBand()
      .domain(chartData.map(d => d.name))
      .range([0, innerH])
      .padding(0.3);

    const x = d3.scaleLinear()
      .domain([0, d3.max(chartData, d => d.count) * 1.1])
      .range([0, innerW]);

    // Bars
    g.selectAll('.bar').data(chartData).join('rect')
      .attr('x', 0)
      .attr('y', d => y(d.name))
      .attr('width', d => Math.max(0, x(d.count)))
      .attr('height', y.bandwidth())
      .attr('rx', 4)
      .attr('fill', d => d.color)
      .attr('opacity', 0.8)
      .on('mouseenter', function() { d3.select(this).attr('opacity', 1); })
      .on('mouseleave', function() { d3.select(this).attr('opacity', 0.8); });

    // Labels (region name)
    g.selectAll('.label').data(chartData).join('text')
      .attr('x', -6)
      .attr('y', d => y(d.name) + y.bandwidth() / 2)
      .attr('text-anchor', 'end')
      .attr('dominant-baseline', 'central')
      .attr('fill', '#cbd5e1')
      .attr('font-size', '10px')
      .attr('font-weight', '500')
      .text(d => d.name);

    // Count labels
    g.selectAll('.count').data(chartData).join('text')
      .attr('x', d => x(d.count) + 6)
      .attr('y', d => y(d.name) + y.bandwidth() / 2)
      .attr('dominant-baseline', 'central')
      .attr('fill', '#94a3b8')
      .attr('font-size', '10px')
      .attr('font-weight', '700')
      .text(d => d.count);

  }, [currentData]);

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <svg ref={svgRef} className="chart-svg" />
    </div>
  );
};

export default RegionChart;
