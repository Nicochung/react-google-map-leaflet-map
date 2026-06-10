import { useState } from "react";
import { Leaflet } from "./Leaflet/Leaflet";
import { GoogleMap } from "./GoogleMap/GoogleMap";

const App = () => {
  const [source, setSource] = useState<"googleMap" | "leaflet">("leaflet");

  return (
    <div style={{ width: "100vw", height: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", flexDirection: "row" }}>
        <button style={{ border: "1px solid black" }} type="button" onClick={() => setSource("googleMap")}>
          SET GOOGLE
        </button>
        <button style={{ border: "1px solid black" }} type="button" onClick={() => setSource("leaflet")}>
          SET Leaflet
        </button>
      </div>
      <div style={{ flex: "1" }}>
        {source === "googleMap" && <GoogleMap />}
        {source === "leaflet" && <Leaflet />}
      </div>
    </div>
  );
};

export default App;
