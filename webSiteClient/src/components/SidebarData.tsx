import React from 'react'
import { AiFillHome, AiOutlineUsergroupAdd } from 'react-icons/ai';
import{BiSolidCar}from 'react-icons/bi';
import {LiaInfoCircleSolid} from 'react-icons/lia';
import {BsTelephoneOutboundFill}from 'react-icons/bs';
import { Form } from 'react-router-dom';
export const SidebarData=[
    {
        title:"כתובות",
        icon:<AiFillHome/>,
        link:"/home",
    },
    {
        title:"נהגים",
        icon:<BiSolidCar/>,
        link:"/home",
    },
    {
        title:"התחברות",
        icon:<AiOutlineUsergroupAdd/>,
        link:"/login",
    },
    {
        title:"מידע",
        icon:<LiaInfoCircleSolid/>,
        link:"/home",
    },{
        title:"צור קשר",
        icon:<BsTelephoneOutboundFill/>,
        link:"/home",
    }
]

