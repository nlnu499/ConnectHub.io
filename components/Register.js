import React, { useState } from "react";
import "./css/register.css";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("Other");
  const [bio, setBio] = useState("");

  const registerUser = async () => {
    const res = await fetch("http://localhost:8081/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password, gender, bio })
    });

    const data = await res.json();

    if (data.message) {
      alert("Registered! Please login.");
      window.location.href = "/login";
    } else {
      alert(data.error);
    }
  };

  return (
    <div className="auth-box">
      <h2>Create Your Account</h2>

      <input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option value="Male">Male </option>
        <option value="Female">Female </option>
        <option value="Other">Other </option>
      </select>

      <textarea
        placeholder="Write a short bio..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <button onClick={registerUser}>Register</button>

      <p className="switch-text">
        Already have an account?
        <span onClick={() => (window.location.href = "/login")}> Login</span>
      </p>
    </div>
  );
}
