// frontend/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Main Dashboard
import Dashboard from "./pages/Dashboard";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminStores from "./pages/admin/AdminStores";

// Normal User Pages
import UserDashboard from "./pages/user/UserDashboard";
import UserStores from "./pages/user/UserStores";
import UserProfile from "./pages/user/UserProfile";

// Store Owner Pages
import OwnerDashboard from "./pages/storeOwner/Dashboard";
import DashRate from "./pages/storeOwner/dashrate"; // renamed rating file

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Main Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Admin Module */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/admin/overview" element={<AdminOverview />} />
        <Route path="/dashboard/admin/users" element={<AdminUsers />} />
        <Route path="/dashboard/admin/stores" element={<AdminStores />} />

        {/* Normal User Module */}
        <Route path="/dashboard/user" element={<UserDashboard />} />
        <Route path="/dashboard/user/stores" element={<UserStores />} />
        <Route path="/dashboard/user/profile" element={<UserProfile />} />

        {/* Store Owner Module */}
        <Route path="/dashboard/store-owner" element={<OwnerDashboard />} />
        <Route path="/dashboard/store-owner/ratings" element={<DashRate />} />
      </Routes>
    </Router>
  );
}

export default App;
