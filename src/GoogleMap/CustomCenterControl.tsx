import { ControlPosition, MapControl, useMap } from "@vis.gl/react-google-maps";
import { center } from "../mockData";

type CustomCenterControlProps = {
  controlPosition: ControlPosition;
};

const CustomCenterControl = ({ controlPosition }: CustomCenterControlProps) => {
  const map = useMap();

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
            const zoom = map?.getZoom();
            if (zoom != null) {
              map?.setZoom(zoom + 1);
            }
          }}
        >
          Zoom In
        </button>
        <button
          type="button"
          onClick={() => {
            const zoom = map?.getZoom();
            if (zoom != null) {
              map?.setZoom(zoom - 1);
            }
          }}
        >
          Zoom Out
        </button>
        <button
          type="button"
          onClick={() => {
            map?.panTo(center);
          }}
        >
          Pan To CENTER
        </button>
      </div>
    </MapControl>
  );
};

export { CustomCenterControl };
