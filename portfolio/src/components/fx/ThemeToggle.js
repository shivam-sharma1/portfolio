import React, { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const STORAGE_KEY = "portfolio-theme";

function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // storage can be blocked (private mode); the toggle still works for this visit
    }
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Lights on!" : "Lights off!"}
    >
      <span className={`theme-toggle-icon${isDark ? " is-dark" : ""}`}>
        {isDark ? <FiMoon /> : <FiSun />}
      </span>
    </button>
  );
}

export default ThemeToggle;
