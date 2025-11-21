import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icon in Leaflet with Webpack/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Plane Icon
const createPlaneIcon = (rotation) => {
    return L.divIcon({
        className: 'plane-icon',
        html: `<div style="transform: rotate(${rotation}deg); width: 30px; height: 30px; display: flex; justify-content: center; align-items: center;">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-8 h-8 text-blue-600 drop-shadow-lg">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
    });
};

const MapUpdater = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            // Zoom in closer (12) for user location, standard (10) for cities
            const zoomLevel = center.type === 'user' ? 12 : 10;
            map.flyTo([center.lat, center.lon], zoomLevel, {
                duration: 2
            });
        }
    }, [center, map]);
    return null;
};

const FlightMap = ({ center, flights, onFlightClick }) => {
    // Default center (London) if none provided
    const defaultCenter = [51.505, -0.09];
    const mapCenter = center ? [center.lat, center.lon] : defaultCenter;

    return (
        <div className="h-full w-full relative z-0">
            <MapContainer
                center={mapCenter}
                zoom={10}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                <MapUpdater center={center} />

                {/* User Location Marker */}
                {center && center.type === 'user' && (
                    <Marker position={[center.lat, center.lon]}>
                        <Popup>You are here</Popup>
                    </Marker>
                )}

                {flights.map((flight) => (
                    <Marker
                        key={flight.icao24}
                        position={[flight.latitude, flight.longitude]}
                        icon={createPlaneIcon(flight.true_track)}
                        eventHandlers={{
                            click: () => onFlightClick(flight),
                        }}
                    >
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default FlightMap;
