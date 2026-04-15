import {
  APIProvider,
  ControlPosition,
  Map,
  type MapCameraChangedEvent,
  type MapCameraProps,
} from "@vis.gl/react-google-maps";
import { PoiMarkers, type Poi } from "./components/PoiMarkers";
import { CustomZoomControl } from "./components/CustomZoomControl";
import { useCallback, useState } from "react";
import { CustomCenterControl } from "./components/CustomCenterControl";

const locations: Poi[] = [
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
];

const INITIAL_CAMERA_STATE = {
  center: {
    lat: -33.860664,
    lng: 151.208138,
  },
  zoom: 13,
};

const App = () => {
  const [cameraState, setCameraState] = useState<MapCameraProps>(INITIAL_CAMERA_STATE);

  const [zoom, setZoom] = useState(13);

  const [center, setCenter] = useState({ lat: -33.860664, lng: 151.208138 });
  const handleCameraChange = useCallback((ev: MapCameraChangedEvent) => {
    setCameraState(ev.detail);
  }, []);
  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAP_API_KEY} onLoad={() => console.log("Maps API has loaded.")}>
      <Map
        defaultZoom={13}
        defaultCenter={{ lat: -33.860664, lng: 151.208138 }}
        // onCameraChanged={(ev: MapCameraChangedEvent) =>
        //   console.log("camera changed:", ev.detail.center, "zoom:", ev.detail.zoom)
        // }
        // center={center}
        // onCenterChanged={(ev: MapCameraChangedEvent) => setCenter(ev.detail.center)}
        mapId="DEMO_MAP_ID"
        // zoom={zoom}
        // onZoomChanged={(ev) => setZoom(ev.detail.zoom)}
        zoomControl
        disableDefaultUI
      >
        {/* <CustomZoomControl
          controlPosition={ControlPosition.LEFT_BOTTOM}
          zoom={zoom}
          onZoomChange={(zoom) => setZoom(zoom)}
        /> */}
        <CustomCenterControl controlPosition={ControlPosition.RIGHT_BOTTOM} />
        <PoiMarkers pois={locations} />
      </Map>
    </APIProvider>
  );
};

export default App;
