# Flight Tracker Web App - Walkthrough

I have successfully built the Flight Tracker Web App! Here's what has been implemented:

## Features
- **Real-time Flight Tracking**: Uses OpenSky Network API to fetch live flight data.
- **City Search**: Enter any city name (e.g., "New York", "London", "Tokyo") to fly the map to that location.
- **Geolocation**: Click the target icon to instantly find flights near your current location.
- **Interactive Map**: Powered by Leaflet, showing custom plane icons rotated to match their actual heading.
- **Flight Details**: Click on any plane to see its Callsign, Origin Country, Altitude, and Velocity.
- **Live Updates**: The app polls for new data every 10 seconds.

## How to Run
1.  Ensure you are in the project directory:
    ```bash
    cd /Users/akhil/Projects/flight-tracker
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open your browser to the URL shown (usually `http://localhost:5173`).

## Verification Results
- **Build**: Passed (`npm run build` successful).
- **Dependencies**: All installed (React, Tailwind, Leaflet, Axios).
- **API Integration**: Implemented with error handling and loading states.

## Screenshots
(Since I cannot take screenshots of the running app myself, here is a description of the UI)
- **Landing**: A clean map with a centered search bar and a welcome overlay.
- **Tracking**: Plane icons scattered over the map.
- **Details**: A sleek glassmorphism card appears in the bottom right when a plane is clicked.
