import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PoiMarkers, type Poi } from "./components/PoiMarkers";
import { CustomCenterControl } from "./components/CustomCenterControl";

const App = () => {
  const [map, setMap] = useState<L.Map | null>(null);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0, lng: 0, lat: 0 });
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

  useEffect(() => {
    const mapInstance = L.map("map", {
      center: { lat: -33.860664, lng: 151.208138 } as L.LatLngExpression,
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapInstance);

    mapInstance.on("contextmenu", (ev: L.LeafletMouseEvent) => {
      setShowContextMenu(true);
      const { lat, lng } = ev.latlng;
      const containerPoint = mapInstance.latLngToContainerPoint(ev.latlng);
      setContextMenuPosition({ x: containerPoint.x, y: containerPoint.y, lat, lng });
    });

    setMap(mapInstance);

    return () => {
      mapInstance.remove();
      setMap(null);
    };
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <div id="map" style={{ width: "100%", height: "100%" }} />
      {showContextMenu && (
        <div
          style={{
            position: "absolute",
            top: contextMenuPosition.y,
            left: contextMenuPosition.x,
            background: "tomato",
            padding: 16,
            zIndex: 1000,
          }}
        >
          CONTEXT MENU
          <button
            type="button"
            onClick={() =>
              setLocations((prev) => [
                ...prev,
                {
                  key: `KEY-${prev.length}`,
                  location: { lat: contextMenuPosition.lat, lng: contextMenuPosition.lng },
                },
              ])
            }
          >
            Add New Marker
          </button>
          <button type="button" onClick={() => setShowContextMenu(false)}>
            CLOSE CONTEXT MENU
          </button>
        </div>
      )}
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