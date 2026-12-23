import { type Marker, MarkerClusterer } from "@googlemaps/markerclusterer";
import { AdvancedMarker, Circle, Pin, useMap, type AdvancedMarkerProps } from "@vis.gl/react-google-maps";
import { useState, useRef, useCallback, useEffect } from "react";
import { MarkerWithInfoWindow } from "./MarkerWithInfoWindow";

type LatLng =
  | google.maps.LatLng
  | google.maps.LatLngLiteral
  | google.maps.LatLngAltitude
  | google.maps.LatLngAltitudeLiteral;

type Poi = { key: string; location: LatLng };

const PoiMarkers = (props: { pois: Poi[] }) => {
  const map = useMap();
  const [markers, setMarkers] = useState<{ [key: string]: Marker }>({});
  const clusterer = useRef<MarkerClusterer | null>(null);
  const [circleCenter, setCircleCenter] = useState<LatLng>();
  const handleClick = useCallback(
    (ev: google.maps.marker.AdvancedMarkerClickEvent) => {
      if (!map) return;
      const latLng = (ev.target as AdvancedMarkerProps)?.position;
      if (!latLng) return;
      map.panTo(latLng);
      setCircleCenter(latLng);
    },
    [map],
  );
  // Initialize MarkerClusterer, if the map has changed
  useEffect(() => {
    if (!map) return;
    if (!clusterer.current) {
      clusterer.current = new MarkerClusterer({ map });
    }
  }, [map]);

  // Update markers, if the markers array has changed
  useEffect(() => {
    clusterer.current?.clearMarkers();
    clusterer.current?.addMarkers(Object.values(markers));
  }, [markers]);

  const setMarkerRef = (marker: Marker | null, key: string) => {
    if (marker && markers[key]) return;
    if (!marker && !markers[key]) return;

    setMarkers((prev) => {
      if (marker) {
        return { ...prev, [key]: marker };
      } else {
        const newMarkers = { ...prev };
        delete newMarkers[key];
        return newMarkers;
      }
    });
  };

  return (
    <>
      <Circle
        radius={800}
        center={circleCenter}
        strokeColor={"#0c4cb3"}
        strokeOpacity={1}
        strokeWeight={3}
        fillColor={"#3b82f6"}
        fillOpacity={0.3}
      />
      {props.pois.map((poi: Poi, idx) =>
        idx % 2 ? (
          <AdvancedMarker
            key={poi.key}
            position={poi.location}
            ref={(marker) => setMarkerRef(marker, poi.key)}
            clickable={true}
            onClick={handleClick}
          >
            <Pin background={"tomato"} glyphColor={"#000"} borderColor={"#000"} />
          </AdvancedMarker>
        ) : (
          <MarkerWithInfoWindow key={poi.key} position={poi.location} />
        ),
      )}
    </>
  );
};

export type { Poi, LatLng };
export { PoiMarkers };
