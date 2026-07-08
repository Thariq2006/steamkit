import { motion } from "framer-motion";
import { ShieldCheck, Truck, Headphones, Lightbulb, Users, Zap } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Genuine Components", desc: "100% authentic parts sourced from certified suppliers. No counterfeits, guaranteed.", color: "#39FF14" },
  { icon: Truck, title: "Fast Delivery", desc: "Pan-India shipping in 2-5 days. Same-day dispatch for orders before 2 PM.", color: "#00C8FF" },
  { icon: Headphones, title: "Technical Support", desc: "Expert engineers available 7 days a week via WhatsApp, email & live chat.", color: "#F5B800" },
  { icon: Lightbulb, title: "Beginner Friendly", desc: "Every kit includes complete documentation, video tutorials, and app support.", color: "#FFD23F" },
  { icon: Zap, title: "Innovation Focused", desc: "Curated for real-world projects, competitions, and research initiatives.", color: "#FF6B35" },
  { icon: Users, title: "STEM Community", desc: "Join 10,000+ makers, students, and educators in our thriving community.", color: "#FF3F9A" },
];

export default function WhyNanoSparkSection() {
  return (
    <section id="about" className="py-24 circuit-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label">Our Promise</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Why Choose <span className="text-gradient-gold">NanoSpark</span>?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            We're not just a store – we're your innovation partner. Built for makers, by makers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="nano-card p-7 flex gap-5 items-start group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                style={{ background: `${feat.color}12`, border: `1.5px solid ${feat.color}35` }}
              >
                <feat.icon size={22} style={{ color: feat.color }} />
              </div>
              <div>
                <div className="font-rajdhani font-bold text-white-accent text-base mb-2 group-hover:text-gold transition-colors">
                  {feat.title}
                </div>
                <div className="text-gray-500 text-sm font-inter leading-relaxed">{feat.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
