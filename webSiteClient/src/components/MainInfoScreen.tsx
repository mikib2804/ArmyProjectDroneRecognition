import React, { ChangeEvent, useRef, useState } from "react";
import {GoSearch} from 'react-icons/go';
import {BsCloudUpload}  from 'react-icons/bs';
import axios from "axios";
function mainInfoScreen() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = 'http://localhost:8000/zzz/clients';
  const [fileURL, setFileURL] = useState<string | null>(null);
  const [fileName,setFileName]=useState('');
  const handleFileChange =async  (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data', // Axios will automatically generate the boundary string
          },
        });
        console.log('File uploaded successfully:', response);
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  };
  const handleGetEditedFIle = async (e: React.FormEvent) => {
    const fileName = '1698615665765_180386 (1080p).mp4';
    console.log('hello');
    
    try {
      const response = await axios.get(`${API_URL}/getEdited?fileName=${fileName}`,{
        responseType: 'arraybuffer',
        // Set responseType to 'arraybuffer' to receive binary data
      });
      console.log('Response data:', response.data);
      console.log('Content-Type:', response.headers['content-type']);
      const blob = new Blob([response.data]);
      const objectURL = URL.createObjectURL(blob);
      console.log(objectURL);
      
      setFileURL(objectURL);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Trigger the file input click event
    }
  };
  return (
    <>
    {/* <div className="sahiImg" >
        <img src="src\components\images\logo.png" alt="Girl in a jacket"/>
    </div> */}
        <div className="contant">
            <div className="searchPlace">
                <div className="containersearch">
                    <input type="text" className="search-input" placeholder="חיפוש..."/>
                    <button className="search-button"><GoSearch/></button>
                    <button  className="clear-button" onClick={handleButtonClick}><BsCloudUpload/>
                    <input
                            name="file"
                            type="file"
                            onChange={handleGetEditedFIle}
                            ref={fileInputRef}
                            style={{ display: 'none' }} // Hide the default file input
                        />
                    </button>
                </div>
            </div>
            <div className="contantPlace">
              <div className="VideoPlays"></div>
                {fileURL && (
                  <div className="videoDiv">
                    <video  width="100%" height="100%" controls>
                      <source src={fileURL} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
            </div>
        </div>
        <div className="footer-content">
          <p className="textContant">Created by Michael Banker &copy; 2023. All rights reserved.</p>
      </div>
    </>
    
  )
}

export default mainInfoScreen











{/* <div className="PageConatinser">
        <div className="all">
            <input className="inputline"
                type="text"
                placeholder="Search..."
                // value={searchTerm}
                // onChange={(e) => {
                //   setSearchTerm(e.target.value);
                //   handleSearch(e.target.value);
                // }}
            />
        </div>
        <div className="buttonPlace">
            <button className="addNew">Button 1</button>
            <button className="chengeExist">Button 2</button>
        </div>
    </div> */}