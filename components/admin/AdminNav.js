import React from "react";
import "../css/admin.css";


export default function AdminNav() {
  return (
    <nav className="admin-nav">
  

  <div className="admin-links">
   
    <button
      onClick={() => {
        localStorage.clear();
        window.location.href = "/login";
      }}
    >
      Logout
    </button>
  </div>
</nav>

  );
}
