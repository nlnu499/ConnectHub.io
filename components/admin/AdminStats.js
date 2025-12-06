import React, { useEffect, useState } from "react";
import AdminNav from "./AdminNav";
import "../css/admin.css";

export default function AdminStats() {
  const [stats, setStats] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const res = await fetch("http://localhost:8081/api/admin/stats", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setStats(await res.json());
  };

  return (
    <>
      <AdminNav />
      <div className="admin-container">
        <h1>User Statistics</h1>

        <div className="stats-list">
          {stats.map((u) => (
            <div className="stat-card-wide" key={u.userId}>
              <h3>{u.fullName}</h3>
              <p>Email: {u.email}</p>
              <p>Posts: {u.totalPosts}</p>
              <p>Likes: {u.totalLikes}</p>
              <p>Comments: {u.totalComments}</p>
              <p>Followers: {u.followers}</p>
              <p>Following: {u.following}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
