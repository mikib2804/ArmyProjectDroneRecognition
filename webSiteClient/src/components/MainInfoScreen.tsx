import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { GoSearch } from "react-icons/go";
import { BsCloudUpload } from "react-icons/bs";
import axios from "axios";
import NavigationBar from "./NavigationBar";
import { FaTrashCan } from "react-icons/fa6";
import "react-sweet-progress/lib/style.css";
import { Navigate, useNavigate } from "react-router-dom";
import Ownership from "./Ownership";
import { CiCircleCheck } from "react-icons/ci";
import { MdEdit } from "react-icons/md";
import { FaCamera } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";

function mainInfoScreen() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const API_URL = process.env.NODE_JS_PATH;
  // const API_URL = "http://localhost:8000/zzz/clients";
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  // const [vidId,setVidId]=useState('');
  const currentTimestamp = Date.now();

  const [timestamp, setTimestamp] = useState("");
  const [backehandData, setbackehandData] = useState([
    {
      _id: "12345",
    },
  ]);

  useEffect(() => {
    const controller = new AbortController();
    async function start() {
      let userName = "";
      const storedData = localStorage.getItem("name");
      const id = localStorage.getItem("id");
      if (storedData) {
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      const data = await fetch(
        `${API_URL}/allFiles?message=${encodeURIComponent(userName)}`,
        {
          method: "GET",
        }
      )
        .then((response) => response.json())
        .then((data) => {
          setbackehandData(data);
          return () => {
            controller.abort();
          };
        })
        .catch((err) => console.log(err));
    }
    start();
  }, []);
  // console.log('data',backehandData);
  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const handleTheVidiD = (pathF: string, id: string) => {
    // localStorage.removeItem("fileName");
    localStorage.setItem("fileName", JSON.stringify(pathF));
    localStorage.setItem("id", JSON.stringify(id));
  };
  const makeDivFromData = () => {
    if (!search) {
      return (
        <>
          {backehandData.map((gett: any, index) => (
            <div className="gettInfo" key={index}>
              {<>{console.log("thelog", gett)}</>}
              <div
                className="VideoPlays"
                onClick={() => {
                  refreshPage("/VideoPlay"),
                    handleTheVidiD(gett.pathF, gett._id);
                }}
              >
                <div className="nameAndDateContainer">
                  <div className="vidName">
                    {gett.videoName && gett.videoName.length >= 20 ? (
                      <span>{gett.videoName.slice(0, 15)}...</span>
                    ) : (
                      <span>{gett.videoName}</span>
                    )}
                  </div>
                  <div className="dateVid">{gett.date}</div>
                </div>
                {!gett.ready ? (
                  <div className="loader"></div>
                ) : (
                  <>
                    <div className="statusContainner">
                      {/* className={'CiCircleCheckStl'} */}
                      <CiCircleCheck />
                      <MdEdit />
                      <FaTrashCan />
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </>
      );
    } else {
      return (
        <>
          {backehandData
            .filter((item: any) =>
              (item.date + item.videoName)
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((gett: any, index) => (
              <div className="gettInfo" key={index}>
                {<>{console.log("thelog", gett)}</>}
                <div
                  className="VideoPlays"
                  onClick={() => {
                    refreshPage("/VideoPlay"),
                      handleTheVidiD(gett.pathF, gett._id);
                  }}
                >
                  <div className="nameAndDateContainer">
                    <div className="vidName">
                      {gett.videoName && gett.videoName.length >= 20 ? (
                        <span>{gett.videoName.slice(0, 15)}...</span>
                      ) : (
                        <span>{gett.videoName}</span>
                      )}
                    </div>
                    <div className="dateVid">{gett.date}</div>
                  </div>
                  {!gett.ready ? (
                    <div className="loader"></div>
                  ) : (
                    <>
                      <div className="statusContainner">
                        {/* className={'CiCircleCheckStl'} */}
                        <CiCircleCheck />
                        <MdEdit />
                        <FaTrashCan />
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
        </>
      );
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      console.log(file.name);
      let userName = "";
      const formData = new FormData();
      const storedData = localStorage.getItem("name");
      if (storedData) {
        const userData = JSON.parse(storedData);
        userName = userData.userName;
      }
      formData.append("message", userName);
      formData.append("file", file);
      try {
        const response = await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data", // Axios will automatically generate the boundary string
          },
        });
        if (response) {
          if (response.status === 200) {
            const userId = response.data.fielMy._id;
            setbackehandData((prevData) => [
              ...prevData,
              {
                date: response.data.fielMy.date,
                ready: response.data.fielMy.ready,
                _id: response.data.fielMy._id,
                pathF: response.data.fielMy.pathF,
                videoName: response.data.fielMy.videoName,
              }, // Adding a new item with the nextId and provided name
            ]);
          }
          const encodedFileName = encodeURIComponent(file.name);
          console.log("kykyyyyy", response.data.fielMy._id);
          const res = await axios.get(
            `http://127.0.0.1:5000/api/data/?file=${encodedFileName}&id=${response.data.fielMy._id}`
          );
          // const userFound=backehandData.find(el => el._id ===response.data.fielMy._id);
          setbackehandData((prevData) =>
            prevData.map((item) => {
              if (item._id === response.data.fielMy._id) {
                return { ...item, ready: true };
              }
              return item;
            })
          );
          setLoading(false);
          // window.location.reload();
          console.log(res);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };
  const convertTime = (timestamp: number) => {
    const date = new Date(timestamp);
    setTimestamp(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(date.getDate()).padStart(2, "0")} ${String(
        date.getHours()
      ).padStart(2, "0")}:${String(date.getMinutes()).padStart(
        2,
        "0"
      )}:${String(date.getSeconds()).padStart(2, "0")}`
    );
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
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              id="search"
              role="searchbox"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="search-button">
              <FaCamera />
            </button>
            <button className="clear-button" onClick={handleButtonClick}>
              <BsCloudUpload />
              <input
                name="file"
                type="file"
                onChange={handleFileChange}
                ref={fileInputRef}
                style={{ display: "none" }} // Hide the default file input
              />
            </button>
          </div>
        </div>

        <div className="contantPlace">
          {/* <img className='imgSpider'  src="src\components\images\Screenshot_1.png" alt="Girl in a jacket"/>  */}
          {makeDivFromData()}
          {/* <div className="contantVid">
                  <div className="VideoTime">{timestamp}</div>
                </div> */}
        </div>
      </div>
      {/* </div> */}
      <Ownership colorcondition="white" />
    </>
  );
}

export default mainInfoScreen;
