import React from 'react';

const FlightDetails = ({ flight, onClose }) => {
    if (!flight) return null;

    return (
        <div className="absolute bottom-8 right-8 z-[1000] w-80 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex justify-between items-center">
                <h2 className="text-white font-bold text-xl tracking-wide">{flight.callsign || 'N/A'}</h2>
                <button
                    onClick={onClose}
                    className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-1 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm font-medium">Origin Country</span>
                    <span className="text-gray-800 font-semibold">{flight.origin_country}</span>
                </div>

                <div className="h-px bg-gray-200"></div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <span className="text-gray-500 text-sm font-medium block mb-1">Altitude</span>
                        <span className="text-gray-800 font-bold text-lg">
                            {flight.altitude ? Math.round(flight.altitude).toLocaleString() : '---'} <span className="text-xs text-gray-500 font-normal">m</span>
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-500 text-sm font-medium block mb-1">Velocity</span>
                        <span className="text-gray-800 font-bold text-lg">
                            {flight.velocity ? Math.round(flight.velocity * 3.6).toLocaleString() : '---'} <span className="text-xs text-gray-500 font-normal">km/h</span>
                        </span>
                    </div>
                </div>

                <div className="h-px bg-gray-200"></div>

                <div>
                    <div>
                        <span className="text-gray-500 text-sm font-medium block mb-1">Coordinates</span>
                        <div className="text-gray-600 text-xs font-mono">
                            {flight.latitude.toFixed(4)}, {flight.longitude.toFixed(4)}
                        </div>
                    </div>

                    {flight.callsign && (
                        <a
                            href={`https://flightaware.com/live/flight/${flight.callsign.trim()}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors mt-4"
                        >
                            View Route & Destination ↗
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FlightDetails;
