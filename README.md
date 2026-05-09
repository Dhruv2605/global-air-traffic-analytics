# Interactive Visual Analytics of Global Air Traffic Patterns

**ELL880A — Final Project**  
**Dhruv Bhogaonkar (2024EET2366) | Indian Institute of Technology Delhi**

---

## Project Overview

This project is a fully interactive, web-based visual analytics dashboard for exploring global air traffic patterns. It utilises real-time ADS-B telemetry from the **OpenSky Network** to visualise aircraft movements, traffic density, air corridors, and fleet composition across a simulated 24-hour period — all rendered in real-time using GPU-accelerated WebGL.

## Key Features

| Feature | Description |
|---------|-------------|
| **3D Globe & 2D Map** | Toggle between a flat Mercator map and a 3D globe view using Deck.gl's `GlobeView` |
| **Heatmap Density** | GPU-computed Gaussian-blur heatmap showing real-time traffic congestion |
| **Air Corridors (Arcs)** | Parabolic arc visualisation of major flight routes between 10 global hubs |
| **Temporal Animation** | Scrub through 24 hours of traffic with Play/Pause and adjustable speed (0.5×–4×) |
| **Flight Path Tracking** | Select any aircraft to render its full 24-hour extrapolated trajectory |
| **Cross-Filtering** | Interactive region map filters all views (map + charts) by continent |
| **D3.js Analytics Panel** | Temporal area chart, fleet donut chart, altitude histogram, regional bar chart |
| **Live Flight Table** | Searchable, sortable feed of all visible flights |
| **Flight Inspector** | Detailed card showing callsign, aircraft type, route, altitude, and speed |

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React.js 18 |
| **Bundler** | Vite 5 |
| **Geospatial Rendering** | Deck.gl 9 (WebGL2) — HeatmapLayer, ScatterplotLayer, ArcLayer, PathLayer |
| **Basemap** | React-Map-GL + CARTO Dark Matter |
| **Statistical Charts** | D3.js 7 (SVG) |
| **Icons** | Lucide-React |
| **Styling** | Custom Glassmorphism CSS (backdrop-filter, semi-transparent layers) |
| **Data Source** | OpenSky Network REST API (ADS-B) |

## Project Architecture

```
├── index.html                  # Entry point with SEO meta tags
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies & scripts
├── scripts/
│   └── generate_data.py        # Fetches OpenSky API → builds temporal JSON
├── public/
│   └── data/
│       └── flights_sample.json # Pre-generated 24-hr flight dataset
├── src/
│   ├── main.jsx                # React root
│   ├── App.jsx                 # Central state manager & layout
│   ├── index.css               # Glassmorphism design system
│   └── components/
│       ├── Map.jsx             # Deck.gl geospatial rendering engine
│       ├── Controls.jsx        # Filter sidebar (search, altitude, toggles, speed)
│       ├── AnalyticsPanel.jsx  # Dashboard container for all charts
│       ├── Legend.jsx          # Altitude & heatmap legend overlay
│       ├── FlightTable.jsx     # Sortable, searchable live flight feed
│       └── charts/
│           ├── TemporalChart.jsx      # D3 area chart (24-hr flight count)
│           ├── AircraftTypeChart.jsx   # D3 donut chart (fleet distribution)
│           ├── AltitudeChart.jsx       # D3 histogram (altitude bands)
│           ├── RegionChart.jsx         # D3 horizontal bar chart (flights per region)
│           └── RegionMap.jsx           # Interactive SVG map (cross-filter)
├── presentation.tex            # 20-slide Beamer presentation (LaTeX)
└── images/                     # Screenshots for presentation
```

## Algorithms

### 1. Trajectory Extrapolation
Simulates a full 24-hour traffic cycle from a single snapshot by projecting each aircraft's position forward and backward using its heading (θ) and velocity (v):

```
Lat_t = Lat_0 + cos(θ) × v_deg × Δt
Lon_t = Lon_0 + sin(θ) × v_deg × Δt
```

Generates **19,200 temporal data points** across 24 hourly intervals.

### 2. Nearest-Neighbour Hub Assignment
Since OpenSky state vectors lack origin/destination, we assign routes algorithmically:
- Compute Haversine distance to the **Top 10 Global Hubs** (JFK, LHR, DXB, SIN, HND, CDG, PEK, LAX, DEL, GRU)
- Assign nearest hub as origin, pseudo-random hub as destination
- These edges feed the Deck.gl `ArcLayer` for corridor visualisation

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. (Optional) Regenerate flight data from OpenSky API
python scripts/generate_data.py

# 4. Build for production
npm run build

# 5. Deploy to GitHub Pages
npm run deploy
```

## Data Source

All flight data is sourced from the [OpenSky Network](https://opensky-network.org/) open REST API, which provides real-time ADS-B surveillance data. Each state vector includes:

| Field | Description |
|-------|-------------|
| `icao24` | Unique aircraft transponder ID |
| `callsign` | Flight identifier (e.g., UAL123) |
| `lat` / `lon` | Geographic coordinates |
| `alt` | Barometric altitude (feet) |
| `vel` | Ground speed (knots) |
| `heading` | Track angle (degrees) |

## Key Findings

1. **Congestion Hotspots** — Heatmap reveals massive density over the US East Coast and Western Europe, correlating with daylight business hours.
2. **North Atlantic Tracks** — Arc layer shows the US–Europe corridor as the thickest network edge globally.
3. **Dubai as a Fulcrum** — DXB serves as a critical structural connector between European and Asian airspace.
4. **Bimodal Temporal Distribution** — Flight volumes peak at ~08:00 and ~18:00 local time, with night lulls dominated by cargo.
5. **Fleet Dominance** — Narrow-body aircraft (A320/B737) dominate high-frequency short-haul operations.

---

**Course:** ELL880A — Visual Analytics  
**Institution:** Indian Institute of Technology Delhi  
**Date:** May 2026
