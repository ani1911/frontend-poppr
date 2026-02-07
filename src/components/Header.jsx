import React from "react";
import { motion } from "framer-motion";

const Header = () => {
  const logoLetter = {
    initial: { y: 0 },
    hover: { y: -5, color: "#a885ff" },
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex items-center justify-between pointer-events-auto"
    >
      <motion.div
        className="flex items-center cursor-pointer"
        initial="initial"
        whileHover="hover"
      >
        <div className="flex text-[#00ffd5] text-4xl font-black tracking-tighter">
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

      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group px-8 py-3 rounded-full border border-purple-500/50 overflow-hidden"
        >
          <span className="relative z-10 text-white font-bold text-sm transition-colors duration-300">
            Get in touch
          </span>
          <motion.div
            initial={{ y: "100%" }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="absolute inset-0 bg-white"
          />
        </motion.button>

        {/* Circular Menu Toggle with Rotating Icon */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-[#a885ff] flex flex-col items-center justify-center gap-1.5 shadow-lg shadow-purple-500/20"
        >
          <span className="w-5 h-0.5 bg-white rounded-full" />
          <span className="w-5 h-0.5 bg-white rounded-full" />
          <span className="w-5 h-0.5 bg-white rounded-full" />
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
