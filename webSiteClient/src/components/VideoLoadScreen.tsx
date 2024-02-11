import React, { useEffect, useState ,useRef } from 'react'
import '../VideoLoadScreen.css'
import Ownership from './Ownership'
import NavigationBar from './NavigationBar'
import axios from 'axios';
import {GiReturnArrow} from 'react-icons/gi'
import { Navigate, useNavigate } from 'react-router-dom';
import {AiFillHome} from 'react-icons/ai'
import { Buffer } from 'buffer';
import io from "socket.io-client";

function VideoLoadScreen() {
  const [clicked,setclicked]=useState(false);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [droneData,setDroneData]=useState([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentBlobUrl = useRef<string | null>(null);
  const [frame,setframe]=useState('');
  const socket=io("http://localhost:5000");
  // const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);
  // const socket=io("http://localhost:5000");
  const navigate=useNavigate();
  const refreshPage = (nav: string)=>{
    navigate(nav);
    }

    useEffect( () =>{
      async function start() 
      {
        // ,{autoConnect: false, reconnection: true, forceNew: false}
      const encodedFileName = encodeURIComponent('video (1080p).mp4');
      
      const message={data: {
              file: {encodedFileName},
              id: "65bf488772af4d8dde4714ab"
            }};
      socket.emit('client_video_message', message);
      socket.on('message_from_server', (newmessage) => {
          // setReceivedMessage(message);
          console.log(newmessage);
      });
      socket.on('video_chunk', (data) => 
      {     
        // console.log('getting data');
        setframe("data:image/jpeg;base64," + data);
      });
      // if(window.location.href!=='http://localhost:5173/VideoPlay'){
      //     console.log(window.location.href);
      //     socket.emit('disconnectclient', 'stopFunction');
      //     // socket.off('client_video_message');
      //     socket.disconnect();
      //     // socket.disconnect();
      //   }
      return () => {
        // if(window.location.href!=='http://localhost:5173/VideoPlay'){
        //   console.log(window.location.href);
        //   socket.emit('disconnectclient', 'stopFunction');
        //   // socket.off('client_video_message');
        //   socket.disconnect();
        //   // socket.disconnect();
        // }
        console.log('in return');
        socket.disconnect();
      };
      }
      start();

    }, []);

const handleDisconnect=()=>{
    console.log('disconnectclient');
    socket.emit('disconnectclient', 'stopFunction');
    //socket.disconnect();
    //setTimeout(() => {
    //  console.log('page refreshed')
      refreshPage('/main');
    //}, 1000);
   
    //socket.disconnect(); // Disconnect the socket
}

// console.log(backehandData);
const mapDivsByDroneData = () => {
  return (
    <>
      {droneData.map((gett: any, index: number) => {
        // Assuming `gett.buffer` is a Buffer object
        const base64Image = `data:image/png;base64,${Buffer.from(gett.buffer.data).toString('base64')}`;
        console.log(base64Image);
        return (
          <div className="droneDetectDataContainer" key={index}>
            {/* {console.log('thelog', gett.buffer)} */}
            <div className=' textContantContainer '>
              drone number {index} detected 
              drone detection level is {gett.confLevel}%<br/>
              found at (to add)
            </div>
            <div className='imgContantContainer'>
              <img
                src={base64Image}
                style={{ maxWidth: '100px', maxHeight: '100px' }}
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
        <NavigationBar/>
            <div className="container">
              <div className='contantContainer'>
              <div className="video-container">
              {/* <video id="videoPlayer" controls width="640" height="360"></video> */}
              {/* <video className='kyky' ref={(ref) => setVideoRef(ref)} autoPlay /> */}
              {frame ? (
                  <img
                  src={frame}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  />
                      ):
                      <div className="loader"></div> 
                      }
                    
                </div>
                <div className="thin-div">
                {mapDivsByDroneData()}
                </div>
                
              </div>
              <div className='returnBtn' onClick={()=>handleDisconnect()}> <AiFillHome/></div>
                <Ownership/>
            
        </div>
        
    </>
    
  
  
  );
}

export default VideoLoadScreen;