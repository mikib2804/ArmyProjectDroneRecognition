import React, { useEffect, useState, useRef } from "react";
import "../css//MapVideoHolder.css";
import DivsByDroneData from "./DivsByDroneData";
import DataOfDrone from "../components/DataOfInterface/DataOfDrone";
import FrameAndFps from "./DataOfInterface/FrameAndFps";

function StreamVideoDiv(props: {
  // socket: Socket;
  camIdBaseName: string;
  startEffect: boolean;
  frame: FrameAndFps;
  // setCamIdBaseName: (camIdBaseName: string) => void;
  setframe: (frame: FrameAndFps) => void;
  setDroneData: (positoionList: DataOfDrone[]) => void;
  droneData: DataOfDrone[];
}) {
  const mapRef = useRef(null);

  const [colosed, setclosed] = useState(false);
  // var { socket, startEffect, frame, setframe, setDroneData, droneData } = props;
  let { camIdBaseName, startEffect, frame, setframe, setDroneData, droneData } =
    props;
  useEffect(() => {
    setframe({
      frame: "",
      frameFps: 0,
    });
    console.log(camIdBaseName);
  }, [camIdBaseName]);

  return (
    <>
      <div className="camDetection-container">
        <div className="videoInPopUp">
          {frame && camIdBaseName ? (
            <>
              {/* {frame.frameFps} */}
              <img
                src={frame.frame}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </>
          ) : (
            <div className="loader"></div>
          )}
        </div>
        <div className="detect-log">
          <DivsByDroneData setDroneData={setDroneData} droneData={droneData} />
        </div>
      </div>
    </>

    // <div className='returnBtn' onClick={()=>console.log('hi')}> <AiFillHome/></div>
    //   <Ownership/>

    // </div>
  );
}

export default StreamVideoDiv;
