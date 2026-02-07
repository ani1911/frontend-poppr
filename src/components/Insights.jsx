import React from "react";
import { motion } from "framer-motion";

const insightData = [
  {
    id: 1,
    label: "3D",
    title:
      "Unleashing immersive experiences: elevate your brand with custom 3D modelling",
    labelColor: "text-[#00ffd5]",
    borderColor: "border-[#00ffd5]",
    hex: "#00ffd5",
  },
  {
    id: 2,
    label: "WEB • 360° PHOTOGRAPHY • 360° VIDEO • 3D",
    title:
      "Scrollytelling: transforming digital storytelling with engagement and creativity",
    labelColor: "text-[#A374FF]",
    borderColor: "border-[#A374FF]",
    hex: "#A374FF",
  },
  {
    id: 3,
    label: "3D",
    title: "Photogrammetry and NeRF compared",
    labelColor: "text-[#ffcc66]",
    borderColor: "border-[#ffcc66]",
    hex: "#ffcc66",
  },
  {
    id: 4,
    label: "VIRTUAL REALITY • 360° PHOTOGRAPHY",
    title: "Digital discoveries: how VR is reshaping the travel industry",
    labelColor: "text-[#00ffd5]",
    borderColor: "border-[#00ffd5]",
    hex: "#00ffd5",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
  },
};

const Insights = () => {
  return (
    <section className="relative bg-[#0d0d0d] overflow-hidden min-h-screen ">
   
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00ffd5]/10 blur-[140px] rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-10 relative z-10">
        <div className="text-center mb-40">
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="uppercase text-[10px] tracking-[0.5em] font-bold text-white"
          >
            Featured Insights
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="col-span-12 lg:col-span-10 lg:col-start-2 grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-40"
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
                    className={`text-[10px] uppercase font-bold tracking-[0.2em] ${insight.labelColor} mb-8 transition-opacity group-hover:opacity-100 opacity-80`}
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
                    className="text-4xl md:text-[42px] font-normal text-white leading-[1.1] tracking-tight mb-12"
                  >
                    {insight.title}
                  </motion.h4>

                 
                  <div className="mt-auto pt-4 flex items-center">
                    <div className="relative overflow-hidden pb-1">
                      <span className="text-xs font-bold text-white transition-all duration-300">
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

      
        <div className="flex justify-center mt-40 container mx-auto px-3 relative z-20">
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
                Discover more insight
              </span>
            
              <span className="absolute top-full block text-white font-bold  text-[10px] tracking-[0.3em] transition-transform duration-500 group-hover:-translate-y-[150%]">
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
