import axios from 'axios';

const OPENSKY_BASE_URL = 'https://opensky-network.org/api';
const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

// OpenSky free users have limits, but for a demo it should be fine.
// We are not using authentication here to keep it simple for the user, 
// but in production, credentials should be used.

export const getCoordinates = async (city) => {
    try {
        const response = await axios.get(`${NOMINATIM_BASE_URL}/search`, {
            params: {
                q: city,
                format: 'json',
                limit: 1,
            },
        });
        if (response.data && response.data.length > 0) {
            const { lat, lon, display_name, boundingbox } = response.data[0];
            return {
                lat: parseFloat(lat),
                lon: parseFloat(lon),
                name: display_name,
                // Nominatim returns boundingbox as [minLat, maxLat, minLon, maxLon] strings
                bounds: [
                    parseFloat(boundingbox[0]),
                    parseFloat(boundingbox[1]),
                    parseFloat(boundingbox[2]),
                    parseFloat(boundingbox[3])
                ]
            };
        }
        return null;
    } catch (error) {
        console.error("Error fetching coordinates:", error);
        throw error;
    }
};

export const reverseGeocode = async (lat, lon) => {
    try {
        const response = await axios.get(`${NOMINATIM_BASE_URL}/reverse`, {
            params: {
                lat,
                lon,
                format: 'json',
            },
        });
        if (response.data) {
            const { display_name, boundingbox } = response.data;
            return {
                lat: parseFloat(lat),
                lon: parseFloat(lon),
                name: display_name,
                bounds: [
                    parseFloat(boundingbox[0]),
                    parseFloat(boundingbox[1]),
                    parseFloat(boundingbox[2]),
                    parseFloat(boundingbox[3])
                ]
            };
        }
        return null;
    } catch (error) {
        console.error("Error reverse geocoding:", error);
        throw error;
    }
};

export const getFlights = async (bounds) => {
    // bounds: [minLat, maxLat, minLon, maxLon]
    // OpenSky expects: lamin, lomin, lamax, lomax
    // We need to map correctly.
    // Nominatim bounds are [minLat, maxLat, minLon, maxLon]

    const [minLat, maxLat, minLon, maxLon] = bounds;

    try {
        const response = await axios.get(`${OPENSKY_BASE_URL}/states/all`, {
            params: {
                lamin: minLat,
                lomin: minLon,
                lamax: maxLat,
                lomax: maxLon,
            },
        });

        // OpenSky returns { time: ..., states: [[...], [...]] }
        // State vector: 
        // 0: icao24
        // 1: callsign
        // 2: origin_country
        // 5: longitude
        // 6: latitude
        // 7: baro_altitude
        // 9: velocity
        // 10: true_track

        if (response.data && response.data.states) {
            return response.data.states.map(state => ({
                icao24: state[0],
                callsign: state[1]?.trim(),
                origin_country: state[2],
                longitude: state[5],
                latitude: state[6],
                altitude: state[7],
                velocity: state[9],
                true_track: state[10]
            }));
        }
        return [];
    } catch (error) {
        console.error("Error fetching flights:", error);
        // OpenSky might return 429 if rate limited.
        throw error;
    }
};
