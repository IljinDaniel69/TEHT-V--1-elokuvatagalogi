import React, { useContext } from "react";
import { ThemeContext } from "./Lista";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return <button onClick={toggleTheme}>Vaihda teema</button>;
}

export default ThemeToggle;