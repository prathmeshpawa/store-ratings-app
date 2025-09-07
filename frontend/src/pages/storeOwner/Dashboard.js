// frontend/src/pages/storeOwner/Dashboard.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function StoreOwnerDashboard() {
  const navigate = useNavigate();

  const openRatings = () => {
    navigate("/dashboard/store-owner/ratings");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ marginBottom: "30px", width: "80%", maxWidth: "600px" }}>
        <h2>Welcome, Store Owner 🎉</h2>
        <p>Manage your store and see ratings from users.</p>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        <div
          className="auth-card"
          style={{ width: "250px", height: "250px", cursor: "pointer" }}
          onClick={openRatings}
        >
          <h2>View Ratings</h2>
          <p>See list of users who rated your store and average rating.</p>
        </div>
      </div>

      <button className="auth-btn" style={{ width: "200px", marginTop: "40px" }} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default StoreOwnerDashboard;
