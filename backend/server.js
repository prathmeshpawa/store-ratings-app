// // backend/server.js
// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2");
// const path = require("path");              // <-- added for serving frontend build
// require("dotenv").config();

// const authRoutes = require("./routes/auth");
// const adminRoutes = require("./routes/admin");
// const storesRoutes = require("./routes/stores");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ MySQL connection
// const db = mysql.createConnection({
//   host: process.env.DB_HOST || "localhost",
//   user: process.env.DB_USER || "root",
//   password: process.env.DB_PASS || "Rutuja@12345",
//   database: process.env.DB_NAME || "store_ratings",
// });

// db.connect((err) => {
//   if (err) {
//     console.error("❌ Database connection failed:", err);
//     return;
//   }
//   console.log("✅ Connected to MySQL Database");
// });

// // make db accessible in routes
// app.use((req, res, next) => {
//   req.db = db;
//   next();
// });

// // ✅ Mount API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/stores", storesRoutes);

// // ✅ Health check
// app.get("/api", (req, res) => res.send("Backend running 🚀"));

// // ✅ Serve frontend (React) build in production
// const frontendPath = path.join(__dirname, "../frontend/build");
// app.use(express.static(frontendPath));

// // ✅ Catch-all to let React Router handle any unknown route
// app.get("*", (req, res) => {
//   res.sendFile(path.join(frontendPath, "index.html"));
// });

// // ✅ Start server
// const PORT = process.env.PORT || 5000;      // <-- recommended: use 5000, not 3000
// app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));


// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const storesRoutes = require("./routes/stores");

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// ✅ Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storesRoutes);

// ✅ Health check
app.get("/api", (req, res) => res.send("Backend running 🚀"));

// ✅ Serve frontend (React) build in production
const frontendPath = path.join(__dirname, "../frontend/build");
app.use(express.static(frontendPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
