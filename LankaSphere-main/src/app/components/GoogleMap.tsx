'use client';

import React, { useCallback, useState } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { SRI_LANKA_CENTER, SRI_LANKA_ZOOM } from '@/lib/constants';

interface GoogleMapComponentProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: { lat: number; lng: number; title?: string }[];
  draggable?: boolean;
  onMarkerDragEnd?: (lat: number, lng: number) => void;
  onClick?: (lat: number, lng: number) => void;
  height?: string;
}

const containerStyle = {
  width: '100%',
  borderRadius: '0.5rem',
};

const GoogleMapComponent: React.FC<GoogleMapComponentProps> = ({
  center = SRI_LANKA_CENTER,
  zoom = SRI_LANKA_ZOOM,
  markers = [],
  draggable = false,
  onMarkerDragEnd,
  onClick,
  height = '400px',
}) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const handleClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (onClick && e.latLng) {
        onClick(e.latLng.lat(), e.latLng.lng());
      }
    },
    [onClick],
  );

  if (!isLoaded) {
    return (
      <div
        className="flex items-center justify-center bg-gray-100 rounded-lg"
        style={{ height }}
      >
        <p className="text-gray-400">Loading map...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={{ ...containerStyle, height }}
      center={center}
      zoom={zoom}
      onLoad={onLoad}
      onUnmount={onUnmount}
      onClick={handleClick}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true,
        zoomControl: true,
      }}
    >
      {markers.map((marker, index) => (
        <Marker
          key={index}
          position={{ lat: marker.lat, lng: marker.lng }}
          title={marker.title}
          draggable={draggable}
          onDragEnd={(e) => {
            if (onMarkerDragEnd && e.latLng) {
              onMarkerDragEnd(e.latLng.lat(), e.latLng.lng());
            }
          }}
        />
      ))}
    </GoogleMap>
  );
};

export default GoogleMapComponent;
