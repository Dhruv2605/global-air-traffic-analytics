import React from 'react';
import TemporalChart from './charts/TemporalChart';
import AircraftTypeChart from './charts/AircraftTypeChart';
import AltitudeChart from './charts/AltitudeChart';
import RegionChart from './charts/RegionChart';
import RegionMap from './charts/RegionMap';
import FlightTable from './FlightTable';

const AnalyticsPanel = ({
  allData, currentData, timestamps, currentTimeIndex,
  selectedFlight, onSelectFlight,
  selectedRegion, onSelectRegion, regionCounts
}) => {
  const selectedFlightData = selectedFlight ? currentData.find(d => d.icao24 === selectedFlight) : null;

  return (
    <div className="analytics-section">
      <div className="analytics-header">
        <div>
          <div className="analytics-title">Global <span>Air Traffic Insights</span></div>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '4px' }}>
            Comprehensive analysis of 24-hour flight patterns and regional density.
          </p>
        </div>
        <div className="data-source" style={{ textAlign: 'right' }}>
          <div style={{ color: '#fff', fontWeight: 600 }}>{currentData.length.toLocaleString()} Flights</div>
          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Live Data Feed: OpenSky Network</div>
        </div>
      </div>

      <div className="charts-grid">
        {/* Main temporal chart - spans 2 columns on large screens */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <div className="chart-card-title">📈 Temporal Traffic Density</div>
          <TemporalChart data={allData} timestamps={timestamps} currentTimeIndex={currentTimeIndex} />
        </div>
        
        {/* Region Map Card */}
        <div className="chart-card">
          <div className="chart-card-title">🌍 Geographic Breakdown (Map Below)</div>
          <div className="region-map-container">
            <RegionMap 
              selectedRegion={selectedRegion} 
              onSelectRegion={onSelectRegion} 
              regionCounts={regionCounts} 
            />
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-title">🍩 Fleet Distribution</div>
          <AircraftTypeChart currentData={currentData} />
        </div>
        
        <div className="chart-card">
          <div className="chart-card-title">📊 Altitude Analysis</div>
          <AltitudeChart currentData={currentData} />
        </div>

        <div className="chart-card">
          <div className="chart-card-title">🌐 Regional Distribution</div>
          <RegionChart currentData={currentData} />
        </div>

        {/* Selected Flight Details - Always visible as a placeholder if none selected */}
        <div className={`chart-card ${selectedFlightData ? 'selected-glow' : ''}`} 
             style={{ 
               border: selectedFlightData ? '1px solid #f472b6' : '1px solid var(--glass-border)',
               background: selectedFlightData ? 'rgba(244, 114, 182, 0.05)' : 'var(--glass-bg)'
             }}>
          <div className="chart-card-title" style={{ color: selectedFlightData ? '#f472b6' : 'var(--text-secondary)' }}>
            ✈ Flight Inspector
          </div>
          {selectedFlightData ? (
            <div style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Callsign</span>
                <span style={{ color: '#fff', fontWeight: 700 }}>{selectedFlightData.callsign}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Aircraft</span>
                <span>{selectedFlightData.type}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Route</span>
                <span>{selectedFlightData.origin} ➔ {selectedFlightData.dest}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Altitude</span>
                <span style={{ color: '#60a5fa' }}>{selectedFlightData.alt.toLocaleString()} ft</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Speed</span>
                <span>{selectedFlightData.vel} kts</span>
              </div>
              <button onClick={() => onSelectFlight(null)} 
                      style={{ 
                        width: '100%', 
                        marginTop: '15px', 
                        background: '#334155', 
                        border: 'none', 
                        color: '#fff', 
                        padding: '8px', 
                        borderRadius: '6px', 
                        cursor: 'pointer',
                        fontSize: '0.7rem'
                      }}>
                Clear Selection
              </button>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.8rem', textAlign: 'center' }}>
              Select a flight on the map or table to inspect details
            </div>
          )}
        </div>
      </div>

      {/* Global Feed Table */}
      <div className="chart-card" style={{ minHeight: 'auto' }}>
        <div className="chart-card-title">📋 Global Air Traffic Live Feed</div>
        <FlightTable 
          currentData={currentData} 
          selectedFlight={selectedFlight} 
          onSelectFlight={onSelectFlight} 
        />
      </div>

      <div className="dashboard-footer">
        <div>
          <strong>Visual Analytics Final Project</strong><br/>
          IIT Delhi · Dhruv Bhogaonkar (2024EET2366)
        </div>
        <div style={{ textAlign: 'right' }}>
          Data sourced from OpenSky Network Open API<br/>
          Refreshed May 2026
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
