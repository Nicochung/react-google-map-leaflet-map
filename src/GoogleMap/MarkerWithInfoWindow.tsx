import { useState } from "react";
import { AdvancedMarker, InfoWindow, Pin, useAdvancedMarkerRef } from "@vis.gl/react-google-maps";

type MarkerWithInfoWindowProps = {
  position: google.maps.LatLngLiteral;
};

const MarkerWithInfoWindow: React.FC<MarkerWithInfoWindowProps> = ({ position }) => {
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        onClick={() => setInfoWindowOpen((p) => !p)}
        position={position}
        clickable
        title={"AdvancedMarker that opens an Infowindow when clicked."}
      >
        <Pin />
      </AdvancedMarker>
      {infoWindowOpen && (
        <InfoWindow anchor={marker} maxWidth={200} onCloseClick={() => setInfoWindowOpen(false)} headerDisabled>
          This is an example for a AdvancedMarker with an Infowindow.
        </InfoWindow>
      )}
    </>
  );
};

export { MarkerWithInfoWindow };
