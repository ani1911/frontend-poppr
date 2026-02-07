import React from "react";
import { motion } from "framer-motion";

const PreFooter = () => {
  return (
    <section className="relative bg-[#0d0d0d] py-32 overflow-hidden">
      <div className="container mx-auto px-10">
        {/* Changed from flex-col items-center to a relative container for split placement */}
        <div className="relative max-w-fit mx-auto">
          {/* Main Title - Left Aligned */}
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-7xl md:text-[140px] font-black uppercase tracking-tighter leading-[0.85] text-white text-left"
          >
            <span className="block">let's make</span>
            <span className="block">great work</span>
            <span className="block">together</span>
          </motion.h2>

          {/* Layered Background Button - Positioned to the right of the text */}
          <motion.a
            href="https://www.poppr.be/en/contact"
            whileHover="hover"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            /* Absolute positioning to place it next to "great work" */
            className="absolute right-[-20px] top-[45%] translate-x-[100%] hidden md:block group px-8 py-4 bg-[#ffcc66] rounded-full overflow-hidden"
          >
            {/* Animated Background Layers */}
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

            {/* Button Text */}
            <span className="relative z-10  font-bold  text-[14px] whitespace-nowrap">
              Get in touch
            </span>
          </motion.a>

          {/* Mobile version of the button (centered below text) */}
          <div className="md:hidden mt-10">
            <a
              href="https://www.poppr.be/en/contact"
              className="px-8 py-4  rounded-full text-black font-bold "
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreFooter;
