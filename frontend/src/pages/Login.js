import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Default credentials
  const defaultUser = {
    email: "admin@gmail.com",
    password: "admin@123",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get saved user from localStorage
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      (email === defaultUser.email && password === defaultUser.password) ||
      (savedUser &&
        email === savedUser.email &&
        password === savedUser.password)
    ) {
      setError("");
      alert("✅ Login Successful!");
      navigate("/dashboard");
    } else {
      setError("❌ Invalid Email or Password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}
          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>
        <p>
          Don’t have an account? <Link to="/signup">Signup here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
