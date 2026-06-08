import { useState } from "react";
import { useMapEvents } from "react-leaflet";

type LeafletContextMenuProps = {
  onAddMarkerClick: (location: { lng: number; lat: number }) => void;
};

const LeafletContextMenu: React.FC<LeafletContextMenuProps> = ({ onAddMarkerClick }) => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0, lng: 0, lat: 0 });

  const map = useMapEvents({
    click: () => {
      map.locate();
    },
    contextmenu: (e) => {
      console.log("ON CONTEXT", e);
      setShowContextMenu(true);
      setContextMenuPosition({ ...e.containerPoint, ...e.latlng });
    },
  });
  return (
    <>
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
            onClick={() => onAddMarkerClick({ lat: contextMenuPosition.lat, lng: contextMenuPosition.lng })}
          >
            Add New Marker
          </button>
          <button type="button" onClick={() => setShowContextMenu(false)}>
            CLOSE CONTEXT MENU
          </button>
        </div>
      )}
    </>
  );
};

export { LeafletContextMenu };
