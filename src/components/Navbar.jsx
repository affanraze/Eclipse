import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-40 top-0 glass-panel">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif tracking-widest uppercase">
          Eclipse
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest text-gray-300">
          <Link to="/" className="hover:text-white transition-colors duration-300">Home</Link>
          <Link to="/collection" className="hover:text-white transition-colors duration-300">Collection</Link>
          <button className="text-white">
            <ShoppingBag size={20} className="hover:text-gray-300 transition-colors" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10"
          >
            <div className="flex flex-col items-center py-8 space-y-6 text-sm uppercase tracking-widest">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Home</Link>
              <Link to="/collection" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Collection</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
