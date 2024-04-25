import React, { useState } from "react";
import { BsPersonExclamation } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { SidebarData } from "./SidebarData";
import "../css/ProgramNav.css";
import { GiHamburgerMenu } from "react-icons/gi";
function LoginRout() {
  const [hidden, setHidden] = useState(true);
  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };

  return (
    <>
      <div className=" main-navContainer">
        <div
          id="returnTologin"
          onMouseEnter={() => setHidden(false)}
          onMouseLeave={() => setHidden(true)}
        >
          <GiHamburgerMenu />
        </div>
        {hidden ? (
          <></>
        ) : (
          <div
            className="NavOptions"
            onMouseEnter={() => setHidden(false)}
            onMouseLeave={() => setHidden(true)}
          >
            {SidebarData.map((item, index) => {
              return (
                <li
                  className="NavOptions-row"
                  id={window.location.pathname == item.link ? "active" : ""}
                  key={index}
                  onClick={() => refreshPage(item.link)}
                >
                  <div id="DataNavOptions-title">{item.title}</div>
                  <div id="DataNavOptions-icon">{item.icon}</div>
                </li>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default LoginRout;
