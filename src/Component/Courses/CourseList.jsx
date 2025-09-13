// import React from "react";

// const CourseList = ({ courses, onDelete, showDelete = true }) => {
//   return (
//     <div>
//       <h4 className="mb-3">Available Courses</h4>
//       <div className="row">
//         {courses.length === 0 ? (
//           <p className="text-muted">No courses available</p>
//         ) : (
//           courses.map((c) => (
//             <div className="col-md-4 mb-3" key={c.id}>
//               <div className="card shadow-sm border-0">
//                 {c.image ? (
//                   <img
//                     src={c.image}
//                     alt={c.title}
//                     className="card-img-top"
//                     style={{ height: "160px", objectFit: "cover" }}
//                   />
//                 ) : (
//                   <div
//                     style={{
//                       height: "160px",
//                       background: "#ddd",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       color: "#666",
//                     }}
//                   >
//                     No Image
//                   </div>
//                 )}

//                 <div className="card-body">
//                   <h5 className="card-title">{c.title}</h5>
//                   <p className="card-text">
//                     <strong>Trainer:</strong> {c.trainer} <br />
//                     <strong>Duration:</strong> {c.duration} <br />
//                     <strong>Fees:</strong> ₹{c.fees}
//                   </p>
//                   {showDelete && (
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => onDelete(c.id)}
//                     >
//                       ❌ Delete
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CourseList;
