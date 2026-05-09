import React, { useState, useEffect, useMemo } from 'react';
import Map from './components/Map';
import Controls from './components/Controls';
import AnalyticsPanel from './components/AnalyticsPanel';
import { Play, Pause, Plane, Activity, Wind } from 'lucide-react';

function App() {
  const [data, setData] = useState([]);
  const [currentTimeIndex, setCurrentTimeIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animSpeed, setAnimSpeed] = useState(1500);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [isGlobe, setIsGlobe] = useState(false);
  
  const [filters, setFilters] = useState({
    minAltitude: 0,
    maxAltitude: 50000,
    showHeatmap: true,
    showAircraft: true,
    showCorridors: true,
    aircraftType: 'all'
  });

  const timestamps = useMemo(() => {
    return [...new Set(data.map(d => d.time))].sort((a, b) => a - b);
  }, [data]);

  const currentTime = timestamps[currentTimeIndex] || 0;

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/flights_sample.json`)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error('Data load error:', err));
  }, []);

  useEffect(() => {
    if (!isPlaying || timestamps.length === 0) return;
    const interval = setInterval(() => {
      setCurrentTimeIndex(prev => (prev + 1) % timestamps.length);
    }, animSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, timestamps, animSpeed]);

  const currentData = useMemo(() => {
    let filtered = data.filter(d => 
      d.time === currentTime &&
      d.alt >= filters.minAltitude &&
      d.alt <= filters.maxAltitude &&
      (filters.aircraftType === 'all' || d.type === filters.aircraftType)
    );

    if (searchQuery) {
      filtered = filtered.filter(d => d.callsign.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (selectedRegion) {
      // Simple region bounding box logic
      const regions = {
        'na': { lat: [15, 72], lon: [-170, -50] },
        'eu': { lat: [35, 72], lon: [-12, 45] },
        'as': { lat: [10, 55], lon: [95, 150] },
        'af': { lat: [-38, 38], lon: [-20, 55] },
        'sa': { lat: [-60, 15], lon: [-90, -30] },
        'oc': { lat: [-50, -8], lon: [110, 180] }
      };
      const bounds = regions[selectedRegion];
      filtered = filtered.filter(d => 
        d.lat >= bounds.lat[0] && d.lat <= bounds.lat[1] &&
        d.lon >= bounds.lon[0] && d.lon <= bounds.lon[1]
      );
    }

    return filtered;
  }, [data, currentTime, filters, searchQuery, selectedRegion, timestamps]);

  const regionCounts = useMemo(() => {
    const counts = { na: 0, eu: 0, as: 0, af: 0, sa: 0, oc: 0 };
    const regions = {
      'na': { lat: [15, 72], lon: [-170, -50] },
      'eu': { lat: [35, 72], lon: [-12, 45] },
      'as': { lat: [10, 55], lon: [95, 150] },
      'af': { lat: [-38, 38], lon: [-20, 55] },
      'sa': { lat: [-60, 15], lon: [-90, -30] },
      'oc': { lat: [-50, -8], lon: [110, 180] }
    };
    
    data.filter(d => d.time === currentTime).forEach(d => {
      Object.entries(regions).forEach(([id, b]) => {
        if (d.lat >= b.lat[0] && d.lat <= b.lat[1] && d.lon >= b.lon[0] && d.lon <= b.lon[1]) {
          counts[id]++;
        }
      });
    });
    return counts;
  }, [data, currentTime]);

  const stats = useMemo(() => {
    if (currentData.length === 0) return { activeFlights: 0, avgAltitude: 0, avgVelocity: 0 };
    return {
      activeFlights: currentData.length,
      avgAltitude: Math.round(currentData.reduce((s, d) => s + d.alt, 0) / currentData.length),
      avgVelocity: Math.round(currentData.reduce((s, d) => s + d.vel, 0) / currentData.length)
    };
  }, [currentData]);

  const formatDate = (ts) => {
    if (!ts) return '--:--';
    return new Date(ts * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  };

  return (
    <div className="dashboard-container">
      <div className="map-section">
        <Controls
          filters={filters} setFilters={setFilters}
          stats={stats}
          currentTime={currentTime}
          currentTimeIndex={currentTimeIndex}
          totalSteps={timestamps.length}
          setCurrentTimeIndex={setCurrentTimeIndex}
          isPlaying={isPlaying} setIsPlaying={setIsPlaying}
          aircraftTypes={['all', ...new Set(data.map(d => d.type).filter(Boolean))]}
          animSpeed={animSpeed} setAnimSpeed={setAnimSpeed}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          isGlobe={isGlobe} setIsGlobe={setIsGlobe}
        />
        <Map
          data={currentData}
          allData={data}
          heatmapData={currentData}
          showHeatmap={filters.showHeatmap}
          showAircraft={filters.showAircraft}
          showCorridors={filters.showCorridors}
          isGlobe={isGlobe}
          selectedFlight={selectedFlight}
          onSelectFlight={setSelectedFlight}
        />
        
        {/* Stats Panel */}
        <div className="stats-panel">
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Plane size={14} color="#60a5fa" />
              <span className="stat-value">{stats.activeFlights.toLocaleString()}</span>
            </div>
            <span className="stat-label">Active Flights</span>
          </div>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={14} color="#a78bfa" />
              <span className="stat-value">{stats.avgAltitude.toLocaleString()}</span>
            </div>
            <span className="stat-label">Avg Altitude (ft)</span>
          </div>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Wind size={14} color="#fbbf24" />
              <span className="stat-value">{stats.avgVelocity.toLocaleString()}</span>
            </div>
            <span className="stat-label">Avg Speed (kts)</span>
          </div>
        </div>

        {/* Time Slider */}
        <div className="time-slider-container">
          <button className="play-button" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" />}
          </button>
          <div className="time-info">
            <span className="time-display">{formatDate(currentTime)}</span>
            <span className="time-step">
              {timestamps.length > 0 ? `Step ${currentTimeIndex + 1} of ${timestamps.length}` : '—'}
            </span>
          </div>
          <input type="range" className="time-range-slider"
            min={0} max={Math.max(0, timestamps.length - 1)} step={1}
            value={currentTimeIndex}
            onChange={e => { setCurrentTimeIndex(parseInt(e.target.value)); setIsPlaying(false); }}
          />
        </div>
      </div>
      <AnalyticsPanel
        allData={data}
        currentData={currentData}
        timestamps={timestamps}
        currentTimeIndex={currentTimeIndex}
        selectedFlight={selectedFlight}
        onSelectFlight={setSelectedFlight}
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        regionCounts={regionCounts}
      />
    </div>
  );
}

export default App;
