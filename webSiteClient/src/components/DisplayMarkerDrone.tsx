import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import Option from "../components/DataOfInterface/Option";
import DownloadComponent from "./DownloadComponent";
import StreamVideoDiv from "./StreamVideoDiv";
import DataOfDrone from "./DataOfInterface/DataOfDrone";
import { Icon } from "leaflet";
import FrameAndFps from "./DataOfInterface/FrameAndFps";
const pointerIcon = new Icon({
  iconUrl: "src/components/images/pointerMap.png",
  iconSize: [50, 50],
  iconAnchor: [15, 30], // Center of the icon bottom edge
});
const detectionMarker = new Icon({
  iconUrl: "src/components/images/Drone .GIF",
  iconSize: [100, 100],
  iconAnchor: [40, 55], // Center of the icon bottom edge
});
const DisplayMarkerDrone = (
  positoionList: Option[],
  alertList: string[],
  camIdBaseNameVar: string,
  droneData: DataOfDrone[],
  frame: FrameAndFps,
  setframe: (frame: FrameAndFps) => void,
  setDroneData: (positoionList: DataOfDrone[]) => void
) => {
  //show animation of the drone
  let tempAlertlist: Option[] = [];
  positoionList.map((place: Option) => {
    // !!  equals != null || undefined
    if (!!alertList.find((marker) => marker === place.label)) {
      tempAlertlist.push(place);
    }
  });
  console.log(camIdBaseNameVar);

  return tempAlertlist.map((di, index: number) => {
    return (
      <>
        <Marker
          key={"a" + index}
          position={[di.x, di.y]}
          icon={detectionMarker}
          eventHandlers={{
            click: () => (camIdBaseNameVar = di.label),
          }}
        >
          <Popup className="fullscreen-popup">
            <div className="fullscreen-popup-Title">
              <div className="popup-Title-text">
                Camera {di.label} configuration
              </div>
              <DownloadComponent basename={di.label} droneData={droneData} />
            </div>

            <StreamVideoDiv
              camIdBaseName={camIdBaseNameVar}
              // socket={socket}
              startEffect={closed}
              frame={frame}
              setframe={setframe}
              setDroneData={setDroneData}
              droneData={droneData}
              // setCamIdBaseName={setCamIdBaseName}
            />
            {/* <button className='returnButton' onClick={()=>handleDisconnect()}><FaMapLocationDot /></button> */}
          </Popup>
        </Marker>
      </>
    );
  });
};
export default DisplayMarkerDrone;
