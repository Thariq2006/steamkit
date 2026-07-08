import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";

const projects = [
  { name: "Riya Sharma", institution: "IIT Delhi", project: "Autonomous Maze Solver Bot", img: "/prod-robotics.png", likes: 342 },
  { name: "Arjun Mehta", institution: "BITS Pilani", project: "AI Plant Disease Detection", img: "/prod-iot.png", likes: 219 },
  { name: "Priya Nair", institution: "NIT Calicut", project: "Voice-Controlled Wheelchair", img: "/prod-arduino.png", likes: 487 },
  { name: "Dev Patel", institution: "IIT Bombay", project: "Smart Traffic Management", img: "/prod-iot.png", likes: 156 },
  { name: "Ananya Roy", institution: "VIT Vellore", project: "IoT Greenhouse Monitor", img: "/prod-arduino.png", likes: 298 },
  { name: "Rahul Singh", institution: "MNIT Jaipur", project: "Gesture Robot Arm", img: "/prod-robotics.png", likes: 374 },
];

export default function CommunitySection() {
  return (
    <section id="community" className="py-24 bg-charcoal/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label">Student Innovations</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Community <span className="text-gradient-gold">Showcase</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Real projects built by real students using NanoSpark kits. Your innovation could be next.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="nano-card overflow-hidden group cursor-pointer"
            >
              <div className="relative img-zoom h-48 overflow-hidden">
                <img src={p.img} alt={p.project} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="font-rajdhani font-bold text-white-accent text-base">{p.project}</div>
                </div>
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70">
                    <Eye size={12} className="text-gold" />
                    <span className="text-xs text-gray-300 font-rajdhani">View</span>
                  </div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-rajdhani font-bold text-sm text-white-accent">{p.name}</div>
                  <div className="text-xs text-gray-500 font-inter">{p.institution}</div>
                </div>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Heart size={14} className="text-gold" fill="#F5B800" />
                  <span className="text-sm font-rajdhani font-semibold text-gold">{p.likes}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="btn-outline-gold px-10 py-3 text-base">Explore All Projects →</button>
        </div>
      </div>
    </section>
  );
}
