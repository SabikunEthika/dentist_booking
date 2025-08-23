import React from "react";
import './Sidebar.css';

import { FaHome, FaTooth, FaUserMd, FaStar, FaPhone, FaUser,FaAngleDoubleLeft,FaAngleDoubleRight } from "react-icons/fa";

function Sidebar({ isOpen, toggleSidebar, setPage }) {
    const menuItems = [
        { name: "Home", icon: <FaHome /> },
        { name: "Services", icon: <FaTooth /> },
        { name: "Doctors", icon: <FaUserMd /> },
        { name: "Reviews", icon: <FaStar /> },
        { name: "Contact", icon: <FaPhone /> },
        { name: "Profile", icon: <FaUser /> },
    ];

    return(
        <div className={isOpen? "sidebar expanded":"sidebar collapsed"}>
            <button className="toggle-btn" onClick={toggleSidebar}>
                {isOpen? <FaAngleDoubleLeft/>:<FaAngleDoubleRight/>}
                </button>
                <ul className="menu">
                    {menuItems.map((item)=>(
                        <li key={item.name} onClick={()=>setPage(item.name)}>
                            {item.icon}
                            {isOpen && <span>{item.name}</span>}
                        </li>
                    ))}
                </ul>
            
        </div>
    );

}

export default Sidebar;