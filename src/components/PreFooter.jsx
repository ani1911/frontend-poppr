import React from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { sectionReveal } from "../lib/sectionReveal";
const PreFooter = () => {
      useEffect(() => {
  sectionReveal(".reveal");
}, []);
  return (

    <section className="reveal relative bg-[#0d0d0d] py-55 overflow-hidden">
      <div className="container mx-auto px-10">
        <div className="relative max-w-fit mx-auto">

          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-7xl md:text-[140px] font-black tracking-tighter leading-[0.85] text-white "
          >
            <span className="block text-left">let's make</span>

            <div className="flex flex-col items-start md:-ml-25">
              <span className="block">great work</span>

              <span className="block md:ml-40">together</span>
            </div>
          </motion.h2>

          <motion.a
            href="https://www.poppr.be/en/contact"
            whileHover="hover"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute right-[-20px] top-[50%] translate-x-[100%] hidden md:block group px-8 py-5 bg-[#ffcc66] rounded-full overflow-hidden"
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

            <span className="relative z-10 text-black font-bold text-[14px] whitespace-nowrap ">
              Get in touch
            </span>
          </motion.a>

          <div className="md:hidden mt-10">
            <a
              href="https://www.poppr.be/en/contact"
              className="px-8 py-4 bg-[#ffcc66] rounded-full text-black font-bold  text-sm"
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
