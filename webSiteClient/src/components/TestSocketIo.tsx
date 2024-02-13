import React, { ChangeEvent, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup,useMapEvents  } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import 'C:/misha/reactNodeJsWorks/ArmyProjectDroneRecognition/webSiteClient/src/mapStyle.css'
import axios from 'axios';
import { BsCloudUpload } from 'react-icons/bs';
import { GiCctvCamera } from 'react-icons/gi';
import Select from "react-select";
interface Marker {
  lat: number;
  lng: number;
}
interface Option {
  value: string;
  label: string;
}
const customIcon = new Icon({
  iconUrl: 'src/components/images/pointerMap.png',
  iconSize: [50, 50],
  iconAnchor: [15, 30], // Center of the icon bottom edge
});
function App() {
  const [userName, setUserName] = useState('');
  const [activeContent, setActiveContent] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [selectedOptions, setSelectedOptions] = useState<Option[] | undefined>();;
  const [loading, setLoading] = useState(true);
  const [backehandData,setbackehandData]=useState([{
    _id: '12345'
  }]);
  const optionList: Option[] = [
    { value: "Ramat David (Wing 1)", label: "Ramat David (Wing 1)" },
    { value: "Palmaḥim (Wing 30)", label: "Palmaḥim (Wing 30)" },
    { value: "Tel Nof (Wing 8)", label: "Tel Nof (Wing 8)" },
    { value: "Hatzerim (Wing 4)", label: "Hatzerim (Wing 4)" },
    { value: "Hatzerim (Wing 6)", label: "Hatzerim (Wing 6)" },
    { value: "Nevatim (Wing 28)", label: "Nevatim (Wing 28)" },
    { value: "Ramon (Wing 25)", label: "Ramon (Wing 25)" },
    { value: "Ovda (Wing 10)", label: "Ovda (Wing 10)" }
  ];
  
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
  const handleSelect=(data:Option[])=> {
    setSelectedOptions(data);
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
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data', // Axios will automatically generate the boundary string
          },
        });
        if(response){
          if(response.status===200){
            const userId=response.data.fielMy._id;
            setbackehandData(prevData => [
              ...prevData,
              { date:response.data.fielMy.date,ready: response.data.fielMy.ready,_id:response.data.fielMy._id,pathF:response.data.fielMy.pathF,videoName:response.data.fielMy.videoName} // Adding a new item with the nextId and provided name
          ]);
          }
          const encodedFileName = encodeURIComponent(file.name);
          console.log('kykyyyyy',response.data.fielMy._id);
          const res = await axios.get(`http://127.0.0.1:5000/api/data/?file=${encodedFileName}&id=${response.data.fielMy._id}`);
          // const userFound=backehandData.find(el => el._id ===response.data.fielMy._id);
          setbackehandData(prevData => prevData.map(item => {
            if (item._id === response.data.fielMy._id) {
              return { ...item, ready: true };
            }
            return item;
          }));
          setLoading(false);
          // window.location.reload();
          console.log(res);
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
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
        <button  className="add-cam-button" onClick={()=>setActiveContent(true)}><BsCloudUpload/></button>
        <button  className="inspact-cam-button"onClick={()=>setActiveContent(false)}><GiCctvCamera /></button>
      </div>
      {activeContent === true && <div  className="content">
      <div className="info-group">
        <h2>Choose IAF Base</h2>
        <div className="dropdown-container">
          <Select
            options={optionList}
            placeholder="Select Base"
            value={selectedOptions}
            onChange={handleSelect}
            isSearchable={true}
            isMulti
          />
        </div>
      </div>
      <div className="info-group">
          <label htmlFor="username">Add Reason:</label>
          <input className='TextInfo' type="text" id="username" name="username" required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}/>
      </div>
      <div className="info-group">
      <label htmlFor="username">Camera Path/Port:</label>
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
    </div>}
      {activeContent === false && <div id="content2" className="content">
        <p>This is content 2.</p>
    </div>}
    </div>
    <div className='main-Map-Screen'>
      {/* style={{ height: '100%', width: '100%' }} */}
      <MapContainer  className ='map-display'center={[31.5, 35]} zoom={8} maxZoom={17} minZoom={7} >
        <TileLayer
          url="http://localhost:8000/zzz/clients/mapData/{z}/{x}/{y}.png" // Adjust the URL to match your server endpoint
        />
      {markers.map((marker, index) => (
          <Marker key={index} position={[marker.lat, marker.lng]} icon={customIcon}>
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

export default App;
