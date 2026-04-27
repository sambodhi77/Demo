import { useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./RegisterForm.css";

function RegisterForm() {
  const { eventType } = useParams();

  // 🔥 Sub-events list
  const eventOptions = {
    Technical: [
      "Hackathon",
      "Coding Contest",
      "Project Exhibition"
    ],
    Cultural: [
      "Dance Competition",
      "Singing Competition",
      "Drama",
      "Fashion Show"
    ],
    Sports: [
      "Cricket",
      "Football",
      "Kabaddi",
      "Badminton"
    ],
    Workshop: [
      "AI Workshop",
      "Web Development"
    ],
    Food: [
      "Cooking Competition",
      "Food Stall"
    ],
    Social: [
      "Tree Plantation",
      "Blood Donation"
    ]
  };

  // 🔥 Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
    mainEvent: eventType,
    subEvent: ""
  });

  // 🔥 Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/register", formData);
      alert("Registration Successful ✅");

      // Reset form
      setFormData({
        name: "",
        email: "",
        department: "",
        year: "",
        mainEvent: eventType,
        subEvent: ""
      });

    } catch (error) {
      console.log(error);
      alert("Error saving registration ❌");
    }
  };

  return (
    <div className="register-container">
      <h2>{eventType} Event Registration</h2>

      <form className="register-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          required
        />

        {/* 🔥 Dynamic Dropdown */}
        <select
          name="subEvent"
          value={formData.subEvent}
          onChange={handleChange}
          required
        >
          <option value="">Select Event</option>

          {eventOptions[eventType]?.map((subEvent, index) => (
            <option key={index} value={subEvent}>
              {subEvent}
            </option>
          ))}
        </select>

        <button type="submit">Submit Registration</button>
      </form>
    </div>
  );
}

export default RegisterForm;
