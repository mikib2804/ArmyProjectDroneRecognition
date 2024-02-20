import React, { useEffect, useState ,useRef } from 'react'
import '../MapVideoHolder.css'
import Ownership from './Ownership'
import NavigationBar from './NavigationBar'
import axios from 'axios';
import {GiReturnArrow} from 'react-icons/gi'
import { Navigate, useNavigate } from 'react-router-dom';
import {AiFillHome} from 'react-icons/ai'
import { Buffer } from 'buffer';
import {io,Socket} from "socket.io-client";


function StreamVideoDiv(props:{socket:Socket,startEffect:boolean}) {
    const [frame,setframe]=useState('');
    const [colosed,setclosed]=useState(false);
    var {socket,startEffect}=props;
    // const socket=io("http://localhost:5000");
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
        return () => {
          console.log('in return');
          socket.disconnect();
        //   handleDisconnect();
        };
        }
        if(startEffect===true){
            start();
        }

        
      }, []);
      
        // useEffect(()=>{
        //     console.log('in useEffect');
        //     if(closed){
        //         handleDisconnect();
        //         startEffect=false;
        //     }
        //     setframe('');
        //   },[colosed]);
      
    const handleDisconnect=()=>{
    console.log('disconnectclient');
    socket.emit('disconnectclient', 'stopFunction');
    }
  return (
    <>
    <div className='camDetection-container'>
        <div className="videoInPopUp">
            {frame ? (<img src={frame}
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
        <div className="detect-log">

        </div>
    </div>
    
    </>
    
    // <div className='returnBtn' onClick={()=>console.log('hi')}> <AiFillHome/></div>
    //   <Ownership/>
  
// </div>
  )
}

export default StreamVideoDiv;