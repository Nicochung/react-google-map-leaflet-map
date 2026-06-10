import { APIProvider, ControlPosition, Map } from "@vis.gl/react-google-maps";
import { PoiMarkers, type Poi } from "./PoiMarkers";

import { CustomCenterControl } from "./CustomCenterControl";
import { useState } from "react";
import { center, mockLocations, zoom } from "../mockData";

const GoogleMap = () => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0, lng: 0, lat: 0 });
  const [locations, setLocations] = useState<Poi[]>(mockLocations);

  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAP_API_KEY} onLoad={() => console.log("Maps API has loaded.")}>
      <Map
        defaultZoom={zoom}
        defaultCenter={center}
        mapId="DEMO_MAP_ID"
        onContextmenu={(ev) => {
          setShowContextMenu(true);
          const { lng, lat } = ev.detail.latLng ?? { lng: 0, lat: 0 };
          const { x, y } = ev.domEvent as MouseEvent;
          setContextMenuPosition({ x, y, lat, lng });
          console.log("context menu", ev, showContextMenu);
        }}
        zoomControl
        disableDefaultUI
      >
        {showContextMenu && (
          <div
            style={{
              position: "absolute",
              top: contextMenuPosition.y,
              left: contextMenuPosition.x,
              background: "tomato",
              padding: 16,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setLocations((prev) => [
                  ...prev,
                  {
                    key: `KEY-${prev.length}`,
                    location: { lat: contextMenuPosition.lat, lng: contextMenuPosition.lng },
                  },
                ]);
                setShowContextMenu(false);
              }}
            >
              Add New Marker
            </button>
          </div>
        )}

        <CustomCenterControl controlPosition={ControlPosition.RIGHT_BOTTOM} />
        <PoiMarkers pois={locations} />
      </Map>
    </APIProvider>
  );
};

export { GoogleMap };
