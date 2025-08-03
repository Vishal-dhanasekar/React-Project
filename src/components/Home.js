import React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <motion.div 
        className="intro"
        initial={{ opacity: 0, y: -50 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>
          <Typewriter
            options={{
              strings: ["Hi, I'm Vishal Dhanasekar", "Web Developer", "ML Enthusiast"],
              autoStart: true,
              loop: true,
            }}
          />
        </h1>
        <p>Passionate about Web Development & Machine Learning</p>
      </motion.div>
      
      <motion.div 
        className="profile-image"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0px 0px 20px rgba(0, 255, 255, 0.8)" }}
      >
        <img src={`${process.env.PUBLIC_URL}/profile.jpg`} alt="Vishal Dhanasekar" />
      </motion.div>
      
      <motion.button
        className="glow-button"
        whileHover={{ scale: 1.2, boxShadow: "0px 0px 25px rgba(0, 255, 255, 1)" }}
        whileTap={{ scale: 0.9 }}
      >
        Explore My Work
      </motion.button>
      
      <motion.div 
        className="floating-cards"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <motion.div className="card" whileHover={{ scale: 1.1, rotateY: 10 }}>
          <h3>Frontend Developer</h3>
          <p>Expert in React.js, HTML, CSS, JavaScript</p>
        </motion.div>
        <motion.div className="card" whileHover={{ scale: 1.1, rotateY: -10 }}>
          <h3>Machine Learning</h3>
          <p>Skilled in Python, AI, and Data Science</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;
