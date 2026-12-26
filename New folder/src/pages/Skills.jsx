import React from 'react';
import '../styles/skills.css';

const skillsData = [
  {
    id: 1,
    category: "Programming",
    skills: ["C", "Java", "Python"]
  },
  {
    id: 2,
    category: "Technical",
    skills: ["IoT Expert", "Document Specialist", "AI/ML Systems"]
  },
  {
    id: 3,
    category: "Creative",
    skills: ["Graphic Design: Canva", "Photography", "3d Design: Blender"]
  },
  {
    id: 4,
    category: "Soft Skills",
    skills: ["Team Leadership", "Problem Solving", "Team Communication"]
  },
  {
    id: 5,
    category: "Languages",
    skills: ["English (Professional)", "Hindi (Professional)", "Bengali (Native)"]
  }
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <h2>Skills</h2>
      </div>

      {/* The Flexbox container that handles the 3-up, 2-down centering */}
      <div className="skills-container">
        {skillsData.map((categoryGroup) => (
          <div key={categoryGroup.id} className="skill-card">
            <h3 className="skill-category-title">{categoryGroup.category}</h3>
            <div className="skill-tags">
              {categoryGroup.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;