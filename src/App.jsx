import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import FlightMap from './components/FlightMap';
import FlightDetails from './components/FlightDetails';
import { getCoordinates, getFlights, reverseGeocode } from './services/api';

function App() {
  const [location, setLocation] = useState(null); // { lat, lon, name, bounds }
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSelectedFlight(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          // Calculate a ~20km bounding box (approx +/- 0.2 degrees)
          // This ensures we get flights in the immediate vicinity regardless of what Nominatim says
          const delta = 0.2;
          const customBounds = [
            latitude - delta,
            latitude + delta,
            longitude - delta,
            longitude + delta
          ];

          // Attempt to get the city name for display, but use our custom bounds for data
          let displayName = "My Location";
          try {
            const locData = await reverseGeocode(latitude, longitude);
            if (locData && locData.name) {
              displayName = locData.name;
            }
          } catch (e) {
            // Ignore reverse geocode error, just use coords
          }

          const userLocation = {
            lat: latitude,
            lon: longitude,
            name: displayName,
            bounds: customBounds,
            type: 'user' // Tag as user location to show pin and zoom
          };

          setLocation(userLocation);
          fetchFlightsForLocation(userLocation);
        } catch (err) {
          setError("Failed to get location details.");
        } finally {
          setIsLoading(false);
        }
      },
      (err) => {
        console.error(err);
        let msg = "Unable to retrieve your location.";
        if (err.code === 1) msg = "Location access blocked. Click the 🔒 lock icon in your address bar, select 'Permissions' or 'Site Settings', and allow Location access.";
        if (err.code === 2) msg = "Location unavailable. Please try again.";
        if (err.code === 3) msg = "Location request timed out.";
        setError(msg);
        setIsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSearch = async (city) => {
    setIsLoading(true);
    setError(null);
    setSelectedFlight(null);
    try {
      const locData = await getCoordinates(city);
      if (locData) {
        setLocation(locData);
        // Fetch flights immediately for the new location
        fetchFlightsForLocation(locData);
      } else {
        setError(`Could not find location: ${city}`);
      }
    } catch (err) {
      setError('Error searching for location. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFlightsForLocation = useCallback(async (loc) => {
    if (!loc) return;
    try {
      // Expand bounds slightly to get more flights around the area
      // Nominatim bounds are tight around the city
      const bounds = loc.bounds;
      const flightList = await getFlights(bounds);
      setFlights(flightList);
    } catch (err) {
      console.error("Failed to fetch flights", err);
      // Don't show error to user on polling failure, just log it
    }
  }, []);

  // Poll for flights every 10 seconds
  useEffect(() => {
    if (!location) return;

    const interval = setInterval(() => {
      fetchFlightsForLocation(location);
    }, 10000);

    return () => clearInterval(interval);
  }, [location, fetchFlightsForLocation]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-100 relative">
      <SearchBar onSearch={handleSearch} onLocate={handleUseMyLocation} isLoading={isLoading} />

      {error && (
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 z-[1000] bg-red-500/90 backdrop-blur text-white px-6 py-3 rounded-full shadow-lg animate-in fade-in slide-in-from-top-5">
          {error}
        </div>
      )}

      <FlightMap
        center={location}
        flights={flights}
        onFlightClick={setSelectedFlight}
      />

      <FlightDetails
        flight={selectedFlight}
        onClose={() => setSelectedFlight(null)}
      />

      {/* Overlay for initial state */}
      {!location && !isLoading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-none">
          <div className="text-center text-white p-8">
            <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Flight Tracker</h1>
            <p className="text-xl opacity-90 drop-shadow-md">Enter a city name above to see live air traffic.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
