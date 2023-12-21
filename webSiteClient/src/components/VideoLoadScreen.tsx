import React, { useEffect, useState } from 'react'
import '../VideoLoadScreen.css'
import Ownership from './Ownership'
import NavigationBar from './NavigationBar'
import axios from 'axios';
import {GiReturnArrow} from 'react-icons/gi'
import { Navigate, useNavigate } from 'react-router-dom';
import {AiFillHome} from 'react-icons/ai'


function VideoLoadScreen() {
  const [clicked,setclicked]=useState(false);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [loading, setLoading] = useState(true);
  const [backehandData,setbackehandData]=useState([]);
  const [fileURL, setFileURL] = useState<string | null>(null);
  const navigate=useNavigate();
  const refreshPage = (nav: string)=>{
    navigate(nav);
    }
  useEffect(() => {
    async function start() {
      const fileId = localStorage.getItem('id');
      if (fileId) {
        try {
          const response = await fetch(`${API_URL}/getEdited?message=${encodeURIComponent(fileId)}`, {
            method: 'GET',
          })
          if (response.ok) {
            const arrayBuffer = await response.arrayBuffer();
            const blob = new Blob([arrayBuffer]);
            const objectURL = URL.createObjectURL(blob);
            console.log(objectURL);
            setFileURL(objectURL);
            
          } else {
            console.error('Error fetching data:', response.status);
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
  

console.log(backehandData);



  const handleGetEditedFIle = async (e: React.FormEvent) => {
    const fileId =  localStorage.getItem('id');
    console.log('hello');

    try {
      setclicked(true);
      const response = await axios.get(`${API_URL}/getEdited?id=${fileId}`,{
        responseType: 'arraybuffer',
        
        // Set responseType to 'arraybuffer' to receive binary data
      });
      setTimeout(() => {
        console.log('loading');
        setLoading(false);
      }, 2000);
      console.log('Response data:', response.data);
      console.log('Content-Type:', response.headers['content-type']);
      const blob = new Blob([response.data]);
      const objectURL = URL.createObjectURL(blob);
      console.log(objectURL);
      setFileURL(objectURL);
      // convertTime(currentTimestamp)
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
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
                Thinner Div Content
                </div>
                
              </div>
              <div className='returnBtn' onClick={()=>refreshPage('/main')}> <AiFillHome/></div>
                <Ownership/>
            
        </div>
        
    </>
    
  
  
  );
}

export default VideoLoadScreen;