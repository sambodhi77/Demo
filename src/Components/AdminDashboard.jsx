import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = () => {
    axios
      .get("http://localhost:5000/registrations")
      .then((res) => setRegistrations(res.data))
      .catch((err) => console.log(err));
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/registrations/${id}`);
      setRegistrations(
        registrations.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // 🔍 Filter logic
  const filteredRegistrations = registrations.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.mainEvent.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.subEvent.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📊 Event-wise count
  const eventCounts = registrations.reduce((acc, curr) => {
    acc[curr.mainEvent] = (acc[curr.mainEvent] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Dashboard</h2>

      {/* 📊 Count Cards */}
      <div className="card-container">
        <div className="admin-event-card">
          <h3>Total</h3>
          <p>{registrations.length}</p>
        </div>

        {Object.keys(eventCounts).map((event) => (
          <div key={event} className="admin-event-card">
            <h3>{event}</h3>
            <p>{eventCounts[event]}</p>
          </div>
        ))}
      </div>

      {/* 🔍 Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by Name, Email, Event..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Year</th>
              <th>Main Event</th>
              <th>Sub Event</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRegistrations.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.department}</td>
                <td>{item.year}</td>
                <td>{item.mainEvent}</td>
                <td>{item.subEvent}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
