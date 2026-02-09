import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

import { sectionReveal } from "../lib/sectionReveal";
import ProjectCard from "../Cards/ProjectCard";
import { projects } from "../constants";

const SLIDER_ITEMS = [...projects, ...projects, ...projects, ...projects];

const CarouselCursor = ({ isHovering }) => {
  const [isMobile, setIsMobile] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsMobile(window.matchMedia("(pointer: coarse)").matches);

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 48);
      cursorY.set(e.clientY - 48);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <motion.div
      style={{
        left: x,
        top: y,
        scale: isHovering ? 1 : 0,
        opacity: isHovering ? 1 : 0,
      }}
      className="fixed w-24 h-24 bg-[#A374FF] rounded-full z-[150] pointer-events-none flex items-center justify-center text-white text-[10px] font-bold text-center leading-tight tracking-widest shadow-xl hidden md:flex"
    >
      Drag <br /> or Click
    </motion.div>
  );
};

const Work = () => {
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // 1. Drag Logic
  const x = useMotionValue(0);
  const [contentWidth, setContentWidth] = useState(0);

  // 2. Scroll Logic (Subtle Assist)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Moves the slider slightly as you scroll down
  const scrollX = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const smoothScrollX = useSpring(scrollX, { damping: 50, stiffness: 400 });

  useEffect(() => {
    sectionReveal(".reveal");
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      const totalWidth = contentRef.current.scrollWidth;
      setContentWidth(totalWidth / 4);
    }
  }, [SLIDER_ITEMS.length]);

  // Infinite Loop Logic
  useMotionValueEvent(x, "change", (latest) => {
    if (contentWidth > 0) {
      if (latest <= -contentWidth * 2) {
        x.set(latest + contentWidth);
      } else if (latest > -contentWidth) {
        x.set(latest - contentWidth);
      }
    }
  });

  return (
    <section className="reveal relative bg-[#0d0d0d] overflow-hidden min-h-screen py-20 md:py-32">
      <CarouselCursor isHovering={isHovering} />

      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-start-4 md:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="uppercase text-[9px] md:text-[10px] tracking-[0.4em] font-bold text-gray-500"
            >
              Selected Work
            </motion.h3>
          </div>
          <div className="md:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl sm:text-4xl md:text-5xl font-medium leading-[1.2] md:leading-[1.1] text-white tracking-tight"
            >
              Enjoy some of our best work in immersive{" "}
              <span className="text-[#a885ff]">web</span>,{" "}
              <span className="text-[#00ffd5]">AR</span> and{" "}
              <span className="text-[#ffcc66]">VR</span> experiences.
            </motion.p>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative w-full md:cursor-none overflow-visible rotate-6 scale-105 origin-center mt-32 md:mt-48"
      >
        <motion.div style={{ x: smoothScrollX }}>
          <motion.div
            ref={contentRef}
            drag="x"
            // FIXED: Removed dragConstraints to prevent lag/resistance
            dragElastic={0.1}
            // Added momentum settings for smoother "throw" feel
            dragMomentum={true}
            dragTransition={{ power: 0.2, timeConstant: 200 }}
            style={{ x }}
            initial={{ x: -1000 }}
            className="flex gap-8 md:gap-12 w-max px-6 md:px-[15vw] pb-16 md:pb-20"
          >
            {SLIDER_ITEMS.map((item, index) => (
              <ProjectCard
                key={`${item.id}-${index}`}
                item={item}
                x={x}
                index={index}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="flex justify-center md:justify-start container mx-auto px-6 relative z-20 mt-12 md:mt-24">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-10 py-4 md:px-12 md:py-5 rounded-full overflow-hidden bg-transparent"
        >
          <div className="absolute inset-0 rounded-full p-[2px]">
            <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#A374FF,#00ffd5,#ffcc66,#A374FF)] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_2s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full border border-white/20 group-hover:border-transparent transition-colors duration-300" />
            <div className="absolute inset-[2px] bg-[#0d0d0d] rounded-full z-0" />
          </div>

          <div className="relative z-10 overflow-hidden h-4 md:h-5 flex flex-col items-center justify-center">
            <span className="block text-white font-bold text-[8px] md:text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
              Discover more of our work
            </span>
            <span className="absolute top-full block text-white font-bold text-[8px] md:text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
              Discover more of our work
            </span>
          </div>
        </motion.button>
      </div>
    </section>
  );
};

export default Work;
