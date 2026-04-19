import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const { products } = useProducts();
  
  const activeStock = products.filter(p => p.isActive !== false);
  const featuredWatches = activeStock.slice(0, 3);

  return (
    <div className="min-h-screen bg-black">
      <Hero />
      
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.h2 
            className="text-3xl font-serif tracking-widest text-white/90 uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Curated Artifacts
          </motion.h2>
          <div className="h-[1px] w-12 bg-white/30 mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {featuredWatches.map((watch) => (
            <ProductCard key={watch.id} watch={watch} />
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <Link 
            to="/collection"
            className="border-b border-white/40 pb-1 text-sm tracking-[0.2em] uppercase text-gray-400 hover:text-white hover:border-white transition-all duration-500"
          >
            View Entire Collection
          </Link>
        </div>
      </section>
      
      {/* Quote Section */}
      <section className="py-24 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img src="/silver.jpg" alt="" className="w-full h-full object-cover grayscale mix-blend-overlay" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-serif text-2xl md:text-4xl italic text-white/60 tracking-wide leading-relaxed">
            "In the absence of light, we find the true measure of time. An elegant void where every second is eternity."
          </p>
        </div>
      </section>
    </div>
  );
}
