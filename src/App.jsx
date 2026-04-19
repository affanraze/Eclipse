import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import StarterAnimation from "./components/StarterAnimation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Admin from "./pages/Admin";
import AIAgent from "./components/AIAgent";
import { AuthProvider } from "./context/AuthContext";
import { CategoryProvider } from "./context/CategoryContext";
import { ProductProvider } from "./context/ProductContext";

function AppContent() {
  const location = useLocation();
  const [showAnimation, setShowAnimation] = useState(() => {
    
    return !sessionStorage.getItem("animationPlayed");
  });

  const handleAnimationComplete = () => {
    setShowAnimation(false);
    sessionStorage.setItem("animationPlayed", "true");
  };

  const isAdminPage = location.pathname === '/admin';

  // All routing :)
  return (
    <>
      <AnimatePresence>
        {showAnimation && (
          <StarterAnimation key="starter" onComplete={handleAnimationComplete} />
        )}
      </AnimatePresence>

      <div className={`min-h-screen flex flex-col ${showAnimation ? 'overflow-hidden h-screen pointer-events-none' : ''}`}>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
      {!isAdminPage && <AIAgent />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CategoryProvider>
        <ProductProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </ProductProvider>
      </CategoryProvider>
    </AuthProvider>
  );
}

export default App;