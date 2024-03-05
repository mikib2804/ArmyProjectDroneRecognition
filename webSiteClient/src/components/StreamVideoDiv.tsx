import React, { useEffect, useState, useRef } from "react";
import "../MapVideoHolder.css";
import Ownership from "./Ownership";
import NavigationBar from "./NavigationBar";
import axios from "axios";
import { GiReturnArrow } from "react-icons/gi";
import { Navigate, useNavigate } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import { Buffer } from "buffer";
import { io, Socket } from "socket.io-client";
import DivsByDroneData from "./DivsByDroneData";
import CamObject from "../components/DataOfInterface/CamObject";
import DataOfDrone from "../components/DataOfInterface/DataOfDrone";
import Marker from "../components/DataOfInterface/Marker";
import Option from "../components/DataOfInterface/Option";
import Position from "../components/DataOfInterface/Position";

function StreamVideoDiv(props: {
  socket: Socket;
  startEffect: boolean;
  frame: string;
  setframe: (frame: string) => void;
  setDroneData: (positoionList: DataOfDrone[]) => void;
  droneData: DataOfDrone[];
}) {
  const mapRef = useRef(null);

  const [colosed, setclosed] = useState(false);
  var { socket, startEffect, frame, setframe, setDroneData, droneData } = props;
  // const socket=io("http://localhost:5000");
  //   useEffect(() => {
  //     async function start() {
  //       // ,{autoConnect: false, reconnection: true, forceNew: false}
  //       const encodedFileName = encodeURIComponent("video (1080p).mp4");

  //       const message = {
  //         data: {
  //           file: { encodedFileName },
  //           id: "65bf488772af4d8dde4714ab",
  //         },
  //       };
  //       socket.emit("client_video_message", message);
  //       socket.on("message_from_server", (newmessage) => {
  //         // setReceivedMessage(message);
  //         console.log(newmessage);
  //       });
  //       socket.on("video_chunk", (data) => {
  //         // console.log('getting data');
  //         setframe("data:image/jpeg;base64," + data.frame);
  //       });
  //       return () => {
  //         console.log("in return");
  //         socket.disconnect();
  //         //   handleDisconnect();
  //       };
  //     }
  //     if (startEffect === false) {
  //       start();
  //     }
  //   }, []);

  return (
    <>
      <div className="camDetection-container">
        <div className="videoInPopUp">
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
