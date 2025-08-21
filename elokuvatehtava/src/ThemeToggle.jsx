import React, { useContext } from "react";
import { ThemeContext } from "./Lista";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        border: "none",
        background: "none",
        cursor: "pointer",
      }}
    >
      <span
        className="material-symbols-outlined"
        style={{
          color: theme === "light" ? "black" : "white",
          fontSize: "24px", 
        }}
      >
        {theme === "light" ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}

export default ThemeToggle;