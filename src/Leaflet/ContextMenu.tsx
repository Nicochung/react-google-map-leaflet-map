import { useState } from "react";
import { createPortal } from "react-dom";
import { useMapEvents } from "react-leaflet";

type LeafletContextMenuProps = {
  onAddMarker: (location: { lng: number; lat: number }) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

const LeafletContextMenu: React.FC<LeafletContextMenuProps> = ({ onAddMarker, containerRef }) => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0, lng: 0, lat: 0 });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  useMapEvents({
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

export { LeafletContextMenu };
