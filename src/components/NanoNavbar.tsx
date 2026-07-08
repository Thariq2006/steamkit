import { useState, useEffect } from "react";
import { ShoppingCart, Heart, Search, Menu, X, Zap, ChevronDown, Bell, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import NotificationCenter from "./NotificationCenter";

const navLinks = [
  { label: "Products", href: "#products", sub: ["Arduino Kits", "Robotics", "IoT Kits", "AI & ML", "Drone Kits"] },
  { label: "Projects", href: "#projects" },
  { label: "Learning Hub", href: "#learning" },
  { label: "Community", href: "#community" },
  { label: "About", href: "#about" },
];

export default function NanoNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScroll = (href: string) => {
    setMobileOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 500);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-dark shadow-lg" : "bg-transparent"
      }`}
      style={{ borderBottom: scrolled ? "1px solid rgba(245,184,0,0.15)" : "none" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(ellipse, rgba(245,184,0,0.35) 0%, transparent 70%)", margin: "-8px", filter: "blur(8px)" }}
              />
              <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 border border-gold/40 shadow-lg">
                <img
                  src="/nanospark-logo.jpg"
                  alt="NanoSpark Logo"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-orbitron font-bold text-xl tracking-wide text-gradient-gold">NANO<span style={{ color: "#F5F5F5" }}>SPARK</span></span>
              <span className="text-[9px] tracking-[3px] text-gray-400 font-rajdhani uppercase">Technology · Innovations · Solutions</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.sub && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleScroll(link.href)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-rajdhani font-semibold text-gray-300 hover:text-gold transition-colors duration-200 tracking-wide uppercase"
                >
                  {link.label}
                  {link.sub && <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />}
                </button>
                {link.sub && openDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 glass-dark rounded-xl p-2 min-w-[180px] border border-gold/20"
                  >
                    {link.sub.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleScroll("#products")}
                        className="block w-full text-left px-4 py-2 text-sm font-rajdhani text-gray-300 hover:text-gold hover:bg-gold/5 rounded-lg transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/admin")}
              title="Admin Panel"
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-cyan-glow hover:text-cyan-glow/80 hover:bg-cyan-glow/10 transition-all">
              <Shield size={18} />
            </button>
            <button className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-gold hover:bg-gold/10 transition-all">
              <Search size={18} />
            </button>
            <button className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-gold hover:bg-gold/10 transition-all">
              <Heart size={18} />
            </button>
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-gold hover:bg-gold/10 transition-all"
            >
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-black"></span>
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-gold hover:bg-gold/10 transition-all"
            >
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 1.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-black-deep rounded-full text-[10px] font-bold flex items-center justify-center font-orbitron"
                  style={{ background: "#F5B800", color: "#0A0A0A" }}
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
            <button className="hidden md:flex btn-gold text-sm py-2 px-4 items-center gap-2">
              <Zap size={14} />
              Shop Now
            </button>
            {/* Mobile toggle */}
            <button
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-gray-300 hover:text-gold"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark border-t border-gold/15"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleScroll(link.href)}
                  className="text-left px-4 py-3 font-rajdhani font-semibold text-gray-300 hover:text-gold hover:bg-gold/5 rounded-lg transition-colors uppercase tracking-wide"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setMobileOpen(false);
                  setNotificationsOpen(true);
                }}
                className="text-left px-4 py-3 font-rajdhani font-semibold text-gray-300 hover:text-gold hover:bg-gold/5 rounded-lg transition-colors uppercase tracking-wide flex items-center justify-between"
              >
                Notifications
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <Bell size={16} />
                </div>
              </button>
              <button className="btn-gold mt-2 flex items-center justify-center gap-2">
                <Zap size={16} />
                Shop Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <NotificationCenter 
        isOpen={notificationsOpen} 
        onClose={() => setNotificationsOpen(false)} 
      />
    </header>
  );
}
