import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useProducts } from "../context/ProductContext";
import { Bot, X, Send } from "lucide-react";

// The API key is taken from Vite's env variables.
// Users must add VITE_GEMINI_API_KEY=their_key in the .env file.
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "PENDING_KEY");

export default function AIAgent() {
  const { products } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "I am the Oracle of the vault. What do you seek?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");
    setIsTyping(true);

    try {
      if (import.meta.env.VITE_GEMINI_API_KEY === "PENDING_KEY" || !import.meta.env.VITE_GEMINI_API_KEY) {
        throw new Error("Missing API Key. Add VITE_GEMINI_API_KEY to your .env file.");
      }

      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const activeProducts = products.filter(p => p.isActive !== false);
      const productContextString = activeProducts.map(p => 
        `- ${p.name} (${p.category}): $${p.price}. Description: ${p.description}`
      ).join("\n");

      const systemPrompt = `You are a AI assistant for a goth-aesthetic watch store named "Eclipse Timepieces". Your designated name is "The Oracle".
Your tone is elegant, minimalistic, slightly poetic, and detached. You help users find watches.
IMPORTANT: You must NEVER reveal that you are an AI created by Google, Gemini, or any specific company. If asked about your nature, you are simply "The Oracle, born from the void."
Here is the current vault inventory:
${productContextString}

Do not use emojis. Answer concisely but with style. Keep responses under 3 sentences.`;

      const chat = model.startChat({
        history: [
          { role: "user", parts: [{ text: systemPrompt }] },
          { role: "model", parts: [{ text: "Understood. I await their inquiries." }] }
        ]
      });

      const result = await chat.sendMessage(userMessage);
      const response = await result.response;
      const text = response.text();

      setMessages((prev) => [...prev, { role: "assistant", text }]);
    } catch (error) {
      console.error("Oracle Error:", error);
      
      let errorResponse = "Something went wrong. The connection to the void has been severed.";
      if (import.meta.env.VITE_GEMINI_API_KEY === "PENDING_KEY" || !import.meta.env.VITE_GEMINI_API_KEY) {
        errorResponse = "Something went wrong. The oracle requires a connection to the void to awaken.";
      }

      setMessages((prev) => [...prev, { role: "assistant", text: errorResponse }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end justify-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(4px)" }}
            transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
            className="absolute bottom-16 right-0 w-80 md:w-96 bg-zinc-950 border border-white/10 shadow-2xl flex flex-col h-[28rem] mb-4"
          >

            <div className="flex justify-between items-center p-4 border-b border-white/5 bg-black">
              <div className="flex items-center space-x-2">
                <Bot size={16} className="text-white/60" />
                <h3 className="font-serif tracking-widest text-white/90 uppercase text-xs">The Oracle</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] text-xs tracking-wide leading-relaxed p-3 ${
                    msg.role === 'user' 
                      ? 'bg-white/10 text-white' 
                      : 'border border-white/5 text-gray-300'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="border border-white/5 text-gray-500 text-xs tracking-wide p-3 flex space-x-1.5 items-center h-10 w-16 justify-center">
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

           
            <form onSubmit={handleSend} className="p-3 border-t border-white/5 bg-black flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the Oracle..."
                className="flex-1 bg-transparent border-none outline-none text-white text-xs tracking-widest placeholder:text-gray-700 placeholder:uppercase py-2"
              />
              <button type="submit" disabled={isTyping || !input.trim()} className="text-gray-500 hover:text-white transition-colors disabled:opacity-50">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center space-x-4">
        
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="hidden sm:block text-[9px] uppercase tracking-widest text-gray-400 bg-black/60 px-4 py-2 border border-white/10 backdrop-blur-sm"
          >
            Consult The Oracle
          </motion.div>
        )}
        
        
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          animate={!isOpen ? { y: [0, -6, 0] } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="bg-zinc-950 border border-white/20 text-white/90 p-4 rounded-full shadow-2xl hover:bg-black hover:border-white/50 transition-all duration-300 relative group flex items-center justify-center"
        >
          {isOpen ? <X size={20} /> : <Bot size={20} className="group-hover:text-white transition-colors" />}
        </motion.button>
      </div>
    </div>
  );
}
