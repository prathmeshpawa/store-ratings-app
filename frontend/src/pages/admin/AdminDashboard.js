import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div
        className="auth-card"
        style={{ marginBottom: "30px", width: "80%", maxWidth: "800px" }}
      >
        <h2>Admin Dashboard</h2>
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
          onClick={() => navigate("/dashboard/admin/overview")}
        >
          <h3>Overview</h3>
          <p>See total users, stores, and ratings.</p>
        </div>

        <div
          className="auth-card"
          style={{ width: "250px", height: "200px", cursor: "pointer" }}
          onClick={() => navigate("/dashboard/admin/users")}
        >
          <h3>Manage Users</h3>
          <p>Add, edit, or view users.</p>
        </div>

        <div
          className="auth-card"
          style={{ width: "250px", height: "200px", cursor: "pointer" }}
          onClick={() => navigate("/dashboard/admin/stores")}
        >
          <h3>Manage Stores</h3>
          <p>Add, edit, or view stores.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
