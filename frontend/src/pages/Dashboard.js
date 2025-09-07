import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const openModule = (module) => {
    navigate(`/dashboard/${module}`);
  };

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div
        className="auth-card"
        style={{ marginBottom: "30px", width: "80%", maxWidth: "800px" }}
      >
        <h2>Welcome to Dashboard 🎉</h2>
        <p>Please select a module below to continue.</p>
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
          style={{ width: "250px", height: "250px", cursor: "pointer" }}
          onClick={() => openModule("admin")}
        >
          <h2>System Administrator</h2>
          <p>Manage users, stores, and view platform statistics.</p>
        </div>

        <div
          className="auth-card"
          style={{ width: "250px", height: "250px", cursor: "pointer" }}
          onClick={() => openModule("user")}
        >
          <h2>Normal User</h2>
          <p>Browse/search stores, submit ratings, and update profile.</p>
        </div>

        <div
          className="auth-card"
          style={{ width: "250px", height: "250px", cursor: "pointer" }}
          onClick={() => openModule("owner")}
        >
          <h2>Store Owner</h2>
          <p>Manage your store details and track ratings from users.</p>
        </div>
      </div>

      <button
        className="auth-btn"
        style={{ width: "200px", marginTop: "40px" }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
