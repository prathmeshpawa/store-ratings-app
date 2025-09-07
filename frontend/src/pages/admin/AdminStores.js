// frontend/src/pages/admin/AdminStores.js
import React, { useState } from "react";
import "../../styles/Auth.css";

function AdminStores() {
  const [stores] = useState([
    {
      id: 1,
      name: "SuperMart",
      email: "mart@gmail.com",
      address: "123 Market St",
      rating: 4.2,
    },
    {
      id: 2,
      name: "TechShop",
      email: "tech@gmail.com",
      address: "45 Tech Lane",
      rating: 4.8,
    },
  ]);

  return (
    <div className="auth-container" style={{ flexDirection: "column" }}>
      <div className="auth-card" style={{ width: "95%", maxWidth: "1000px" }}>
        <h2 style={{ color: "#e63946" }}>🏬 Manage Stores</h2>

        {/* Add Store Form */}
        <form
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <input type="text" placeholder="Store Name" className="auth-input" />
          <input type="email" placeholder="Email" className="auth-input" />
          <input type="text" placeholder="Address" className="auth-input" />
          <button className="auth-btn" type="submit">
            ➕ Add Store
          </button>
        </form>

        {/* Stores Table */}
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
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Email
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Address
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Rating
              </th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {s.name}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {s.email}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {s.address}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {s.rating}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminStores;
