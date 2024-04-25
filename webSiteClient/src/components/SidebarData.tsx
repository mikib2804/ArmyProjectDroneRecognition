import React from "react";
import { AiFillHome, AiOutlineUsergroupAdd } from "react-icons/ai";
import { BiSolidCar } from "react-icons/bi";
import { BsClipboard2DataFill } from "react-icons/bs";
import { GiDeliveryDrone } from "react-icons/gi";

export const SidebarData = [
  {
    title: "DetectScreen",
    icon: <GiDeliveryDrone />,
    link: "/ioSocket",
  },

  {
    title: "Data Inspaction",
    icon: <BsClipboard2DataFill />,
    link: "/WebSiteInspaction",
  },
  {
    title: "LogOut",
    icon: <AiOutlineUsergroupAdd />,
    link: "/login",
  },
];
