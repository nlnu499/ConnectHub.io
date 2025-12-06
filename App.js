import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";          // ✅ ADD THIS
import Login from "./components/Login";
import Register from "./components/Register";
import Feed from "./components/Feed";

import ManageUsers from "./components/admin/ManageUsers";
import UserPosts from "./components/admin/UserPosts";
import AdminStats from "./components/admin/AdminStats";
import Profile from "./components/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />          {/* ✅ FIX */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER ROUTES */}
        <Route path="/feed" element={<Feed />} />
  <Route path="/profile" element={<Profile />} />
        {/* ADMIN ROUTES */}
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/user/:id/posts" element={<UserPosts />} />
        <Route path="/admin/stats" element={<AdminStats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
