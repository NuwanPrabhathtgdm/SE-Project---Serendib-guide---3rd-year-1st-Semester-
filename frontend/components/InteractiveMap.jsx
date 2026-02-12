import { useEffect, useRef } from "react";

export default function InteractiveMap() {
  const mapRef = useRef(null);

  useEffect(() => {
    if (mapRef.current) {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 7.8731, lng: 80.7718 }, // Centered on Sri Lanka
        zoom: 8,
      });

      new window.google.maps.Marker({
        position: { lat: 6.9271, lng: 79.8612 }, // Example marker for Colombo
        map,
        title: "Colombo",
      });
    }
  }, []);

  return (
    <div className="w-full h-96 rounded-lg shadow-md">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
}