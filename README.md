# ✈️ Flight Tracker Web App

A modern, real-time flight tracking application built with **React**, **Vite**, and **Tailwind CSS**. Track flights over any city or your current location using live data from the OpenSky Network.

![Flight Tracker UI](https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop)

## ✨ Features

-   **Real-time Tracking**: View live aircraft positions on an interactive map.
-   **City Search**: Instantly fly to any city (e.g., "London", "Tokyo", "New York").
-   **Geolocation**: Use the "Target" button to find flights directly above you.
-   **Smart Zoom**: Automatically adjusts map view based on location type.
-   **Flight Details**: Click any plane to see:
    -   Callsign & Country
    -   Altitude & Velocity
    -   **Route Link**: Direct link to FlightAware for full origin/destination details.
-   **Responsive Design**: Works seamlessly on desktop and mobile.

## 🛠️ Tech Stack

-   **Frontend**: React 19, Vite
-   **Styling**: Tailwind CSS v4
-   **Map**: Leaflet, React-Leaflet
-   **Data**: OpenSky Network API (Flights), Nominatim (Geocoding)
-   **HTTP**: Axios

## 🚀 Getting Started

### Prerequisites
-   Node.js (v18 or higher)
-   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/akkv04/flight-tracker.git
    cd flight-tracker
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔮 Future Additions (Roadmap)

Here are some planned features to enhance the application:

-   [ ] **Flight Path Visualization**: Draw the past trail of the aircraft on the map.
-   [ ] **Weather Layers**: Overlay cloud cover and precipitation radar.
-   [ ] **3D Mode**: Use Cesium or Mapbox for a 3D globe view.
-   [ ] **Airport Boards**: Show live Arrival/Departure tables for nearby airports.
-   [ ] **Aircraft Photos**: Fetch real photos of the specific aircraft from Spotter APIs.
-   [ ] **Filters**: Filter flights by airline, altitude, or speed.
-   [ ] **Alerts**: Push notifications when a specific flight passes overhead.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
