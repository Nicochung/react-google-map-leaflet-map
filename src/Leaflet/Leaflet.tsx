import { useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import { LeafletContextMenu } from "./ContextMenu";
import { type Poi } from "./PoiMarkers";
import { CustomCenterControl } from "./CustomCenterControl";

import { center, zoom, mockLocations } from "../mockData";

const Leaflet = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setMap] = useState<L.Map | null>(null);

  const [locations, setLocations] = useState<Poi[]>(mockLocations);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }} ref={containerRef}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        zoomControl={false}
        style={{ width: "100%", height: "100%" }}
        ref={setMap}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup chunkedLoading>
          {locations.map(({ key, location }) => (
            <>
              <Marker position={location} key={key}>
                <Popup>{key}</Popup>
              </Marker>
            </>
          ))}
        </MarkerClusterGroup>
        <LeafletContextMenu
          containerRef={containerRef}
          onAddMarker={(location) =>
            setLocations((prev) => [
              ...prev,
              {
                key: `KEY-${prev.length}`,
                location,
              },
            ])
          }
        />
        <CustomCenterControl />
      </MapContainer>
      {/*
      {map && (
        <>
          <PoiMarkers pois={locations} map={map} />
        </>
      )} */}
    </div>
  );
};

export { Leaflet };
