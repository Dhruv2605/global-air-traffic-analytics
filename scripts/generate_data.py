"""
Enhanced Flight Data Generator for Global Air Traffic Visual Analytics.
Assigns realistic origin/destination hubs to real OpenSky snapshots.
"""
import json
import os
import random
import math
import time
import urllib.request
import urllib.error

HUBS = [
    {"name": "JFK", "lat": 40.6413,  "lon": -73.7781},
    {"name": "LAX", "lat": 33.9416,  "lon": -118.4085},
    {"name": "LHR", "lat": 51.4700,  "lon": -0.4543},
    {"name": "CDG", "lat": 49.0097,  "lon": 2.5479},
    {"name": "DXB", "lat": 25.2532,  "lon": 55.3657},
    {"name": "SIN", "lat": 1.3644,   "lon": 103.9915},
    {"name": "DEL", "lat": 28.5562,  "lon": 77.1000},
    {"name": "SYD", "lat": -33.9399, "lon": 151.1753},
    {"name": "HND", "lat": 35.5494,  "lon": 139.7798},
    {"name": "GRU", "lat": -23.4356, "lon": -46.4731},
]

AIRCRAFT_TYPES = ["Boeing 737", "Boeing 777", "Boeing 787", "Airbus A320", "Airbus A350", "Airbus A380"]

def get_nearest_hub(lat, lon):
    min_dist = float('inf')
    nearest = HUBS[0]
    for hub in HUBS:
        dist = math.sqrt((lat - hub["lat"])**2 + (lon - hub["lon"])**2)
        if dist < min_dist:
            min_dist = dist
            nearest = hub
    return nearest

def try_fetch_opensky():
    url = "https://opensky-network.org/api/states/all"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
        states = raw.get("states", [])
        if not states: return None
        
        timestamp = raw.get("time", int(time.time()))
        flights = []
        for s in states[:1000]: # Limit for performance
            if s[8] or s[5] is None or s[6] is None: continue
            
            icao24 = s[0]
            lat, lon = s[6], s[5]
            
            # Assign corridors based on proximity
            origin = get_nearest_hub(lat, lon)
            dest = random.choice([h for h in HUBS if h["name"] != origin["name"]])
            
            flights.append({
                "icao24": icao24,
                "callsign": (s[1] or icao24).strip(),
                "lat": round(lat, 4),
                "lon": round(lon, 4),
                "alt": round(s[7] * 3.28084) if s[7] else 30000,
                "vel": round(s[9] * 1.94384) if s[9] else 450,
                "heading": round(s[10]) if s[10] else 0,
                "time": timestamp,
                "type": random.choice(AIRCRAFT_TYPES),
                "origin": origin["name"],
                "origin_coords": [origin["lon"], origin["lat"]],
                "dest": dest["name"],
                "dest_coords": [dest["lon"], dest["lat"]]
            })
        return flights, timestamp
    except: return None

def build_temporal_dataset(snapshot, timestamp, hours=24):
    base_time = (timestamp // 3600) * 3600 - (hours // 2) * 3600
    result = []
    for f in snapshot[:800]:
        heading_rad = math.radians(f.get("heading", 0))
        speed_deg = f["vel"] * 0.00001 # Approximation
        for h in range(hours):
            t = base_time + h * 3600
            offset = h - (hours // 2)
            
            # Simulate flight movement
            new_lat = f["lat"] + math.cos(heading_rad) * speed_deg * offset * 3600
            new_lon = f["lon"] + math.sin(heading_rad) * speed_deg * offset * 3600
            
            result.append({
                **f,
                "lat": round(max(-85, min(85, new_lat)), 4),
                "lon": round(((new_lon + 180) % 360) - 180, 4),
                "time": t,
                "alt": f["alt"] + random.randint(-500, 500)
            })
    return result

def main():
    os.makedirs("public/data", exist_ok=True)
    res = try_fetch_opensky()
    if res:
        snap, ts = res
        data = build_temporal_dataset(snap, ts)
        with open("public/data/flights_sample.json", "w") as f:
            json.dump(data, f)
        print(f"Generated {len(data)} points from real data.")
    else:
        print("Failed to fetch real data.")

if __name__ == "__main__":
    main()
