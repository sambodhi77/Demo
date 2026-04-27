import "./About.css";
import { FaBullseye, FaCalendarAlt, FaUsers } from "react-icons/fa";
import FoodFest from "../Assets/foodfest.jpg";
import Seminar from "../Assets/Seminar.jpg";

function About() {
  return (
    <div className="about-container">
      
      {/* Hero Section */}
      <div className="about-hero">
  <h1>Matoshri EventHub</h1>
  <p>The official college event management platform of Matoshri College</p>
  
</div>

      {/* About Content */}
      <div className="about-content">
          <h2>About Matoshri EventHub</h2>

        <p>
          Matoshri EventHub is a centralized digital platform designed to manage
          and promote college events efficiently. It helps students explore,
          register, and stay updated with events while enabling organizers to
          manage activities seamlessly.
        </p>
      </div>

      {/* Cards Section */}
      <div className="about-cards">

        <div className="card">
          <FaBullseye className="card-icon" />
          <h3>Our Mission</h3>
          <p>
            To digitize college event management and improve student engagement
            through a simple and user-friendly platform.
          </p>
        </div>

        <div className="card">
          <FaCalendarAlt className="card-icon" />
          <h3>Events Covered</h3>
          <p>
            Technical, cultural, sports, club activities, seminars, workshops,
            and competitions.
          </p>
        </div>

        <div className="card">
          <FaUsers className="card-icon" />
          <h3>Who Can Use</h3>
          <p>
            Students, event organizers, faculty members, and college
            administrators.
          </p>
        </div>

      </div>

      {/* Image Gallery */}
      <div className="about-gallery">
        <img src={Seminar} alt="Seminar"/>
        <img src="https://images.unsplash.com/photo-1503428593586-e225b39bddfe" alt="Cultural Event" />
        <img src={FoodFest} alt="Food Festival" />
      </div>

    </div>
  );
}

export default About;