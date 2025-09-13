import React, { useState, useEffect } from "react";

const CourseManager = () => {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({
    title: "",
    trainer: "",
    duration: "",
    fees: "",
    image: null, // file/image path
  });

  // Load courses from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(saved);
  }, []);

  // Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      const file = files[0];
      setNewCourse({
        ...newCourse,
        image: URL.createObjectURL(file), // temporary preview link
      });
    } else {
      setNewCourse({ ...newCourse, [name]: value });
    }
  };

  // Add new course
  const addCourse = (e) => {
    e.preventDefault();

    if (!newCourse.title || !newCourse.trainer) {
      alert("⚠️ Please fill all required fields");
      return;
    }

    const updated = [...courses, { id: Date.now(), ...newCourse }];
    setCourses(updated);
    localStorage.setItem("courses", JSON.stringify(updated));

    // Reset form
    setNewCourse({
      title: "",
      trainer: "",
      duration: "",
      fees: "",
      image: null,
    });
  };

  // Delete course
  const deleteCourse = (id) => {
    const updated = courses.filter((c) => c.id !== id);
    setCourses(updated);
    localStorage.setItem("courses", JSON.stringify(updated));
  };

  return (
    <div>
      <h4 className="mb-3">Manage Courses</h4>

      {/* Add Course Form */}
      <form onSubmit={addCourse} className="card p-3 mb-4 shadow-sm">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Course Title"
              value={newCourse.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              name="trainer"
              className="form-control"
              placeholder="Trainer Name"
              value={newCourse.trainer}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="text"
              name="duration"
              className="form-control"
              placeholder="Duration"
              value={newCourse.duration}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              name="fees"
              className="form-control"
              placeholder="Fees"
              value={newCourse.fees}
              onChange={handleChange}
            />
          </div>

          {/* Upload Image from Device */}
          <div className="col-md-2">
            <input
              type="file"
              name="image"
              accept="image/*"
              className="form-control"
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          ➕ Add Course
        </button>
      </form>

      {/* Course Cards */}
      <div className="row">
        {courses.length === 0 ? (
          <p className="text-muted">No courses available</p>
        ) : (
          courses.map((c) => (
            <div className="col-md-4 mb-3" key={c.id}>
              <div className="card shadow-sm border-0">
                {c.image ? (
                  <img
                    src={c.image}
                    alt={c.title}
                    className="card-img-top"
                    style={{ height: "160px", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      height: "160px",
                      background: "#ddd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#666",
                    }}
                  >
                    No Image
                  </div>
                )}

                <div className="card-body">
                  <h5 className="card-title">{c.title}</h5>
                  <p className="card-text">
                    <strong>Trainer:</strong> {c.trainer} <br />
                    <strong>Duration:</strong> {c.duration} <br />
                    <strong>Fees:</strong> ₹{c.fees}
                  </p>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteCourse(c.id)}
                  >
                    ❌ Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseManager;
