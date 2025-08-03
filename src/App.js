import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Certifications from "./components/Certifications";
import "./App.css";
import { motion } from "framer-motion";
import { Parallax } from "react-parallax";
import Typewriter from "typewriter-effect";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner"></div>
        <h2>Loading Portfolio...</h2>
      </div>
    );
  }

  return (
    <Router>
      <div className={`app ${darkMode ? "dark-mode" : ""}`}>
        <nav className="navbar">
          <h2 className="logo">Vishal Dhanasekar</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/certifications">Certifications</Link></li>
          </ul>
          <button className="dark-mode-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </nav>
        <Parallax bgImage="/background.jpg" strength={500}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/certifications" element={<Certifications />}/>
          </Routes>
        </Parallax>
      </div>
    </Router>
  );
}

export default App;
