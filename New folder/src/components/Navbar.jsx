import React from 'react';
import { User, Briefcase, Award, Code, Users, Mail } from 'lucide-react';
import '../styles/navbar.css';

const navItems = [
  { id: 'about', label: 'About Me', icon: <User size={20} /> },
  { id: 'projects', label: 'Projects', icon: <Briefcase size={20} /> },
  { id: 'achievements', label: 'Prizes & Achievements', icon: <Award size={20} /> },
  { id: 'skills', label: 'Skills', icon: <Code size={20} /> },
  { id: 'teams', label: 'Teams & Leadership', icon: <Users size={20} /> },
  { id: 'contact', label: 'Contact', icon: <Mail size={20} /> },
];

const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sidebar">
      <div className="nav-header">
        <div className="nav-name">Rajat Mitra</div>
        <div className="nav-role">IoT Developer</div>
      </div>
      <div className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
            className="nav-item"
          >
            {item.icon}
            <span className="nav-text">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;