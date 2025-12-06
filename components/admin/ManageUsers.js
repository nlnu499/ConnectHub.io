import React, { useEffect, useState } from "react";
import AdminNav from "./AdminNav";
import "../css/admin.css";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await fetch("http://localhost:8081/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setUsers(await res.json());
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user AND all of their posts?"))
      return;

    await fetch(`http://localhost:8081/api/admin/users/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadUsers();
  };

  return (
    <>
      <AdminNav />

      <div className="admin-container">
        <h1>Manage Users</h1>

        {users.map((u) => (
          <div className="user-card" key={u._id}>
            <h3>{u.fullName}</h3>
            <p>{u.email}</p>

            {u.role !== "admin" && (
              <button className="danger" onClick={() => deleteUser(u._id)}>
                Delete User (with posts)
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
