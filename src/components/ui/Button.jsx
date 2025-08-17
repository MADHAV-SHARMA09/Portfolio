// src/components/ui/Button.jsx
import React from "react";

export default function Button({
  children,
  className = "",
  variant = "neon", // neon | outline | primary | subtle
  type = "button",
  ...props
}) {
  let base =
    "inline-flex items-center justify-center font-semibold px-5 py-2 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0f0] select-none";

  let styles = "";
  switch (variant) {
    case "neon":
      styles =
        "bg-transparent border-2 border-[#0f0] text-[#0f0] shadow-[0_0_10px_#0f0] hover:bg-[#0f0] hover:text-black";
      break;
    case "outline":
      styles =
        "bg-transparent border border-gray-500 text-gray-300 hover:border-[#0f0] hover:text-[#0f0]";
      break;
    case "primary":
      styles =
        "bg-[#0f0] text-black border-2 border-[#0f0] hover:bg-black hover:text-[#0f0]";
      break;
    case "subtle":
      styles =
        "bg-gray-800 text-gray-200 border border-gray-700 hover:bg-gray-700";
      break;
    default:
      styles = "bg-gray-700 text-white border border-gray-700";
  }

  return (
    <button type={type} className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
