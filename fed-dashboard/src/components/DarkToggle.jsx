// src/components/DarkToggle.jsx
import React from "react";
import { useDarkMode } from "../context/DarkModeContext";

export default function DarkToggle() {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
      style={{
        padding: "6px 10px",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.06)",
        background: "transparent",
        color: "inherit",
        fontWeight: 600,
      }}
    >
      {darkMode ? "🌙 Dark" : "☀ Light"}
    </button>
  );
}