import React, { useState, useRef, useEffect } from 'react';
import { AiOutlineArrowUp } from 'react-icons/ai';
import { IoIosArrowBack,IoIosArrowForward,IoIosArrowDown } from "react-icons/io";
import '../ControllerBuild.css';
import Ownership from './Ownership';
import { RiPinDistanceFill } from "react-icons/ri";
import NavigationBar from './NavigationBar';
import '../joystickDes.css';
import { TbSettingsAutomation } from "react-icons/tb";
import { FaFireExtinguisher } from "react-icons/fa";
import Swal from 'sweetalert2'
import { IoMdRadioButtonOn } from "react-icons/io";
import axios from 'axios';

const ControllerBuild: React.FC = () => {
  const [stickPosition, setStickPosition] = useState({ x: 0, y: 0 });
  const [isStickActive, setIsStickActive] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);
  const [toggleDistance, setToggleDistance] = useState(false);
  const [toggleFiredec, setToggleFiredec] = useState(false);
  const [ipInputStr, setipInputStr] = useState('');
  const [autoMode, setAutoMode] = useState(false);
  const joystickRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Centering the stick initially
    if (joystickRef.current && stickRef.current) {
      const joystickRect = joystickRef.current.getBoundingClientRect();
      const stickRect = stickRef.current.getBoundingClientRect();

      const centerX = (joystickRect.width - stickRect.width) / 2;
      const centerY = (joystickRect.height - stickRect.height) / 2;

      setStickPosition({ x: centerX, y: centerY });
    }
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
  const alertyFire=()=>{
    if(!autoMode){
      {Swal.fire({ title: "Auto Mode Activated !!! ",
      icon: "warning"});}
    }
    else{
      {Swal.fire({ title: "Auto Mode Paused !!! ",
      icon: "warning"});}
    }
  }
  // ipAddress:string
  const connecttoArduino=async ()=>{
    const argument={command:'connect',params:''}
    console.log(ipInputStr)
    const response = await axios.post(`http://localhost:5173/api/setMethods`,argument);
    console.log(await response.data.fileData);
  }
  return (
    <>
      <NavigationBar />
      <div className='constainerDiv'>
      <div className='controlPannel'>
            <h1> position X: {stickPosition.x| 0} position Y: {stickPosition.y| 0}</h1>
          </div>
        <div className='JoystickConatiner'>
        <div className='connect'>
        <label htmlFor="ipAddress">Arduino Ip Address:</label>
        <input type="text" id="ipAddress" name="ipAddress" onChange={(e)=>setipInputStr(e.target.value)}
        value={ipInputStr}/> 
        <button className='connectbtn'onClick={()=>{connecttoArduino()}}></button>
        </div>
          <div className='joyDiv'>
            <div className='ButtonContainer'>
              <button className='leftArrow'><IoIosArrowBack/></button>
              <button className='rightArrow'><IoIosArrowForward/></button>
              <button className='upArrow'><AiOutlineArrowUp/></button>
              <button className='downArrow'><IoIosArrowDown/></button>
              <button className='iconplace' onClick={()=>{setAutoMode(!autoMode),alertyFire()}}id={autoMode?'activeAutoMode':''}><TbSettingsAutomation/></button>
                          </div>
            <div className='controlButtons'>
              <div className='cntainerButtons'>
                <button className='distanceDetector'onClick={() => setToggleDistance(!toggleDistance)} id={toggleDistance?'activeBtnDis':''}><RiPinDistanceFill/></button>
                <button className='fireDetector'onClick={() => setToggleFiredec(!toggleFiredec)} id={toggleFiredec?'activeBtnFiredec':''}><FaFireExtinguisher/></button>
              </div>
            </div>
            <div className='onOffButton' onClick={() => setToggleMenu(!toggleMenu)} id={toggleMenu?'activeOnOff':''}><IoMdRadioButtonOn/></div>
          <div
            className='joystick'
            onMouseMove={handleMouseMove}
            ref={joystickRef}
          >
            <div
              className='stick'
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
