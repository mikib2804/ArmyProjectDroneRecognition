import React, { useEffect, useState } from 'react'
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
  const [loading, setLoading] = useState(true);
  const [droneData,setDroneData]=useState([]);
  const [fileURL, setFileURL] = useState<string | null>(null);
  const navigate=useNavigate();
  const refreshPage = (nav: string)=>{
    navigate(nav);
    }
  useEffect(() => {
    async function start() {
      const socket=io("http://localhost:8000");
      socket.on("Data", (data) => {
        console.log(data);
      });
      socket.on("Temperature", (data) => {
        console.log(data);
      });
      socket.emit("Realtime", "Realll");
      const fileName = localStorage.getItem('fileName');
      const fileId=localStorage.getItem('id');
      console.log(fileName);
      if (fileName&&fileId) {
        try {
          const response = await axios.get(`${API_URL}/getEdited?message=${encodeURIComponent(fileName + ',' + fileId)}`);
          console.log(await response.data.fileData);
          if (response) {
            const bufferData = response.data.fileData.file.data; // Assuming data is the property containing buffer data
            const arrayBuffer = new Uint8Array(bufferData).buffer; // Converting Buffer to ArrayBuffer
            const blob = new Blob([arrayBuffer]); // Create Blob from ArrayBuffer
            const objectURL = URL.createObjectURL(blob)
            // console.log(objectURL);
            setFileURL(objectURL);
            setDroneData(await response.data.fileData.droneData);
          } else {
            console.error('Error fetching data:', response);
          }
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      } else {
        console.log('No fileId found in localStorage');
      }
    }
    start();
  }, []);
  const imageFromBuffer=(buffer: Buffer)=>{
    var buf = buffer;
    var imageElem = document.createElement('img');
    imageElem.src = 'data:image/jpeg;base64,' + buf.toString('base64');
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
                {fileURL ? (
                    <video  width="95%" height="95%"  controls>
                            <source src={fileURL} type="video/mp4" />
                        </video>
                        ):
                        <div className="loader"></div> 
                        }
                </div>
                <div className="thin-div">
                {mapDivsByDroneData()}
                </div>
                
              </div>
              <div className='returnBtn' onClick={()=>refreshPage('/main')}> <AiFillHome/></div>
                <Ownership/>
            
        </div>
        
    </>
    
  
  
  );
}

export default VideoLoadScreen;