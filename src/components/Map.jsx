import React from 'react';
import DeckGL from '@deck.gl/react';
import { MapView } from '@deck.gl/core';
import { IconLayer } from '@deck.gl/layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { Map as MapGL } from 'react-map-gl';

// Use a public Mapbox style or a free alternative
const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const INITIAL_VIEW_STATE = {
  longitude: 0,
  latitude: 20,
  zoom: 2,
  pitch: 0,
  bearing: 0
};

const Map = ({ data, heatmapData, showHeatmap, showAircraft }) => {
  const layers = [
    showHeatmap && new HeatmapLayer({
      id: 'heatmap-layer',
      data: heatmapData,
      getPosition: d => [d.lon, d.lat],
      getWeight: d => 1,
      radiusPixels: 40,
      intensity: 1,
      threshold: 0.05,
      colorRange: [
        [0, 255, 255, 0],
        [0, 255, 255, 25],
        [0, 255, 255, 50],
        [0, 255, 255, 100],
        [0, 255, 255, 150],
        [0, 255, 255, 200]
      ]
    }),
    showAircraft && new IconLayer({
      id: 'aircraft-layer',
      data,
      pickable: true,
      iconAtlas: 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/icon-atlas.png',
      iconMapping: {
        marker: { x: 0, y: 0, width: 128, height: 128, mask: true }
      },
      getIcon: d => 'marker',
      getPosition: d => [d.lon, d.lat],
      getSize: d => 20,
      getColor: d => [96, 165, 250],
      getAngle: d => 0, // In real data, this would be the heading
    })
  ].filter(Boolean);

  return (
    <DeckGL
      initialViewState={INITIAL_VIEW_STATE}
      controller={true}
      layers={layers}
      getTooltip={({ object }) => object && `Callsign: ${object.callsign}\nType: ${object.type}\nAlt: ${object.alt}ft\nVel: ${object.vel}kts`}
    >
      <MapGL mapStyle={MAP_STYLE} reuseMaps />
    </DeckGL>
  );
};

export default Map;
