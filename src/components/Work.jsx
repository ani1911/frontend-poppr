import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Film Secession",
    desc: "Independent virtual museum platform for cinema lovers",
    tags: "Web • 3D",
    img: "/assets/general/40207/OG.jpg",
    theme: "turquoise",
  },
  {
    id: 2,
    title: "Six Million Voices",
    desc: "Bringing live-guided immersive virtual tours to a global audience",
    tags: "Web • 360° photography",
    img: "/assets/general/Frame-04.jpg",
    theme: "purple",
  },
  {
    id: 3,
    title: "Puratos",
    desc: "The Sourdough Library in an immersive 3D-experience",
    tags: "Web • 3D",
    img: "/assets/general/17456/Screenshot.jpg",
    theme: "yellow",
  },
  {
    id: 4,
    title: "Orsi Academy",
    desc: "Immersive video training platform for surgeons",
    tags: "Web",
    img: "/assets/general/36234/Screenshot.jpg",
    theme: "turquoise",
  },
  {
    id: 5,
    title: "IKO",
    desc: "Building brand loyalty through online design tool",
    tags: "Web • 3D",
    img: "/assets/general/6090/iko-design-center.jpg",
    theme: "purple",
  },
  {
    id: 6,
    title: "Mpact",
    desc: "Seeing double: transforming Taxistop into Mpact",
    tags: "Web • Augmented reality • 3D",
    img: "/assets/general/2214/Screen-Shot.jpg",
    theme: "yellow",
  },
];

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
      className="fixed w-24 h-24 bg-white rounded-full z-[150] pointer-events-none flex items-center justify-center text-black text-[10px] font-bold uppercase text-center leading-tight tracking-widest shadow-xl"
    >
      Drag <br /> or Click
    </motion.div>
  );
};

const Work = () => {
  const [isHovering, setIsHovering] = useState(false);
  const x = useMotionValue(0);

  const rotateY = useTransform(x, [-1000, 1000], [-180, 180]);

  const handleMouseMove = (e) => {
    const { width, height } = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX / width - 0.5;
    const mouseY = e.clientY / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  return (
    <section className="relative min-h-screen bg-[#0d0d0d] py-32 overflow-hidden selection:bg-purple-500">
      <CarouselCursor isHovering={isHovering} />

      <div className="container mx-auto px-8 mb-24">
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

      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative h-[700px] w-full flex items-center justify-center cursor-none"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: -2000, right: 2000 }}
          style={{
            rotateY,
            transformStyle: "preserve-3d",
            perspective: "2000px",
            rotateZ: "6deg",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {projects.map((item, index) => {
            const angle = index * -60;
            return (
              <motion.div
                key={item.id}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(800px)`,
                  transformStyle: "preserve-3d",
                }}
                className="absolute w-[320px] md:w-[500px] aspect-[4/3] bg-[#1a1a1a] rounded-[32px] overflow-hidden group shadow-2xl border border-white/5"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity" />

                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute bottom-0 left-0 p-10 z-20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-xs text-gray-400 mb-2 font-medium opacity-0 group-hover:opacity-100 transition-all delay-100">
                    {item.desc}
                  </p>
                  <h4 className="text-4xl font-black uppercase tracking-tighter text-white mb-4">
                    {item.title}
                  </h4>
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 border border-white/10 rounded-full text-[9px] uppercase font-black tracking-[0.2em] bg-white/5 backdrop-blur-md text-gray-300">
                      {item.tags}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="flex justify-center mt-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-12 py-5 rounded-full border border-white/20 overflow-hidden"
        >
          <span className="relative z-10 text-white font-bold uppercase text-[10px] tracking-[0.3em] group-hover:text-black transition-colors duration-300">
            Discover more of our work
          </span>
          <motion.div
            initial={{ y: "100%" }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="absolute inset-0 bg-white"
          />
        </motion.button>
      </div>
    </section>
  );
};

export default Work;
