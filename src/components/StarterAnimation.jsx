import { motion } from "framer-motion";
import { useEffect } from "react";

export default function StarterAnimation({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="text-center px-4">
        <motion.h1 
          className="text-4xl md:text-6xl font-serif tracking-widest uppercase text-white/90"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          Time Consumes Everything
        </motion.h1>
        <motion.div 
          className="mt-8 h-[1px] bg-white/20 mx-auto"
          initial={{ width: 0 }}
          animate={{ width: "100px" }}
          transition={{ duration: 1.5, delay: 1.5 }}
        />
      </div>
    </motion.div>
  );
}
