import React, {
  ChangeEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon, latLng } from "leaflet";
import { MdCameraswitch } from "react-icons/md";
import "C:/misha/reactNodeJsWorks/ArmyProjectDroneRecognition/webSiteClient/src/css/mapStyle.css";
import axios from "axios";
import { BsCloudUpload } from "react-icons/bs";
import { GiCctvCamera } from "react-icons/gi";
import Select from "react-select";

import Ownership from "./Ownership";
import StreamVideoDiv from "./StreamVideoDiv";
import { io, Socket } from "socket.io-client";
import DisplayCams from "./DisplayCams";
import DataOfDrone from "../components/DataOfInterface/DataOfDrone";
import MarkerInter from "../components/DataOfInterface/Marker";
import Option from "../components/DataOfInterface/Option";
import Position from "../components/DataOfInterface/Position";
import Dialog from "./DragbleDataLog";
import { IoMdDownload } from "react-icons/io";
import DownloadComponent from "./DownloadComponent";
import FrameAndFps from "./DataOfInterface/FrameAndFps";
import Statistics from "./Statistics";
import LoginRout from "./NavigationRout";
import ZoomedDetection from "./ZoomedDetection";
import TopScreenTitle from "./TopScreenTitle";
import NavigationBar from "./NavigationBar";
import { TiMediaFastForward } from "react-icons/ti";
import { useNotification } from "./AlertFile";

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
let camIdBaseNameVar: string = "";
function TestSocketIo() {
  const [droneData, setDroneData] = useState<DataOfDrone[]>([]);
  const [clicked, setClicked] = useState<boolean>(false);
  const notify = useNotification();
  const [documentation, setDocumentation] = useState("");
  const [activeContent, setActiveContent] = useState(true);
  const [addCamButtonClicked, setAddCamButtonClicked] = useState(true);
  const [CamDisplaybuttonClicked, setCamDisplayButtonClicked] = useState(false);
  const [closed, setclosed] = useState(false);
  const [detectionLogList, setDetectionLogList] = useState<DataOfDrone[]>([]);

  const [index, setIndex] = useState<Position>();
  const [zoom, setZoom] = useState<number>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = process.env.NODE_JS_PATH;
  console.log(process.env);

  // const API_URL = "http://localhost:8000/zzz/clients";
  // io("http://localhost:5000");
  const [sockets, setSockets] = useState<Socket[]>([]);
  const [selectedOption, setSelectedOption] = useState<Option | undefined>();
  const [positoionList, setPositoionList] = useState<Option[]>([]);
  const [showZoomImageId, setShowZoomImageId] = useState<any>(); //to replace type
  const [alertList, setAlertList] = useState<string[]>([]);
  const [optionList, setOptionList] = useState<Option[]>([]);
  // const [camIdBaseName, setCamIdBaseName] = useState<string>("");
  // const [DroneTostream, setDroneTostream] = useState<string[]>([]);
  // const [frame, setframe] = useState("");
  const [frame, setframe] = useState<FrameAndFps>();
  const [currentSocket, setCurrentSocket] = useState<number>();
  const [markers, setMarkers] = useState<MarkerInter[]>([]);

  const [backehandData, setbackehandData] = useState([
    {
      _id: "12345",
    },
  ]);

  useEffect(() => {
    async function start() {
      try {
        const response = await fetch(`${API_URL}/baseData`, {
          method: "GET",
        });
        const data = await response.json();
        data.forEach(
          (item: {
            value: string;
            label: string;
            z: number;
            x: number;
            y: number;
          }) => {
            setOptionList((optionList) => [
              ...optionList,
              {
                value: item.value,
                label: item.label,
                z: item.z,
                x: item.x,
                y: item.y,
              },
            ]);
          }
        );
        const storedData = localStorage.getItem("name");
        var userName = "";
        if (storedData) {
          const userData = JSON.parse(storedData);
          userName = userData.userName;
        }
        const csmRes = await fetch(
          `${API_URL}/allFiles?message=${encodeURIComponent(userName)}`,
          {
            method: "GET",
          }
        );
        const csmData = await csmRes.json();

        createCameraSocket(csmData);
        csmData.forEach((item: any) => {
          console.log(item);

          data.forEach(
            (base: {
              value: string;
              label: string;
              z: number;
              x: number;
              y: number;
            }) => {
              if (item.base === base.value) {
                setPositoionList((positoionList) => [
                  ...positoionList,
                  {
                    value: base.value,
                    label: base.label,
                    z: base.z,
                    x: base.x,
                    y: base.y,
                    // item.DtectionsHistory.length > 0 ? true :
                  },
                ]);
              }
            }
          );
        });
      } catch (error) {
        console.log(error);
      }
    }

    start();
  }, []);

  const createCameraSocket = useCallback(
    (csmData: any) => {
      let counter = 0;
      // Create socket connections dynamically
      const localsockets = csmData.map((cam: any) =>
        io(`http://localhost:5000/${cam._id}`, {
          forceNew: true,
        })
      );
      // Loop through each socket and add event listeners
      console.log("outinstate: ", camIdBaseNameVar);
      localsockets.forEach((socket: Socket, index: number) => {
        setCurrentSocket(index);
        counter++;
        let TemDroneData: DataOfDrone[] = [];
        socket.on("video_chunk", (data) => {
          if (camIdBaseNameVar === data.baseName) {
            console.log("instate: ", camIdBaseNameVar, index);
            if (TemDroneData.length > droneData.length) {
              setDroneData([...droneData, ...TemDroneData]);
            }
            setframe({
              frame: "data:image/jpeg;base64," + data.frame,
              frameFps: data.fps,
            });
            // setframe("data:image/jpeg;base64," + data.frame);
          }

          if (data.track_ids) {
            data.track_ids.map((ids: number, index: number) => {
              if (!!!TemDroneData.find((objid) => objid.droneId === ids)) {
                notify("new drone detected!!", {
                  variant: "warning",
                  actionText: "ok!",
                });
                console.log(detectionLogList);
                setAlertList((alertList) => [...alertList, data.baseName]);
                TemDroneData.push({
                  droneId: data.track_ids[index],
                  confLevel: data.conf_levels[index],
                  imgBuffer: "data:image/jpeg;base64," + data.frame,
                  baseName: data.baseName,
                  frameFps: data.fps,
                });

                setDetectionLogList((detectionLogList) => [
                  ...detectionLogList,
                  {
                    droneId: data.track_ids[index],
                    confLevel: data.conf_levels[index],
                    imgBuffer: "data:image/jpeg;base64," + data.frame,
                    baseName: data.baseName,
                    frameFps: data.fps,
                  },
                ]);
              }
            });
          }
        });
      });
      setSockets((sockets) => [...sockets, localsockets]);
    },
    [detectionLogList]
  );
  console.log(alertList);
  const handleClick = (e: any) => {
    const { lat, lng } = e.latlng;
    setMarkers([...markers, { lat, lng }]);
  };
  const MapClickHandler = () => {
    useMapEvents({
      click: (e) => {
        handleClick(e);
      },
    });
    return null;
  };
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const handleSelect = (data: Option | any) => {
    setSelectedOption(data);
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      let userName = "";
      const formData = new FormData();
      const storedData = localStorage.getItem("name");
      if (storedData) {
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      formData.append("message", userName);
      formData.append("file", file);
      if (selectedOption) {
        formData.append("baseName", selectedOption.value);
      }
      if (documentation) {
        formData.append("cam_documentation", documentation);
      }
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data", // Axios will automatically generate the boundary string
          },
        });
        if (response) {
          if (response.status === 200) {
            const userId = response.data.fielMy._id;
            if (selectedOption) {
              setPositoionList((positoionList) => [
                ...positoionList,
                {
                  value: selectedOption.value,
                  label: selectedOption.label,
                  z: selectedOption.z,
                  x: selectedOption.x,
                  y: selectedOption.y,
                },
              ]);
            }

            setbackehandData((prevData) => [
              ...prevData,
              {
                date: response.data.fielMy.date,
                ready: response.data.fielMy.ready,
                _id: response.data.fielMy._id,
                pathF: response.data.fielMy.pathF,
                videoName: response.data.fielMy.videoName,
                positoionList: response.data.fielMy.positoionList,
              }, // Adding a new item with the nextId and provided name
            ]);
          }
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };
  const handleAddCamButtonClick = () => {
    const placePosition: Position = {
      x: 31.5,
      y: 35,
    };
    // setIndex(placePosition);
    // setZoom(8);
    setActiveContent(true);
    setAddCamButtonClicked(true);
    setCamDisplayButtonClicked(false);
  };

  const handleMapDisplayButtonClick = async () => {
    let userName = "";
    const storedData = localStorage.getItem("name");
    const id = localStorage.getItem("id");
    if (storedData) {
      const userData = JSON.parse(storedData);
      userName = userData.userName;
    }
    const response = await axios.get(
      `${API_URL}/allFiles?message=${encodeURIComponent(userName)}`
    );
    const data = response.data;
    setbackehandData(data);
    <DisplayCams
      setIndex={setIndex}
      setZoom={setZoom}
      setclosed={setclosed}
      // setframe={setframe}
      setBackehandData={setbackehandData}
      setPositoionList={setPositoionList}
      setDroneData={setDroneData}
      documentation={documentation}
      droneData={droneData}
      positoionList={positoionList}
      // socket={socket}
      backehandData={backehandData}
    />;
    setActiveContent(false);
    setAddCamButtonClicked(false);
    setCamDisplayButtonClicked(true);
  };
  const DisplayMarkerDrone = useCallback(() => {
    //show animation of the drone
    let tempAlertlist: Option[] = [];
    positoionList.map((place: Option) => {
      // !!  equals != null || undefined
      if (!!alertList.find((marker) => marker === place.label)) {
        tempAlertlist.push(place);
      }
    });
    console.log("tempAlertlist", tempAlertlist);

    return tempAlertlist.map((di, index: number) => {
      return (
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
              <div id="fpsDisplay"> {frame?.frameFps}fps</div>
              <div className="popup-Title-text">
                Camera {di.label} configuration
              </div>
              <DownloadComponent basename={di.label} droneData={droneData} />
            </div>

            <StreamVideoDiv
              camIdBaseName={camIdBaseNameVar}
              // socket={socket}
              startEffect={closed}
              frame={frame!}
              setframe={setframe}
              setDroneData={setDroneData}
              droneData={droneData}
              // setCamIdBaseName={setCamIdBaseName}
            />
            {/* <button className='returnButton' onClick={()=>handleDisconnect()}><FaMapLocationDot /></button> */}
          </Popup>
        </Marker>
      );
    });
  }, [
    alertList,
    positoionList,
    detectionMarker,
    frame,
    setframe,
    droneData,
    setDroneData,
  ]);
  return (
    <>
      <div className="map-container">
        <NavigationBar />
        <TopScreenTitle
          displayText={"108 Drone Detection Project"}
          routTo={"returnTologin"}
        />
        {clicked ? (
          <div className="cam-side-data">
            <div className="close-cam-menue">
              <TiMediaFastForward onClick={() => setClicked(false)} />
            </div>
            <div className="buttonData">
              <button
                className={`add-cam-button ${
                  addCamButtonClicked ? "clicked" : ""
                }`}
                onClick={() => handleAddCamButtonClick()}
              >
                <BsCloudUpload />
              </button>
              <button
                className={`inspact-cam-button ${
                  CamDisplaybuttonClicked ? "clicked" : ""
                }`}
                onClick={() => handleMapDisplayButtonClick()}
              >
                <GiCctvCamera />
              </button>
            </div>
            {activeContent === true && (
              <div className="content">
                <div className="info-group">
                  <h2>Choose IAF Base</h2>
                  <div className="dropdown-container">
                    <Select
                      options={optionList}
                      placeholder="Select Base"
                      value={selectedOption}
                      onChange={handleSelect}
                      isSearchable={true}
                      isMulti={false}
                    />
                  </div>
                </div>
                <div className="info-group">
                  <label htmlFor="username">Add Reason:</label>
                  <input
                    className="TextInfo"
                    type="text"
                    id="username"
                    name="username"
                    required
                    value={documentation}
                    onChange={(e) => setDocumentation(e.target.value)}
                  />
                </div>
                <div className="info-group">
                  <label htmlFor="username">Camera Path/Port:</label>
                  <button
                    disabled={!documentation || !selectedOption}
                    className="file-button"
                    onClick={handleButtonClick}
                  >
                    <BsCloudUpload />
                    <input
                      name="file"
                      type="file"
                      onChange={handleFileChange}
                      ref={fileInputRef}
                      style={{ display: "none" }} // Hide the default file input
                    />
                  </button>
                </div>
              </div>
            )}
            {activeContent === false && (
              <div id="content2" className="content">
                <p style={{ color: "white" }}>Camera Display Bar.</p>
                <div className="serach-Cam">
                  <label htmlFor="username">Search For camera:</label>
                  <input
                    className="Cam-Info"
                    placeholder="Enter Base here"
                    type="text"
                    id="username"
                    name="username"
                    required
                    value={documentation}
                    onChange={(e) => setDocumentation(e.target.value)}
                  />
                </div>
                <div className="mapDisplay-Conatiner-big">
                  <DisplayCams
                    setIndex={setIndex}
                    setZoom={setZoom}
                    setclosed={setclosed}
                    // setframe={setframe}
                    setBackehandData={setbackehandData}
                    setPositoionList={setPositoionList}
                    setDroneData={setDroneData}
                    documentation={documentation}
                    droneData={droneData}
                    positoionList={positoionList}
                    // socket={socket}
                    backehandData={backehandData}
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className="cam-side-data-closed"
            onClick={() => setClicked(true)}
          >
            <MdCameraswitch className="camera-icon" />
          </div>
        )}
        <div className="main-Map-Screen">
          <MapContainer
            className="map-display"
            center={[31.5, 35]}
            zoom={8}
            maxZoom={17}
            minZoom={7}
            attributionControl={false}
          >
            <TileLayer
              url={API_URL + "/mapData/{z}/{x}/{y}.png"} // Adjust the URL to match your server endpoint
            />
            {/* placing zoom on the map and makeing that the map state is saved when clicking on the map container  */}
            {/* <RenderBaseZoom
              LatLng={latLng(
                index ? (index.x ? index.x : 31.5) : 31.5,
                index ? (index.y ? index.y : 35) : 35
              )}
              zoom={zoom ? zoom : 8}
              setZoom={setZoom}
              setIndex={setIndex}
            /> */}
            {DisplayMarkerDrone()}
            {positoionList.map((marker, index) => (
              <div key={index}>
                <Marker
                  key={"c" + index}
                  position={[marker.x, marker.y]}
                  icon={pointerIcon}
                  eventHandlers={{
                    click: () => (camIdBaseNameVar = marker.label),
                  }}
                >
                  <Popup className="fullscreen-popup">
                    <div className="fullscreen-popup-Title">
                      <div id="fpsDisplay"> {frame?.frameFps}fps</div>
                      <div className="popup-Title-text">
                        Camera {marker.label} configuration
                      </div>
                      <DownloadComponent
                        basename={marker.label}
                        droneData={
                          droneData[0]?.baseName != camIdBaseNameVar
                            ? []
                            : droneData
                        }
                      />
                    </div>

                    <StreamVideoDiv
                      camIdBaseName={camIdBaseNameVar}
                      // socket={socket}
                      startEffect={closed}
                      frame={frame!}
                      setframe={setframe}
                      setDroneData={setDroneData}
                      droneData={
                        droneData[0]?.baseName != camIdBaseNameVar
                          ? []
                          : droneData
                      }
                      // setCamIdBaseName={setCamIdBaseName}
                    />
                    {/* <button className='returnButton' onClick={()=>handleDisconnect()}><FaMapLocationDot /></button> */}
                  </Popup>
                </Marker>
              </div>
            ))}
            <MapClickHandler />
          </MapContainer>
        </div>
      </div>

      <Statistics />
      <ZoomedDetection
        showZoomImageId={showZoomImageId}
        setShowZoomImageId={setShowZoomImageId}
        detectionLogList={detectionLogList}
        setDetectionLogList={setDetectionLogList}
        alertList={alertList}
        setAlertList={setAlertList}
      />
      <Dialog
        showZoomImageId={showZoomImageId}
        setShowZoomImageId={setShowZoomImageId}
        alertList={alertList}
        setAlertList={setAlertList}
        setDetectionLogList={setDetectionLogList}
        detectionLogList={detectionLogList}
        show={true}
      />

      <Ownership colorcondition="notWhite" />
    </>
  );
}

export default TestSocketIo;
