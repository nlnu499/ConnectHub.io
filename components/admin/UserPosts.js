import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AdminNav from "./AdminNav";

export default function UserPosts() {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const token = localStorage.getItem("token");

  const loadPosts = async () => {
    const res = await fetch(`http://localhost:8081/api/admin/user/${id}/posts`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <>
      <AdminNav />
      <div className="admin-container">
        <h1>User Posts</h1>

        {posts.length === 0 && <p>No posts found.</p>}

        {posts.map((p) => (
          <div key={p._id} className="post-card">
            <h3>{p.title}</h3>
            <p>{p.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}
