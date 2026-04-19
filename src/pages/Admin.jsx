import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { useCategories } from "../context/CategoryContext";
import { auth } from "../firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Package, DollarSign, Activity, LogOut, Plus, ShieldAlert, EyeOff, Eye, Trash2, List } from "lucide-react";

export default function Admin() {
  const { currentUser } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { categories, addCategory, deleteCategory } = useCategories();
  
  const [authError, setAuthError] = useState("");
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  
  
  const [activeTab, setActiveTab] = useState("overview");

  
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    categoryId: "",
    image: "", 
    description: "",
  });
  
  const [categoryName, setCategoryName] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [fileError, setFileError] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
      setAuthError("");
    } catch (error) {
      setAuthError("Access denied. Invalid credentials.");
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogout = () => {
    signOut(auth);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setFileError("");
    if (!file) {
      setFormData(prev => ({...prev, image: ""}));
      return;
    }
    
    
    if (file.size > 500000) { 
      setFileError("Upload failed! Image exceeds 500KB. Firestore limits are strictly enforced.");
      e.target.value = null; 
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.categoryId) return;

    try {
      await addProduct({
        name: formData.name,
        price: parseFloat(formData.price),
        categoryId: formData.categoryId,
        image: formData.image || null,
        description: formData.description,
        isActive: true
      });

      setSuccessMsg("Artifact securely locked in the vault.");
      setFormData({ name: "", price: "", categoryId: "", image: "", description: "" });
      
      document.getElementById("vaultImageUpload").value = "";
    } catch (e) {
      setFileError("Storage limits exceeded. Please utilize smaller image sizes.");
    }

    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!categoryName) return;

    try {
      await addCategory({ name: categoryName });
      setSuccessMsg("Classification established.");
      setCategoryName("");
    } catch (e) {
      console.error(e);
    }
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const toggleProductStatus = (id, currentState) => {
    const isCurrentlyActive = currentState !== false;
    updateProduct(id, { isActive: !isCurrentlyActive });
  };

  const activeCount = products.filter(p => p.isActive !== false).length;

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-black pt-32 pb-24 px-6 flex items-center justify-center">
        <motion.div 
          className="w-full max-w-sm border border-white/10 bg-zinc-950 p-8 shadow-2xl relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-4 left-1/2 -translate-x-1/2">
            <ShieldAlert size={28} className="text-white/20" />
          </div>
          <div className="text-center mt-6 mb-10">
            <h1 className="text-2xl font-serif text-white tracking-widest uppercase mb-2">
              Identify
            </h1>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">
              Authorization Required
            </p>
          </div>
          
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleLoginChange}
                required
                autoComplete="off"
                className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={credentials.password}
                  onChange={handleLoginChange}
                  required
                  className="w-full bg-black border border-white/20 text-white px-4 py-3 pr-10 focus:outline-none focus:border-white/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                  tabIndex="-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError && <p className="text-red-500 text-xs text-center border border-red-500/20 bg-red-500/5 py-2">{authError}</p>}

            <button
              type="submit"
              className="w-full bg-white text-black font-semibold text-xs tracking-[0.2em] uppercase py-4 hover:bg-gray-200 transition-colors mt-4"
            >
              Unlock Terminal
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex text-white pt-20">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-zinc-950 flex flex-col hidden md:flex">
        <div className="p-8 border-b border-white/10">
          <h2 className="font-serif text-xl tracking-widest uppercase text-white/90">Terminal</h2>
          <p className="text-[10px] text-gray-500 tracking-[0.3em] uppercase mt-1">Admin Access</p>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center space-x-4 px-4 py-3 text-xs uppercase tracking-widest transition-colors ${activeTab === 'overview' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}
          >
            <LayoutDashboard size={16} />
            <span>Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab("categories")}
            className={`w-full flex items-center space-x-4 px-4 py-3 text-xs uppercase tracking-widest transition-colors ${activeTab === 'categories' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}
          >
            <List size={16} />
            <span>Categories</span>
          </button>
          <button 
            onClick={() => setActiveTab("inventory")}
            className={`w-full flex items-center space-x-4 px-4 py-3 text-xs uppercase tracking-widest transition-colors ${activeTab === 'inventory' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}
          >
            <Package size={16} />
            <span>Inventory</span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-4 px-4 py-3 text-xs uppercase tracking-widest text-red-500/70 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={16} />
            <span>Terminate</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12 relative">
        <AnimatePresence mode="wait">
          
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <h1 className="text-3xl font-serif tracking-widest uppercase mb-2">Metrics</h1>
                <p className="text-xs text-gray-400 tracking-widest uppercase">System Analytics</p>
              </div>

              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-zinc-950 border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="text-gray-500 mb-4"><DollarSign size={20} /></div>
                  <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">Gross Revenue</h3>
                  <p className="text-2xl font-serif tracking-wide">$14,204.00</p>
                  <span className="text-[10px] text-green-500 tracking-wider absolute top-6 right-6">+12%</span>
                </div>
                
                <div className="bg-zinc-950 border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="text-gray-500 mb-4"><Activity size={20} /></div>
                  <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">Net Profit</h3>
                  <p className="text-2xl font-serif tracking-wide">$8,430.50</p>
                  <span className="text-[10px] text-green-500 tracking-wider absolute top-6 right-6">+8%</span>
                </div>

                <div className="bg-zinc-950 border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="text-gray-500 mb-4"><Package size={20} /></div>
                  <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">Active Artifacts</h3>
                  <p className="text-2xl font-serif tracking-wide">{activeCount}</p>
                </div>

                <div className="bg-zinc-950 border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="text-gray-500 mb-4"><ShieldAlert size={20} /></div>
                  <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">Engagements</h3>
                  <p className="text-2xl font-serif tracking-wide">3,042</p>
                  <span className="text-[10px] text-red-500 tracking-wider absolute top-6 right-6">-2%</span>
                </div>
              </div>

              {/* Recent Orders Fake Table */}
              <h2 className="text-sm uppercase tracking-[0.2em] mb-6 text-gray-400">Recent Transactions</h2>
              <div className="w-full bg-zinc-950 border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-xs tracking-widest uppercase">
                  <thead className="bg-black/50 border-b border-white/10 text-gray-500">
                    <tr>
                      <th className="px-6 py-4 font-normal">Order #</th>
                      <th className="px-6 py-4 font-normal">Artifact</th>
                      <th className="px-6 py-4 font-normal">Date</th>
                      <th className="px-6 py-4 font-normal">Status</th>
                      <th className="px-6 py-4 text-right font-normal">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-gray-300">
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">#EC-0091</td>
                      <td className="px-6 py-4">Midnight Eclipse</td>
                      <td className="px-6 py-4">Today, 14:32</td>
                      <td className="px-6 py-4 text-green-500">Fulfilled</td>
                      <td className="px-6 py-4 text-right">$450.00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">#EC-0090</td>
                      <td className="px-6 py-4">Cursed Chronos</td>
                      <td className="px-6 py-4">Yesterday, 09:12</td>
                      <td className="px-6 py-4 text-green-500">Fulfilled</td>
                      <td className="px-6 py-4 text-right">$680.00</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">#EC-0089</td>
                      <td className="px-6 py-4">Vampire's Tear</td>
                      <td className="px-6 py-4">Oct 24, 21:04</td>
                      <td className="px-6 py-4 text-yellow-500">Pending</td>
                      <td className="px-6 py-4 text-right">$340.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* CATEGORIES TAB */}
          {activeTab === "categories" && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10 flex justify-between items-end">
                <div>
                  <h1 className="text-3xl font-serif tracking-widest uppercase mb-2">Categories</h1>
                  <p className="text-xs text-gray-400 tracking-widest uppercase">Manage Classifications</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Form to Add new category */}
                <div className="bg-zinc-950 border border-white/10 p-8 self-start">
                  <h2 className="text-sm uppercase tracking-[0.2em] mb-8 text-gray-400 flex items-center">
                    <Plus size={16} className="mr-2"/> Define Classification
                  </h2>
                  <form onSubmit={handleCategorySubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Category Name</label>
                      <input
                        type="text"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        required
                        placeholder="e.g. Mechanical"
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-white text-black font-semibold text-xs tracking-[0.2em] uppercase py-4 hover:bg-gray-200 transition-colors mt-4"
                    >
                      Establish
                    </button>
                    {successMsg && (
                      <div className="mt-4 text-center text-xs text-green-500/80 tracking-widest uppercase py-3 border border-green-500/20 bg-green-500/5">
                        {successMsg}
                      </div>
                    )}
                  </form>
                </div>

                {/* Categories List */}
                <div>
                  <h2 className="text-sm uppercase tracking-[0.2em] mb-8 text-gray-400">Established Classifications ({categories.length})</h2>
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    {categories.length === 0 ? (
                      <p className="text-xs text-gray-500 uppercase">No classifications found.</p>
                    ) : (categories.map((c) => (
                      <div key={c.id} className="bg-zinc-950 border border-white/10 p-4 flex items-center justify-between">
                        <span className="font-serif tracking-wide text-white/90">{c.name}</span>
                        <button
                          onClick={() => deleteCategory(c.id)}
                          className="px-3 py-2 text-[10px] uppercase tracking-wider border transition-colors bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
                          title="Eradicate Category"
                        >
                          <Trash2 size={12}/>
                        </button>
                      </div>
                    )))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* INVENTORY TAB */}
          {activeTab === "inventory" && (
            <motion.div
              key="inventory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10 flex justify-between items-end">
                <div>
                  <h1 className="text-3xl font-serif tracking-widest uppercase mb-2">Inventory Management</h1>
                  <p className="text-xs text-gray-400 tracking-widest uppercase">Register or secure active vault elements</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Form to Add new watch */}
                <div className="bg-zinc-950 border border-white/10 p-8">
                  <h2 className="text-sm uppercase tracking-[0.2em] mb-8 text-gray-400 flex items-center">
                    <Plus size={16} className="mr-2"/> Register Artifact
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Designation (Name)</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Value (Price)</label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          required
                          min="0"
                          step="0.01"
                          className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Classification</label>
                        <select
                          name="categoryId"
                          value={formData.categoryId}
                          onChange={handleChange}
                          required
                          className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors appearance-none"
                        >
                          <option value="" disabled className="text-gray-500">Select Category</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Local System Img (Optional)</label>
                      <input
                        type="file"
                        id="vaultImageUpload"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors text-sm"
                      />
                      <p className="text-[10px] text-gray-600 mt-2 uppercase tracking-wide">Image files must remain underneath 500 Kilobytes to satisfy Firestore quota.</p>
                      {fileError && <p className="text-red-500 text-[10px] tracking-wide uppercase mt-1">{fileError}</p>}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Inscription (Description)</label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                        required
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-white/60 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!!fileError} // Lock button if error
                      className="w-full bg-white text-black font-semibold text-xs tracking-[0.2em] uppercase py-4 hover:bg-gray-200 transition-colors mt-4 disabled:opacity-50"
                    >
                      Seal Artifact
                    </button>
                    
                    {successMsg && (
                      <div className="mt-4 text-center text-xs text-green-500/80 tracking-widest uppercase py-3 border border-green-500/20 bg-green-500/5">
                        {successMsg}
                      </div>
                    )}
                  </form>
                </div>

                {/* Display Current Live Elements */}
                <div>
                  <h2 className="text-sm uppercase tracking-[0.2em] mb-8 text-gray-400">Total System Ledger ({products.length})</h2>
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    {products.map((p) => {
                      const isActive = p.isActive !== false; // defaults to true
                      const catName = categories.find(c => c.id === p.categoryId)?.name || "Uncategorized";
                      return (
                        <div key={p.id} className={`bg-zinc-950 border border-white/10 p-4 flex items-center space-x-4 transition-all ${!isActive ? 'opacity-50 grayscale' : ''}`}>
                          <div className="w-16 h-16 bg-black border border-white/5 flex-shrink-0 flex items-center justify-center overflow-hidden relative group">
                            {p.image ? (
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale opacity-70" />
                            ) : (
                              <Package size={16} className="text-gray-600"/>
                            )}
                            {/* Visual Strike if inactive */}
                            {!isActive && <div className="absolute inset-0 bg-red-500/20 mix-blend-overlay" />}
                          </div>
                          
                          <div className="flex-1">
                            <h4 className="font-serif tracking-wide text-white/90">{p.name}</h4>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-[10px] text-gray-500 tracking-widest uppercase">{catName}</span>
                              <span className="text-[10px] text-gray-400 tracking-widest">${p.price}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => toggleProductStatus(p.id, p.isActive)}
                              className={`flex items-center space-x-2 px-3 py-2 text-[10px] uppercase tracking-wider border transition-colors whitespace-nowrap ${
                                isActive 
                                ? 'bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20' 
                                : 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20'
                              }`}
                            >
                              {isActive ? <><Eye size={12}/> <span>Active</span></> : <><EyeOff size={12}/> <span>Secure</span></>}
                            </button>
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-2 text-[10px] uppercase tracking-wider border transition-colors bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20 flex items-center justify-center cursor-pointer flex-shrink-0"
                              title="Eradicate Artifact"
                            >
                              <Trash2 size={12}/>
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Mobile nav indicator since sidebar is hidden */}
      <div className="fixed bottom-0 w-full bg-black border-t border-white/10 flex justify-around p-4 md:hidden z-40">
        <button onClick={() => setActiveTab("overview")} className={`flex flex-col items-center ${activeTab === 'overview' ? 'text-white' : 'text-gray-600'}`}>
          <LayoutDashboard size={20} />
          <span className="text-[10px] uppercase mt-1">Overview</span>
        </button>
        <button onClick={() => setActiveTab("categories")} className={`flex flex-col items-center ${activeTab === 'categories' ? 'text-white' : 'text-gray-600'}`}>
          <List size={20} />
          <span className="text-[10px] uppercase mt-1">Categories</span>
        </button>
        <button onClick={() => setActiveTab("inventory")} className={`flex flex-col items-center ${activeTab === 'inventory' ? 'text-white' : 'text-gray-600'}`}>
          <Package size={20} />
          <span className="text-[10px] uppercase mt-1">Inventory</span>
        </button>
        <button onClick={handleLogout} className="flex flex-col items-center text-red-500/70">
          <LogOut size={20} />
          <span className="text-[10px] uppercase mt-1">Exit</span>
        </button>
      </div>

    </div>
  );
}
