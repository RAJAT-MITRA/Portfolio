import React, { useRef, useState } from 'react';
import '../styles/achievements.css';

const achievementsData = [
  {
    id: 1,
    title: "Winner, JISTech 2K25",
    description: "Secured 1st Place overall at the JISTech 2K25 technical symposium.",
    date: "2025"
  },
  {
    id: 2,
    title: "1st Runner Up in Networking",
    description: "Achieved 2nd Place specifically in the Networking category at JISTech 2K25.",
    date: "2025"
  },
  {
    id: 3,
    title: "1st Runner Up, Yuva Utsav 2024–25",
    description: "District Level achievement at the youth festival held at AIIMS Kalyani.",
    date: "2024 - 2025"
  },
  {
    id: 4,
    title: "1st Place, Regional Conclave",
    description: "First Place finish at the 3rd Regional Conclave Students Chapters Eastern Region.",
    date: "2024"
  },
  {
    id: 5,
    title: "2nd Place in Vocal Music",
    description: "Secured the runner-up position during a major Talent Hunt competition.",
    date: "Previous"
  },
  {
    id: 6,
    title: "School Prefect (ISC)",
    description: "Served in a core student leadership role during higher secondary education.",
    date: "Previous"
  }
];

const Achievements = () => {
  const imgRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  // 3D Physics: Calculates where your mouse is on the image to make it reach towards the cursor
  const handleMouseMove = (e) => {
    if (!imgRef.current) return;
    
    const rect = imgRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate cursor position relative to the exact center of the image
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // TILT MATH: Max tilt is 20 degrees. 
    // This perfectly lifts the corners nearest to your mouse!
    const rotateX = ((mouseY / height) - 0.5) * 20; 
    const rotateY = ((mouseX / width) - 0.5) * -20; 

    setTilt({ rotateX, rotateY });
  };

  // Smoothly snaps the picture back to a flat 0-degrees when your mouse leaves
  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-header">
        <h2>Milestones & <span className="highlight-cyan">Achievements</span></h2>
      </div>

      {/* TWO COLUMN GRID */}
      <div className="achievements-layout">
        
        {/* LEFT SIDE: The Timeline */}
        <div className="timeline-wrapper">
          {achievementsData.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE: The 3D Sticky Portrait */}
        <div className="portrait-column">
          <div 
            className="portrait-3d-wrapper"
            ref={imgRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1, 1, 1)`
            }}
          >
            {/* Swap this URL out for your actual portrait! */}
            <img 
              src="\public\portrait.png"
              alt="My Portrait" 
              className="portrait-image" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;