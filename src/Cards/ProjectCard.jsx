import { motion, useTransform } from "framer-motion";

const ProjectCard = ({ item, x }) => {
  const imageX = useTransform(x, [0, -1000], [0, 100]);

  return (
    <motion.div
      className="relative min-w-[85vw] sm:min-w-[400px] md:min-w-[600px] aspect-[4/5] sm:aspect-[4/3] rounded-[24px] md:rounded-[32px] overflow-hidden group border border-white/5 bg-[#1a1a1a]"
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <motion.div
          className="w-[130%] h-full absolute left-[-15%]"
          style={{ x: imageX }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent md:bg-[#1D1D1F] z-10 opacity-100 md:opacity-0 md:group-hover:opacity-95 transition-opacity duration-500" />

      <div className="absolute inset-0 z-20 p-6 md:p-12 flex flex-col justify-end md:translate-y-8 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 ease-out">
        <p className="mb-2 md:mb-4 font-normal text-white/80 md:text-[#FAFAF6] text-xs sm:text-sm md:text-[min(12px,1.11vw)]">
          {item.desc}
        </p>

        <h4 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4 md:mb-6 leading-none">
          {item.title}
        </h4>

        <div className="flex gap-2">
          <span
            className={`px-3 py-1.5 md:px-4 md:py-2 border rounded-full text-[8px] md:text-[9px] uppercase font-black tracking-[0.2em] backdrop-blur-md
            ${item.theme === "turquoise"
                ? "border-[#00ffd5]/50 text-[#00ffd5]"
                : item.theme === "purple"
                  ? "border-[#A374FF]/50 text-[#A374FF]"
                  : "border-[#ffcc66]/50 text-[#ffcc66]"
              }`}
          >
            {item.tags}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
