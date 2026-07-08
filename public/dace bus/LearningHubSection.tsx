import { motion } from "framer-motion";
import { Code2, GitBranch, BookOpen, GraduationCap, ArrowRight } from "lucide-react";

const resources = [
  {
    icon: Code2,
    title: "Coding Tutorials",
    desc: "Step-by-step coding guides for Arduino, Python, and MicroPython. From blink to AI projects.",
    count: "120+ Tutorials",
    color: "#00C8FF",
  },
  {
    icon: GitBranch,
    title: "Circuit Diagrams",
    desc: "Detailed schematics and wiring guides for every project in our catalog.",
    count: "80+ Diagrams",
    color: "#39FF14",
  },
  {
    icon: BookOpen,
    title: "Robotics Blogs",
    desc: "Expert insights, project showcases, and robotics news from the NanoSpark community.",
    count: "200+ Articles",
    color: "#F5B800",
  },
  {
    icon: GraduationCap,
    title: "STEM Guides",
    desc: "Structured learning paths for students, schools, and innovation labs.",
    count: "50+ Guides",
    color: "#FF3F9A",
  },
];

export default function LearningHubSection() {
  return (
    <section id="learning" className="py-24 bg-charcoal/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label">Knowledge Center</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Learning <span className="text-gradient-gold">Hub</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Free resources, tutorials and guides to accelerate your innovation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((res, i) => (
            <motion.div
              key={res.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="nano-card p-6 flex flex-col gap-4 cursor-pointer group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                style={{ background: `${res.color}15`, border: `1.5px solid ${res.color}35` }}
              >
                <res.icon size={22} style={{ color: res.color }} />
              </div>
              <div>
                <div className="font-rajdhani font-bold text-white-accent text-base mb-2">{res.title}</div>
                <div className="text-gray-500 text-sm font-inter leading-relaxed">{res.desc}</div>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-rajdhani font-bold" style={{ color: res.color }}>{res.count}</span>
                <ArrowRight size={16} className="text-gray-600 group-hover:text-gold group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, rgba(245,184,0,0.08) 0%, rgba(255,210,63,0.04) 100%)", border: "1px solid rgba(245,184,0,0.2)" }}
        >
          <div>
            <div className="font-orbitron font-bold text-xl text-white-accent mb-2">
              Start Your Free STEM Course Today
            </div>
            <div className="text-gray-400 font-inter">
              Join 10,000+ students learning robotics, IoT, and AI for free.
            </div>
          </div>
          <button className="btn-gold text-base px-8 py-3 flex-shrink-0">
            Access Free Resources →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
