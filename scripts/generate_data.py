import json
import random
import math
import time

def generate_flights(n=1000):
    hubs = [
        {"name": "JFK", "lat": 40.6413, "lon": -73.7781},
        {"name": "LHR", "lat": 51.4700, "lon": -0.4543},
        {"name": "SIN", "lat": 1.3644, "lon": 103.9915},
        {"name": "DXB", "lat": 25.2532, "lon": 55.3657},
        {"name": "HND", "lat": 35.5494, "lon": 139.7798},
        {"name": "FRA", "lat": 50.0379, "lon": 8.5622},
        {"name": "LAX", "lat": 33.9416, "lon": -118.4085},
        {"name": "SYD", "lat": -33.9399, "lon": 151.1753},
    ]

    flights = []
    start_time = int(time.time())

    for i in range(n):
        # Pick a hub or a random point
        if random.random() < 0.6:
            hub = random.choice(hubs)
            lat = hub["lat"] + random.uniform(-5, 5)
            lon = hub["lon"] + random.uniform(-5, 5)
        else:
            lat = random.uniform(-60, 70)
            lon = random.uniform(-180, 180)

        # Generate movement over 24 hours (24 samples)
        icao24 = f"{random.getrandbits(24):06x}"
        callsign = f"{random.choice(['AA', 'BA', 'SQ', 'EK', 'JL', 'LH', 'UA', 'QF'])}{random.randint(100, 999)}"
        
        # Base state
        alt = random.uniform(30000, 42000)
        vel = random.uniform(400, 550)
        
        for t_offset in range(0, 86400, 3600): # Every hour for 24 hours
            # Slight movement
            t_lat = lat + (random.uniform(-0.5, 0.5) * (t_offset / 3600))
            t_lon = lon + (random.uniform(-0.5, 0.5) * (t_offset / 3600))
            
            flights.append({
                "icao24": icao24,
                "callsign": callsign.strip(),
                "lat": round(t_lat, 4),
                "lon": round(t_lon, 4),
                "alt": round(alt + random.uniform(-500, 500)),
                "vel": round(vel + random.uniform(-10, 10)),
                "time": start_time + t_offset,
                "type": random.choice(["Boeing 737", "Airbus A320", "Boeing 777", "Airbus A380"])
            })

    return flights

if __name__ == "__main__":
    import os
    data = generate_flights(500) # 500 aircraft * 24 samples = 12000 points
    os.makedirs("public/data", exist_ok=True)
    with open("public/data/flights_sample.json", "w") as f:
        json.dump(data, f, indent=2)
    print(f"Generated {len(data)} flight points.")
