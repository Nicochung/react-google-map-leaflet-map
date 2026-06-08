import { useState } from "react";
import L from "leaflet";

type CustomCenterControlProps = {
  map: L.Map;
};

const CustomCenterControl = ({ map }: CustomCenterControlProps) => {
  const [newCenter, setNewCenter] = useState({ lat: 0, lng: 0 });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 10,
        right: 10,
        zIndex: 1000,
        margin: "10px",
        padding: "1em",
        background: "rgba(255,255,255,0.4)",
        display: "flex",
        flexFlow: "column nowrap",
      }}
    >
      <label>This is a custom center control!</label>
      <button
        type="button"
        onClick={() => {
          const center = map.getCenter();
          console.log("center", { lat: center.lat, lng: center.lng });
        }}
      >
        GET CURRENT CENTER
      </button>
      <button
        type="button"
        onClick={() => {
          const center = map.getCenter();
          console.log("center", center);
          setNewCenter({ lat: center.lat, lng: center.lng });
        }}
      >
        SET NEW DEFAULT CENTER
      </button>
      <button
        type="button"
        onClick={() => {
          map.setView(newCenter);
        }}
      >
        RESET CENTER
      </button>
    </div>
  );
};

export { CustomCenterControl };
