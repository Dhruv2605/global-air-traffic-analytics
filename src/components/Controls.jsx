import React from 'react';
import { Play, Pause, Plane, Activity, Wind, ChevronDown, Search, Globe, Map as MapIcon } from 'lucide-react';

const Controls = ({
  filters, setFilters, stats, currentTime, currentTimeIndex,
  totalSteps, setCurrentTimeIndex, isPlaying, setIsPlaying,
  aircraftTypes = [], animSpeed, setAnimSpeed, searchQuery, setSearchQuery,
  isGlobe, setIsGlobe
}) => {
  const formatDate = (ts) => {
    if (!ts) return '--:--';
    return new Date(ts * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  };

  return (
    <div className="controls-overlay">
      <h1>Global Air Traffic</h1>
      <p className="subtitle">Interactive Visual Analytics</p>

      <div className="filter-group">
        <label className="filter-label">Live Search</label>
        <div className="search-wrapper">
          <Search size={14} className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Callsign..." 
            value={searchQuery} 
            onChange={e => setSearchQuery(e.target.value)} 
          />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Altitude Range</label>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input type="range" className="range-slider" min="0" max="50000" step="1000" value={filters.minAltitude} onChange={e => setFilters({ ...filters, minAltitude: parseInt(e.target.value) })} />
          <input type="range" className="range-slider" min="0" max="50000" step="1000" value={filters.maxAltitude} onChange={e => setFilters({ ...filters, maxAltitude: parseInt(e.target.value) })} />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Layer Toggles</label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button className={`toggle-btn ${filters.showHeatmap ? 'active' : ''}`} onClick={() => setFilters({ ...filters, showHeatmap: !filters.showHeatmap })}>🔥 Density</button>
          <button className={`toggle-btn ${filters.showAircraft ? 'active' : ''}`} onClick={() => setFilters({ ...filters, showAircraft: !filters.showAircraft })}>✈ Flights</button>
          <button className={`toggle-btn ${filters.showCorridors ? 'active' : ''}`} onClick={() => setFilters({ ...filters, showCorridors: !filters.showCorridors })}>🌐 Routes</button>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Perspective</label>
        <button className={`toggle-btn ${isGlobe ? 'active' : ''}`} 
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onClick={() => setIsGlobe(!isGlobe)}>
          {isGlobe ? <MapIcon size={14} /> : <Globe size={14} />} 
          {isGlobe ? 'Switch to Flat Map' : 'Switch to 3D Globe'}
        </button>
      </div>

      <div className="filter-group">
        <label className="filter-label">Simulation Speed</label>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[3000, 1500, 750, 375].map(s => (
            <button key={s} 
                    className={`speed-btn ${animSpeed === s ? 'active' : ''}`} 
                    style={{ 
                      flex: 1, 
                      padding: '6px 0', 
                      borderRadius: '6px', 
                      border: '1px solid var(--surface-3)', 
                      background: animSpeed === s ? 'var(--accent-blue)' : 'transparent',
                      color: animSpeed === s ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.65rem',
                      cursor: 'pointer'
                    }}
                    onClick={() => setAnimSpeed(s)}>
              {s === 3000 ? '0.5x' : s === 1500 ? '1x' : s === 750 ? '2x' : '4x'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Controls;
