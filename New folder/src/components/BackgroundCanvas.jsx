import React, { useEffect, useState } from 'react';
import '../styles/background.css';

// The non-repeating, uncluttered 1920x1080 trace layout
const circuitPaths = [
  "M 0 150 h 200 l 50 50 v 100 l 50 50 h 100",
  "M 1920 250 h -300 l -50 -50 v -100 l -50 -50 h -100",
  "M 150 500 v 150 l 50 50 h 200 l 50 -50 v -100",
  "M 800 400 h 150 l 50 50 v 150 l 50 50 h 100",
  "M 1600 600 v 150 l -50 50 h -200 l -50 -50 v -100",
  "M 0 900 h 300 l 50 -50 v -100 l 50 -50 h 100",
  "M 1920 950 h -250 l -50 -50 v -150 l -50 -50 h -150",
  "M 900 0 v 150 l -50 50 h -150 l -50 50 v 100",
  "M 1000 1080 v -200 l 50 -50 h 150 l 50 -50 v -100",
  "M 450 750 h 150 l 50 50 v 100",
  "M 1300 300 h -150 l -50 50 v 100",
  "M 250 100 v 100 l 50 50 h 100",
  "M 1700 800 v -100 l -50 -50 h -100",
  "M 600 200 h 150 l 50 -50 v -50",
  "M 1400 900 h 150 l 50 50 v 50",
  "M 1100 150 h 200 l 50 50 v 150",
  "M 1800 400 v 100 l -50 50 h -150",
  "M 700 650 h 150 l 50 -50 v -50",
  "M 1000 800 h 200 l 50 50 v 100",
  "M 300 300 v 150 l 50 50 h 100"
];

// Connection points (vias)
const circuitNodes = [
  { cx: 400, cy: 350 }, { cx: 1420, cy: 50 }, { cx: 500, cy: 500 }, 
  { cx: 1150, cy: 650 }, { cx: 1300, cy: 600 }, { cx: 500, cy: 700 }, 
  { cx: 1420, cy: 700 }, { cx: 650, cy: 350 }, { cx: 1250, cy: 730 },
  { cx: 650, cy: 900 }, { cx: 1100, cy: 450 }, { cx: 400, cy: 250 },
  { cx: 1500, cy: 650 }, { cx: 800, cy: 100 }, { cx: 1600, cy: 1000 },
  /* NEW NODES */
  { cx: 1350, cy: 350 }, { cx: 1600, cy: 550 }, { cx: 900, cy: 550 },
  { cx: 1250, cy: 950 }, { cx: 450, cy: 500 }
];

// Reusable SVG paths component
const CircuitPaths = ({ isMask = false }) => (
  <>
    {circuitPaths.map((path, i) => (
      <path key={`path-${i}`} d={path} />
    ))}
    {circuitNodes.map((node, i) => (
      <circle 
        key={`node-${i}`} 
        cx={node.cx} 
        cy={node.cy} 
        r={isMask ? "6" : "4"} 
        fill={isMask ? "white" : "currentColor"} 
      />
    ))}
  </>
);

const BackgroundCircuit = () => {
  const [mousePos, setMousePos] = useState({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 500 
  });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="circuit-bg-wrapper"
      style={{
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`
      }}
    >
      {/* 1. BASE LAYER: Faint, permanently visible traces */}
      <svg className="svg-layer svg-base" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <g className="trace-base" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <CircuitPaths />
        </g>
      </svg>

      {/* 2. RANDOM PULSES LAYER: The moving data sweeps, masked to the traces! */}
      <svg className="svg-layer svg-pulses" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="trace-stencil">
            <g fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <CircuitPaths isMask={true} />
            </g>
          </mask>
        </defs>
        <g mask="url(#trace-stencil)">
          {/* foreignObject allows us to use HTML/CSS animations directly inside the SVG */}
          <foreignObject x="0" y="0" width="1920" height="1080">
            <div className="pulses-wrapper">
              <div className="electric-pulse sweep-x-1"></div>
              <div className="electric-pulse sweep-y-1"></div>
              <div className="electric-pulse localized-burst-1"></div>
              <div className="electric-pulse localized-burst-2"></div>
              <div className="electric-pulse sweep-diag-1"></div>
            </div>
          </foreignObject>
        </g>
      </svg>

      {/* 3. FLASHLIGHT LAYER: Bright cyan traces revealed ONLY where your mouse goes */}
      <div className="flashlight-mask-container">
        <svg className="svg-layer svg-glow" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          <g className="trace-glow" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <CircuitPaths />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default BackgroundCircuit;