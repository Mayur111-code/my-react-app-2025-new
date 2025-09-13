import React from 'react';
import Infinalogo2 from '../assets/Infinalogo2.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../Utils/Auth';

const Navbar = () => {
  const user = getSession();
  const navigate = useNavigate();

  const logout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top"
      style={{ fontFamily: "'Roboto', sans-serif", zIndex: 1100 }}
    >
      <div className="container">
        {/* Brand */}
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <img src={Infinalogo2} style={{ width: '50px' }} alt="Logo" />
          <span className="ms-2 fw-semibold"> <span className='text-primary'>Infina</span> <span className='text-info'>-Learn </span> </span>
        </NavLink>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {user ? (
              <>
                <li className="nav-item">
                  <span className="nav-link text-white fw-bold text-info">
                    Welcome  <strong className='text-info'> { user.userName}</strong>
                  </span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light ms-2" onClick={logout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="btn btn-info ms-2 text-dark fw-bold" to="/signup">
                    Signup
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
