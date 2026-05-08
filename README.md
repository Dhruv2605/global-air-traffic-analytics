# Global Air Traffic Visual Analytics

An interactive visual analytics system for exploring global air traffic patterns, built with React, Deck.gl, and Vite.

## Features

- **Interactive Dashboard**: Explore global flight data in real-time or historical snapshots.
- **Geospatial Heatmap**: Visualize aircraft density and identify traffic hotspots.
- **Temporal Animation**: Playback traffic patterns over a 24-hour period.
- **Interactive Filtering**: Filter aircraft by altitude and type to refine your analysis.
- **Performance**: Powered by Deck.gl for smooth rendering of thousands of data points.

## Project Structure

- `src/`: React frontend source code.
- `public/data/`: Contains the generated flight dataset.
- `scripts/`: Python scripts for data generation.
- `pptx_content/`: Extracted content from the project presentation for reference.

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- Python (v3.x)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Generate sample data (optional, already included):
   ```bash
   python scripts/generate_data.py
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Tech Stack

- **Frontend**: React, Vite
- **Visualization**: Deck.gl, Mapbox (via react-map-gl)
- **Styling**: Vanilla CSS (Premium Dark Theme)
- **Icons**: Lucide-React
- **Data Processing**: Python
