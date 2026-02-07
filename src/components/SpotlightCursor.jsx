import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SpotlightCursor = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Slightly softer spring for a "floating light" feel
  const springConfig = { damping: 20, stiffness: 300 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      // Center the 600px circle on the cursor
      mouseX.set(e.clientX - 300);
      mouseY.set(e.clientY - 300);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
    
      className="fixed top-0 left-0 pointer-events-none z-[1] mix-blend-screen"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <div
        className="w-[600px] h-[600px] rounded-full opacity-40 blur-[100px]"
        style={{
          
          background:
            "radial-gradient(circle, rgba(163, 116, 255, 0.5) 0%, rgba(0, 255, 213, 0.2) 50%, rgba(0, 0, 0, 0) 70%)",
        }}
      />
    </motion.div>
  );
};

export default SpotlightCursor;
