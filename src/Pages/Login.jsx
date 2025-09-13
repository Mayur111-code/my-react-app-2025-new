import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [login, setLogin] = useState({ userEmail: "", userPass: "" });
  const navigate = useNavigate();

  const loginHandler = (e) => {
    const { name, value } = e.target;
    setLogin({ ...login, [name]: value });
  };

  const saveForm = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get("http://localhost:3000/users");
      const users = res.data;

      const validUser = users.find(
        (u) =>
          u.userEmail === login.userEmail &&
          u.userPassword === login.userPass
      );

      if (validUser) {
        localStorage.setItem("userData", JSON.stringify(validUser));
        alert(`✅ Welcome ${validUser.userName}`);
        navigate("/dashboard");
      } else {
        alert("❌ No account found, please Signup first!");
        navigate("/signup");
      }
    } catch (err) {
      console.error("Login Failed:", err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <div className="card-body p-4">
          <h3 className="text-center mb-4 text-primary">Welcome Back</h3>

          <form onSubmit={saveForm}>
            {/* Email */}
            <div className="mb-3">
              <label htmlFor="userEmail" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                id="userEmail"
                className="form-control rounded-3"
                value={login.userEmail}
                onChange={loginHandler}
                name="userEmail"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="userPass" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                id="userPass"
                className="form-control rounded-3"
                value={login.userPass}
                onChange={loginHandler}
                name="userPass"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 rounded-3 py-2 fw-semibold"
            >
              Login
            </button>
          </form>

          {/* Footer link */}
          <p className="text-center mt-3 mb-0">
            Don’t have an account?{" "}
            <span
              role="button"
              className="text-decoration-none text-warning fw-semibold"
              onClick={() => navigate("/signup")}
            >
              Signup
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
