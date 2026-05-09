import React from 'react';

const Legend = () => {
  const items = [
    { color: '#3c82ff', label: '< 10,000 ft' },
    { color: '#3cdcf0', label: '10,000 – 20,000 ft' },
    { color: '#64ff82', label: '20,000 – 30,000 ft' },
    { color: '#ffc83c', label: '30,000 – 40,000 ft' },
    { color: '#ff5050', label: '> 40,000 ft' },
  ];

  return (
    <div className="legend-container">
      <div className="legend-title">Altitude</div>
      {items.map((item, i) => (
        <div key={i} className="legend-item">
          <div className="legend-color" style={{ background: item.color }} />
          <span>{item.label}</span>
        </div>
      ))}
      <div style={{ marginTop: 10 }}>
        <div className="legend-title">Heatmap Intensity</div>
        <div
          className="legend-gradient"
          style={{
            background: 'linear-gradient(90deg, #001950, #0064c8, #00dcb4, #32ff78, #ffdc32, #ff5014)'
          }}
        />
        <div className="legend-labels">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>
    </div>
  );
};

export default Legend;
