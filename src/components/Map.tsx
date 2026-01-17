'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Next.js
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
    center?: number[];
    zoom?: number;
    markers?: {
        lat: number;
        lng: number;
        title: string;
        type?: string;
    }[];
    className?: string; // Add className prop for flexibility
}

// Dynamically import Map to prevent SSR issues if needed, but 'use client' handles most
export default function Map({ center = [10.8505, 76.2711], zoom = 7, markers = [], className }: MapProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className={`w-full h-[400px] bg-slate-100 rounded-xl flex items-center justify-center animate-pulse ${className}`}>
                <span className="text-slate-400">Loading Map...</span>
            </div>
        );
    }

    return (
        <div className={`w-full h-[400px] rounded-xl shadow-lg overflow-hidden border border-slate-200 relative z-0 ${className}`}>
            <MapContainer
                center={[center[0], center[1]]}
                zoom={zoom}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {markers.map((marker, idx) => (
                    <Marker key={idx} position={[marker.lat, marker.lng]}>
                        <Popup>
                            <div className="font-sans text-sm">
                                <strong className="block mb-1 text-slate-800">{marker.title}</strong>
                                {marker.type && <span className="text-slate-500 text-xs">{marker.type}</span>}
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
