import React, { ChangeEvent, useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup,useMapEvents  } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import 'C:/misha/reactNodeJsWorks/ArmyProjectDroneRecognition/webSiteClient/src/mapStyle.css'
import axios from 'axios';
import { BsCloudUpload } from 'react-icons/bs';
import { GiCctvCamera } from 'react-icons/gi';
import Select from "react-select";
import { CiCircleCheck } from 'react-icons/ci';
import { MdEdit } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
interface Marker {
  lat: number;
  lng: number;
}
interface Position {
  x: number;
  y: number;
  z: number;
}
interface Option {
  value: string;
  label: string;
  x: number;
  y: number;
  z: number;
}
const customIcon = new Icon({
  iconUrl: 'src/components/images/pointerMap.png',
  iconSize: [50, 50],
  iconAnchor: [15, 30], // Center of the icon bottom edge
});
function TestSocketIo() {
  const [documentation, setDocumentation] = useState('');
  const [activeContent, setActiveContent] = useState(true);
  const [button1Clicked, setButton1Clicked] = useState(true);
  const [button2Clicked, setButton2Clicked] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [selectedOption, setSelectedOption] = useState<Option| undefined>();
  const [selectedPosition, setSelectedPosition] = useState<Position| undefined>();
  const [loading, setLoading] = useState(true);
  const [positoionList, setPositoionList] = useState<Option[]>([]);
  const [optionList, setOptionList] = useState<Option[]>([]);
  const [backehandData,setbackehandData]=useState([{
    _id: '12345'
  }]);
  useEffect(() => {
    async function start() {
        try {
            const response = await fetch(`${API_URL}/baseData`, {
                method: 'GET'
            });
            const data = await response.json();
            console.log(data);
            data.forEach((item: { value: string; label: string; z: number;x: number;y: number }) => {
                console.log(item);
                setOptionList(optionList => [...optionList, { value: item.value, label: item.label,z:item.z,x:item.x,y:item.y }]);
            });
            const storedData = localStorage.getItem('name');
            var userName='';
            if(storedData){
              const userData = JSON.parse(storedData);
              userName = userData.userName;
            }
            const csmRes = await fetch(`${API_URL}/allFiles?message=${encodeURIComponent(userName)}`, {
              method: 'GET'
            })
            const csmData = await csmRes.json();
            csmData.forEach((item:any) => {
              data.forEach((base:{ value: string; label: string; z: number;x: number;y: number }) => {
                if(item.base===base.value){
                  setPositoionList(positoionList => [...positoionList, { value: base.value, label: base.label,z:base.z,x:base.x,y:base.y }]);
                }
              });
          });
          
        } catch (error) {
            console.log(error);
        }
    }
    start();
}, []);

  const [markers, setMarkers] = useState<Marker[]>([]);
  const handleClick = (e: any) => {
    const { lat, lng } = e.latlng;
    setMarkers([...markers, { lat, lng }]);
  };
  const MapClickHandler = () => {
    useMapEvents({
      click: (e) => {
        handleClick(e);
      },
    });
    return null;
  };
  const handleButtonClick = () => {
    
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Trigger the file input click event
    }
  };
  const handleSelect=(data: Option | any)=> {
    setSelectedOption(data);
  }

  const handleFileChange =async  (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      console.log(file.name);
      let userName ='';
      const formData = new FormData();
      const storedData = localStorage.getItem('name');
      if(storedData){
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      formData.append('message', userName);
      formData.append('file', file);
      if(selectedOption){
        formData.append('baseName', selectedOption.value);
      }
      if(documentation){
        formData.append('cam_documentation', documentation);
      }
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data', // Axios will automatically generate the boundary string
          },
        });
        if(response){
          if(response.status===200){
            const userId=response.data.fielMy._id;
            if(selectedOption){
              setPositoionList(positoionList => [...positoionList, { value: selectedOption.value, label: selectedOption.label,z:selectedOption.z,x:selectedOption.x,y:selectedOption.y }]);
            }
            setbackehandData(prevData => [
              ...prevData,
              { date:response.data.fielMy.date,ready: response.data.fielMy.ready,_id:response.data.fielMy._id,pathF:response.data.fielMy.pathF,videoName:response.data.fielMy.videoName} // Adding a new item with the nextId and provided name
          ]);
          }
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  };
  const handleButton1Click = () => {
    setActiveContent(true);
    setButton1Clicked(true);
    setButton2Clicked(false);
  };
  const showCamOnMap=async (baseName:string)=>{
    const response = await axios.get(`${API_URL}/mapZindex?message=${encodeURIComponent(baseName)}`);
    const data = response.data; // Assuming the response contains JSON data
    const  positions:Position= {
      x: 32.671,
      y: 35.1942,
      z: 13
    }
    // setSelectedPosition(positions);
    
  }
  console.log(selectedPosition);
  const DisplayCams=()=>{
    return (
      <>
        {backehandData.map((gett: any, index: number) => (
            <div key={index} onClick={()=>{showCamOnMap(gett.base)}} className="dateVid" >
              
              {gett.date}
              <CiCircleCheck />
              <MdEdit/>
              <FaTrashCan />
          </div>
        ))}
      </>
    );
  };
  const handleButton2Click = async () => {
    let userName ='';
    const storedData = localStorage.getItem('name');
    const id= localStorage.getItem('id');
    if(storedData){
      const userData = JSON.parse(storedData);
      userName = userData.userName;
    }
    // const userFound=backehandData.find(el => el._id ===response.data.fielMy._id);
    const response = await axios.get(`${API_URL}/allFiles?message=${encodeURIComponent(userName)}`);
    const data = response.data; // Assuming the response contains JSON data
    console.log(data);
    
    setbackehandData(data);
    DisplayCams();
    setActiveContent(false);
    setButton1Clicked(false);
    setButton2Clicked(true);
  };


  
  return (
    <>
    <div className='map-container' >
    <div className='top-Map-Screen-titel'>
      <img src="src/components/images/Bamza_108.png" alt="Italian Trulli"/>
      <img src="src/components/images/IAF.png" alt="Italian Trulli"/>
    </div>
    <div className='cam-side-data'>
      <div className='buttonData'>
        <button  className={`add-cam-button ${button1Clicked ? 'clicked' : ''}`} onClick={()=>handleButton1Click()}><BsCloudUpload/></button>
        <button  className={`inspact-cam-button ${button2Clicked ? 'clicked' : ''}`}onClick={()=>handleButton2Click()}><GiCctvCamera /></button>
      </div>
      {activeContent === true && <div  className="content">
      <div className="info-group">
        <h2>Choose IAF Base</h2>
        <div className="dropdown-container">
          <Select
            options={optionList}
            placeholder="Select Base"
            value={selectedOption}
            onChange={handleSelect}
            isSearchable={true}
            isMulti={false}
          />
        </div>
      </div>
      <div className="info-group">
          <label htmlFor="username">Add Reason:</label>
          <input className='TextInfo' type="text" id="username" name="username" required
            value={documentation}
            onChange={(e) => setDocumentation(e.target.value)}/>
      </div>
      <div className="info-group">
      <label htmlFor="username">Camera Path/Port:</label>
        <button  disabled={!documentation||!selectedOption} className="file-button" onClick={handleButtonClick}><BsCloudUpload/>
            <input
                name="file"
                type="file"
                onChange={handleFileChange}
                ref={fileInputRef}
                style={{ display: 'none' }} // Hide the default file input
                />
        </button>
        </div>
    </div>}
      {activeContent === false && <div id="content2" className="content">
      <p style={{ color: "white" }}>Camera Display Bar.</p>
        <div className="serach-Cam">
          <label htmlFor="username">Search For camera:</label>
          <input className='Cam-Info' placeholder="Enter Base here" type="text" id="username" name="username" required
          
            value={documentation}
            onChange={(e) => setDocumentation(e.target.value)}/>
          </div>
        {DisplayCams()}
    </div>}
    </div>
    <div className='main-Map-Screen'>
      {/* style={{ height: '100%', width: '100%' }} */}
      <MapContainer  className ='map-display'center={[31.5, 35]} zoom={8} maxZoom={17} minZoom={7} >
        <TileLayer
          url="http://localhost:8000/zzz/clients/mapData/{z}/{x}/{y}.png" // Adjust the URL to match your server endpoint
        />
      {positoionList.map((marker, index) => (
          <Marker key={index} position={[marker.x, marker.y]} icon={customIcon}>
            <Popup >Camera {index + 1} configuration
            <form className="fileLoad-form">
                  <div className="fileLoad-group">
                      <label htmlFor="username">Camera Path/Port:</label>
                      {/* <input className='TextInfo' type="text" id="username" name="username" required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}/> */}
                      <button  className="file-button" onClick={handleButtonClick}><BsCloudUpload/>
                        <input
                                name="file"
                                type="file"
                                onChange={handleFileChange}
                                ref={fileInputRef}
                                style={{ display: 'none' }} // Hide the default file input
                            />
                      </button>
                  </div>
                  
              </form>
            </Popup>
          </Marker>
        ))}
        <MapClickHandler />
      </MapContainer>
    </div>
    </div>
    
    
    </>
  );
  
}

export default TestSocketIo;
