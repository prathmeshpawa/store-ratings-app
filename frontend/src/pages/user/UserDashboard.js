import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div
        className="auth-card"
        style={{ marginBottom: "30px", width: "80%", maxWidth: "800px" }}
      >
        <h2>User Dashboard</h2>
        <p>Select an option below:</p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <div
          className="auth-card"
          style={{ width: "250px", height: "200px", cursor: "pointer" }}
          onClick={() => navigate("/user/stores")}
        >
          <h3>Browse Stores</h3>
          <p>Search and rate stores.</p>
        </div>

        <div
          className="auth-card"
          style={{ width: "250px", height: "200px", cursor: "pointer" }}
          onClick={() => navigate("/user/profile")}
        >
          <h3>Profile</h3>
          <p>Update your information or password.</p>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
