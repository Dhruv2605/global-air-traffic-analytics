import React, { useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, ArcLayer, PathLayer } from '@deck.gl/layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { Map as MapGL } from 'react-map-gl';
import { _GlobeView as GlobeView, MapView } from '@deck.gl/core';
import Legend from './Legend';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const MapComponent = ({ 
  data, 
  allData,
  heatmapData, 
  showHeatmap, 
  showAircraft, 
  showCorridors,
  isGlobe,
  selectedFlight, 
  onSelectFlight 
}) => {
  
  const selectedFlightHistory = useMemo(() => {
    if (!selectedFlight || !allData) return null;
    return allData
      .filter(d => d.icao24 === selectedFlight)
      .sort((a, b) => a.time - b.time);
  }, [selectedFlight, allData]);

  const layers = useMemo(() => {
    const result = [];

    // 1. Heatmap Layer
    if (showHeatmap && heatmapData?.length > 0) {
      result.push(new HeatmapLayer({
        id: 'heatmap-layer',
        data: heatmapData,
        getPosition: d => [d.lon, d.lat],
        getWeight: d => 1,
        radiusPixels: 40,
        intensity: 1,
        threshold: 0.05,
      }));
    }

    // 2. Air Corridors (Arcs)
    if (showCorridors && data?.length > 0) {
      result.push(new ArcLayer({
        id: 'arcs',
        data: data.filter(d => d.origin_coords && d.dest_coords),
        getSourcePosition: d => d.origin_coords,
        getTargetPosition: d => d.dest_coords,
        getSourceColor: [96, 165, 250, 40],
        getTargetColor: [167, 139, 250, 40],
        getWidth: 1,
      }));
    }

    // 3. Flight History Path
    if (selectedFlightHistory?.length > 1) {
      result.push(new PathLayer({
        id: 'flight-path',
        data: [{
          path: selectedFlightHistory.map(d => [d.lon, d.lat]),
          color: [244, 114, 182]
        }],
        getPath: d => d.path,
        getColor: d => d.color,
        getWidth: 3,
        widthMinPixels: 2,
        capRounded: true,
        jointRounded: true
      }));
    }

    // 4. Aircraft Layer (Scatterplot)
    if (showAircraft && data?.length > 0) {
      result.push(new ScatterplotLayer({
        id: 'aircraft-layer',
        data,
        pickable: true,
        getPosition: d => [d.lon, d.lat],
        getFillColor: d => {
          if (selectedFlight === d.icao24) return [244, 114, 182, 255]; // Pink for selected
          const a = d.alt || 0;
          if (a < 10000) return [60, 130, 255];
          if (a < 20000) return [60, 220, 240];
          if (a < 30000) return [100, 255, 130];
          if (a < 40000) return [255, 200, 60];
          return [255, 80, 80];
        },
        getRadius: d => (selectedFlight === d.icao24 ? 10 : 5),
        radiusMinPixels: 3,
        updateTriggers: {
          getFillColor: [selectedFlight],
          getRadius: [selectedFlight]
        }
      }));
    }

    return result;
  }, [data, heatmapData, showHeatmap, showAircraft, showCorridors, selectedFlight, selectedFlightHistory]);

  return (
    <div className="map-container">
      <DeckGL
        views={isGlobe ? new GlobeView() : new MapView({ repeat: true })}
        initialViewState={{
          longitude: 20,
          latitude: 25,
          zoom: isGlobe ? 1 : 2,
          pitch: 0,
          bearing: 0
        }}
        controller={true}
        layers={layers}
        onClick={(info) => onSelectFlight(info.object?.icao24 || null)}
        getTooltip={({ object }) => object && `✈ ${object.callsign}\nAlt: ${object.alt}ft\nFrom: ${object.origin || 'N/A'}\nTo: ${object.dest || 'N/A'}`}
      >
        {!isGlobe && <MapGL mapStyle={MAP_STYLE} reuseMaps />}
      </DeckGL>
      <Legend />
    </div>
  );
};

export default MapComponent;
