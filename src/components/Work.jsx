import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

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
    // Detect touch device to hide custom cursor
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
      className="fixed w-24 h-24 bg-[#A374FF] rounded-full z-[150] pointer-events-none flex items-center justify-center text-white text-[10px] font-bold uppercase text-center leading-tight tracking-widest shadow-xl"
    >
      Drag <br /> or Click
    </motion.div>
  );
};

const ProjectCard = ({ item, x }) => {
  const imageX = useTransform(x, [0, -1000], [0, 100]);

  return (
    <motion.div
      className="relative min-w-[85vw] sm:min-w-[400px] md:min-w-[600px] aspect-[4/5] sm:aspect-[4/3] rounded-[24px] md:rounded-[32px] overflow-hidden group border border-white/5 bg-[#1a1a1a]"
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <motion.div
          className="w-[130%] h-full absolute left-[-15%]"
          style={{ x: imageX }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent md:bg-[#1D1D1F] z-10 opacity-100 md:opacity-0 md:group-hover:opacity-95 transition-opacity duration-500" />

      <div className="absolute inset-0 z-20 p-6 md:p-12 flex flex-col justify-end md:translate-y-8 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 ease-out">
        <p className="mb-2 md:mb-4 font-normal text-white/80 md:text-[#FAFAF6] text-xs sm:text-sm md:text-[min(12px,1.11vw)]">
          {item.desc}
        </p>

        <h4 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4 md:mb-6 leading-none">
          {item.title}
        </h4>

        <div className="flex gap-2">
          <span
            className={`px-3 py-1.5 md:px-4 md:py-2 border rounded-full text-[8px] md:text-[9px] uppercase font-black tracking-[0.2em] backdrop-blur-md
            ${item.theme === "turquoise"
                ? "border-[#00ffd5]/50 text-[#00ffd5]"
                : item.theme === "purple"
                  ? "border-[#A374FF]/50 text-[#A374FF]"
                  : "border-[#ffcc66]/50 text-[#ffcc66]"
              }`}
          >
            {item.tags}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Work = () => {
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const x = useMotionValue(0);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      const totalWidth = contentRef.current.scrollWidth;
      setContentWidth(totalWidth / 4);
    }
  }, [SLIDER_ITEMS.length]);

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
    <section className="relative min-h-screen bg-[#0d0d0d] pt-24 md:pt-32 pb-24 md:pb-32 overflow-hidden">
      <CarouselCursor isHovering={isHovering} />

      <div className="container mx-auto px-6 md:px-8 mb-12 md:mb-24">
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
        className="relative w-full md:cursor-none overflow-hidden"
      >
        <motion.div
          ref={contentRef}
          drag="x"
          dragConstraints={containerRef}
          dragElastic={0.1}
          style={{ x }}
          initial={{ x: -1000 }}
          className="flex gap-6 md:gap-12 w-max px-6 md:px-[15vw] pb-16 md:pb-20"
        >
          {SLIDER_ITEMS.map((item, index) => (
            <ProjectCard key={`${item.id}-${index}`} item={item} x={x} />
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center md:justify-start container mx-auto px-6 relative z-20">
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
