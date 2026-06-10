import { useMap } from "react-leaflet";
import Control from "react-leaflet-custom-control";
import { center } from "../mockData";

type CustomCenterControlProps = Record<never, never>;

const CustomCenterControl: React.FC<CustomCenterControlProps> = () => {
  const map = useMap();

  return (
    <Control prepend position={"bottomright"}>
      <div
        style={{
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
            map.zoomIn(1);
          }}
        >
          Zoom In
        </button>
        <button
          type="button"
          onClick={() => {
            map.zoomOut();
          }}
        >
          Zoom Out
        </button>
        <button
          type="button"
          onClick={() => {
            map.panTo(center);
          }}
        >
          Pan To CENTER
        </button>
      </div>
    </Control>
  );
};

export { CustomCenterControl };
