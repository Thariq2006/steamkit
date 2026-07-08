import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, Zap, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, totalItems, totalPrice, clearCart } = useCart();

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] z-[90] flex flex-col"
            style={{ background: "#0F0F0F", borderLeft: "1px solid rgba(245,184,0,0.2)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid rgba(245,184,0,0.12)" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,184,0,0.12)", border: "1px solid rgba(245,184,0,0.3)" }}>
                  <ShoppingCart size={18} className="text-gold" style={{ color: "#F5B800" }} />
                </div>
                <div>
                  <div className="font-orbitron font-bold text-white text-base" style={{ fontFamily: "'Orbitron', sans-serif" }}>Your Cart</div>
                  <div className="text-xs text-gray-500" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{totalItems} item{totalItems !== 1 ? "s" : ""}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-gray-500 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/10"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: "rgba(245,184,0,0.06)", border: "1px solid rgba(245,184,0,0.15)" }}>
                    <ShoppingCart size={36} style={{ color: "rgba(245,184,0,0.4)" }} />
                  </div>
                  <div>
                    <div className="font-orbitron font-bold text-white text-lg mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>Cart is Empty</div>
                    <div className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Add STEM kits to start building your future</div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-gold flex items-center gap-2"
                    style={{ background: "linear-gradient(135deg, #F5B800, #FFD23F)", color: "#0A0A0A", fontWeight: 700, borderRadius: 8, padding: "10px 24px", fontFamily: "'Rajdhani', sans-serif", cursor: "pointer", border: "none" }}
                  >
                    <Zap size={15} /> Browse Kits
                  </button>
                </div>
              ) : (
                <div className="p-4 flex flex-col gap-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0 }}
                        className="flex gap-4 p-3 rounded-2xl"
                        style={{ background: "rgba(26,26,26,0.8)", border: "1px solid rgba(245,184,0,0.1)" }}
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0" style={{ background: "#1A1A1A" }}>
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = `https://placehold.co/80x80/1a1a1a/F5B800?text=${encodeURIComponent(item.tag || "Part")}`;
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-semibold tracking-widest uppercase mb-0.5" style={{ color: "#F5B800", fontFamily: "'Rajdhani', sans-serif" }}>{item.tag}</div>
                          <div className="text-white text-sm font-bold leading-tight mb-2 line-clamp-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{item.name}</div>
                          <div className="font-bold text-base" style={{ color: "#F5B800", fontFamily: "'Orbitron', sans-serif" }}>₹{item.price.toLocaleString()}</div>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                          <div className="flex items-center gap-2 rounded-lg px-2 py-1" style={{ background: "rgba(245,184,0,0.08)", border: "1px solid rgba(245,184,0,0.2)" }}>
                            <button
                              onClick={() => updateQty(item.id, item.quantity - 1)}
                              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gold transition-colors"
                              style={{ color: "#9CA3AF" }}
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-white text-sm font-bold w-4 text-center" style={{ fontFamily: "'Orbitron', sans-serif" }}>{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gold transition-colors"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5" style={{ borderTop: "1px solid rgba(245,184,0,0.12)" }}>
                {/* Summary */}
                <div className="mb-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <span>Shipping</span>
                    <span className="text-green-400 font-semibold">{totalPrice >= 999 ? "FREE" : "₹49"}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    <span className="text-white">Total</span>
                    <span style={{ color: "#F5B800" }}>₹{(totalPrice + (totalPrice >= 999 ? 0 : 49)).toLocaleString()}</span>
                  </div>
                </div>

                {totalPrice < 999 && (
                  <div className="mb-4 text-xs text-center text-gray-500 bg-white/5 rounded-xl px-3 py-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                    Add ₹{(999 - totalPrice).toLocaleString()} more for <span style={{ color: "#39FF14" }}>FREE shipping</span>
                  </div>
                )}

                <button
                  className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg, #F5B800, #FFD23F)", color: "#0A0A0A", fontFamily: "'Rajdhani', sans-serif", cursor: "pointer", border: "none", boxShadow: "0 0 25px rgba(245,184,0,0.4)" }}
                >
                  <Zap size={18} /> Proceed to Checkout <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-2 py-3 rounded-xl text-gray-400 text-sm hover:text-white transition-colors"
                  style={{ fontFamily: "'Rajdhani', sans-serif", cursor: "pointer", background: "transparent", border: "none" }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
