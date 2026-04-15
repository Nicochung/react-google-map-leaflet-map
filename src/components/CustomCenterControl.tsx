import { ControlPosition, MapControl, useMap } from "@vis.gl/react-google-maps";
import { useState } from "react";

type CustomCenterControlProps = {
  controlPosition: ControlPosition;
};

const CustomCenterControl = ({ controlPosition }: CustomCenterControlProps) => {
  const map = useMap();
  const [newCenter, setNewCenter] = useState({ lat: 0, lng: 0 });

  return (
    <MapControl position={controlPosition}>
      <div
        style={{
          margin: "10px",
          padding: "1em",
          background: "rgba(255,255,255,0.4)",
          display: "flex",
          flexFlow: "column nowrap",
        }}
      >
        <label htmlFor={"zoom"}>This is a custom center control!</label>
        <button
          type="button"
          onClick={() => {
            const center = map?.getCenter();
            console.log("center", { lat: center?.lat(), lng: center?.lng() });
          }}
        >
          GET CURRENT CENTER
        </button>
        <button
          type="button"
          onClick={() => {
            const center = map?.getCenter();
            console.log("center", center);
            if (center) setNewCenter({ lat: center?.lat(), lng: center?.lng() });
          }}
        >
          SET NEW DEFAULT CENTER
        </button>
        <button
          type="button"
          onClick={() => {
            map?.setCenter(newCenter);
          }}
        >
          RESET CENTER
        </button>
      </div>
    </MapControl>
  );
};

export { CustomCenterControl };
