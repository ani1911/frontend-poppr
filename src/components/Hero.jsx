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
      className="relative min-h-screen pt-20 md:pt-24 bg-[#0d0d0d] flex items-center justify-center overflow-hidden px-4"
      style={{ perspective: "1500px" }}
    >
      <div className="container relative flex items-center justify-center">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-full max-w-[320px] md:max-w-[600px] aspect-[4/5] md:aspect-square rounded-[30px] md:rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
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

        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
          <div className="relative w-full max-w-fit mx-auto flex flex-col justify-center px-4">
            <h2 className="text-white text-5xl sm:text-7xl md:text-[120px] lg:text-[140px] font-black tracking-tighter text-left leading-[0.85]">
              <motion.span
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="block"
              >
                conversion
              </motion.span>

              <span className="flex items-center gap-4 md:gap-12 ml-[-1rem] md:ml-[-8rem]">
                <motion.span
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="block"
                >
                  through
                </motion.span>

                <motion.a
                  href="#"
                  whileHover="hover"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="pointer-events-auto hidden md:block group relative px-8 py-4 bg-[#ffcc66] rounded-full overflow-hidden text-base tracking-normal"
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
                      transition={{
                        duration: 0.4,
                        delay: 0.1,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-[#00ffd5]"
                    />
                    <motion.div
                      variants={{ hover: { y: 0 } }}
                      initial={{ y: "100%" }}
                      transition={{
                        duration: 0.4,
                        delay: 0.2,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-[#ffcc66]"
                    />
                  </div>
                  <span className="relative z-10 text-black font-bold text-sm tracking-widest whitespace-nowrap">
                    Discover what we do
                  </span>
                </motion.a>
              </span>

              <motion.span
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="block ml-[0.5rem] md:ml-[6rem]"
              >
                immersion
              </motion.span>
            </h2>

            <div className="md:hidden mt-10 pointer-events-auto flex justify-center">
              <motion.a
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 }}
                href="#"
                className="inline-block px-8 py-4 bg-[#ffcc66] rounded-full text-black font-bold text-xs sm:text-sm tracking-widest active:scale-95 transition-transform"
              >
                Discover what we do
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
