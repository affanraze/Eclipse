import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Reference */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          src="https://www.paramedicpractice.com/media/pn0gnivr/wristwatch.jpg"
          alt="Dark Aesthetic"
          className="w-full h-full object-cover object-center opacity-80"
        />
        {/* Subtle gradient overlay to fade into the black background below */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 text-center">
        <motion.p
          className="text-gray-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Elegance in shadows
        </motion.p>

        <motion.h1
          className="text-5xl md:text-8xl font-serif text-white/90 tracking-widest uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          Eclipse
        </motion.h1>

        <motion.div
          onClick={() => navigate('/collection')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 inline-block border border-white/20 px-8 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-500 cursor-pointer"
        >
          Discover Collection
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <span className="text-[10px] tracking-widest uppercase text-gray-500 mb-2 rotate-90">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-700 overflow-hidden relative">
          <motion.div
            className="w-full bg-white absolute top-0 left-0"
            animate={{
              top: ["-100%", "100%"],
              height: ["0%", "50%", "0%"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
