import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const Hero = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-30deg", "30deg"]);

  const handleMouseMove = (e) => {
    const { width, height } = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX / width - 0.5;
    const mouseY = e.clientY / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="relative min-h-screen pt-24 bg-[#0d0d0d] flex items-center justify-center overflow-hidden"
      style={{ perspective: "1500px" }}
    >
      <div className="container relative flex items-center justify-center">
        {/* 3D Video Card */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-[80%] md:w-[600px] aspect-[4/5] md:aspect-square rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover scale-110"
            src="https://player.vimeo.com/progressive_redirect/playback/725952347/rendition/1080p/file.mp4?loc=external&signature=57a7c3522f4c7c21f8123a490b67c603be4efaa02c9c70cfde99789ab3ea9a29"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Text Overlay Layer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
          <div className="relative max-w-fit mx-auto">
            <h2 className="text-white text-7xl md:text-[140px] font-black  tracking-tighter text-left leading-[0.85]">
              <motion.span
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="block"
              >
                conversion
              </motion.span>

              {/* "Through" - shifted outward to the left */}
              <motion.span
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="block ml-[-2rem] md:ml-[-4rem]"
              >
                through
              </motion.span>

              <motion.span
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="block"
              >
                immersion
              </motion.span>
            </h2>

            <motion.a
              href="#"
              whileHover="hover"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", delay: 0.5 }}

              className="absolute right-[20px] md:right-[40px] top-[42%] translate-x-[100%] hidden md:block pointer-events-auto group px-8 py-4 bg-[#ffcc66] rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 z-0">
                <motion.div
                  variants={{ hover: { y: 0 } }}
                  initial={{ y: "100%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#A374FF]"
                />
                <motion.div
                  variants={{ hover: { y: 0 } }}
                  initial={{ y: "100%" }}
                  transition={{ duration: 0.4, delay: 0.1, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#00ffd5]"
                />
                <motion.div
                  variants={{ hover: { y: 0 } }}
                  initial={{ y: "100%" }}
                  transition={{ duration: 0.4, delay: 0.2, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#ffcc66]"
                />
              </div>

              <span className="relative z-10 text-black font-bold text-sm tracking-widest whitespace-nowrap">
                Discover what we do
              </span>
            </motion.a>
          </div>

          <div className="md:hidden mt-8 pointer-events-auto">
            <a
              href="#"
              className="px-8 py-4 bg-[#ffcc66] rounded-full text-black font-bold text-sm tracking-widest"
            >
              Discover what we do
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
