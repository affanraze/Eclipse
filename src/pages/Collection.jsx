import { useState, useMemo, useEffect } from "react";
import { useProducts } from "../context/ProductContext";
import { useCategories } from "../context/CategoryContext";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Collection() {
  const { products } = useProducts();
  const { categories } = useCategories();
  const [filterCategoryId, setFilterCategoryId] = useState("All");
  const [sortOrder, setSortOrder] = useState("None"); // None, LowToHigh, HighToLow
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isPriceOpen, setIsPriceOpen] = useState(false);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activeProducts = products.filter(p => p.isActive !== false);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...activeProducts];

    // Handle both new (categoryId) and old (category) records for backward compatibility during transition
    if (filterCategoryId !== "All") {
      result = result.filter(p => p.categoryId === filterCategoryId || p.category === filterCategoryId);
    }

    if (sortOrder === "LowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "HighToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeProducts, filterCategoryId, sortOrder]);

  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        className="mb-16 border-b border-white/10 pb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-serif text-white/90 tracking-widest uppercase mb-4">
          The Vault
        </h1>
        <p className="text-gray-500 tracking-widest text-sm uppercase">
          All that remains of time
        </p>
      </motion.div>

      {/* Mobile Filter Dropdowns */}
      <div className="lg:hidden mb-6 sticky top-32 z-40 flex gap-3">
        {/* Category Dropdown */}
        <div className="flex-1 relative">
          <button
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            className="w-full bg-white/5 border border-white/20 text-white px-3 py-2 rounded-sm tracking-widest uppercase text-xs font-medium hover:bg-white/10 transition-colors flex items-center justify-between"
          >
            <span className="truncate">
              {filterCategoryId === "All" ? "Category" : categories.find(c => c.id === filterCategoryId)?.name || "Category"}
            </span>
            <span className="ml-2 text-white/60">▼</span>
          </button>
          <AnimatePresence>
            {isCategoryOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-2 bg-black border border-white/20 rounded-sm shadow-xl z-50 max-h-48 overflow-y-auto"
              >
                <button
                  onClick={() => {
                    setFilterCategoryId("All");
                    setIsCategoryOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                    filterCategoryId === "All" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setFilterCategoryId(cat.id);
                      setIsCategoryOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs uppercase tracking-widest transition-colors border-t border-white/5 ${
                      filterCategoryId === cat.id ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Price Dropdown */}
        <div className="flex-1 relative">
          <button
            onClick={() => setIsPriceOpen(!isPriceOpen)}
            className="w-full bg-white/5 border border-white/20 text-white px-3 py-2 rounded-sm tracking-widest uppercase text-xs font-medium hover:bg-white/10 transition-colors flex items-center justify-between"
          >
            <span className="truncate">
              {sortOrder === "None" ? "Price" : sortOrder === "LowToHigh" ? "Low→High" : "High→Low"}
            </span>
            <span className="ml-2 text-white/60">▼</span>
          </button>
          <AnimatePresence>
            {isPriceOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full right-0 mt-2 bg-black border border-white/20 rounded-sm shadow-xl z-50 min-w-40"
              >
                <button
                  onClick={() => {
                    setSortOrder("None");
                    setIsPriceOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                    sortOrder === "None" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Default
                </button>
                <button
                  onClick={() => {
                    setSortOrder("LowToHigh");
                    setIsPriceOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs uppercase tracking-widest transition-colors border-t border-white/5 ${
                    sortOrder === "LowToHigh" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Ascending
                </button>
                <button
                  onClick={() => {
                    setSortOrder("HighToLow");
                    setIsPriceOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs uppercase tracking-widest transition-colors border-t border-white/5 ${
                    sortOrder === "HighToLow" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Descending
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Desktop Sidebar Filters */}
        <motion.aside 
          className="hidden lg:block w-48 shrink-0 space-y-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>
            <h3 className="text-xs text-white/50 tracking-[0.2em] uppercase mb-4">Category</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => setFilterCategoryId("All")}
                  className={`text-sm tracking-widest uppercase transition-colors ${filterCategoryId === "All" ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  All
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => setFilterCategoryId(cat.id)}
                    className={`text-sm tracking-widest uppercase transition-colors ${filterCategoryId === cat.id ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs text-white/50 tracking-[0.2em] uppercase mb-4">Sort By Price</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => setSortOrder("None")}
                  className={`text-sm tracking-widest uppercase transition-colors ${sortOrder === "None" ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  Default
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSortOrder("LowToHigh")}
                  className={`text-sm tracking-widest uppercase transition-colors ${sortOrder === "LowToHigh" ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  Ascending
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSortOrder("HighToLow")}
                  className={`text-sm tracking-widest uppercase transition-colors ${sortOrder === "HighToLow" ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  Descending
                </button>
              </li>
            </ul>
          </div>
        </motion.aside>

        {/* Product Grid */}
        <div className="grow">
          <AnimatePresence mode="popLayout">
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
              layout
            >
              {filteredAndSortedProducts.map((watch) => {
                const catName = categories.find(c => c.id === watch.categoryId)?.name || watch.category || "Uncategorized";
                return <ProductCard key={watch.id} watch={watch} catName={catName} />
              })}
            </motion.div>
          </AnimatePresence>
          
          {filteredAndSortedProducts.length === 0 && (
            <div className="py-20 text-center text-gray-500 tracking-widest uppercase text-sm border border-white/5 bg-white/2">
              No artifacts found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
