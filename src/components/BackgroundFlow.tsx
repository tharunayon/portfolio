"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundFlow() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [windowHeight, setWindowHeight] = useState(1000);

  useEffect(() => {
    setWindowHeight(document.documentElement.scrollHeight);
    
    const handleResize = () => setWindowHeight(document.documentElement.scrollHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Map scroll progress to path length
  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      
      {/* Central Flow Line */}
      <svg
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-full"
        style={{ height: windowHeight }}
        preserveAspectRatio="xMidYMin slice"
        viewBox={`0 0 800 ${windowHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Static Background Path */}
        <path
          d={`M 400 0 L 400 500 C 400 600, 200 700, 200 800 L 200 1200 C 200 1300, 600 1400, 600 1500 L 600 2000 C 600 2100, 400 2200, 400 2300 L 400 ${windowHeight}`}
          stroke="var(--node-border)"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
        
        {/* Animated Glow Path (Synced to Scroll) */}
        <motion.path
          d={`M 400 0 L 400 500 C 400 600, 200 700, 200 800 L 200 1200 C 200 1300, 600 1400, 600 1500 L 600 2000 C 600 2100, 400 2200, 400 2300 L 400 ${windowHeight}`}
          stroke="var(--n8n-orange)"
          strokeWidth="4"
          style={{ pathLength }}
          className="drop-shadow-[0_0_10px_rgba(255,109,90,0.8)]"
        />

        {/* Pulse elements flowing infinitely along paths (just decorative) */}
        <path
           d={`M 400 0 L 400 500 C 400 600, 200 700, 200 800`}
           stroke="var(--n8n-green)"
           strokeWidth="2"
           className="animate-pulse opacity-50"
        />
      </svg>
      
      {/* Gradients to fade out edges */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
