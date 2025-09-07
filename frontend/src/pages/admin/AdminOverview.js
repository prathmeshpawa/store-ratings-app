// frontend/src/pages/admin/AdminOverview.js
import React from "react";
import "../../styles/Auth.css";

function AdminOverview() {
  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ width: "90%", maxWidth: "800px" }}>
        <h2 style={{ color: "#e63946" }}>📊 Platform Overview</h2>
        <p className="text-gray-600">Quick summary of system activity</p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "20px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div
            className="auth-card"
            style={{
              width: "200px",
              height: "120px",
              background: "#e63946",
              color: "white",
            }}
          >
            <h3>Total Users</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>120</p>
          </div>

          <div
            className="auth-card"
            style={{
              width: "200px",
              height: "120px",
              background: "white",
              color: "#e63946",
              border: "2px solid #e63946",
            }}
          >
            <h3>Total Stores</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>35</p>
          </div>

          <div
            className="auth-card"
            style={{
              width: "200px",
              height: "120px",
              background: "#e63946",
              color: "white",
            }}
          >
            <h3>Total Ratings</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>480</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminOverview
