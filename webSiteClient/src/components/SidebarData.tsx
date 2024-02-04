import React from 'react'
import { AiFillHome, AiOutlineUsergroupAdd } from 'react-icons/ai';
import{BiSolidCar}from 'react-icons/bi';
import {LiaInfoCircleSolid} from 'react-icons/lia';
import {BsTelephoneOutboundFill}from 'react-icons/bs';
import { SiArduino } from "react-icons/si";
import { Form } from 'react-router-dom';
export const SidebarData=[
    {
        title:"Home",
        icon:<AiFillHome/>,
        link:"/main",
    },
    // {
    //     title:"נהגים",
    //     icon:<BiSolidCar/>,
    //     link:"/home",
    // },
    {
        title:"Loggin",
        icon:<AiOutlineUsergroupAdd/>,
        link:"/login",
    },
    {
        title:"Info",
        icon:<LiaInfoCircleSolid/>,
        link:"/home",
    },{
        title:"Connect",
        icon:<BsTelephoneOutboundFill/>,
        link:"/home",
    },{
        title:"Arduino Project",
        icon:<SiArduino/>,
        link:"/connectToServer",
    }
    ,{
        title:"Socket Test",
        icon:<BiSolidCar/>,
        link:"/ioSocket",
    }
]

