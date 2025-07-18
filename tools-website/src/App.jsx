import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Tools from "./pages/Tools";
import "@fortawesome/fontawesome-free/css/all.min.css";
import CookieConsent from "./components/CookieConsent";

function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
      ? true : false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Top Bar with Banner Ad */}
        <div className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center justify-between px-4 py-2 shadow">
          <div className="flex items-center gap-4">
            <span className="font-bold text-lg tracking-wide">Tools Website</span>
            <nav className="flex gap-2">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/tools" className="hover:underline">Tools</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {/* Banner Ad Placeholder */}
            <div className="hidden sm:block">
              <span className="bg-yellow-300 text-black px-3 py-1 rounded font-semibold">Adsterra Banner Ad</span>
            </div>
            {/* Dark/Light Mode Toggle */}
            <button
              className="ml-2 p-2 rounded hover:bg-white/10"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
            >
              <i className={dark ? "fas fa-moon" : "fas fa-sun"}></i>
            </button>
          </div>
        </div>
        {/* Main Content */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<Tools />} />
        </Routes>
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;
