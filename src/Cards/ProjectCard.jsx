import { motion, useTransform } from "framer-motion";

const ProjectCard = ({ item, x, index }) => {
  // Adjusted for the new wider/taller card size
  const CARD_WIDTH = 600;
  const startRange = -(index + 1) * CARD_WIDTH;
  const endRange = -(index - 1) * CARD_WIDTH;

  // Parallax: Move the inner image opposite to the drag direction.
  const imageX = useTransform(x, [startRange, endRange], ["-15%", "15%"]);

  return (
    <motion.div
      // 1. DIMENSIONS:
      //    - Mobile: w-[85vw] (Standard mobile width)
      //    - Desktop: md:w-[35rem] (Increased width to ~560px)
      //    - Aspect Ratio: aspect-[4/3] (Much taller than before, classic photo shape)
      className="relative w-[85vw] md:w-[30rem] aspect-[4/3] rounded-[30px] overflow-hidden bg-[#1D1D1F] select-none shadow-2xl border border-white/10"
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* 2. OVERSIZED IMAGE WRAPPER (No Black Space):
          - -left/right-24: Huge horizontal overlap to prevent black bars during parallax.
          - -top/bottom-12: Vertical overlap to ensure coverage. 
      */}
      <motion.div
        className="absolute -top-12 -bottom-12 -left-24 -right-24"
        style={{ x: imageX }}
      >
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
          draggable="false"
        />

        {/* Full gradient overlay to ensure text is readable on any image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
      </motion.div>

      {/* 3. TEXT CONTENT */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 pointer-events-none">
        {/* Description */}
        <p className="text-white/80 text-sm font-medium leading-relaxed mb-3 line-clamp-2 drop-shadow-md">
          {item.desc}
        </p>

        {/* Title */}
        <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4 uppercase drop-shadow-lg">
          {item.title}
        </h3>

        {/* Tags */}
        <div className="flex items-center gap-3">
          <div
            className={`h-[3px] w-6 rounded-full
            ${
              item.theme === "turquoise"
                ? "bg-[#00ffd5]"
                : item.theme === "purple"
                  ? "bg-[#A374FF]"
                  : "bg-[#ffcc66]"
            }
           `}
          />
          <span
            className={`
            uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] 
            ${
              item.theme === "turquoise"
                ? "text-[#00ffd5]"
                : item.theme === "purple"
                  ? "text-[#A374FF]"
                  : "text-[#ffcc66]"
            }
          `}
          >
            {item.tags || "WEB • 3D"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
