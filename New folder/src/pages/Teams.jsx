import React from 'react';
import '../styles/teams.css'; 

const Teams = () => {
  return (
    <section className="teams-section" id="teams">
      
      {/* =========================================
          TOP PART: HORIZONTAL LOGO CARDS
          ========================================= */}
      <div className="teams-list-container">
        
        {/* Card 1: Risers */}
        <div className="team-horizontal-card">
          <div className="team-logo-box bg-white">
            <img src="\public\teams\risers.jpg" alt="Risers Community Logo" />
          </div>
          <div className="team-card-content">
            <h3 className="team-title">Risers Community</h3>
            <h4 className="team-role">Co-Lead</h4>
            <p className="team-desc">
              Co-leading an IoT-based development community, driving innovation, organizing technical initiatives, and guiding members in building practical hardware and software integrations.
            </p>
          </div>
        </div>

        {/* Card 2: Tech Defenders */}
        <div className="team-horizontal-card">
          <div className="team-logo-box bg-dark-blue">
            <img src="\public\teams\tdf.png" alt="Tech Defenders Logo" />
          </div>
          <div className="team-card-content">
            <h3 className="team-title">Tech Defenders Community</h3>
            <h4 className="team-role">Member</h4>
            <p className="team-desc">
              Active member of this open community, facilitating collaboration and growth among technology enthusiasts globally. Partnered closely with the Quantum Tigers.
            </p>
          </div>
        </div>

        {/* Card 3: Institutional Leadership */}
        <div className="team-horizontal-card">
          <div className="team-logo-box bg-white">
            <img src="\public\teams\jds.jpg" alt="Julien Day School Logo" />
          </div>
          <div className="team-card-content">
            <h3 className="team-title">Institutional Leadership</h3>
            <h4 className="team-role">School Prefect & Project Leader</h4>
            <p className="team-desc">
              Skilled in leadership and team building, with a proven track record originating as a School Prefect. Experienced in ensuring fluid team communication across multidisciplinary engineering projects.
            </p>
          </div>
        </div>

      </div>


      {/* =========================================
          BOTTOM PART: STACKED IMAGE CARDS
          ========================================= */}
      
      {/* This wrapper forces everything inside it to center perfectly */}
      <div className="centered-stack-wrapper">
        <h3 className="image-stack-header">Image Showcase</h3>
        
        <div className="image-stack-container">
          
          {/* Card 1: Main (Center) */}
          <div className="stack-card stack-card--center">
            <img src="/team-image-1.jpg" alt="Team 1" />
          </div>

          {/* Card 2: Behind (Left) */}
          <div className="stack-card stack-card--left">
            <img src="/team-image-2.jpg" alt="Team 2" />
          </div>

          {/* Card 3: Behind (Right) */}
          <div className="stack-card stack-card--right">
            <img src="/team-image-3.jpg" alt="Team 3" />
          </div>

        </div>
      </div>

    </section>
  );
};

export default Teams;