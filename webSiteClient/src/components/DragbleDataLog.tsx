import React, { useState, MouseEvent, useEffect } from "react";
import "../css/DragbleDataLog.css";
import { FaWindowMinimize } from "react-icons/fa";
import { IoIosResize, IoMdResize } from "react-icons/io";
import DataOfDrone from "./DataOfInterface/DataOfDrone";
import ZoomedDetection from "./ZoomedDetection";
import { Buffer } from "buffer";
import axios from "axios";
import { DroneDetectionData } from "./DataOfInterface/AnalyzePage";
import { log } from "console";

interface DialogProps {
  show: boolean;
  detectionLogList: DataOfDrone[];
  alertList: string[];
  showZoomImageId: any;
  setShowZoomImageId: (showZoomImageId: any) => void;
  setAlertList: (alertList: string[]) => void;
  setDetectionLogList: (detectionLogList: DataOfDrone[]) => void;
}

function Dialog(props: DialogProps) {
  const {
    show,
    detectionLogList,
    setDetectionLogList,
    setAlertList,
    alertList,
    showZoomImageId,
    setShowZoomImageId,
  } = props;
  const [onClose, setOnClose] = useState(true);
  const [diffX, setDiffX] = useState(0);
  const [diffY, setDiffY] = useState(0);
  const [ishistory, setIsHistory] = useState(false);
  const API_URL = process.env.NODE_JS_PATH;
  const [droneDetectionData, setDroneDetectionData] = useState<
    DroneDetectionData[]
  >([]);
  const [dragging, setDragging] = useState(false);
  const [styles, setStyles] = useState<React.CSSProperties>({});
  useEffect(() => {}, [detectionLogList, setDetectionLogList]);
  const dragStart = (e: MouseEvent<HTMLDivElement>) => {
    setDiffX(e.screenX - (e.currentTarget.getBoundingClientRect().left || 0));
    setDiffY(e.screenY - (e.currentTarget.getBoundingClientRect().top || 0));
    setDragging(true);
  };

  const handleGetHistory = async () => {
    setIsHistory(true);
    const storedUserData = localStorage.getItem("userId");
    let storedUserDataIdData = storedUserData?.replace(/"/g, "");
    console.log("kyky", storedUserDataIdData);
    const response = await axios.get(
      `${API_URL}/getAllDetectionsByUser/${storedUserDataIdData}`
    );
    console.log("camId", response);
    const newtempArray: DroneDetectionData[] = [];
    response.data.forEach((item: any) => {
      newtempArray.push({
        droneDataId: item._id ? item._id : "null",
        videoId: item.videoId,
        originalname: item.originalname,
        droneId: item.droneId,
        base: item.base,
        buffer: item.buffer,
        confLevel: item.confLevel ? item.confLevel * 100 : 0,
        x: item.xyxy[0],
        y: item.xyxy[1],
        w: item.xyxy[2],
        h: item.xyxy[3],
      });
    });
    setDroneDetectionData(newtempArray);
  };
  const draggingHandler = (e: MouseEvent<HTMLDivElement>) => {
    if (dragging) {
      const left = e.screenX - diffX;
      const top = e.screenY - diffY;
      setStyles({ left, top });
    }
  };

  const dragEnd = () => {
    setDragging(false);
  };
  const handleClick = (objectDrone: any) => {
    console.log(objectDrone);
    setShowZoomImageId(objectDrone);
    // Handle click logic here
  };
  console.log(ishistory);
  const convertDataToUrl = (data: ArrayBuffer | Uint8Array) => {
    const bufferData = new Uint8Array(data);
    const blob = new Blob([bufferData], { type: "image/jpeg" });
    const url = URL.createObjectURL(blob);
    return url;
  };
  const makeANumber = (confLevel: any) => {
    const numberValue = Number(confLevel * 100);
    if (isNaN(numberValue)) {
      throw new Error("Invalid number value");
    }
    // Convert to string with three decimal places
    let formattedString = numberValue.toFixed(3);

    // Use regex to ensure three digits after the decimal point
    const regex = /^(\d+\.\d{3})\d*$/;
    const match = formattedString.match(regex);
    if (match) {
      formattedString = match[1];
    }

    return formattedString;
  };
  return onClose ? (
    <div
      className="Dialog"
      style={styles}
      onMouseDown={dragStart}
      onMouseMove={draggingHandler}
      onMouseUp={dragEnd}
    >
      <div className="DialogTitle">
        Detection Log
        <FaWindowMinimize
          className="closeButton"
          onClick={() => {
            setOnClose(false);
          }}
        />
      </div>
      <div className="option-Log">
        <div
          className="History-of-detection"
          onClick={() => handleGetHistory()}
        >
          History
        </div>
        <div
          className="liveData-of-detection"
          onClick={() => {
            console.log("kyky");
            setIsHistory(false);
          }}
        >
          liveData
        </div>
      </div>
      {!ishistory ? (
        <div className="Contents">
          {detectionLogList.length > 0 ? (
            <>
              {detectionLogList.map((gett: any, index: number) => {
                // Assuming `gett.buffer` is a Buffer object
                // const base64Image = `data:image/png;base64,${Buffer.from(
                //   //   gett.buffer.data
                //   gett.imgBuffer
                // ).toString("base64")}`;
                // console.log(base64Image);

                return (
                  <>
                    <div
                      className="LogDroneDetectDataContainer"
                      key={index}
                      onClick={() => {
                        handleClick(gett);
                      }}
                    >
                      {/* {console.log('thelog', gett.buffer)} */}
                      <div className=" textContantContainer ">
                        drone number {gett.droneId} detected
                        <br />
                        drone detection level is:
                        {/* {gett.confLevel ? gett.confLevel : 0} */}
                        {gett.confLevel ? makeANumber(gett.confLevel) : 0}
                        %
                        <br />
                        Alert in base: {gett.baseName ? gett.baseName : "Null"}
                        <button
                          className="button-Alert-noticed blinking"
                          onClick={() => {
                            ("");
                          }}
                        ></button>
                      </div>
                      <div className="imgContantContainer">
                        <img
                          src={gett.imgBuffer}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                    </div>
                  </>
                );
              })}
            </>
          ) : (
            <div className="Full-Contents-if-Loader">
              <div className="loader" style={{ justifySelf: "center" }}></div>
            </div>
          )}
        </div>
      ) : (
        <div className="historyData">
          {droneDetectionData.length > 0 ? (
            <>
              {droneDetectionData.map((gett: any, index: number) => {
                const base64Image = convertDataToUrl(gett.buffer.data);
                console.log(gett._id);

                return (
                  <>
                    <div
                      className="LogDroneDetectDataContainer"
                      key={index}
                      onClick={() => {
                        // handleClick(gett);
                      }}
                    >
                      {/* {console.log('thelog', gett.buffer)} */}
                      <div className=" textContantContainer ">
                        drone number {gett.droneId} detected
                        <br />
                        drone detection level is:
                        {/* {gett.confLevel ? gett.confLevel : 0} */}
                        {gett.confLevel ? gett.confLevel.toFixed(3) : 0}%
                        <br />
                        Alert in base: {gett.base ? gett.base : "Null"}
                      </div>
                      <div className="imgContantContainer">
                        <img
                          src={base64Image}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                    </div>
                  </>
                );
              })}
            </>
          ) : (
            <div className="Full-Contents-if-Loader">
              <div className="loader" style={{ justifySelf: "center" }}></div>
            </div>
          )}
        </div>
      )}
    </div>
  ) : (
    <div
      className="MinimaizeDetectioLog"
      style={styles}
      onMouseDown={dragStart}
      onMouseMove={draggingHandler}
      onMouseUp={dragEnd}
    >
      <div className="DialogTitleMini">
        Detection Log
        <IoMdResize
          className="closeButton"
          onClick={() => {
            setOnClose(true);
          }}
        />
      </div>
    </div>
  );
}

export default Dialog;
