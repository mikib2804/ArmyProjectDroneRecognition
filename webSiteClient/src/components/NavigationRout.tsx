import React, { useState } from "react";
import { BsPersonExclamation } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { SidebarData } from "./SidebarData";
import "../css/ProgramNav.css";
import { IoIosLogOut } from "react-icons/io";
import { useNotification } from "./AlertFile";
function LoginRout(props: { routTo: string }) {
  const { routTo } = props;
  const [hidden, setHidden] = useState(true);
  const navigate = useNavigate();
  const notify = useNotification();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const LogoutAction = () => {
    localStorage.clear();
    refreshPage(
      SidebarData.find((item) => item.title === "LogOut")?.link ?? ""
    );
  };
  const handleLogoutClick = () => {
    notify("U sure u want to LogOut?", {
      variant: "warning",
      actionFunc: LogoutAction,
      actionText: "OFC!",
    });
  };
  const routAction = () => {
    refreshPage(
      SidebarData.find((item) => item.title === "DetectScreen")?.link ?? ""
    );
  };

  return (
    <>
      <div className=" main-navContainer">
        {routTo == "returnTologin" ? (
          <div
            id="returnTologin"
            onClick={() => {
              handleLogoutClick();
            }}
          >
            <IoIosLogOut />
          </div>
        ) : (
          <div
            id="returnToMainScreen"
            onClick={() => {
              routAction();
            }}
          >
            <IoIosLogOut />
          </div>
        )}
      </div>
    </>
  );
}

export default LoginRout;
