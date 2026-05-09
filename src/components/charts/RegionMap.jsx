import React from 'react';

const REGIONS = [
  { id: 'na', name: 'North America', path: 'M10,20 L40,20 L40,50 L10,50 Z', color: '#60a5fa' },
  { id: 'eu', name: 'Europe', path: 'M45,20 L65,20 L65,40 L45,40 Z', color: '#a78bfa' },
  { id: 'as', name: 'Asia', path: 'M65,20 L90,20 L90,60 L65,60 Z', color: '#f472b6' },
  { id: 'af', name: 'Africa', path: 'M45,40 L65,40 L65,70 L45,70 Z', color: '#34d399' },
  { id: 'sa', name: 'South America', path: 'M25,55 L40,55 L40,85 L25,85 Z', color: '#fbbf24' },
  { id: 'oc', name: 'Oceania', path: 'M75,65 L95,65 L95,90 L75,90 Z', color: '#fb923c' },
];

const RegionMap = ({ selectedRegion, onSelectRegion, regionCounts }) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
        {/* Simple Abstract World Map Background */}
        <rect width="100" height="100" fill="rgba(255,255,255,0.02)" rx="8" />
        
        {REGIONS.map(r => (
          <g key={r.id} 
             onClick={() => onSelectRegion(selectedRegion === r.id ? null : r.id)}
             style={{ cursor: 'pointer', transition: 'all 0.3s' }}
             opacity={!selectedRegion || selectedRegion === r.id ? 1 : 0.3}
          >
            <path d={r.path} fill={r.color} opacity="0.6" />
            <text x={(parseInt(r.path.split(',')[0].substring(1)) + 10)} 
                  y={(parseInt(r.path.split(',')[1].split(' ')[0]) + 15)} 
                  fill="white" 
                  fontSize="4" 
                  fontWeight="bold"
                  style={{ pointerEvents: 'none' }}
            >
              {r.name}
            </text>
            <text x={(parseInt(r.path.split(',')[0].substring(1)) + 10)} 
                  y={(parseInt(r.path.split(',')[1].split(' ')[0]) + 22)} 
                  fill="rgba(255,255,255,0.6)" 
                  fontSize="3"
                  style={{ pointerEvents: 'none' }}
            >
              {regionCounts[r.id] || 0} Flights
            </text>
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', bottom: '10px', left: '10px', fontSize: '0.6rem', color: '#64748b' }}>
        Click region to filter main map
      </div>
    </div>
  );
};

export default RegionMap;
