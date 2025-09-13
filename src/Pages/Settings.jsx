import React, { useState, useEffect } from "react";
import Sidebar from "../Component/Sidebar";

const Settings = () => {

  const clearStudents = () => {
    localStorage.removeItem("students");
    alert("✅ All student data cleared!");
  };

  const clearCourses = () => {
    localStorage.removeItem("courses");
    alert("✅ All course data cleared!");
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="flex-grow-1 p-4"
        style={{
          marginTop: "10px", // Below navbar
          marginRight: "0px", // Sidebar width
          transition: "all 0.3s ease",
        }}
      >
        <h3 className="fw-bold mb-4">⚙️ Settings</h3>

        {/* Preferences Card */}
        <div className="card p-4 mb-4 shadow-sm">
          <h5 className="mb-3">Preferences</h5>

          
        </div>

        {/* Data Management Card */}
        <div className="card p-4 shadow-sm">
          <h5 className="mb-3">Data Management</h5>
          <button className="btn btn-danger mt-3 w-100 w-md-25" onClick={clearStudents}>
            🗑️ Clear Students
          </button>
          <button className="btn btn-warning text-dark mt-3 w-100 w-md-25" onClick={clearCourses}>
            🗑️ Clear Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
