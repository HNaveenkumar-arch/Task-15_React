import React, { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("");

  return (
    <div className="page">
      <h1>User Profile</h1>
      <div className="section">
        <input
          type="text"
          placeholder="Enter your name"
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid aqua",
            background: "#111",
            color: "aqua"
          }}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="section">
        <h2>{name ? `Welcome, ${name}!` : "Please enter your name above"}</h2>
        <p>Status: Gold Member</p>
      </div>
    </div>
  );
}