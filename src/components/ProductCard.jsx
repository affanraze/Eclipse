import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function ProductCard({ watch, catName }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.div 
      className="group cursor-pointer flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="relative overflow-hidden aspect-4/5 bg-gray-900 border border-white/5 mb-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {watch.image ? (
          <motion.img 
            src={watch.image} 
            alt={watch.name} 
            className="w-full h-full object-cover"
            animate={{
              grayscale: isHovered || (isMobile && isInView) ? 0 : 1,
              scale: isHovered || (isMobile && isInView) ? 1.05 : 1,
              opacity: isHovered || (isMobile && isInView) ? 1 : 0.7,
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs tracking-widest text-gray-700 uppercase">
            Image Pending
          </div>
        )}
        <motion.div 
          className="absolute inset-0 bg-black/20"
          animate={{
            backgroundColor: isHovered || (isMobile && isInView) ? "rgba(0,0,0,0)" : "rgba(0,0,0,0.2)"
          }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-serif tracking-wide text-white/90 group-hover:text-white transition-colors">{watch.name}</h3>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{catName || watch.category}</p>
        </div>
        <span className="text-sm tracking-widest text-white/70">${watch.price}</span>
      </div>
    </motion.div>
  );
}
