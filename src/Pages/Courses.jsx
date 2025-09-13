import React from "react";
import Sidebar from "../Component/Sidebar";
import CourseManager from "../Component/CourseManager";

const Courses = () => {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <h3 className="fw-bold mb-3"></h3>
        <CourseManager />
      </div>
    </div>
  );
};

export default Courses;
