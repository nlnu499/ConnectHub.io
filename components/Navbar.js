import React from "react";
import { logout } from "../utils/auth";
import "./css/navbar.css";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <nav className="navbar">
      <h2 onClick={() => (window.location.href = "/")}>SocialApp</h2>

      <div className="nav-links">

        {/* NOT LOGGED IN */}
        {!token && (
          <>
            <a href="/" className="btn-feed">Home</a>
            <a href="/login" className="btn-admin">Login</a>
            <a href="/register" className="btn-admin">Register</a>
          </>
        )}

        {/* NORMAL USER */}
        {token && role !== "admin" && (
          <>
            <a href="/feed" className="btn-feed">Feed</a>
            <a href="/profile" className="btn-admin">Profile</a>
            <button className="btn-logout" onClick={logout}>Logout</button>
          </>
        )}

        {/* ADMIN USER */}
        {token && role === "admin" && (
          <>
            <a href="/feed" className="btn-feed">Feed</a>
            <a href="/admin/users" className="btn-admin">Manage Users</a>
            <a href="/admin/stats" className="btn-admin">Stats</a>
              <a href="/profile" className="btn-admin">Profile</a>
            <button className="btn-logout" onClick={logout}>Logout</button>
          </>
        )}

      </div>
    </nav>
  );
}
