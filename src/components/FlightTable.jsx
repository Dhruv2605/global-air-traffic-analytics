import React, { useState, useMemo } from 'react';

const FlightTable = ({ currentData, selectedFlight, onSelectFlight }) => {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('callsign');
  const [sortDir, setSortDir] = useState(1);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => -d);
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  };

  const filtered = useMemo(() => {
    let items = currentData || [];
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(d =>
        (d.callsign || '').toLowerCase().includes(q) ||
        (d.type || '').toLowerCase().includes(q) ||
        (d.icao24 || '').toLowerCase().includes(q)
      );
    }
    return [...items].sort((a, b) => {
      const av = a[sortKey] || '';
      const bv = b[sortKey] || '';
      if (typeof av === 'number') return (av - bv) * sortDir;
      return String(av).localeCompare(String(bv)) * sortDir;
    });
  }, [currentData, search, sortKey, sortDir]);

  const sortIcon = (key) => {
    if (sortKey !== key) return '';
    return sortDir > 0 ? ' ▲' : ' ▼';
  };

  return (
    <>
      <input
        type="text"
        className="table-search"
        placeholder="🔍 Search flights by callsign, type, ICAO..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="flight-table-wrapper">
        <table className="flight-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('callsign')}>Callsign{sortIcon('callsign')}</th>
              <th onClick={() => handleSort('type')}>Aircraft{sortIcon('type')}</th>
              <th onClick={() => handleSort('alt')}>Alt (ft){sortIcon('alt')}</th>
              <th onClick={() => handleSort('vel')}>Speed (kts){sortIcon('vel')}</th>
              <th onClick={() => handleSort('lat')}>Lat{sortIcon('lat')}</th>
              <th onClick={() => handleSort('lon')}>Lon{sortIcon('lon')}</th>
              <th>ICAO24</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 100).map((d, i) => (
              <tr
                key={`${d.icao24}-${i}`}
                className={selectedFlight === d.icao24 ? 'selected' : ''}
                onClick={() => onSelectFlight && onSelectFlight(d.icao24)}
              >
                <td className="callsign-cell">{d.callsign || '—'}</td>
                <td>{d.type || '—'}</td>
                <td>{d.alt?.toLocaleString()}</td>
                <td>{d.vel}</td>
                <td>{d.lat?.toFixed(2)}</td>
                <td>{d.lon?.toFixed(2)}</td>
                <td style={{ color: '#64748b', fontFamily: 'monospace', fontSize: '0.65rem' }}>{d.icao24}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>No flights match your search</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {filtered.length > 100 && (
        <div style={{ fontSize: '0.6rem', color: '#64748b', padding: '6px 10px' }}>
          Showing 100 of {filtered.length} flights
        </div>
      )}
    </>
  );
};

export default FlightTable;
