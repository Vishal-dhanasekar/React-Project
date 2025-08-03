import React from "react";
import { motion } from "framer-motion";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import "./Skills.css";

function Skills() {
  const skills = [
    { name: "JavaScript", level: 90, icon: "/icons/javascript.svg" },
    { name: "React.js", level: 85, icon: "/icons/react.svg" },
    { name: "Python", level: 80, icon: "/icons/python.svg" },
    { name: "Machine Learning", level: 75, icon: "/icons/ml.svg" },
    { name: "HTML & CSS", level: 95, icon: "/icons/htmlcss.svg" },
    { name: "Database Management", level: 70, icon: "/icons/database.svg" }
  ];

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <motion.section 
      className="skills"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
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
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <motion.div 
            key={index} 
            className="skill-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0, 255, 255, 0.8)" }}
            viewport={{ once: true }}
          >
            <motion.img 
              src={skill.icon} 
              alt={skill.name} 
              className="skill-icon" 
              whileHover={{ scale: 1.2 }}
            />
            <h3>{skill.name}</h3>
            <div className="progress-bar">
              <motion.div 
                className="progress-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;
