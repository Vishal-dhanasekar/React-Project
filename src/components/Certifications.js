import React from "react";
import { motion } from "framer-motion";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import "./Certifications.css";

function Certifications() {
  const certifications = [
    { name: "ServiceNow Certified System Administrator", issuer: "ServiceNow", year: "2025", icon: "/icons/servicenow.png", link: "/certificates/servicenow.pdf" },
    { name: "NPTEL: Programming & Data Structures using Python (Elite)", issuer: "NPTEL", year: "2024", icon: "/icons/nptel1.jpg", link: "/certificates/nptel_python.pdf" },
    { name: "NPTEL: Java Programming (Elite Silver)", issuer: "NPTEL", year: "2024", icon: "/icons/nptel1.jpg", link: "/certificates/nptel_java.pdf" },
    { name: "NPTEL: Database Management Systems", issuer: "NPTEL", year: "2024", icon: "/icons/nptel1.jpg", link: "/certificates/nptel_dbms.pdf" }
  ];

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <motion.section 
      className="certifications"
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
        Certifications
      </motion.h2>
      <div className="certifications-container">
        {certifications.map((cert, index) => (
          <motion.div 
            key={index} 
            className="cert-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0, 255, 255, 0.8)" }}
            viewport={{ once: true }}
          >
            <motion.img 
              src={cert.icon} 
              alt={cert.name} 
              className="cert-icon" 
              whileHover={{ scale: 1.2 }}
            />
            <h3>{cert.name}</h3>
            <p><strong>{cert.issuer}</strong> - {cert.year}</p>
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="download-link">📄 View Certificate</a>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Certifications;
