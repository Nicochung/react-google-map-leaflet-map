import { useState } from "react";
import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import { LeafletContextMenu } from "./components/ContextMenu";
import { PoiMarkers, type Poi } from "./components/PoiMarkers";
import { CustomCenterControl } from "./components/CustomCenterControl";

const App = () => {
  const [map, setMap] = useState<L.Map | null>(null);

  const [locations, setLocations] = useState<Poi[]>([
    { key: "operaHouse", location: { lat: -33.8567844, lng: 151.213108 } },
    { key: "tarongaZoo", location: { lat: -33.8472767, lng: 151.2188164 } },
    { key: "manlyBeach", location: { lat: -33.8209738, lng: 151.2563253 } },
    { key: "hyderPark", location: { lat: -33.8690081, lng: 151.2052393 } },
    { key: "theRocks", location: { lat: -33.8587568, lng: 151.2058246 } },
    { key: "circularQuay", location: { lat: -33.858761, lng: 151.2055688 } },
    { key: "harbourBridge", location: { lat: -33.852228, lng: 151.2038374 } },
    { key: "kingsCross", location: { lat: -33.8737375, lng: 151.222569 } },
    { key: "botanicGardens", location: { lat: -33.864167, lng: 151.216387 } },
    { key: "museumOfSydney", location: { lat: -33.8636005, lng: 151.2092542 } },
    { key: "maritimeMuseum", location: { lat: -33.869395, lng: 151.198648 } },
    { key: "kingStreetWharf", location: { lat: -33.8665445, lng: 151.1989808 } },
    { key: "aquarium", location: { lat: -33.869627, lng: 151.202146 } },
    { key: "darlingHarbour", location: { lat: -33.87488, lng: 151.1987113 } },
    { key: "barangaroo", location: { lat: -33.8605523, lng: 151.1972205 } },
  ]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {/* <div id="map" style={{ width: "100%", height: "100%" }} /> */}

      <MapContainer
        center={{ lat: -33.860664, lng: 151.208138 }}
        zoom={13}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
        ref={setMap}
      >
        <TileLayer
          eventHandlers={{
            contextmenu: (e) => {
              console.log("onTileContext", e);
            },
          }}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup chunkedLoading>
          {locations.map(({ key, location }) => (
            <Marker position={location} key={key}>
              <Popup>A pretty CSS3 popup. {key}</Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>

        <LeafletContextMenu
          onAddMarkerClick={(location) =>
            setLocations((prev) => [
              ...prev,
              {
                key: `KEY-${prev.length}`,
                location,
              },
            ])
          }
        />
      </MapContainer>

      {map && (
        <>
          <CustomCenterControl map={map} />
          <PoiMarkers pois={locations} map={map} />
        </>
      )}
    </div>
  );
};

export default App;
