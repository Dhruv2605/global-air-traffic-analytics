import React from 'react';
import { Play, Pause, Plane, Activity, Wind } from 'lucide-react';

const Controls = ({ 
  filters, 
  setFilters, 
  stats, 
  currentTime, 
  minTime, 
  maxTime, 
  setCurrentTime,
  isPlaying,
  setIsPlaying
}) => {
  const formatDate = (ts) => {
    if (!ts) return '--:--';
    return new Date(ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <div className="controls-overlay">
        <h1>Global Air Traffic</h1>
        <p>Interactive Visual Analytics System</p>

        <div className="filter-group">
          <label className="filter-label">Altitude Range ({filters.minAltitude} - {filters.maxAltitude} ft)</label>
          <input 
            type="range" 
            className="range-slider"
            min="0"
            max="50000"
            step="1000"
            value={filters.maxAltitude}
            onChange={(e) => setFilters({...filters, maxAltitude: parseInt(e.target.value)})}
          />
        </div>

        <div className="filter-group" style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button 
            onClick={() => setFilters({...filters, showHeatmap: !filters.showHeatmap})}
            style={{ 
              flex: 1, 
              padding: '8px', 
              borderRadius: '8px', 
              border: '1px solid #334155',
              background: filters.showHeatmap ? '#3b82f6' : 'transparent',
              color: 'white',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: '600'
            }}
          >
            Heatmap
          </button>
          <button 
            onClick={() => setFilters({...filters, showAircraft: !filters.showAircraft})}
            style={{ 
              flex: 1, 
              padding: '8px', 
              borderRadius: '8px', 
              border: '1px solid #334155',
              background: filters.showAircraft ? '#3b82f6' : 'transparent',
              color: 'white',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: '600'
            }}
          >
            Aircraft
          </button>
        </div>
      </div>

      <div className="stats-panel">
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plane size={16} color="#60a5fa" />
            <span className="stat-value">{stats.activeFlights}</span>
          </div>
          <span className="stat-label">Active Flights</span>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={16} color="#a78bfa" />
            <span className="stat-value">{stats.avgAltitude}</span>
          </div>
          <span className="stat-label">Avg Altitude (ft)</span>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wind size={16} color="#fbbf24" />
            <span className="stat-value">{stats.avgVelocity}</span>
          </div>
          <span className="stat-label">Avg Speed (kts)</span>
        </div>
      </div>

      <div className="time-slider-container">
        <button className="play-button" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
        </button>
        
        <span className="time-display">{formatDate(currentTime)}</span>

        <input 
          type="range" 
          className="range-slider"
          style={{ flex: 1 }}
          min={minTime}
          max={maxTime}
          step="3600"
          value={currentTime}
          onChange={(e) => {
            setCurrentTime(parseInt(e.target.value));
            setIsPlaying(false);
          }}
        />
      </div>
    </>
  );
};

export default Controls;
