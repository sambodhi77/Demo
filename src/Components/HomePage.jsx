import { useEffect, useState } from "react";
import "./HomePage.css";
import { useNavigate } from "react-router-dom";

import clghackathon from "../Assets/clghackathon.jpg";
import clgfest from "../Assets/clgfest.jpg";
import MCOERC from "../Assets/MCOERC.jpeg";



const heroImages = [
  "https://images.unsplash.com/photo-1506157786151-b8491531f063",
   MCOERC,
  clghackathon,
  clgfest,
  
];


const HomePage = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();


  useEffect(() => {
    const slider = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <div className="homepage">
      {/* HERO SECTION */}
      <header
        className="hero"
        style={{ backgroundImage: `url(${heroImages[index]})` }}
      >
        <div className="hero-overlay">
          <h1>Matoshri EventHub</h1>
          <p>
            Smart & professional college event management platform
          </p>
          <a href="/events" className="hero-btn">
            Explore Events
          </a>
        </div>
      </header>

      {/* UPCOMING EVENTS SLIDER */}
<section className="upcoming-section">
  <h2>Upcoming Events</h2>

  <div className="slider-wrapper">
    <div className="slider-track">

      <div className="slide-card">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          alt="Hackathon"
        />
        <h3>National Hackathon</h3>
        <p>March 2026</p>
      </div>

      <div className="slide-card">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="Startup Pitch"
        />
        <h3>Startup Pitch Fest</h3>
        <p>April 2026</p>
      </div>

      <div className="slide-card">
  <img
    src="https://images.unsplash.com/photo-1506157786151-b8491531f063"
    alt="Annual Cultural Fest"
  />
  <h3>Annual Cultural Fest</h3>
  <p>May 2026</p>
</div>


      <div className="slide-card">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="Tech Event"
        />
        <h3>Tech Fest 2025</h3>
        <p>June 2026</p>
      </div>

      <div className="slide-card">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt="Seminar"
        />
        <h3>Industry Seminar</h3>
        <p>July 2026</p>
      </div>

      <div className="slide-card">
        <img
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655"
          alt="Workshop"
        />
        <h3>Skill Development Workshop</h3>
        <p>August 2026</p>
      </div>

    </div>
  </div>
</section>


      {/* WHY CHOOSE SECTION */}
<section className="why-section">
  <h2>Why Choose Matoshri EventHub</h2>

  <div className="why-grid">
    <div className="why-card">
      <h3>📅 Smart Event Management</h3>
      <p>Manage all college events in one centralized platform</p>
    </div>

    <div className="why-card">
      <h3>🎓 College-Level Events</h3>
      <p>Technical, cultural, sports & academic events</p>
    </div>

    <div className="why-card">
      <h3>🧑‍💻 Easy Registration</h3>
      <p>Quick and hassle-free event registration process</p>
    </div>

    <div className="why-card">
      <h3>🔔 Instant Updates</h3>
      <p>Get notifications, reminders & announcements</p>
    </div>
  </div>
</section>


{/* EVENT CATEGORIES */}
<section className="category-section">
  <h2>Event Categories</h2>

  <div className="category-grid">
    <div className="category-card" onClick={() => navigate("/event/technical")}> 💻 Technical Events</div>
    <div className="category-card" onClick={() => navigate("/event/cultural")}>🎭 Cultural Events</div>
    <div className="category-card" onClick={() => navigate("/event/sports")}>⚽ Sports Events</div>
    <div className="category-card" onClick={() => navigate("/event/workshop")}>🧠 Workshops & Seminars</div>
    <div className="category-card" onClick={() => navigate("/event/food")}>🍔 Food Festival</div>
    <div className="category-card" onClick={() => navigate("/event/social-awareness")}>🌍 Social Awareness Program</div>
  </div>
</section>

{/* HOW IT WORKS */}
<section className="steps-section">
  <h2>How Matoshri EventHub Works</h2>

  <div className="steps-grid">
    <div className="step-card">
      <span>1</span>
      <p>Browse available events</p>
    </div>

    <div className="step-card">
      <span>2</span>
      <p>Register online easily</p>
    </div>

    <div className="step-card">
      <span>3</span>
      <p>Participate & attend events</p>
    </div>

    <div className="step-card">
      <span>4</span>
      <p>Get certificates & updates</p>
    </div>
  </div>
</section>

</div>
  );
}

export default HomePage;