import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect } from "react";

export default function ContactUs() {
  // Set page title
  useEffect(() => {
    document.title = "Ready Player You!";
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
          {/* Name & Role */}
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-light mb-1 dark:text-gray-300">MADHAV SHARMA</h1>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Designer & Developer
            </p>
          </div>

          {/* Nav Links */}
          <nav>
            <ul className="flex flex-col gap-2 mt-2">
              {navItems.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `transition-colors block rounded px-2 py-1 text-[1rem] tracking-wide
                      ${
                        isActive
                          ? "text-blue-500 font-semibold bg-blue-100 dark:bg-blue-900/30 underline"
                          : "text-gray-800 dark:text-gray-200 hover:text-blue-500 hover:underline"
                      }`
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

        {/* Right Content */}
        <div
          className="h-screen w-full bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${assets.homepage_wall})` }}
        >
          <div className="w-full h-full flex flex-col items-center justify-center px-4">
            <h2 className="text-4xl md:text-5xl text-white font-bold mb-6">
              Contact Us
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl text-center">
              We'd love to hear from you! Whether you have a question, feedback,
              or just want to say hi, feel free to reach out.
            </p>

            {/* Contact Info */}
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 text-gray-200">
              <p className="flex items-center justify-center gap-2">
                <FaEnvelope className="text-neon" />
                <a href="mailto:contact@readyplayeryou.com" className="text-neon">
                  contact@readyplayeryou.com
                </a>
              </p>
              <p className="flex items-center justify-center gap-2">
                <FaPhone className="text-neon" />
                <a href="tel:+1234567890" className="text-neon">
                  +1 (234) 567-890
                </a>
              </p>
              <p className="flex items-center justify-center gap-2">
                <FaGithub className="text-neon" />
                <a
                  href="https://github.com/yourgithub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon"
                >
                  GitHub
                </a>
              </p>
              <p className="flex items-center justify-center gap-2">
                <FaLinkedin className="text-neon" />
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
