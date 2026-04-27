import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
   <footer className="footer">
  <div className="footer-container">

    {/* 1️⃣ ABOUT */}
    <div className="footer-about">
      <h2 className="footer-logo">Matoshri EventHub</h2>
      <p>
        At Matoshri Events, we turn imagination into unforgettable
        experiences with creativity and passion.
      </p>
    </div>

    {/* 2️⃣ QUICK LINKS */}
    <div className="footer-links">
      <h3>Quick Links</h3>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>
    </div>

    {/* 3️⃣ EVENTS */}
    <div className="footer-services">
      <h3>Events</h3>
      <ul>
        <li><Link to="/events">Technical Events</Link></li>
        <li><Link to="/events">Cultural Events</Link></li>
        <li><Link to="/events">Sports Events</Link></li>
        <li><Link to="/events">Workshop & Seminar</Link></li>
        <li><Link to="/events">Food festival</Link></li>
        <li><Link to="/events">Social Awareness Program</Link></li>
      </ul>
    </div>

    {/* 4️⃣ LOCATION (Separate Column) */}
    <div className="footer-location">
      <h3>Location</h3>
      <p>
        📍 Matoshri EventHub,<br />
             Eklahare, Nashik<br />
            Maharashtra, India
      </p>

      <p>
        <a
          href="https://www.google.com/maps"
          target="_blank"
          rel="noopener noreferrer"
          className="map-link"
        >
          View on Google Maps
        </a>
      </p>

      <p>📞 +91 98237 86101</p>
      <p>📞 +91 98222 250408</p>
    </div>

  </div>

  <div className="footer-bottom">
    © {new Date().getFullYear()} Matoshri EventHub. All Rights Reserved.
  </div>
</footer>
  );
}

export default Footer;