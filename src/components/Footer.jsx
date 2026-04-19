import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs tracking-widest uppercase">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-serif text-white/80 mb-2">Eclipse Timepieces</h2>
          <p>The void stares back.</p>
        </div>
        
        <div className="flex space-x-8 mb-6 md:mb-0">
          <Link to="/" className="hover:text-white transition-colors">Instagram</Link>
          <Link to="/" className="hover:text-white transition-colors">Twitter</Link>
          <Link to="/" className="hover:text-white transition-colors">Tumblr</Link>
        </div>
        
        <div>
          &copy; {new Date().getFullYear()} Eclipse. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
