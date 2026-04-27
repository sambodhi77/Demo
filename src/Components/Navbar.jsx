import React from "react";
import "./Navbar.css";
import logo from "../Assets/logo.jpeg";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      
      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="Matoshri EventHub Logo" />
      </div>

      {/* NAVIGATION LINKS */}
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/admin">Admin</Link></li>

        </ul>
      </nav>

      {/* ACTION BUTTONS */}
      <div className="nav-actions">
        <button 
          className="btn login"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button 
          className="btn signup"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </button>
      </div>

    </header>
  );
};

export default Navbar;
