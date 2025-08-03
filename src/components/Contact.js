import React, { useState } from "react";
import { motion } from "framer-motion";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // const particlesInit = async (main) => {
  //   await loadFull(main);
  // };
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <motion.section 
      className="contact"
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
        Contact Me
      </motion.h2>
      
      <motion.div 
        className="contact-form"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {submitted ? (
          <motion.p 
            className="success-message" 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            ✅ Message Sent Successfully!
          </motion.p>
        ) : (
          <form onSubmit={handleSubmit}>
            <motion.div className="input-group" whileFocus={{ scale: 1.05 }}>
              <label>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </motion.div>
            <motion.div className="input-group" whileFocus={{ scale: 1.05 }}>
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </motion.div>
            <motion.div className="input-group" whileFocus={{ scale: 1.05 }}>
              <label>Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
            </motion.div>
            <motion.button 
              type="submit" 
              className="submit-button"
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0, 255, 255, 0.8)" }}
              whileTap={{ scale: 0.9 }}
            >
              Send Message
            </motion.button>
          </form>
        )}
      </motion.div>
    </motion.section>
  );
}

export default Contact;
