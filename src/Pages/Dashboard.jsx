import React, { useState, useEffect } from 'react';
import Sidebar from '../Component/Sidebar';
import { getSession } from '../Utils/Auth';

const Dashboard = () => {
  const user = getSession();

  const [studentsCount, setStudentsCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);

  const [coursesList, setCoursesList] = useState([]);
  const [studentsList, setStudentsList] = useState([]);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudentsCount(savedStudents.length);
    setStudentsList(savedStudents);

    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCoursesCount(savedCourses.length);
    setCoursesList(savedCourses);
  }, []);

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1 p-4" style={{ marginTop: "10px", marginRight: "10px", backgroundColor: "#f8f9fa" }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold">Dashboard</h3>
          <div className="text-primary fw-bold me-5">
            Hello, <strong>{user?.userName || "Guest"}</strong>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">Students</h6>
                <h3 className="fw-bold">{studentsCount}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">Courses</h6>
                <h3 className="fw-bold">{coursesCount}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Cards */}
        <h4 className="mb-3">Courses</h4>
        <div className="row mb-5">
          {coursesList.length === 0 ? (
            <p className="text-muted">No courses available</p>
          ) : (
            coursesList.map((c) => (
              <div className="col-md-4 mb-3" key={c.id}>
                <div className="card shadow-sm border-0">
                  {c.image ? (
                    <img src={c.image} alt={c.title} className="card-img-top" style={{ height: "160px", objectFit: "cover" }} />
                  ) : (
                    <div style={{ height: "160px", background: "#ddd", display: "flex", alignItems: "center", justifyContent: "center", color: "#666" }}>
                      No Image
                    </div>
                  )}
                  <div className="card-body">
                    <h5 className="card-title"> <span>Course:</span> {c.title}</h5>
                    <p className="card-text">
                      <strong>Trainer:</strong> {c.trainer} <br />
                      <strong>Duration:</strong> {c.duration} <br />
                      <strong>Fees:</strong> ₹{c.fees}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Students Cards */}
        <h4 className="mb-3">Students</h4>
        <div className="row">
          {studentsList.length === 0 ? (
            <p className="text-muted">No students added yet.</p>
          ) : (
            studentsList.map((s, i) => (
              <div className="col-md-4 mb-3" key={i}>
                <div className="card shadow-sm border-0">
                  <div className="card-body">
                    <h5 className="card-title"> <span>Name:</span> {s.name}</h5>
                    <p className="card-text">
                      <strong>Email:</strong> {s.email} <br />
                      <strong>Age:</strong> {s.age || "-"} <br />
                      <strong>Course:</strong> {s.Cource || "-"}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
