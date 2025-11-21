# Flight Tracker Web App - Implementation Plan

## Goal Description
Create a responsive and visually appealing web application that tracks flights over a specific location. Users will input a city name, and the app will display live flight data on an interactive map.

## User Review Required
> [!NOTE]
> **Data Limitations**: The OpenSky Network free API provides real-time flight positions (Lat/Long, Altitude, Velocity, Callsign). However, detailed "Start" and "End" airport information is often not directly available in the live feed without correlating with a separate static database. I will display the **Callsign**, **Origin Country**, **Velocity**, and **Altitude**. I will attempt to infer route info if available, but please be aware it might be limited.

> [!NOTE]
> **Geocoding**: I will use **OpenStreetMap's Nominatim API** to convert City Names to coordinates. This is a free service and requires no API key, but has a usage policy (1 request/sec), which is sufficient for this use case.

## Proposed Changes

### Tech Stack
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS (for a premium, smooth UI)
- **Map**: React-Leaflet (OpenStreetMap tiles)
- **State Management**: React Context or Local State
- **HTTP Client**: Axios

### Components

#### [NEW] [App.jsx](file:///Users/akhil/Projects/flight-tracker/src/App.jsx)
- Main layout container.
- Holds the state for `selectedLocation` and `flightData`.
- Manages the flow: Input -> Geocode -> Fetch Flights -> Display.

#### [NEW] [components/SearchBar.jsx](file:///Users/akhil/Projects/flight-tracker/src/components/SearchBar.jsx)
- A stylish input field for the City Name.
- "Track Flights" button with hover effects.

#### [NEW] [components/FlightMap.jsx](file:///Users/akhil/Projects/flight-tracker/src/components/FlightMap.jsx)
- Renders the Leaflet Map.
- Updates view based on `selectedLocation`.
- Renders `FlightMarker` components for each aircraft.

#### [NEW] [components/FlightDetails.jsx](file:///Users/akhil/Projects/flight-tracker/src/components/FlightDetails.jsx)
- A sidebar or floating card that shows details of the selected flight.
- Displays: Callsign, Country, Altitude, Velocity.

#### [NEW] [services/api.js](file:///Users/akhil/Projects/flight-tracker/src/services/api.js)
- `getCoordinates(city)`: Calls Nominatim API.
- `getFlights(boundingBox)`: Calls OpenSky API.

## Verification Plan

### Automated Tests
- I will verify the API responses using `curl` or a simple script to ensure we are getting data before hooking it up to the UI.

### Manual Verification
- **Search Flow**: Enter "London" -> Verify map moves to London.
- **Data Flow**: Verify flight icons appear over London.
- **Interaction**: Click a flight -> Verify details panel opens with correct info.
- **Responsiveness**: Check UI on different screen sizes (simulated).
