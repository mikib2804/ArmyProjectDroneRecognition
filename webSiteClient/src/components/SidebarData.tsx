import React from 'react'
import { AiFillHome, AiOutlineUsergroupAdd } from 'react-icons/ai';
import{BiSolidCar}from 'react-icons/bi';
import {LiaInfoCircleSolid} from 'react-icons/lia';
import {BsTelephoneOutboundFill}from 'react-icons/bs';
import { Form } from 'react-router-dom';
export const SidebarData=[
    {
        title:"home",
        icon:<AiFillHome/>,
        link:"/main",
    },
    // {
    //     title:"נהגים",
    //     icon:<BiSolidCar/>,
    //     link:"/home",
    // },
    {
        title:"loggin",
        icon:<AiOutlineUsergroupAdd/>,
        link:"/login",
    },
    {
        title:"info",
        icon:<LiaInfoCircleSolid/>,
        link:"/home",
    },{
        title:"connect",
        icon:<BsTelephoneOutboundFill/>,
        link:"/home",
    }
]

