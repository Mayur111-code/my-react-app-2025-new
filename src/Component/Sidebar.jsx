import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Infinalogo2 from '../assets/Infinalogo2.png'

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true); // ✅ default closed in small screens

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <>
      {/* Toggle button (only small screens) */}
      <button
        className="btn btn-warning d-lg-none"
        style={{ position: "fixed", top: "70px", left: "10px", zIndex: 1050 }}
        onClick={toggleSidebar}
      >
        {isCollapsed ? "Open Menu" : "Close Menu"}
      </button>

     
      {!isCollapsed && (
        <div
          className="d-lg-none"
          onClick={() => setIsCollapsed(true)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1030,
          }}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`bg-dark text-white p-3 shadow-lg position-fixed ${
          isCollapsed ? "d-none d-lg-flex" : "d-flex"
        } flex-column align-items-center`}
        style={{
          width: "220px",
          height: "auto",
          marginLeft:"10px",
          top: "50%",
          transform: "translateY(-50%)",
          left: 0,
          borderRadius: "12px",
          zIndex: 1040,
        }}
      >
        {/* Logo */}
        <div className="text-center mb-3">
          {/* <h4 className="fw-bold">
            <span className="bg-warning text-dark px-3 py-1 rounded">LMS</span>
          </h4> */}
          <img src={Infinalogo2} style={{width:"40px"}} alt="" />
          <small className="text-secondary">Admin Panel</small>
        </div>

        {/* Navigation links */}
        <ul className="nav flex-column w-100">
          {[
            { name: "Dashboard", path: "/dashboard" },
            { name: "Students", path: "/students" },
            { name: "Courses", path: "/courses" },
             { name: "Resources", path: "/resources"},
            { name: "Settings", path: "/settings" }
           
          ]
          .map((link) => (
            <li key={link.path} className="nav-item mb-2">
              <NavLink
                to={link.path}
                onClick={() => setIsCollapsed(true)} // ✅ close sidebar after click
                className={({ isActive }) =>
                  `nav-link text-center rounded px-3 py-2 ${
                    isActive
                      ? "bg-info text-dark fw-bold"
                      : "text-white text-opacity-75"
                  }`
                }
                style={{ transition: "0.3s" }}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Spacer (only large screens) */}
      <div
        className="d-none d-lg-block"
        style={{ width: "220px", flexShrink: 0 }}
      ></div>
    </>
  );
};

export default Sidebar;
