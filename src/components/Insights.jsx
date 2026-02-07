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
  },
  {
    id: 2,
    label: "WEB • 360° PHOTOGRAPHY • 360° VIDEO • 3D",
    title:
      "Scrollytelling: transforming digital storytelling with engagement and creativity",
    labelColor: "text-[#A374FF]",
    borderColor: "border-[#A374FF]",
  },
  {
    id: 3,
    label: "3D",
    title: "Photogrammetry and NeRF compared",
    labelColor: "text-[#ffcc66]",
    borderColor: "border-[#ffcc66]",
  },
  {
    id: 4,
    label: "VIRTUAL REALITY • 360° PHOTOGRAPHY",
    title: "Digital discoveries: how VR is reshaping the travel industry",
    labelColor: "text-[#00ffd5]",
    borderColor: "border-[#00ffd5]",
  },
];

const Insights = () => {
  return (
    <section className="relative bg-[#0d0d0d] py-32 overflow-hidden">
      {/* Centered Glow Effect based on image_36e21d.jpg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00ffd5]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-10 relative z-10">
        <div className="text-center mb-32">
          <h3 className="uppercase text-[10px] tracking-[0.5em] font-bold text-white opacity-80">
            Featured Insights
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <ul className="col-span-12 lg:col-span-10 lg:col-start-2 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-32">
            {insightData.map((insight) => (
              <motion.li
                key={insight.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group cursor-pointer"
              >
                <div className="flex flex-col h-full">
                  {/* Category Label with specific theme color */}
                  <span
                    className={`text-[10px] uppercase font-bold tracking-[0.2em] ${insight.labelColor} mb-8 transition-opacity group-hover:opacity-70`}
                  >
                    {insight.label}
                  </span>

                  {/* Title with tighter tracking and leading as seen in image_38c549.jpg */}
                  <h4 className="text-4xl md:text-[42px] font-normal text-white leading-[1.1] tracking-tight mb-12 transition-colors duration-500 group-hover:text-gray-400">
                    {insight.title}
                  </h4>

                  {/* Underlined Link with matching border color */}
                  <div className="mt-auto pt-4 flex items-center">
                    <span
                      className={`text-xs font-bold text-white border-b-2 ${insight.borderColor} pb-1 transition-all duration-300 group-hover:pr-4`}
                    >
                      Continue reading
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Action Button */}
        <div className="text-center mt-40">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="group relative px-14 py-6 rounded-full border border-white/20 overflow-hidden"
          >
            <span className="relative z-10 text-white font-bold uppercase text-[11px] tracking-[0.3em] group-hover:text-black transition-colors duration-300">
              Discover more insights
            </span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Insights;
