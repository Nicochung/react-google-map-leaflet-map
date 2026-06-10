import { useEffect, useRef } from "react";
import L from "leaflet";

type Poi = { key: string; location: { lat: number; lng: number } };

const defaultIcon = L.divIcon({
  html: '<div style="background:tomato;width:24px;height:24px;border-radius:50%;border:2px solid black;"></div>',
  className: "",
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const PoiMarkers = (props: { pois: Poi[]; map: L.Map }) => {
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const circleRef = useRef<L.Circle | null>(null);

  useEffect(() => {
    const markers = markersRef.current;

    props.pois.forEach((poi, idx) => {
      if (markers.has(poi.key)) return;

      let marker: L.Marker;
      if (idx % 2 === 0) {
        marker = L.marker(poi.location).addTo(props.map);
        marker.bindPopup(
          '<div>This is an example for a marker with a popup.</div>',
          { maxWidth: 200 }
        );
      } else {
        marker = L.marker(poi.location, { icon: defaultIcon }).addTo(props.map);
        marker.on("click", () => {
          props.map.panTo(poi.location);
          if (circleRef.current) {
            circleRef.current.setLatLng(poi.location);
          } else {
            circleRef.current = L.circle(poi.location, {
              radius: 800,
              color: "#0c4cb3",
              fillColor: "#3b82f6",
              fillOpacity: 0.3,
              weight: 3,
            }).addTo(props.map);
          }
        });
      }
      markers.set(poi.key, marker);
    });

    const currentKeys = new Set(props.pois.map((p) => p.key));
    markers.forEach((marker, key) => {
      if (!currentKeys.has(key)) {
        marker.remove();
        markers.delete(key);
      }
    });
  }, [props.pois, props.map]);

  return null;
};

export type { Poi };
export { PoiMarkers };