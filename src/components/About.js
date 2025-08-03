import React from "react";
import { motion } from "framer-motion";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import "./About.css";

function About() {
  const timeline = [
    { year: "2025", title: "Web Developer Intern", company: "Trios Technology", description: "Developed scalable frontend applications and improved UI/UX.", icon: "/icons/webdev.svg" },
    { year: "2024", title: "Machine Learning Intern", company: "Teachnook", description: "Worked on AI models for predictive analytics in agriculture.", icon: "/icons/ai.png" },
    { year: "2023", title: "B.E. in Computer Science", company: "St. Joseph’s College of Engineering", description: "Graduated with an 8.41 CGPA, specializing in AI & Web Development.", icon: "/icons/beengg.jpg" },
  ];

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <motion.section 
      className="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Particles 
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "#141e30" },
          particles: {
            number: { value: 80 },
            color: { value: "#00f2fe" },
            shape: { type: "circle" },
            opacity: { value: 0.5 },
            size: { value: 3 },
            move: { enable: true, speed: 1 }
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
          },
        }}
      />
      
      <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h2>
      
      <motion.div 
        className="about-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.img 
          src="/profile.jpg" 
          alt="Vishal Dhanasekar" 
          className="about-image"
          whileHover={{ scale: 1.1, rotate: 2 }}
        />
        <motion.div 
          className="about-text"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <p>
            Hi, I'm <strong>Vishal Dhanasekar</strong>, a passionate Web Developer & Machine Learning Enthusiast. 
            With a strong foundation in JavaScript, React.js, Python, and AI, I specialize in building scalable applications.
          </p>
          <p>
            I have experience working on AI-powered platforms, e-commerce solutions, and UI/UX improvements. My goal is 
            to blend technology with creativity to develop impactful solutions.
          </p>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="timeline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3>My Journey</h3>
        {timeline.map((item, index) => (
          <motion.div 
            key={index} 
            className="timeline-item"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(0, 255, 255, 0.8)" }}
          >
            <div className="timeline-icon">
              <motion.img 
                src={item.icon} 
                alt={item.title} 
                className="timeline-icon-img"
                whileHover={{ scale: 1.2 }}
              />
            </div>
            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <h4>{item.title}</h4>
              <p><strong>{item.company}</strong></p>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default About;
