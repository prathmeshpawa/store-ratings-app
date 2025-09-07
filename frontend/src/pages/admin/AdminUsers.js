import React, { useState, useEffect } from "react";
import "../../styles/Auth.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });

  // Fetch all users when the component mounts
  useEffect(() => {
    fetch("/api/admin/users", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.rows || []);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle Add User form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        // Re-fetch user list from backend
        const refetch = await fetch("/api/admin/users", { credentials: "include" });
        const updated = await refetch.json();
        setUsers(updated.rows || []);

        // Reset form
        setForm({
          name: "",
          email: "",
          password: "",
          address: "",
          role: "user",
        });
      } else {
        alert(data.message || "Failed to add user");
      }
    } catch (err) {
      console.error("Error adding user:", err);
      alert("Error adding user");
    }
  };

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ width: "95%", maxWidth: "1000px" }}>
        <h2 style={{ color: "#e63946" }}>👤 Manage Users</h2>

        {/* Add User Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="auth-input"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="auth-input"
            required
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="auth-input"
            required
          />
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="auth-input"
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="auth-input"
          >
            <option value="user">User</option>
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
          </select>
          <button className="auth-btn" type="submit">
            ➕ Add User
          </button>
        </form>

        {/* Users Table */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ background: "#e63946", color: "white" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Role</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{u.name}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{u.email}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{u.role}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  <button className="auth-btn" style={{ padding: "5px 10px", fontSize: "14px" }}>
                    View
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "10px" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;
