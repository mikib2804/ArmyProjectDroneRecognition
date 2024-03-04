import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L, { latLng } from "leaflet";
interface Position {
  x: number;
  y: number;
}
function RenderBaseZoom(props: {
  LatLng: L.LatLng;
  zoom: number;
  setZoom: (zoom: number) => void;
  setIndex: (placePosition: Position) => void;
}) {
  const { LatLng, zoom, setIndex, setZoom } = props;

  const map = useMap();
  useEffect(() => {
    map.setView(LatLng, zoom);
    setZoom(zoom);
    const indexToPlace: Position = {
      x: LatLng.lat,
      y: LatLng.lng,
    };
    setIndex(indexToPlace);
  }, [LatLng, zoom]);

  return <></>;
}
export default RenderBaseZoom;
