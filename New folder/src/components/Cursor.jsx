import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import '../styles/cursor.css'; 

const Cursor = () => {
  const [cursorRipples, setCursorRipples] = useState([]);

  // High-performance motion values for the smooth glowing dot
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // A very tight spring physics config makes the dot feel incredibly smooth without lagging
  const smoothX = useSpring(cursorX, { damping: 20, stiffness: 400, mass: 0.1 });
  const smoothY = useSpring(cursorY, { damping: 20, stiffness: 400, mass: 0.1 });

  useEffect(() => {
    const moveCursor = (e) => {
      // Updates outside the React render cycle for maximum smoothness
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = (e) => {
      // Spawn a multi-ripple group at the exact click coordinates
      const newRipple = { x: e.clientX, y: e.clientY, id: Date.now() };
      setCursorRipples((prev) => [...prev, newRipple]);

      // Clean up the ripples from the DOM after 1.2 seconds (when animations finish)
      setTimeout(() => {
        setCursorRipples((prev) => prev.filter(r => r.id !== newRipple.id));
      }, 1200);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [cursorX, cursorY]);

  return (
    <>


      {/* --- THE CORE (Smooth Glowing Dot) --- */}
      <motion.div 
        className="cursor-dot" 
        style={{ 
          translateX: smoothX, 
          translateY: smoothY 
        }} 
      />
    </>
  );
};

export default Cursor;