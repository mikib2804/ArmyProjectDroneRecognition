import axios from "axios";
import { CiCircleCheck } from "react-icons/ci";
import { FaTrashCan } from "react-icons/fa6";
import { IoMdPause } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import { VscDebugStart } from "react-icons/vsc";
import { Socket } from "socket.io-client";
import { HiLocationMarker } from "react-icons/hi";
import CamObject from "../components/DataOfInterface/CamObject";
import DataOfDrone from "../components/DataOfInterface/DataOfDrone";
import MarkerInter from "../components/DataOfInterface/Marker";
import Option from "../components/DataOfInterface/Option";
import Position from "../components/DataOfInterface/Position";
import { useEffect, useRef, useState } from "react";

function DisplayCams(props: {
  setIndex: (placePosition: Position) => void;
  setZoom: (zoom: number) => void;
  setclosed: (closed: boolean) => void;
  // setframe: (frame: string) => void;
  setBackehandData: (backehandData: any) => void;
  setPositoionList: (positoionList: Option[]) => void;
  setDroneData: (droneData: DataOfDrone[]) => void;
  documentation: string;
  droneData: DataOfDrone[];
  positoionList: Option[];
  // socket: Socket;
  backehandData: any;
}) {
  const {
    setIndex,
    setZoom,
    setclosed,
    // setframe,
    setBackehandData,
    setPositoionList,
    setDroneData,
    documentation,
    droneData,
    // socket,
    positoionList,
    backehandData,
  } = props;
  const API_URL = "http://localhost:8000/zzz/clients";
  const [idLst, setIdLst] = useState<number[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [socketInitializationDone, setsocketInitializationDone] =
    useState<boolean>(false);
  var TempidLst: number[] = [];
  var TemDroneData: DataOfDrone[] = [];
  // useEffect(() => {
  //   const handleClick = (event: MouseEvent) => {
  //     handleReconnect();
  //   };

  //   const button = buttonRef.current;

  //   if (button) {
  //     button.addEventListener("click", handleClick);
  //   }

  //   return () => {
  //     if (button) {
  //       button.removeEventListener("click", handleClick);
  //     }
  //   };
  // }, []);
  const showCamOnMap = async (baseName: string) => {
    const response = await axios.get(
      `${API_URL}/mapZindex?message=${encodeURIComponent(baseName)}`
    );
    const placePosition: Position = {
      x: response.data[0].x,
      y: response.data[0].y,
    };
    setIndex(placePosition);
    setZoom(14);
    console.log(placePosition);
  };
  const handleReconnect = () => {
    const encodedFileName = encodeURIComponent("video (1080p).mp4");
    console.log("enter handlereconnect");
    const message = {
      data: {
        file: { encodedFileName },
        id: "65bf488772af4d8dde4714ab",
      },
    };
    // socket.emit("client_video_message", message);
    // if (!socketInitializationDone) {
    //   setsocketInitializationDone(true);
    //   socket.on("message_from_server", (newmessage) => {
    //     // setReceivedMessage(message);
    //     console.log(newmessage);
    //   });
    //   socket.on("video_chunk", (data) => {
    //     // console.log(data);
    //     // console.log("getting data");

    //     if (data.track_ids) {
    //       data.track_ids.map((ids: number, index: number) => {
    //         if (!TempidLst.find((id) => id === ids)) {
    //           TemDroneData.push({
    //             droneId: data.track_ids[index],
    //             confLevel: data.conf_levels[index],
    //             imgBuffer: "data:image/jpeg;base64," + data.frame,
    //             baseName: "",
    //             // baseName: data.baseName
    //           });
    //           TempidLst.push(data.track_ids[index]);
    //           console.log("droneData", droneData);
    //           console.log("the idList", idLst);
    //         }
    //       });
    //     }
    //     setIdLst([...idLst, ...TempidLst]);
    //     setDroneData([...droneData, ...TemDroneData]);

    //     setframe("data:image/jpeg;base64," + data.frame);
    //   });
    // }
  };
  // console.log("data", droneData);

  const handleRemove = (fileId: string, userId: string, placeIndex: number) => {
    console.log("remove video");
    const fileToremove = { fileId, userId };
    console.log("my file: " + JSON.stringify(fileToremove));
    // setUser(myNewUser);
    axios
      .delete(`${API_URL}/removeFile/${fileId}`, { data: { userId: userId } })
      .then((response) => {
        console.log("Response:", response.data);
      });
    setBackehandData(
      backehandData.filter((v: CamObject, i: number) => i !== placeIndex)
    );
    setPositoionList(
      positoionList.filter((v: Position, i: number) => i !== placeIndex)
    );
  };

  return (
    <>
      {console.log("the data", backehandData)}
      {backehandData
        .filter((item: any) =>
          item.base.toLowerCase().includes(documentation.toLowerCase())
        )
        .map((gett: CamObject, placeIndex: number) => (
          <div className="camDiv-container" key={placeIndex}>
            <div className="map-info-Contant">
              {/* {gett.date} */}
              {gett.base}
              <HiLocationMarker
                onClick={() => {
                  showCamOnMap(gett.base);
                }}
              />
              <MdEdit />
              <FaTrashCan
                onClick={() => handleRemove(gett._id, gett.userId, placeIndex)}
              />
            </div>
          </div>
        ))}
    </>
  );
}
export default DisplayCams;
