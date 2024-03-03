import React, { useState, useRef, useEffect } from "react";
import { AiOutlineArrowUp } from "react-icons/ai";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoIosArrowDown,
} from "react-icons/io";
import "../ControllerBuild.css";
import Ownership from "./Ownership";
import { RiPinDistanceFill } from "react-icons/ri";
import NavigationBar from "./NavigationBar";
import "../joystickDes.css";
import { TbSettingsAutomation } from "react-icons/tb";
import { FaFireExtinguisher } from "react-icons/fa";
import Swal from "sweetalert2";
import { IoMdRadioButtonOn } from "react-icons/io";
import axios from "axios";
import { io, Socket } from "socket.io-client";

const ControllerBuild: React.FC = () => {
  const [stickPosition, setStickPosition] = useState({ x: 0, y: 0 });
  const [isStickActive, setIsStickActive] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);
  const [toggleDistance, setToggleDistance] = useState(false);
  const [toggleFiredec, setToggleFiredec] = useState(false);
  const [ipInputStr, setipInputStr] = useState("");
  const [autoMode, setAutoMode] = useState(false);
  const joystickRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(Boolean);

  useEffect(() => {
    //const newSocket = io(`ws://localhost:5173/ws`);
    const socket = new WebSocket(`ws://localhost:5173/ws`);
    // `http://localhost:5173/ws`
    // Centering the stick initially
    if (joystickRef.current && stickRef.current) {
      const joystickRect = joystickRef.current.getBoundingClientRect();
      const stickRect = stickRef.current.getBoundingClientRect();

      const centerX = (joystickRect.width - stickRect.width) / 2;
      const centerY = (joystickRect.height - stickRect.height) / 2;

      setStickPosition({ x: centerX, y: centerY });
    }

    // setSocket(newSocket);
    // function onConnect() {
    //   setIsConnected(true);
    //   console.log('connected');
    // }

    // function onDisconnect() {
    //   setIsConnected(false);
    //   console.log('diconnected');
    // }
    // newSocket.on('connect', onConnect);
    // newSocket.on('disconnect', onDisconnect);
    // return () =>{  newSocket.off('connect', onConnect);
    // newSocket.off('disconnect', onDisconnect); newSocket.close()};
    socket.addEventListener("open", (event) => {
      socket.send("Connection established");
    });

    // Listen for messages
    socket.addEventListener("message", (event) => {
      console.log("Message from server ", event.data);
    });
  }, []);

  const handleStickMouseDown = () => {
    setIsStickActive(true);
  };

  const handleMouseUp = () => {
    setIsStickActive(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isStickActive) {
      moveStick(e);
    }
  };

  const moveStick = (e: React.MouseEvent<HTMLDivElement>) => {
    const joystick = joystickRef.current;
    const stick = stickRef.current;

    if (joystick && stick) {
      const rect = joystick.getBoundingClientRect();
      let x = e.clientX - rect.left - stick.offsetWidth / 2;
      let y = e.clientY - rect.top - stick.offsetHeight / 2;
      const centerX = rect.width / 2 - stick.offsetWidth / 2;
      const centerY = rect.height / 2 - stick.offsetHeight / 2;
      const dx = x - centerX;
      const dy = y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = rect.width / 2 - stick.offsetWidth / 2;

      if (distance < maxDistance) {
        stick.style.left = `${x}px`;
        stick.style.top = `${y}px`;
        setStickPosition({ x, y });
      }
    }
  };
  const alertyFire = () => {
    if (!autoMode) {
      {
        Swal.fire({ title: "Auto Mode Activated !!! ", icon: "warning" });
      }
    } else {
      {
        Swal.fire({ title: "Auto Mode Paused !!! ", icon: "warning" });
      }
    }
  };
  // ipAddress:string
  const forwardDrivetoArduino = async () => {
    const argument = { command: "forwardDrive", params: "" };
    const response = await axios.post(
      `http://localhost:5173/api/setMethods`,
      argument
    );
    console.log(await response.data);
  };
  const backwardDrivetoArduino = async () => {
    const argument = { command: "backwardDrive", params: "" };
    const response = await axios.post(
      `http://localhost:5173/api/setMethods`,
      argument
    );
    console.log(await response.data);
  };
  const leftDrivetoArduino = async () => {
    const argument = { command: "leftDrive", params: "" };
    const response = await axios.post(
      `http://localhost:5173/api/setMethods`,
      argument
    );
    console.log(await response.data);
  };
  const rightDrivetoArduino = async () => {
    const argument = { command: "rightDrive", params: "" };
    const response = await axios.post(
      `http://localhost:5173/api/setMethods`,
      argument
    );
    console.log(await response.data);
  };
  return (
    <>
      <NavigationBar />
      <div className="constainerDiv">
        <div className="controlPannel">
          <h1>
            {" "}
            position X: {stickPosition.x | 0} position Y: {stickPosition.y | 0}
          </h1>
        </div>
        <div className="JoystickConatiner">
          <div className="joyDiv">
            <div className="ButtonContainer">
              <button
                className="leftArrow"
                onClick={() => {
                  leftDrivetoArduino();
                }}
              >
                <IoIosArrowBack />
              </button>
              <button
                className="rightArrow"
                onClick={() => {
                  rightDrivetoArduino();
                }}
              >
                <IoIosArrowForward />
              </button>
              <button
                className="upArrow"
                onClick={() => {
                  forwardDrivetoArduino();
                }}
              >
                <AiOutlineArrowUp />
              </button>
              <button
                className="downArrow"
                onClick={() => {
                  backwardDrivetoArduino();
                }}
              >
                <IoIosArrowDown />
              </button>
              <button
                className="iconplace"
                onClick={() => {
                  setAutoMode(!autoMode), alertyFire();
                }}
                id={autoMode ? "activeAutoMode" : ""}
              >
                <TbSettingsAutomation />
              </button>
            </div>
            <div className="controlButtons">
              <div className="cntainerButtons">
                <button
                  className="distanceDetector"
                  onClick={() => setToggleDistance(!toggleDistance)}
                  id={toggleDistance ? "activeBtnDis" : ""}
                >
                  <RiPinDistanceFill />
                </button>
                <button
                  className="fireDetector"
                  onClick={() => setToggleFiredec(!toggleFiredec)}
                  id={toggleFiredec ? "activeBtnFiredec" : ""}
                >
                  <FaFireExtinguisher />
                </button>
              </div>
            </div>
            <div
              className="onOffButton"
              onClick={() => setToggleMenu(!toggleMenu)}
              id={toggleMenu ? "activeOnOff" : ""}
            >
              <IoMdRadioButtonOn />
            </div>
            <div
              className="joystick"
              onMouseMove={handleMouseMove}
              ref={joystickRef}
            >
              <div
                className="stick"
                onMouseDown={handleStickMouseDown}
                onMouseUp={handleMouseUp}
                ref={stickRef}
                style={{ left: stickPosition.x, top: stickPosition.y }}
              ></div>
            </div>
          </div>
        </div>
        <Ownership />
      </div>
    </>
  );
};

export default ControllerBuild;
