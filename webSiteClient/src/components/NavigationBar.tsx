// NavigationBar.tsx
import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import "../css/NavigationBar.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { SidebarData } from "./SidebarData";
import MainInfoScreen from "./MainInfoScreen";
import "../css/MainInfoScreen.css";
import { useNavigate } from "react-router-dom";
import {
  TiMediaFastForward,
  TiMediaFastForwardOutline,
  TiMediaRewind,
} from "react-icons/ti";
import { BiSolidEditAlt, BiSolidFileImage } from "react-icons/bi";
import { useNotification } from "./AlertFile";
import swalFireFunction from "./SwalFile";
import Dialog from "./SwalFile";
import axios from "axios";
import { IoEye } from "react-icons/io5";
const NavigationBar: React.FC = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [clicked, setClicked] = useState<boolean>(false);
  const [localuserName, setLocaluserName] = useState<string>("");
  // const [navigationImg, setNavigationImg] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [confirmLogout, setConfirmLogout] = useState<boolean>(false);
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const API_URL = process.env.NODE_JS_PATH;
  const notify = useNotification();
  const toggleNav = () => {
    console.log(toggleMenu);
    setToggleMenu(!toggleMenu);
  };
  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const handleClick = async () => {
    setClicked(true); // Set the temporary clicked state to true

    // Set a timeout to revert the temporary clicked state back to false after a short delay
  };
  const convertDataToUrl = (data: ArrayBuffer | Uint8Array) => {
    const bufferData = new Uint8Array(data);
    const blob = new Blob([bufferData], { type: "image/jpeg" });
    const url = URL.createObjectURL(blob);
    return url;
  };
  useEffect(() => {
    async function start() {
      const storedData = localStorage.getItem("name");
      const id = localStorage.getItem("userId")?.replace(/"/g, "");
      console.log(id);
      try {
        const response = await axios.get(
          `${API_URL}/getUserprofileImage/${userId}`
        );
        // console.log(
        //   "kykyyyy",
        //   `data:image/jpeg;base64,${response.data.profileImage.data}`
        // );

        setImageUrl(convertDataToUrl(response.data.profileImage.data));

        console.log(response);
      } catch (error) {
        console.log(error);
      }
      setUserId(id ?? "");
      if (storedData) {
        const userData = JSON.parse(storedData);
        setLocaluserName(userData.userName);
      }
      if (!confirmLogout) return;
      notify("U sure u want to LogOut?", {
        variant: "warning",
        actionFunc: LogoutAction,
        actionText: "OFC!",
      });
    }
    start();
  }, [notify, confirmLogout, setImageUrl, toggleMenu]);

  const LogoutAction = () => {
    localStorage.clear();
    refreshPage(
      SidebarData.find((item) => item.title === "LogOut")?.link ?? ""
    );
  };
  const moveTOOnlyAdminScreen = () => {
    refreshPage(
      SidebarData.find((item) => item.title === "DataInspection")?.link ?? ""
    );
  };
  const checkUserRole = () => {
    const userRole = localStorage.getItem("role");
    console.log("userRole", userRole);
    if (userRole === "false" || userRole === null) {
      //!!makes string boolean to actual bool
      notify("U dont have the permition to this", {
        variant: "warning",
        actionText: "ok!",
      });
    } else if (userRole === "true") {
      notify("welcome admin!", {
        variant: "success",
        actionFunc: moveTOOnlyAdminScreen,
        actionText: "ok!",
      });
    }
  };
  console.log(imageUrl);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const selectedImage = event.target.files && event.target.files[0];
    if (selectedImage) {
      const url = URL.createObjectURL(selectedImage);
      setImageUrl(url);
    }

    if (!selectedImage) {
      console.error("No image selected");
      return;
    }
    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      await axios.put(
        `${API_URL}/updateClientProfileImage/${userId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Image uploaded successfully");
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };
  return (
    <>
      <Dialog
        isOpen={clicked}
        onClose={() => setClicked(false)}
        title={"change profile image"}
        icon={<BiSolidFileImage />}
        mainButtonClickFunc={handleButtonClick}
        buttonInputEL={
          <input
            name="file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            style={{ display: "none" }} // Hide the default file input
          />
        }
      >
        select file to change profile image
      </Dialog>
      {toggleMenu ? (
        <div className="AllBarData">
          <div className="LeftBar">
            <div className="navimage">
              <div className="MiniNav">
                <TiMediaRewind className="MiniNav-ico" onClick={toggleNav} />
              </div>
              {imageUrl ? (
                <>
                  <div className="IconContant-user">
                    <img
                      draggable="false"
                      className="IconContant_icon"
                      src={imageUrl ?? ""}
                      alt="usericon"
                      onClick={() => handleClick()}
                    />
                    <div className="icon-wrapper">
                      <BiSolidEditAlt
                        className="icon"
                        onClick={() => handleClick()}
                      />
                    </div>
                    {/* <div
                      className={`edit-icon ${clicked ? "clicked" : ""}`}
                      onClick={() => handleClick()}
                    >
                      {" "}
                      <BiSolidEditAlt />
                    </div> */}
                  </div>
                </>
              ) : (
                <>
                  <div className="IconContant-user">
                    <img
                      draggable="false"
                      className="IconContant_icon"
                      src="src\components\images\userImg.png"
                      alt="usericon"
                      onClick={() => handleClick()}
                    />
                    {/* <div
                      className={`edit-icon ${clicked ? "clicked" : ""}`}
                      onClick={() => handleClick()}
                    >
                      {" "}
                      <BiSolidEditAlt />
                    </div> */}
                    <div className="icon-wrapper">
                      <BiSolidEditAlt
                        className="icon"
                        onClick={() => handleClick()}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="username"> {localuserName}</div>
            </div>
            <ul className="LeftBarList">
              {SidebarData.map((item, index) => {
                return (
                  <li
                    className="row"
                    id={window.location.pathname == item.link ? "active" : ""}
                    key={index}
                    onClick={() => {
                      if (item.title === "DataInspection") checkUserRole();
                      if (item.title === "LogOut") setConfirmLogout(true);
                      else return refreshPage(item.link);
                    }}
                  >
                    <div id="icon">{item.icon}</div>
                    <div id="title">{item.title}</div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <div className="closed-Menue" onClick={toggleNav}>
          <TiMediaFastForward className="closed-Menue-icon" />
        </div>
      )}
    </>
  );
};

export default NavigationBar;
