import React from "react";
import "../../styles/Auth.css";


function UserProfile() {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ width: "400px" }}>
        <h2>Update Profile</h2>
        <input type="password" placeholder="New Password" className="auth-input" />
        <input type="password" placeholder="Confirm Password" className="auth-input" />
        <button className="auth-btn">Update Password</button>
      </div>
    </div>
  );
}

export default UserProfile;
