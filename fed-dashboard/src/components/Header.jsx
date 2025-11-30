// src/components/Header.jsx
import React from "react";
import DarkToggle from "./DarkToggle";

export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 20px",
      }}
    >
      <div>
        <input
          placeholder="Search courses..."
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid rgba(0,0,0,0.12)",
            width: 320,
            outline: "none",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <DarkToggle />
      </div>
    </header>
  );
}