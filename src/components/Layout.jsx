import React, { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";

export default function Layout() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const location = useLocation();

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem("theme", theme);

    // Dispatch a custom event for theme changes
    window.dispatchEvent(new CustomEvent("themeChange", { detail: theme }));
  }, [theme]);

 const toggleTheme = () => {
  setTheme((prev) => {
    const newTheme = prev === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    document.documentElement.className = newTheme;
    window.dispatchEvent(new Event("themeChange")); // 🔹 Broadcast change
    return newTheme;
  });
};


  // Hide Layout for Home page
  if (location.pathname === "/") {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Top navigation + theme toggle */}
      <div className="w-full flex justify-between items-center px-6 py-4 bg-transparent">
        {/* Navigation Links */}
        <div className="flex gap-6">
          {/* Add nav links if needed */}
        </div>

        {/* Theme Switch */}
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            className="hidden"
            onChange={toggleTheme}
            checked={theme === "dark"}
          />
          <span
            className={`w-12 h-6 flex items-center bg-gray-300 dark:bg-gray-600 rounded-full p-1 duration-300`}
          >
            <span
              className={`bg-white dark:bg-yellow-400 w-4 h-4 rounded-full shadow-md transform duration-300 ${
                theme === "dark" ? "translate-x-6" : ""
              }`}
            ></span>
          </span>
        </label>
      </div>

      {/* Page Content */}
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
