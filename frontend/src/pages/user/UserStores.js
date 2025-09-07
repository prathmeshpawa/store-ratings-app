import React, { useState, useEffect } from "react";
import "../../styles/Auth.css";


function UserStores() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    // TODO: fetch stores from backend
    setStores([
      { id: 1, name: "Store A", address: "Address A", overallRating: 4.2, userRating: 0 },
      { id: 2, name: "Store B", address: "Address B", overallRating: 3.8, userRating: 0 },
    ]);
  }, []);

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ marginBottom: "30px", width: "80%", maxWidth: "800px" }}>
        <h2>Store Listings</h2>
        <p>Submit or modify your ratings (1–5).</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {stores.map((store) => (
          <div key={store.id} className="auth-card" style={{ width: "250px", padding: "20px" }}>
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <p>Overall Rating: {store.overallRating}</p>
            <p>Your Rating: {store.userRating}</p>
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rate 1-5"
              className="auth-input"
            />
            <button className="auth-btn" style={{ marginTop: "10px" }}>
              Submit Rating
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserStores;
