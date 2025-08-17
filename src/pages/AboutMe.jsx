import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/ui/Button";

export default function AboutMe() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Listen for theme changes instantly
  useEffect(() => {
    const handleThemeChange = () => {
      setTheme(localStorage.getItem("theme") || "light");
    };
    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  const navItems = [
    { label: "HOME", to: "/" },
    { label: "ABOUT ME", to: "/about-me" },
    { label: "PROJECTS", to: "/projects" },
    { label: "BLOG", to: "/blog" },
    { label: "CONTACT US", to: "/contact-us" },
  ];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 dark:bg-gray-900 relative transition-colors duration-300">
      <main className="m-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 w-full max-w-6xl flex font-sans shadow-md transition-colors duration-300 relative">

        {/* Sidebar */}
        <div className="flex flex-col justify-start h-full p-8 w-1/3 border-r border-gray-200 dark:border-gray-700">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-light mb-1 dark:text-gray-300">MADHAV SHARMA</h1>
            <p className="text-sm text-gray-700 dark:text-gray-300">Designer & Developer</p>
          </div>
          <nav>
            <ul className="flex flex-col gap-2 mt-2">
              {navItems.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `transition-colors block rounded px-2 py-1 text-[1rem] tracking-wide
                        ${isActive
                          ? "text-blue-500 font-semibold bg-blue-100 dark:bg-blue-900/30 underline"
                          : "text-gray-800 dark:text-gray-200 hover:text-blue-500 hover:underline"}`
                    }
                    end={to === "/"}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right Content with gradient only in dark mode */}
        <div
  className="flex-1 overflow-y-auto relative z-10"
  style={
    theme === "dark"
      ? {
          backgroundImage:
            "linear-gradient(177.6deg, rgba(20,0,113,1) 15.3%, rgba(1,0,62,1) 91.3%)",
        }
      : {
          backgroundImage:
            "radial-gradient(circle farthest-corner at 50.2% 50.7%, rgba(241,168,179,1) 0%, rgba(254,246,233,1) 90%)",
        }
  }
>
          <section className="text-center py-16 px-6">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[2.5rem] md:text-[3.5rem] font-bold text-blue-500 dark:text-neon"
            >
              About Me
            </motion.h1>
            <p className="text-gray-700 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
              I am a passionate designer and developer with a focus on creating
              clean, user-friendly, and impactful digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button className="bg-blue-500 dark:bg-neon text-black dark:text-white hover:text-black dark:hover:text-black">
                View My Work
              </Button>
              <Button
                variant="outline"
                className="border-blue-500 dark:border-neon text-blue-500 dark:text-neon"
              >
                Download Resume
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
