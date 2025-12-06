import { useEffect, useState } from "react";
import AdminNav from "./AdminNav";
import "../css/admin.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const res = await fetch("http://localhost:8081/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    console.log("DASHBOARD DATA:", data); // Debug
    setStats(data);
  };

  return (
    <>
      <AdminNav />

      <div className="admin-container">
        <h1>Admin Dashboard</h1>

        <div className="dashboard-cards">
          <div className="card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>

          <div className="card">
            <h3>Total Posts</h3>
            <p>{stats.totalPosts}</p>
          </div>

          <div className="card">
            <h3>Total Likes</h3>
            <p>{stats.totalLikes}</p>
          </div>
        </div>
      </div>
    </>
  );
}
