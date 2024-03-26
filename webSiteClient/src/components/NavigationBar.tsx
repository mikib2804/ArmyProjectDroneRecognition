// NavigationBar.tsx
import React, { useState, useEffect } from "react";
import "../css/NavigationBar.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { SidebarData } from "./SidebarData";
import MainInfoScreen from "./MainInfoScreen";
import "../css/MainInfoScreen.css";
import { useNavigate } from "react-router-dom";
const NavigationBar: React.FC = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const toggleNav = () => {
    console.log(toggleMenu);
    setToggleMenu(!toggleMenu);
  };
  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  return (
    <>
      {toggleMenu && (
        <div className="AllBarData">
          <div className="LeftBar">
            <ul className="LeftBarList">
              {SidebarData.map((item, index) => {
                return (
                  <li
                    className="row"
                    id={window.location.pathname == item.link ? "active" : ""}
                    key={index}
                    onClick={() => refreshPage(item.link)}
                  >
                    <div id="icon">{item.icon}</div>
                    <div id="title">{item.title}</div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
      <button
        onClick={toggleNav}
        id={toggleMenu ? "activeBtn" : ""}
        className="myButton"
      >
        <GiHamburgerMenu />
      </button>
      {/* <MainInfoScreen/> */}
    </>
  );
};

export default NavigationBar;
