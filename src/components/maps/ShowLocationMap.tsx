"use client";

import React, { useMemo } from "react";
import dynamic from "next/dynamic";
import { ExternalLink, MapPin } from "lucide-react"; // Install lucide-react for icons
import "leaflet/dist/leaflet.css";

// 1. Solve SSR issues by dynamically importing Map components
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });

interface ShowLocationMapProps {
  latitude: number;
  longitude: number;
  address?: string;
  title?: string;
}

export default function ShowLocationMap({
  latitude,
  longitude,
  address,
  title = "Service Location",
}: ShowLocationMapProps) {
  
  // 2. Custom Icon logic moved inside component to ensure Leaflet is loaded
  const customIcon = useMemo(() => {
    if (typeof window === "undefined") return null;
    const L = require("leaflet");
    return new L.Icon({
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
    });
  }, []);

  // Corrected Google Maps URL
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <div className="group w-full max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      {/* Header Info */}
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100">
        <div className="flex items-start gap-3">
          <div className="mt-1 p-2 bg-blue-50 text-blue-600 rounded-lg">
            <MapPin size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 leading-tight">{title}</h3>
            <p className="text-sm text-gray-500 truncate max-w-[250px] md:max-w-md">
              {address || "Coordinates available below"}
            </p>
          </div>
        </div>
        
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-xs font-semibold rounded-xl hover:bg-gray-800 transition-colors active:scale-95"
        >
          Directions <ExternalLink size={14} />
        </a>
      </div>

      {/* Map Section */}
      <div className="relative h-[350px] w-full bg-gray-100">
        {typeof window !== "undefined" && customIcon && (
          <MapContainer
            center={[latitude, longitude]}
            zoom={15}
            scrollWheelZoom={false}
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[latitude, longitude]} icon={customIcon}>
              <Popup className="custom-popup">
                <div className="p-1">
                  <span className="font-bold block">{title}</span>
                  <span className="text-xs text-gray-500">{latitude.toFixed(4)}, {longitude.toFixed(4)}</span>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        )}
        
        {/* Visual Overlay for Coordinates (Responsive) */}
        <div className="absolute bottom-4 left-4 z-[400] bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-white shadow-sm hidden sm:block">
          <code className="text-[10px] text-gray-600 font-mono">
            {latitude.toFixed(6)}° N, {longitude.toFixed(6)}° E
          </code>
        </div>
      </div>
    </div>
  );
}
