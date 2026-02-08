import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Header = () => {

  const { scrollY } = useScroll();

  
  const buttonOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const buttonScale = useTransform(scrollY, [0, 100], [1, 0.8]);

  const logoLetter = {
    initial: { y: 0 },
    hover: { y: -5, color: "#a885ff" },
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-4 md:py-6 flex items-center justify-between pointer-events-none"
    >
      
      <motion.div
        className="flex items-center cursor-pointer pointer-events-auto"
        initial="initial"
        whileHover="hover"
      >
        <div className="flex text-[#00ffd5] text-2xl md:text-4xl font-black tracking-tighter">
          {"poppr".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={logoLetter}
              transition={{ delay: i * 0.05 }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      </motion.div>

    
      <div className="flex items-center gap-3 md:gap-4 pointer-events-auto">
       
        <motion.button
          style={{ opacity: buttonOpacity, scale: buttonScale }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group px-6 py-2.5 rounded-full border border-purple-500/50 overflow-hidden hidden md:block bg-black/20 backdrop-blur-sm"
        >
          <span className="relative z-10 text-white font-bold text-sm group-hover:text-black transition-colors duration-300">
            Get in touch
          </span>
          <motion.div
            initial={{ y: "100%" }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="absolute inset-0 bg-white"
          />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#a885ff] flex flex-col items-center justify-center gap-1.5 shadow-lg shadow-purple-500/20 active:rotate-90 transition-transform duration-300"
        >
          <span className="w-4 md:w-5 h-0.5 bg-white rounded-full" />
          <span className="w-4 md:w-5 h-0.5 bg-white rounded-full" />
          <span className="w-4 md:w-5 h-0.5 bg-white rounded-full" />
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
