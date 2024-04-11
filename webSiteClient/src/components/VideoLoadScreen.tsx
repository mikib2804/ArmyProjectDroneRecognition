import React, { useEffect, useState, useRef } from "react";
import "../css/VideoLoadScreen.css";
import Ownership from "./Ownership";
import NavigationBar from "./NavigationBar";
import { useNavigate } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import { Buffer } from "buffer";
import io from "socket.io-client";

function VideoLoadScreen() {
  const [droneData, setDroneData] = useState([]);
  const [frame, setframe] = useState("");
  const socket = io("http://localhost:5000");

  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };

  const handleDisconnect = () => {
    console.log("disconnectclient");
    socket.emit("disconnectclient", "stopFunction");
    refreshPage("/main");
  };

  const mapDivsByDroneData = () => {
    return (
      <>
        {droneData.map((gett: any, index: number) => {
          // Assuming `gett.buffer` is a Buffer object
          const base64Image = `data:image/png;base64,${Buffer.from(
            gett.buffer.data
          ).toString("base64")}`;
          console.log(base64Image);
          return (
            <div className="droneDetectDataContainer" key={index}>
              {/* {console.log('thelog', gett.buffer)} */}
              <div className=" textContantContainer ">
                drone number {index} detected drone detection level is{" "}
                {(gett.confLevel * 100).toFixed(3)}%<br />
                found at (to add)
              </div>
              <div className="imgContantContainer">
                <img
                  src={base64Image}
                  style={{ maxWidth: "100px", maxHeight: "100px" }}
                />
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <>
      <NavigationBar />
      <div className="container">
        <div className="contantContainer">
          <div className="video-container">
            {/* <video id="videoPlayer" controls width="640" height="360"></video> */}
            {/* <video className='kyky' ref={(ref) => setVideoRef(ref)} autoPlay /> */}
            {frame ? (
              <img
                src={frame}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div className="loader"></div>
            )}
          </div>
          <div className="thin-div">{mapDivsByDroneData()}</div>
        </div>
        <div className="returnBtn" onClick={() => handleDisconnect()}>
          {" "}
          <AiFillHome />
        </div>
        <Ownership colorcondition="notwhite" />
      </div>
    </>
  );
}

export default VideoLoadScreen;
