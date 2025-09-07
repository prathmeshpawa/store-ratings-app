// frontend/src/pages/storeOwner/Ratings.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Auth.css";

function StoreOwnerRatings() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/dashboard/store-owner");
  };

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ width: "80%", maxWidth: "700px" }}>
        <h2>Store Ratings</h2>
        <p>List of users who rated your store and average rating will appear here.</p>
      </div>

      <button className="auth-btn" style={{ width: "200px", marginTop: "30px" }} onClick={goBack}>
        Back
      </button>
    </div>
  );
}

export default StoreOwnerRatings;
