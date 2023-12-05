import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import {GoSearch} from 'react-icons/go';
import {BsCloudUpload}  from 'react-icons/bs';
import axios from "axios";
import NavigationBar from './NavigationBar'
import { Progress } from "semantic-ui-react";
import "react-sweet-progress/lib/style.css";
import { Navigate, useNavigate } from 'react-router-dom';
import Ownership from './Ownership'
function mainInfoScreen() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [fileURL, setFileURL] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [clicked,setclicked]=useState(false);
  // const [vidId,setVidId]=useState('');
  const currentTimestamp = Date.now();
  const [timestamp, setTimestamp] = useState('');
  const [backehandData,setbackehandData]=useState([]);

  useEffect(()=>{
    async function start() {
      let userName ='';
      const storedData = localStorage.getItem('name');
      if(storedData){
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      const data = await fetch(`${API_URL}/allFiles?message=${encodeURIComponent(userName)}`, {
        method: 'GET'
      }).then(response => response.json()).then(data => {setbackehandData(data);
      }).catch((err) => console.log(err))
      
  }
  start();
  },[])
  console.log(backehandData);
  const navigate=useNavigate();
  const refreshPage = (nav: string)=>{
    navigate(nav);
    }
    const handleTheVidiD=(pathF:string)=>{
      localStorage.removeItem("fileName");
      localStorage.setItem("id", JSON.stringify(pathF));
    }
  const makeDivFromData=()=>{
    return(<>{backehandData.map((gett:any,index)=>
      <div className="gettInfo"key={index}>
        <div className="VideoPlays" onClick={()=>{refreshPage('/VideoPlay'),handleTheVidiD(gett.pathF)}}>
        {gett.date}
        </div>
      </div>
      )}</>)

  }
  const handleFileChange =async  (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      let userName ='';
      const formData = new FormData();
      const storedData = localStorage.getItem('name');
      if(storedData){
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      formData.append('message', userName);
      formData.append('file', file);
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data', // Axios will automatically generate the boundary string
          },
        });
        if(response){
          console.log('File uploaded successfully:', response);
          const encodedFileName = encodeURIComponent(file.name);
          const res = await axios.get(`http://127.0.0.1:5000/api/data/?file=${encodedFileName}`);
          console.log(res);
          
        }
        window.location.reload();
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  };
  const convertTime=(timestamp:number)=>{
    const date = new Date(timestamp);
    setTimestamp(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`);
  }
  const handleGetEditedFIle = async (e: React.FormEvent) => {
    const fileName = '1698615665765_180386 (1080p).mp4';
    console.log('hello');

    try {
      setclicked(true);
      const response = await axios.get(`${API_URL}/getEdited?fileName=${fileName}`,{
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
      convertTime(currentTimestamp)
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };
  const handleButtonClick = () => {
    
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Trigger the file input click event
    }
  };

  return (
    <>
    <NavigationBar />
        <div className="contant">
            <div className="searchPlace">
                <div className="containersearch">
                    <input type="text" className="search-input" placeholder="Search..."/>
                    <button className="search-button"><GoSearch/></button>
                    <button  className="clear-button" onClick={handleButtonClick}><BsCloudUpload/>
                    <input
                            name="file"
                            type="file"
                            onChange={handleFileChange}
                            ref={fileInputRef}
                            style={{ display: 'none' }} // Hide the default file input
                        />
                    </button>
                </div>
            </div>
            
            <div className="contantPlace">
              {makeDivFromData()}
                  {loading && clicked&&backehandData ? (
                    
                    console.log("status:"+loading),
                    <div className="spinner"></div>
                  ) : (    
                    <div className="contantVid">
                      <div className="VideoTime">{timestamp}</div>
                    </div>
                  )}
                </div>
                
            </div>
        {/* </div> */}
        <Ownership/>
    </>
    
  )
}

export default mainInfoScreen
