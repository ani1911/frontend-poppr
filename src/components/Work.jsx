import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Puratos",
    desc: "The Sourdough Library in an immersive 3D-experience",
    tags: "Web • 3D",
    img: "https://www.poppr.be/assets/general/_jpgTransform/Screenshot-2022-07-20-at-11.55.21.jpg",
    theme: "yellow",
  },
  {
    id: 2,
    title: "Orsi Academy",
    desc: "Immersive video training platform for surgeons",
    tags: "Web",
    img: "https://www.poppr.be/assets/general/_jpgTransform/Screenshot-2023-06-20-at-15.26.52.jpg",
    theme: "turquoise",
  },
  {
    id: 3,
    title: "Stad Sint-Niklaas",
    desc: "Highlighting urban redevelopment in virtual reality",
    tags: "Web • 360° • 3D",
    img: "https://www.poppr.be/assets/general/_jpgTransform/Screenshot-2022-11-14-at-11.59.21.jpg",
    theme: "purple",
  },
  {
    id: 4,
    title: "Versele-Laga",
    desc: "A purrfect immersive experience for felines",
    tags: "Web • 3D",
    img: "https://www.poppr.be/assets/general/_jpgTransform/Screenshot-2022-05-12-at-12.41.03.jpg",
    theme: "yellow",
  },
  {
    id: 5,
    title: "IKO",
    desc: "Building brand loyalty through online design tool",
    tags: "Web • 3D",
    img: "https://www.poppr.be/assets/general/_jpgTransform/iko-design-center.jpg",
    theme: "purple",
  },
  {
    id: 6,
    title: "Mpact",
    desc: "Seeing double: transforming Taxistop into Mpact",
    tags: "Web • AR • 3D",
    img: "https://www.poppr.be/assets/general/_jpgTransform/Screen-Shot-2021-07-01-at-13.49.03.jpg",
    theme: "turquoise",
  },
];

const SLIDER_ITEMS = [...projects, ...projects, ...projects, ...projects];

const CarouselCursor = ({ isHovering }) => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 48);
      cursorY.set(e.clientY - 48);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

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
  const imageX = useTransform(x, [0, -1000], [0, 150]);

  return (
    <motion.div
      className="relative min-w-[400px] md:min-w-[600px] aspect-[4/3] rounded-[32px] overflow-hidden group border border-white/5 bg-[#1a1a1a]"
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5 }}
    >
      {/* 1. Parallax Image Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <motion.div
          className="w-[120%] h-full absolute left-[-10%]"
          style={{ x: imageX }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-[#1D1D1F] z-10 opacity-0 group-hover:opacity-95 transition-opacity duration-500" />

      <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <p
          className="mb-4 font-normal text-[#FAFAF6]"
          style={{
            fontSize: "max(12px, 1.11vw)",
            fontSmoothing: "antialiased",
          }}
        >
          {item.desc}
        </p>

        <h4 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
          {item.title}
        </h4>

        <div className="flex gap-2">
          <span
            className={`px-4 py-2 border rounded-full text-[9px] uppercase font-black tracking-[0.2em] backdrop-blur-md
            ${
              item.theme === "turquoise"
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
  }, []);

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
    <section className="relative min-h-screen bg-[#0d0d0d] pt-55 pb-32 overflow-hidden">
      <CarouselCursor isHovering={isHovering} />

      {/* Header */}
      <div className="container mx-auto px-8 mb-16 md:mb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-start-4 md:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="uppercase text-[10px] tracking-[0.4em] font-bold text-gray-500"
            >
              Selected Work
            </motion.h3>
          </div>
          <div className="md:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-medium leading-[1.1] text-white tracking-tight"
            >
              Enjoy some of our best work in immersive{" "}
              <span className="text-[#a885ff]">web</span>,{" "}
              <span className="text-[#00ffd5]">augmented reality</span> and{" "}
              <span className="text-[#ffcc66]">virtual reality</span>{" "}
              experiences.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Infinite Slider */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative w-full cursor-none overflow-hidden"
      >
        <motion.div
          ref={contentRef}
          drag="x"
          dragElastic={0.05}
          style={{ x }}
          initial={{ x: -1000 }}
          className="flex gap-8 md:gap-12 w-max px-8 md:px-[15vw] pb-20"
        >
          {SLIDER_ITEMS.map((item, index) => (
            <ProjectCard key={`${item.id}-${index}`} item={item} x={x} />
          ))}
        </motion.div>
      </div>

    
      <div className="flex justify-start -mt-1 container mx-auto px-3 relative z-20">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-12 py-5 rounded-full overflow-hidden bg-transparent"
        >
       
          <div className="absolute inset-0 rounded-full p-[2px]">
           
            <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#A374FF,#00ffd5,#ffcc66,#A374FF)] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_2s_linear_infinite]" />

           
            <div className="absolute inset-0 rounded-full border border-white/20 group-hover:border-transparent transition-colors duration-300" />

           
            <div className="absolute inset-[2px] bg-[#0d0d0d] rounded-full z-0" />
          </div>

        
          <div className="relative z-10 overflow-hidden h-5 flex flex-col items-center justify-center">
    
            <span className="block text-white font-bold  text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
              Discover more of our work
            </span>
         
            <span className="absolute top-full block text-white font-bold  text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
              Discover more of our work
            </span>
          </div>
        </motion.button>
      </div>
    </section>
  );
};

export default Work;
