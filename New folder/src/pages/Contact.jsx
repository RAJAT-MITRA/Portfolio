import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import '../styles/contact.css';
import '../styles/sections.css';

const Contact = () => (
  <section id="contact" className="section-container">
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
      <h2 className="section-title">Contact</h2>
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
          <Mail size={24} color="var(--highlight-neon)" />
          <span>mitrarajat.rm@gmail.com</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
          <Phone size={24} color="var(--highlight-neon)" />
          <span>+91 8910696775</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
          <MapPin size={24} color="var(--highlight-neon)" />
          <span>Kalyani, Nadia, West Bengal, India</span>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
          <a href="https://www.linkedin.com/in/rajat-mitra-337754295/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--highlight-neon)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
            <Linkedin size={28} />
          </a>
          <a href="https://github.com/RAJAT-MITRA" target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--highlight-neon)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
            <Github size={28} />
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

export default Contact;