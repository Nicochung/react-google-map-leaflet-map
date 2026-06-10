import { useState } from "react";
import { createPortal } from "react-dom";
import { useMapEvents } from "react-leaflet";

type GoogleMapContextMenuProps = {
  onAddMarker: (location: { lng: number; lat: number }) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

const GoogleMapContextMenu: React.FC<GoogleMapContextMenuProps> = ({ onAddMarker, containerRef }) => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0, lng: 0, lat: 0 });

  const map = useMapEvents({
    contextmenu: (e) => {
      setShowContextMenu(true);
      setContextMenuPosition({ ...e.containerPoint, ...e.latlng });
    },
  });
  return (
    showContextMenu &&
    containerRef.current &&
    createPortal(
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
        <button
          type="button"
          onClick={() => {
            onAddMarker({ lat: contextMenuPosition.lat, lng: contextMenuPosition.lng });
            setShowContextMenu(false);
          }}
        >
          Add New Marker
        </button>
      </div>,
      containerRef.current,
    )
  );
};

export { GoogleMapContextMenu as LeafletContextMenu };
