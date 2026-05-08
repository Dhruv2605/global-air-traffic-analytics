import React, { useState, useEffect, useMemo } from 'react';
import Map from './components/Map';
import Controls from './components/Controls';

function App() {
  const [data, setData] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [filters, setFilters] = useState({
    minAltitude: 0,
    maxAltitude: 50000,
    showHeatmap: true,
    showAircraft: true
  });

  // Load data
  useEffect(() => {
    fetch('/data/flights_sample.json')
      .then(res => res.json())
      .then(json => {
        setData(json);
        if (json.length > 0) {
          setCurrentTime(json[0].time);
        }
      });
  }, []);

  // Time animation loop
  useEffect(() => {
    if (!isPlaying || data.length === 0) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const minTime = data[0].time;
        const maxTime = data[data.length - 1].time;
        const next = prev + 3600; // Increment 1 hour
        return next > maxTime ? minTime : next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, data]);

  // Filtered data for the current timestamp
  const currentData = useMemo(() => {
    return data.filter(d => 
      d.time === currentTime && 
      d.alt >= filters.minAltitude && 
      d.alt <= filters.maxAltitude
    );
  }, [data, currentTime, filters]);

  // Full dataset for heatmap (all time or current? Heatmap is better as current or rolling window)
  const heatmapData = useMemo(() => {
    // Show data for the current window for dynamic heatmap
    return currentData;
  }, [currentData]);

  const stats = useMemo(() => {
    return {
      activeFlights: currentData.length,
      avgAltitude: Math.round(currentData.reduce((acc, curr) => acc + curr.alt, 0) / (currentData.length || 1)),
      avgVelocity: Math.round(currentData.reduce((acc, curr) => acc + curr.vel, 0) / (currentData.length || 1))
    };
  }, [currentData]);

  const minTime = data.length > 0 ? data[0].time : 0;
  const maxTime = data.length > 0 ? data[data.length - 1].time : 0;

  return (
    <div className="dashboard-container">
      <Controls 
        filters={filters} 
        setFilters={setFilters} 
        stats={stats}
        currentTime={currentTime}
        minTime={minTime}
        maxTime={maxTime}
        setCurrentTime={setCurrentTime}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
      <Map 
        data={currentData} 
        heatmapData={heatmapData}
        showHeatmap={filters.showHeatmap}
        showAircraft={filters.showAircraft}
      />
    </div>
  );
}

export default App;
