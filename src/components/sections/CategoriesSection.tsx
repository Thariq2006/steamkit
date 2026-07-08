import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, Radio, Brain, Eye, Zap, Layers, Activity } from "lucide-react";

const categoriesList = [
  { icon: Cpu, label: "Microcontrollers", desc: "Arduino, ESP32, STM32 & boards", color: "#00C8FF" },
  { icon: Eye, label: "Sensors", desc: "Ultrasonic, Temp, IR, Motion & Gas", color: "#F5B800" },
  { icon: Zap, label: "Motors & Drivers", desc: "Servos, Stepper, Gear & drivers", color: "#39FF14" },
  { icon: Layers, label: "Display Modules", desc: "LCD, OLED, TFT screens", color: "#FF3F9A" },
  { icon: Radio, label: "Power & Comm", desc: "Bluetooth, WiFi, Buck & Relays", color: "#7C5AFF" },
  { icon: Activity, label: "Electronic Components", desc: "Breadboards, LEDs, Resistors", color: "#FF6B35" },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function CategoriesSection() {
  const ref = useReveal();
  return (
    <section id="categories" className="py-24 circuit-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal" ref={ref}>
          <div className="section-label">Component Categories</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Explore Our <span className="text-gradient-gold">STEM Catalog</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Everything you need for your DIY robotics, IoT, and embedded electronics projects.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categoriesList.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <div
                className="nano-card group cursor-pointer p-6 flex flex-col items-center text-center gap-4 h-full"
                onClick={() => {
                  const el = document.getElementById("products");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${cat.color}18`, border: `1.5px solid ${cat.color}40` }}
                >
                  <cat.icon size={26} style={{ color: cat.color, filter: `drop-shadow(0 0 8px ${cat.color}80)` }} />
                </div>
                <div>
                  <div className="font-rajdhani font-bold text-white-accent text-base group-hover:text-gold transition-colors">
                    {cat.label}
                  </div>
                  <div className="text-gray-500 text-xs mt-1 font-inter">{cat.desc}</div>
                </div>
                <div
                  className="mt-auto text-xs font-rajdhani font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: cat.color }}
                >
                  Explore →
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
