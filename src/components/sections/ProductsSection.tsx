import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Star, Eye, CheckCircle, XCircle, Edit, Save, X, Plus, Upload } from "lucide-react";
import { Product, getStoredProducts, saveStoredProducts, badgeColors, categories, initialProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";

// Helper to compress uploaded image using HTML5 Canvas to prevent local storage quota overflow
const compressImage = (file: File, callback: (base64: string) => void) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const imgElement = document.createElement("img");
    imgElement.src = e.target?.result as string;
    imgElement.onload = () => {
      const canvas = document.createElement("canvas");
      const MAX_WIDTH = 400;
      const MAX_HEIGHT = 300;
      let width = imgElement.width;
      let height = imgElement.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(imgElement, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.7); // compress to JPEG with 70% quality
      callback(dataUrl);
    };
  };
  reader.readAsDataURL(file);
};

function ProductCard({
  p,
  isAdmin,
  onEditClick
}: {
  p: Product;
  isAdmin: boolean;
  onEditClick: () => void;
}) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    if (!p.inStock) return;
    addToCart({ id: p.id, name: p.name, price: p.price, mrp: p.mrp, img: p.img, tag: p.tag });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="nano-card group overflow-hidden flex flex-col justify-between h-full"
    >
      {/* Image */}
      <div className="relative img-zoom h-48 bg-charcoal rounded-t-2xl overflow-hidden flex-shrink-0">
        <img
          src={p.img}
          alt={p.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null; // prevent infinite loop
            e.currentTarget.src = `https://placehold.co/400x300/111111/F5B800?text=${encodeURIComponent(p.tag || p.name.slice(0, 20))}`;
          }}
        />
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          {isAdmin ? (
            <button
              onClick={onEditClick}
              className="w-12 h-12 rounded-full bg-gold/90 text-black flex items-center justify-center hover:scale-110 transition-transform font-bold"
              title="Edit Product Details"
            >
              <Edit size={20} />
            </button>
          ) : (
            <button className="w-9 h-9 rounded-full bg-black/70 border border-gold/30 flex items-center justify-center text-gray-300 hover:text-gold transition-colors">
              <Eye size={16} />
            </button>
          )}
        </div>
        {/* Badge */}
        {p.badge && (
          <div
            className="absolute top-3 left-3 badge-gold"
            style={{ background: `linear-gradient(135deg, ${badgeColors[p.badge] ?? "#F5B800"}, ${badgeColors[p.badge] ?? "#FFD23F"}cc)` }}
          >
            {p.badge}
          </div>
        )}
        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center transition-all hover:scale-110"
        >
          <Heart size={15} fill={wished ? "#F5B800" : "none"} stroke={wished ? "#F5B800" : "#9CA3AF"} />
        </button>
        {/* Discount */}
        {p.mrp > p.price && (
          <div className="absolute bottom-3 left-3 text-xs font-rajdhani font-bold text-green-400">
            {Math.round((1 - p.price / p.mrp) * 100)}% OFF
          </div>
        )}
        {/* Out of stock overlay */}
        {!p.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl px-4 py-2 text-red-400 text-sm font-rajdhani font-bold flex items-center gap-2">
              <XCircle size={14} /> Out of Stock
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[10px] font-rajdhani font-semibold text-gold/70 tracking-widest uppercase mb-1" style={{ color: "rgba(245,184,0,0.7)" }}>{p.tag}</div>
          <div className="font-rajdhani font-bold text-white-accent text-base leading-tight mb-2 group-hover:text-gold transition-colors line-clamp-2" style={{ color: "#F5F5F5" }}>
            {p.name}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={12} fill={s <= Math.round(p.rating) ? "#F5B800" : "none"} stroke={s <= Math.round(p.rating) ? "#F5B800" : "#4B5563"} />
              ))}
            </div>
            <span className="text-xs text-gray-400 font-inter">{p.rating} ({p.reviews})</span>
          </div>

          {/* Stock indicator */}
          <div className={`flex items-center gap-1.5 text-xs mb-3 font-rajdhani font-semibold ${p.inStock ? "text-green-400" : "text-red-400"}`}>
            {p.inStock ? <CheckCircle size={12} /> : <XCircle size={12} />}
            {p.inStock ? "In Stock" : "Out of Stock"}
          </div>
        </div>

        <div>
          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-orbitron font-bold text-xl text-gold" style={{ fontFamily: "'Orbitron', sans-serif" }}>₹{p.price.toLocaleString()}</span>
            {p.mrp > p.price && (
              <span className="text-gray-500 text-sm line-through font-inter">₹{p.mrp.toLocaleString()}</span>
            )}
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAdd}
            disabled={!p.inStock}
            className={`w-full py-2.5 rounded-xl font-rajdhani font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${!p.inStock
                ? "bg-gray-800/60 text-gray-600 cursor-not-allowed border border-gray-700/40"
                : added
                  ? "bg-green-500/20 text-green-400 border border-green-500/40"
                  : "btn-gold"
              }`}
          >
            <ShoppingCart size={15} />
            {!p.inStock ? "Out of Stock" : added ? "Added to Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [modalImg, setModalImg] = useState<string>("");

  // Load products on mount
  useEffect(() => {
    setProductsList(getStoredProducts());
  }, []);

  // Sync image preview when product is selected for editing
  useEffect(() => {
    if (editingProduct) {
      setModalImg(editingProduct.img || "");
    } else {
      setModalImg("");
    }
  }, [editingProduct]);

  const handleUpdateProduct = (updated: Product) => {
    const updatedList = productsList.map(p => p.id === updated.id ? updated : p);
    setProductsList(updatedList);
    saveStoredProducts(updatedList);
    setEditingProduct(null);
  };

  const handleResetDefaults = () => {
    if (confirm("Are you sure you want to reset all products back to standard catalog rates and images? This will overwrite your changes.")) {
      setProductsList(initialProducts);
      saveStoredProducts(initialProducts);
    }
  };

  const filtered = activeCategory === "All"
    ? productsList
    : productsList.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-charcoal/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="section-label">Robotics & Electronics</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Component <span className="text-gradient-gold">Store</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Genuine microcontrollers, sensors, communication chips, and drivers at direct market rates.
          </p>
        </div>

        {/* Admin controls */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className={`px-4 py-2 rounded-xl font-rajdhani font-bold text-sm flex items-center gap-2 border transition-all duration-300 ${isAdmin
                ? "bg-red-500/20 border-red-500 text-red-400"
                : "bg-gold/10 border-gold/40 text-gold hover:bg-gold/20"
              }`}
          >
            <Edit size={14} />
            {isAdmin ? "Exit Edit Mode" : "Admin Edit Mode"}
          </button>
          {isAdmin && (
            <button
              onClick={handleResetDefaults}
              className="px-4 py-2 rounded-xl font-rajdhani font-bold text-sm bg-gray-900 border border-gray-700 text-gray-400 hover:text-white transition-all"
            >
              Reset to Defaults
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-rajdhani font-semibold tracking-wide transition-all duration-300 ${activeCategory === cat
                  ? "btn-gold"
                  : "border border-gold/25 text-gray-400 hover:border-gold/60 hover:text-gold"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <motion.div
          key={activeCategory + productsList.length}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              isAdmin={isAdmin}
              onEditClick={() => setEditingProduct(p)}
            />
          ))}
        </motion.div>
      </div>

      {/* Edit Product Modal */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg p-6 rounded-2xl glass-dark border border-gold/30"
              style={{ background: "#0F0F0F" }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-orbitron font-bold text-lg text-gold flex items-center gap-2">
                  <Edit size={18} /> Edit Component Details
                </h3>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 font-inter text-sm">
                <div>
                  <label className="block text-gray-400 mb-1 font-semibold">Component Name</label>
                  <input
                    type="text"
                    defaultValue={editingProduct.name}
                    id="edit-name"
                    className="w-full bg-charcoal border border-gold/25 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Price (₹)</label>
                    <input
                      type="number"
                      defaultValue={editingProduct.price}
                      id="edit-price"
                      className="w-full bg-charcoal border border-gold/25 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">MRP / Max Price (₹)</label>
                    <input
                      type="number"
                      defaultValue={editingProduct.mrp}
                      id="edit-mrp"
                      className="w-full bg-charcoal border border-gold/25 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 mb-1.5 font-semibold">Component Image File</label>

                  {/* File Upload Zone */}
                  <div className="flex gap-4 items-center p-3 rounded-xl bg-charcoal border border-gold/25">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-black/40 border border-gold/15 flex-shrink-0 flex items-center justify-center relative">
                      {modalImg ? (
                        <img src={modalImg} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Upload size={18} className="text-gold/40" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] text-gray-400 mb-2">
                        Select an image file (PNG, JPG, WebP) directly from your computer.
                      </p>
                      <div className="flex gap-2">
                        <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-gold/10 hover:bg-gold/20 text-gold text-xs font-rajdhani font-bold border border-gold/30 transition-all inline-block">
                          Choose File
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                compressImage(file, (base64) => {
                                  setModalImg(base64);
                                });
                              }
                            }}
                          />
                        </label>
                        {modalImg && (
                          <button
                            type="button"
                            onClick={() => setModalImg("")}
                            className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-rajdhani font-bold border border-red-500/30 transition-all"
                          >
                            Remove Image
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Manual input (Optional / Hidden by default) */}
                  <div className="mt-2 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById("manual-url-wrap");
                        if (el) el.classList.toggle("hidden");
                      }}
                      className="text-[11px] text-gold/50 hover:text-gold transition-colors font-semibold"
                    >
                      or edit Image URL manually
                    </button>
                    <div id="manual-url-wrap" className="hidden mt-1.5">
                      <input
                        type="text"
                        value={modalImg}
                        onChange={(e) => setModalImg(e.target.value)}
                        className="w-full bg-charcoal border border-gold/25 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-gold text-xs font-mono"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input
                    type="checkbox"
                    defaultChecked={editingProduct.inStock}
                    id="edit-stock"
                    className="w-4 h-4 rounded border-gold/25 accent-gold cursor-pointer"
                  />
                  <label htmlFor="edit-stock" className="text-gray-300 font-semibold cursor-pointer">
                    Mark as In Stock (Ready to Ship)
                  </label>
                </div>

                <div className="flex gap-3 mt-6 pt-4 border-t border-gold/10">
                  <button
                    onClick={() => {
                      const name = (document.getElementById("edit-name") as HTMLInputElement).value;
                      const price = parseFloat((document.getElementById("edit-price") as HTMLInputElement).value) || 0;
                      const mrp = parseFloat((document.getElementById("edit-mrp") as HTMLInputElement).value) || 0;
                      const inStock = (document.getElementById("edit-stock") as HTMLInputElement).checked;

                      handleUpdateProduct({
                        ...editingProduct,
                        name,
                        price,
                        mrp,
                        img: modalImg,
                        inStock,
                      });
                    }}
                    className="flex-1 btn-gold py-3 flex items-center justify-center gap-2"
                  >
                    <Save size={16} /> Save Changes
                  </button>
                  <button
                    onClick={() => setEditingProduct(null)}
                    className="px-6 py-3 rounded-xl bg-charcoal border border-gray-700 text-gray-300 hover:text-white transition-all font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
