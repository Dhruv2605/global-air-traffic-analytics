import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const TemporalChart = ({ data, timestamps, currentTimeIndex }) => {
  const svgRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0 || timestamps.length === 0) return;

    // Count flights per timestamp
    const counts = timestamps.map(t => ({
      time: t,
      count: data.filter(d => d.time === t).length
    }));

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = 180;
    const margin = { top: 10, right: 16, bottom: 30, left: 40 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', width).attr('height', height);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleTime()
      .domain(d3.extent(counts, d => new Date(d.time * 1000)))
      .range([0, innerW]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(counts, d => d.count) * 1.1])
      .range([innerH, 0]);

    // Grid lines
    g.append('g').attr('class', 'grid')
      .call(d3.axisLeft(y).ticks(4).tickSize(-innerW).tickFormat(''));

    // Area fill
    const area = d3.area()
      .x(d => x(new Date(d.time * 1000)))
      .y0(innerH)
      .y1(d => y(d.count))
      .curve(d3.curveMonotoneX);

    const gradient = svg.append('defs').append('linearGradient')
      .attr('id', 'area-gradient').attr('x1', '0').attr('y1', '0').attr('x2', '0').attr('y2', '1');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#3b82f6').attr('stop-opacity', 0.3);
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#3b82f6').attr('stop-opacity', 0.02);

    g.append('path').datum(counts)
      .attr('fill', 'url(#area-gradient)')
      .attr('d', area);

    // Line
    const line = d3.line()
      .x(d => x(new Date(d.time * 1000)))
      .y(d => y(d.count))
      .curve(d3.curveMonotoneX);

    g.append('path').datum(counts)
      .attr('fill', 'none')
      .attr('stroke', '#60a5fa')
      .attr('stroke-width', 2)
      .attr('d', line);

    // Data points
    g.selectAll('.dot').data(counts).join('circle')
      .attr('cx', d => x(new Date(d.time * 1000)))
      .attr('cy', d => y(d.count))
      .attr('r', 3)
      .attr('fill', '#60a5fa')
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 1.5);

    // Current time indicator
    if (currentTimeIndex >= 0 && currentTimeIndex < counts.length) {
      const curr = counts[currentTimeIndex];
      const cx = x(new Date(curr.time * 1000));

      g.append('line')
        .attr('x1', cx).attr('x2', cx)
        .attr('y1', 0).attr('y2', innerH)
        .attr('stroke', '#f472b6')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '4,3')
        .attr('opacity', 0.7);

      g.append('circle')
        .attr('cx', cx).attr('cy', y(curr.count))
        .attr('r', 5)
        .attr('fill', '#f472b6')
        .attr('stroke', '#0f172a')
        .attr('stroke-width', 2);
    }

    // Axes
    g.append('g').attr('class', 'axis')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x).ticks(6).tickFormat(d3.timeFormat('%H:%M')));

    g.append('g').attr('class', 'axis')
      .call(d3.axisLeft(y).ticks(4).tickFormat(d3.format('d')));

  }, [data, timestamps, currentTimeIndex]);

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <svg ref={svgRef} className="chart-svg" />
    </div>
  );
};

export default TemporalChart;
