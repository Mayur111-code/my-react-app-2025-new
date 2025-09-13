import React, { useState } from "react";

const AddCourseForm = ({ onAdd }) => {
  const [newCourse, setNewCourse] = useState({
    title: "",
    trainer: "",
    duration: "",
    fees: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      setNewCourse({
        ...newCourse,
        image: URL.createObjectURL(files[0]),
      });
    } else {
      setNewCourse({ ...newCourse, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newCourse.title || !newCourse.trainer) {
      alert("⚠️ Please fill all required fields");
      return;
    }
    const course = { id: Date.now(), ...newCourse };
    onAdd(course);
    setNewCourse({ title: "", trainer: "", duration: "", fees: "", image: null });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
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
  );
};

export default AddCourseForm;
