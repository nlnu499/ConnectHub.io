import React from "react";
import "./css/home.css";
import friends from "../assets/friends.png"; // your image

export default function Home() {
  return (
    <div className="home-container">
      
      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-text">
          <h1>Connect. Share. Explore.</h1>
          <p>
            Join a friendly community where you can post, like, comment and make new friends.
          </p>

          <div className="hero-buttons">
            <button onClick={() => (window.location.href = "/register")}>
              Get Started
            </button>

            
          </div>
        </div>

        <div className="hero-image">
          <img src={friends} alt="friends" />
        </div>
      </div>
    </div>
  );
}
