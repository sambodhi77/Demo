import "./Events.css";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";


/* Import Event Images */
import technical from "../Assets/Technical.jpeg";
import cultural from "../Assets/Cultural.jpeg";
import sports from "../Assets/Sports.jpeg";
import workshop from "../Assets/Workshop.jpeg";
import food from "../Assets/Food.jpeg";
import social from "../Assets/Social Awarness.jpeg";

function EventList() {
  const navigate = useNavigate();

 const events = [
    {
      title: "Technical Events",
      desc: "Hackathons, coding contests, project expos.",
      type: "Technical",
      image: technical,
    },
    {
      title: "Cultural Events",
      desc: "Dance, music, drama, traditional programs.",
      type: "Cultural",
      image: cultural,
    },
    {
      title: "Sports Events",
      desc: "Indoor & outdoor sports tournaments.",
      type: "Sports",
      image: sports,
    },
    {
      title: "Workshops & Seminars",
      desc: "Expert talks, training sessions, academic workshops.",
      type: "Workshop",
      image: workshop,
    },
    {
      title: "Food Festivals",
      desc: "Culinary events showcasing diverse cuisines.",
      type: "Food",
      image: food,
    },
    {
      title: "Social Awareness Programs",
      desc: "Events focused on social issues and community service.",
      type: "Social",
      image: social,
    }
    
  ];

  return (
    <div className="events-page">
      <h1 className="events-title">Matoshri EventHub</h1>

      <div className="events-container">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            
            {/* Event Image */}
            <div className="event-image">
              <img src={event.image} alt={event.title} />
            </div>

            {/* Event Content */}
            <div className="event-content">
              <h3>{event.title}</h3>
              <p>{event.desc}</p>

              <button
                onClick={() => navigate(`/register/${event.type}`)}
              >
                Register
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default EventList;