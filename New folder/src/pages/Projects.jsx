import React from 'react';
import '../styles/projects.css';

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-header">Projects</h2>
      
      <div className="projects-grid">
        
        {/* Project 1: ARC */}
        <div className="project-card">
          <img 
            src="\public\projects\ARC.png"
            alt="Autonomous Crop Residue Processing Robot" 
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">Autonomous Crop Residue Processing Robot (ARC)</h3>
            <p className="card-desc">
              Advanced robotics solution designed for autonomous processing, soil enrichment, and field navigation.
            </p>
          </div>
        </div>

        {/* Project 2: AETMS */}
        <div className="project-card">
          <img 
            src="\public\projects\aetms.jpg"
            alt="Advanced Emergency Traffic Management System" 
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">Advanced Emergency Traffic Management System (AETMS)</h3>
            <p className="card-desc">
              Optimizes traffic flow for emergency vehicles using IoT and GPS integration.
            </p>
          </div>
        </div>

         {/* Project 2: AETMS */}
        <div className="project-card">
          <img 
            src="\public\projects\download.png"
            alt="Arogyam Multi-Sensor Electronic Tongue" 
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">Arogyam Multi-Sensor Electronic Tongue</h3>
            <p className="card-desc">
              An AI-Driven Solution for Objective Rasa Analysis and Adulteration Detection in Ayurvedic Dravyas
            </p>
          </div>
        </div>

        {/* Project 3: HireHub */}
        <div className="project-card">
          <img 
            src="\public\projects\hirehub.png" 
            alt="HireHub Platform" 
            style={{backgroundColor: 'black'}}
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">HireHub</h3>
            <p className="card-desc">
              An AI-powered online interview platform featuring anti-cheat monitoring and seamless video conferencing for fair evaluations.
            </p>
          </div>
        </div>

        {/* Project 4: FinPro */}
        <div className="project-card">
          <img 
            src="\public\projects\finpro.jpg" 
            alt="FinPro Financial Assistant" 
            style={{backgroundColor: '#3668D0'}}
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">FinPro</h3>
            <p className="card-desc">
              A web-based financial assistant chatbot for budget planning, EMI calculations, and investment suggestions.
            </p>
          </div>
        </div>
        {/* Project 4: FinPro */}
        <div className="project-card">
          <img 
            src="\public\projects\Signspeak.jpg" 
            alt="FinPro Financial Assistant" 
            style={{backgroundColor: '#1c2559'}}
            className="project-image"
          />
          <div className="card-content">
            <h3 className="card-title">SignSpeak</h3>
            <p className="card-desc">
              A web-based AI-powered real-time sign-to-speech/text translator designed to bridge communication gaps for the hearing impaired.
            </p>
          </div>
        </div>

      

      </div>
    </section>
  );
};

export default Projects;