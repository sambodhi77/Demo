import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaLinkedin } from "react-icons/fa";
import React, { useState } from "react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      alert(data.message);

     setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      alert("Error sending message ❌");
    }
  };



  return (
    <div className="contact-page">

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Get In Touch</h1>
        <p>Have questions about events? We'd love to hear from you!</p>
      </div>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <div className="info-card">
            <FaEnvelope className="icon" />
            <h3>Email</h3>
            <p>info@matoshrieventhub.com</p>
          </div>

          <div className="info-card">
            <FaPhoneAlt className="icon" />
            <h3>Mobile</h3>
            <p>+91 93225 01704</p>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt className="icon" />
            <h3>Location</h3>
            <p>Matoshri College Campus, India</p>
          </div>

          <div className="social-icons">
            <FaInstagram />
            <FaLinkedin />
          </div>

        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <h2>Send a Message</h2>

          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>

          <button type="submit">Send Message</button>
        </form>

      </div>
    </div>
  );
};

export default Contact;
