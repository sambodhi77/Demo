import React from 'react';
import { Navigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './Components/HomePage';
import About from './Components/About';
import Contact from './Components/Contact';
import EventList from './Components/EventList';
import Navbar from './Components/Navbar';
import Login from './Components/Login';
import ProtectedRoute from './Components/ProtectedRoute';
import RegisterForm from './Components/RegisterForm'; 
import Signup from "./Components/Signup";
import AdminDashboard from "./Components/AdminDashboard";
import Footer from './Components/Footer';
import EventCategoryPage from "./Components/EventCategoryPage";



function App() {
  return (
    <Router>
      
      <div className="App">
        
        <Navbar />

        <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<AdminDashboard />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/events"
            element={
              <ProtectedRoute>
                <EventList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/register/:eventType"
            element={
              <ProtectedRoute>
                <RegisterForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/event/:category"
            element={<EventCategoryPage />}
          />
            
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
          
          
        </Routes>
        <Footer />
      </div>
    </Router>
  );


}

export default App;
