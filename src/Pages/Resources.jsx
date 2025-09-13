import React from "react";
import Sidebar from "../Component/Sidebar";

const Resources = () => {
  // Dummy courses data
  const courses = [
  {
    id: 1,
    title: "HTML Basics",
    desc: "Learn the building blocks of the web with HTML.",
    price: "Free",
    image: "https://img.youtube.com/vi/qz0aGYrrlhU/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=qz0aGYrrlhU",
  },
  {
    id: 2,
    title: "CSS Crash Course",
    desc: "Style your web pages with modern CSS techniques.",
    price: "$10",
    image: "https://img.youtube.com/vi/yfoY53QXEnI/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=yfoY53QXEnI",
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    desc: "Understand the core concepts of JavaScript.",
    price: "$15",
    image: "https://img.youtube.com/vi/W6NZfCO5SIk/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=W6NZfCO5SIk",
  },
  {
    id: 4,
    title: "React JS Tutorial",
    desc: "Get started with React and build modern UIs.",
    price: "$20",
    image: "https://img.youtube.com/vi/bMknfKXIFA8/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=bMknfKXIFA8",
  },
  {
    id: 5,
    title: "Node.js Crash Course",
    desc: "Backend development with Node.js.",
    price: "$25",
    image: "https://img.youtube.com/vi/fBNz5xF-Kx4/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=fBNz5xF-Kx4",
  },
  {
    id: 6,
    title: "MongoDB Basics",
    desc: "Learn database management with MongoDB.",
    price: "$12",
    image: "https://img.youtube.com/vi/oSIv-E60NiU/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=oSIv-E60NiU",
  },
  {
    id: 7,
    title: "Express JS Tutorial",
    desc: "Master backend routing with Express JS.",
    price: "$18",
    image: "https://img.youtube.com/vi/L72fhGm1tfE/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=L72fhGm1tfE",
  },
  {
    id: 8,
    title: "Bootstrap 5 Tutorial",
    desc: "Responsive design with Bootstrap 5.",
    price: "Free",
    image: "https://img.youtube.com/vi/-qfEOE4vtxE/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=-qfEOE4vtxE",
  },
  {
    id: 9,
    title: "Git & GitHub Crash Course",
    desc: "Version control made simple with Git & GitHub.",
    price: "$8",
    image: "https://img.youtube.com/vi/RGOj5yH7evk/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=RGOj5yH7evk",
  },
  {
    id: 10,
    title: "Full Stack Project",
    desc: "Build a complete MERN stack project.",
    price: "$30",
    image: "https://img.youtube.com/vi/-0exw-9YJBo/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=-0exw-9YJBo",
  },
  {
    id: 11,
    title: "Tailwind CSS Crash Course",
    desc: "Utility-first CSS framework for rapid UI development.",
    price: "$10",
    image: "https://img.youtube.com/vi/dFgzHOX84xQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=dFgzHOX84xQ",
  },
  {
    id: 12,
    title: "TypeScript Basics",
    desc: "Strongly typed JavaScript for scalable apps.",
    price: "$15",
    image: "https://img.youtube.com/vi/gieEQFIfgYc/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=gieEQFIfgYc",
  }
];


  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="flex-grow-1 p-4"
        style={{
          marginTop: "10px",
          backgroundColor: "#f8f9fa",
          
        }}
      >
        <h3 className="fw-bold mb-4">📚 Resources</h3>

        <div className="row">
          {courses.map((course) => (
            <div key={course.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={course.image}
                  className="card-img-top"
                  alt={course.title}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{course.title}</h5>
                  <p className="card-text">{course.desc}</p>
                  <p className="fw-bold text-primary">Price: {course.price}</p>
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-success mt-auto"
                  >
                    ▶ Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
