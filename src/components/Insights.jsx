import React from "react";
import { motion } from "framer-motion";

import { insightData } from "../constants";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
  },
};

const Insights = () => {
  return (
    <section className="relative bg-[#0d0d0d] overflow-hidden min-h-screen py-20 md:py-32">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-[#00ffd5]/10 blur-[80px] md:blur-[140px] rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-6 md:px-10 relative z-10">

        <div className="text-center mb-16 md:mb-32">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="uppercase text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] font-bold text-white/60"
          >
            Featured Insights
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="col-span-12 lg:col-span-10 lg:col-start-2 grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-16 md:gap-y-32"
          >
            {insightData.map((insight) => (
              <motion.li
                key={insight.id}
                variants={itemVariants}
                whileHover="hover"
                className="group relative flex flex-col h-full cursor-pointer"
              >
                <div className="relative z-10 flex flex-col h-full">
                  <span
                    className={`text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] ${insight.labelColor} mb-4 md:mb-8 transition-opacity group-hover:opacity-100 opacity-80`}
                  >
                    {insight.label}
                  </span>

                  <motion.h4
                    variants={{
                      rest: { textShadow: "0px 0px 0px transparent" },
                      hover: {
                        textShadow: `0px 0px 12px ${insight.hex}`,
                        transition: { duration: 0.4 },
                      },
                    }}
                    initial="rest"
                    className="text-2xl sm:text-3xl md:text-[40px] lg:text-[42px] font-normal text-white leading-[1.2] md:leading-[1.1] tracking-tight mb-6 md:mb-12"
                  >
                    {insight.title}
                  </motion.h4>


                  <div className="mt-auto pt-4 flex items-center">
                    <div className="relative overflow-hidden pb-1">
                      <span className="text-[10px] md:text-xs font-bold text-white transition-all duration-300">
                        Continue reading
                      </span>


                      <span
                        className={`absolute bottom-0 left-0 w-full h-[2px] ${insight.borderColor.replace(
                          "border-",
                          "bg-",
                        )} -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out`}
                      />
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[2px] ${insight.borderColor.replace(
                          "border-",
                          "bg-",
                        )} translate-x-0 group-hover:translate-x-[105%] transition-transform duration-500 ease-in-out`}
                      />
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>


        <div className="flex justify-center mt-20 md:mt-40">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 md:px-12 md:py-5 rounded-full overflow-hidden bg-transparent"
          >
            <div className="absolute inset-0 rounded-full p-[1.5px] md:p-[2px]">
              <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#A374FF,#00ffd5,#ffcc66,#A374FF)] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_2s_linear_infinite]" />
              <div className="absolute inset-0 rounded-full border border-white/20 group-hover:border-transparent transition-colors duration-300" />
              <div className="absolute inset-[1.5px] md:inset-[2px] bg-[#0d0d0d] rounded-full z-0" />
            </div>

            <div className="relative z-10 overflow-hidden h-4 md:h-5 flex flex-col items-center justify-center">
              <span className="block text-white font-bold text-[8px] md:text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
                Discover more insight
              </span>
              <span className="absolute top-full block text-white font-bold text-[8px] md:text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
                Discover more insight
              </span>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Insights;
