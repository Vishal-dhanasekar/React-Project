import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";

function Projects() {
  const projectList = [
    {
      title: "FarmEasy",
      description: "AI-powered agricultural analytics tool to help farmers make data-driven decisions.",
      image: "/images/farmeasyimg.png",
      link: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "Developed a luxury beauty brand e-commerce solution with React & Firebase.",
      image: "/images/ecommerce.jpeg",
      link: "#"
    },
    {
      title: "IRCTC Redesign",
      description: "Enhanced UX/UI for the Indian railway ticketing platform for better user experience.",
      image: "/images/irctc.png",
      link: "#"
    }
  ];

  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projectList.map((project, index) => (
          <motion.div 
            key={index} 
            className="project-card"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(0, 255, 255, 0.5)" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
