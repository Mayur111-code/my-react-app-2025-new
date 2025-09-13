import React, { useState, useEffect } from "react";
import Sidebar from "../Component/Sidebar";

const Students = () => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
    Cource: "",
  });

  const [students, setStudents] = useState([]);

  // Load students from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.email) return;

    const updated = [...students, student];
    setStudents(updated);

    localStorage.setItem("students", JSON.stringify(updated));

    setStudent({ name: "", email: "", age: "", Cource: "" });
  };

  const handleDelete = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div
        className="flex-grow-1 p-4"
        style={{
          marginTop: "10px", // below sticky navbar
          marginRight: "10px", // width of sidebar
          backgroundColor: "#f8f9fa",
        }}
      >
        <h3 className="mb-4 fw-bold">Add Student</h3>

        {/* Student Form */}
        <form onSubmit={handleSubmit} className="card p-4 mb-5 shadow-sm">
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="form-control"
                value={student.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control"
                value={student.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                name="age"
                placeholder="Age"
                className="form-control"
                value={student.age}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                name="Cource"
                placeholder="Course"
                className="form-control"
                value={student.Cource}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">
                Add
              </button>
            </div>
          </div>
        </form>

        {/* Student Table */}
        <h4 className="mb-3 fw-bold">Student List</h4>
        {students.length === 0 ? (
          <p className="text-muted">No students added yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.age}</td>
                    <td>{s.Cource}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(i)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
