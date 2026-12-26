import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useSpring, useTransform, motion } from 'framer-motion';
import '../styles/scrollRaspberry.css'; // Make sure this path is correct!

const ScrollRaspberry = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoDuration, setVideoDuration] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  // Fades the video out during the last 20% of the scroll
  // [Scroll Progress Array], [Opacity Array]
  // 0% scroll = 0 opacity
  // 5% scroll = 1 opacity (fully visible)
  // 80% scroll = 1 opacity (starts fading out here)
  // 100% scroll = 0 opacity (gone)
  const videoOpacity = useTransform(smoothProgress, [0, 0.05, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const unsubscribe = smoothProgress.onChange((latest) => {
      if (videoRef.current && videoDuration > 0) {
        const time = Math.min(latest * videoDuration, videoDuration - 0.1);
        videoRef.current.currentTime = time;
      }
    });
    return () => unsubscribe();
  }, [smoothProgress, videoDuration]);

  return (
    <section ref={containerRef} className="video-scroll-container">
      
      {/* Notice how opacity is still inline because it dynamically changes */}
      <motion.div 
        className="video-sticky-wrapper"
        style={{ opacity: videoOpacity }} 
      >
        <video
          ref={videoRef}
          src="/raspberry-spin.webm" 
          muted
          playsInline 
          onLoadedMetadata={() => setVideoDuration(videoRef.current.duration)}
          className="video-element"
        />
      </motion.div>
      
    </section>
  );
};

export default ScrollRaspberry;