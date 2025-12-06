import React, { useEffect, useState } from "react";
import "./css/profile.css";

export default function Profile() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    bio: "",
  });

  const token = localStorage.getItem("token");

  // Load profile data
  const loadProfile = async () => {
    const res = await fetch("http://localhost:8081/api/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setUser(data);
  };

  // Update profile
  const saveProfile = async () => {
    const res = await fetch("http://localhost:8081/api/users/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(user),
    });

    const result = await res.json();
    alert("Profile Updated!");
    setUser(result);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <div className="profile-container">
      <h1>Your Profile</h1>

      <label>Full Name</label>
      <input
        type="text"
        value={user.fullName}
        onChange={(e) => setUser({ ...user, fullName: e.target.value })}
      />

      <label>Email</label>
      <input
        type="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />

      <label>Bio</label>
      <textarea
        value={user.bio}
        onChange={(e) => setUser({ ...user, bio: e.target.value })}
      />

      <button onClick={saveProfile}>Save Changes</button>
    </div>
  );
}
