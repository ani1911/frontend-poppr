import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CarouselCursor = ({ isHovering }) => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);


  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 50);
      cursorY.set(e.clientY - 50);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <motion.div
      style={{
        left: x,
        top: y,
        scale: isHovering ? 1 : 0,
        opacity: isHovering ? 1 : 0,
      }}
      className="fixed w-24 h-24 bg-white rounded-full z-[150] pointer-events-none flex items-center justify-center text-black text-[10px] font-bold uppercase text-center leading-tight tracking-widest"
    >
      Drag <br /> or Click
    </motion.div>
  );
};

export default CarouselCursor;
