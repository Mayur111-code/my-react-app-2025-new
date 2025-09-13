
//-------------------------------------------------------------------------------

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { getSession } from "../Utils/Auth";

// const Signup = () => {
//   const [signup, setSignup] = useState({ userName: "", userEmail: "", userPassword: "" });
//   const navigate = useNavigate();

//   const signupHandler = (e) => {
//     const { name, value } = e.target;
//     setSignup({ ...signup, [name]: value });
//   };

  

//   const saveForm = async (e) => {
//     e.preventDefault();

//     try {
//       // Check existing users first
//       const res = await axios.get("http://localhost:3000/users");
//       const users = res.data;

//       const alreadyUser = users.find(
//         (u) => u.userEmail === signup.userEmail
//       );

//       if (alreadyUser) {
//         alert("⚠️ Account alreadacy exists! Please login.");
//         navigate("/login"); // redirect to logina
//         return;
//       }

//       // Save new user in db.json
//       await axios.post("http://localhost:3000/users", signup);

//       alert(`✅ ${signup.userName}, Signup successful! Welcome to Dashboard`);

//       // Reset form
//       setSignup({ userName: "", userEmail: "", userPassword: "" });

//       // Navigate to Dashboard directly
//       navigate("/dashboard");
//     } catch (err) {
//       console.error("Signup Failed:", err);
//       alert("❌ Signup failed, try again.");
//     }
//   };

//   return (
//     <div className="row justify-content-center mt-5">
//       <div className="col-md-6">
//         <div className="card p-4 shadow-sm">
//           <h4>Create Account</h4>
//           <form onSubmit={saveForm}>
//             <div className="mb-3">
//               <label htmlFor="userName">Name</label>
//               <input
//                 className="form-control"
//                 type="text"
//                 id="userName"
//                 value={signup.userName}
//                 onChange={signupHandler}
//                 name="userName"
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label htmlFor="userEmail">Email</label>
//               <input
//                 className="form-control"
//                 type="email"
//                 id="userEmail"
//                 value={signup.userEmail}
//                 onChange={signupHandler}
//                 name="userEmail"
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label htmlFor="userPassword">Password</label>
//               <input
//                 className="form-control"
//                 type="password"
//                 id="userPassword"
//                 value={signup.userPassword}
//                 onChange={signupHandler}
//                 name="userPassword"
//                 required
//               />
//             </div>

//             <button type="submit" className="btn btn-warning w-100">
//               Signup
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { saveSession } from "../Utils/Auth";

const Signup = () => {
  const [signup, setSignup] = useState({ userName: "", userEmail: "", userPassword: "" });
  const navigate = useNavigate();

  const signupHandler = (e) => {
    const { name, value } = e.target;
    setSignup({ ...signup, [name]: value });
  };

  const saveForm = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get("http://localhost:3000/users");
      const users = res.data;
      const alreadyUser = users.find((u) => u.userEmail === signup.userEmail);

      if (alreadyUser) {
        alert("⚠️ Account already exists! Please login.");
        navigate("/login");
        return;
      }

      const newUser = await axios.post("http://localhost:3000/users", signup);
      saveSession(newUser.data);

      alert(`✅ ${signup.userName}, Signup successful!`);
      setSignup({ userName: "", userEmail: "", userPassword: "" });
      navigate("/dashboard");
    } catch (err) {
      console.error("Signup Failed:", err);
      alert("❌ Signup failed, try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <div className="card-body p-4">
          <h3 className="text-center mb-4 text-primary">Create Account</h3>
          <form onSubmit={saveForm}>
            {/* Name */}
            <div className="mb-3">
              <label htmlFor="userName" className="form-label fw-semibold">
                Full Name
              </label>
              <input
                className="form-control rounded-3"
                type="text"
                id="userName"
                value={signup.userName}
                onChange={signupHandler}
                name="userName"
                placeholder="Enter your name"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="userEmail" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                className="form-control rounded-3"
                type="email"
                id="userEmail"
                value={signup.userEmail}
                onChange={signupHandler}
                name="userEmail"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="userPassword" className="form-label fw-semibold">
                Password
              </label>
              <input
                className="form-control rounded-3"
                type="password"
                id="userPassword"
                value={signup.userPassword}
                onChange={signupHandler}
                name="userPassword"
                placeholder="Create a strong password"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 rounded-3 py-2 fw-semibold"
            >
              Sign Up
            </button>
          </form>

          {/* Footer link */}
          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <span
              role="button"
              className="text-decoration-none text-warning fw-semibold"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
