import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import { Card, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Blog() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Sync theme instantly when Layout toggles it
  useEffect(() => {
    const handleThemeChange = (e) => setTheme(e.detail);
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

  const blogs = [
    {
      title: "How to Kill Without Witness",
      content: "ऐ हुस्न-ए-मोहतरमा, हम आज भी तेरा दीदार करते हैं,\nआज भी एक सवाल करते हैं...",
    },
    { title: "How to Dump a Body", content: "COMING SOON" },
    { title: "How to Lie in Court", content: "COMING SOON" },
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

        {/* Right Content with gradient in dark mode */}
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
          {/* Hero Section */}
          <section className="text-center py-16 px-6">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[2.5rem] md:text-[3.5rem] font-bold text-blue-500 dark:text-neon"
            >
              Thought Point!
            </motion.h1>
            <p className="text-gray-700 dark:text-gray-300 mt-4 text-lg">
              How I want it. How it is.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button className="bg-blue-500 dark:bg-neon text-black dark:text-white hover:text-black dark:hover:text-black">
                Let's Get Started
              </Button>
              <Button
                variant="outline"
                className="border-blue-500 dark:border-neon text-blue-500 dark:text-neon"
              >
                More about us
              </Button>
            </div>
          </section>

          {/* Blog List */}
          <section className="py-12 px-6 bg-gray-200 dark:bg-[#0a0a0a]/80">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Latest Blogs</h2>
            <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
              {blogs.map((blog, i) => (
                <Card
                  key={i}
                  className="min-w-[300px] md:min-w-[400px] snap-start flex-shrink-0 bg-white dark:bg-[#111] border border-gray-300 dark:border-[#333] flex flex-col justify-between"
                >
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="text-blue-500 dark:text-neon font-bold mb-2">MS</div>
                      <h3 className="text-gray-900 dark:text-white text-lg font-semibold mb-2">
                        {blog.title}
                      </h3>
                      <pre className="text-sm text-gray-700 dark:text-gray-400 whitespace-pre-line">
                        {blog.content}
                      </pre>
                    </div>
                    <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                      Episode 0{i + 1} •{" "}
                      <span className="text-blue-500 dark:text-neon">Listen on Spotify</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
