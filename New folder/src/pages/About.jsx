import React from 'react';
import { motion } from 'framer-motion';
import '../styles/about.css';
import '../styles/sections.css';

const About = () => (
  <section id="about" className="section-container">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <h2 className="section-title">About Me</h2>
      
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '2.5rem' }}>
        
        {/* Top Section: Photo and Name/Roles */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* Profile Photo - Rounded Square to match sketch */}
          <div style={{ flexShrink: 0 }}>
            <img 
              src="/profile.jpg" 
              alt="Rajat Mitra" 
              style={{ 
                width: '160px', 
                height: '160px', 
                borderRadius: '16px', 
                objectFit: 'cover', 
                border: '2px solid var(--highlight-neon)',
                boxShadow: '0 4px 20px rgba(30, 144, 255, 0.15)'
              }} 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = 'https://via.placeholder.com/160/111218/1E90FF?text=RM';
              }}
            />
          </div>

          {/* Titles Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-primary)', lineHeight: '1.2' }}>
              Rajat Mitra
            </h3>
            <p style={{ fontSize: '1.3rem', margin: 0, color: 'var(--highlight-neon)', fontWeight: '500' }}>
              IoT Developer
            </p>
            <p style={{ fontSize: '1.2rem', margin: 0, color: 'var(--text-secondary)' }}>
              Documentation Specialist & Designer
            </p>
          </div>
        </div>

        {/* Bottom Section: Description Box */}
        <div style={{ 
          marginTop: '2.5rem', 
          padding: '2rem', 
          backgroundColor: 'rgba(11, 11, 15, 0.5)', 
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <p className="card-text" style={{ fontSize: '1.15rem', lineHeight: '1.8', margin: '0 auto', maxWidth: '850px' }}>
           I am a B.Tech student specializing in AI/ML at JIS College of Engineering, Kalyani. As an IoT Developer and Documentation Specialist, I have a strong foundation in robotics and traffic management systems. My technical expertise includes proficiency in C, Java, and IoT, complemented by hands-on experience in developing AI-powered platforms and bio-inspired robotics.
           I am a passionate leader with experience as a School Prefect and a proven track record in team building and communication. My creative interests span across photography, graphic design, and vehicle modification, and I have been recognized for my problem-solving skills through multiple awards, including wins at the Third Regional Conclave (Eastern Region) 2024 and JISTech 2K25.
            <br /><br />
            <strong>Experience:</strong> EduSkills Foundation — Google AIML Virtual Internship (July 2024 - September 2024). 
            Acquired practical knowledge in the working and functions of TensorFlow and Object Detection.
          </p>
        </div>

      </div>
    </motion.div>
  </section>
);

export default About;