import { motion } from "framer-motion";
import { Clock, BarChart2, Layers, ShoppingBag } from "lucide-react";

const projects = [
  {
    title: "Smart Home Automation",
    img: "/prod-iot.png",
    difficulty: "Intermediate",
    time: "3-4 hrs",
    skills: ["Arduino", "IoT", "Sensors"],
    components: ["ESP32", "Relay Module", "IR Remote", "DHT11"],
    price: 2799,
    color: "#00C8FF",
  },
  {
    title: "Line Following Robot",
    img: "/prod-robotics.png",
    difficulty: "Beginner",
    time: "2 hrs",
    skills: ["Motors", "IR Sensors", "L298N"],
    components: ["Arduino Uno", "L298N Driver", "IR Sensors ×3", "Chassis"],
    price: 1899,
    color: "#39FF14",
  },
  {
    title: "IoT Weather Station",
    img: "/prod-iot.png",
    difficulty: "Intermediate",
    time: "4 hrs",
    skills: ["ESP32", "OLED", "DHT22", "ThingSpeak"],
    components: ["ESP32", "OLED Display", "DHT22", "BMP280"],
    price: 2299,
    color: "#F5B800",
  },
  {
    title: "AI Surveillance Bot",
    img: "/prod-robotics.png",
    difficulty: "Advanced",
    time: "6-8 hrs",
    skills: ["Python", "OpenCV", "RPI", "ML"],
    components: ["Raspberry Pi 4", "Camera Module", "Servo Kit", "Motor Shield"],
    price: 5999,
    color: "#FF3F9A",
  },
];

const diffColors: Record<string, string> = {
  Beginner: "#39FF14",
  Intermediate: "#F5B800",
  Advanced: "#FF3F9A",
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 circuit-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label">Project-Based Learning</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Build Real <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Complete project kits with everything you need – components, guides, and code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="nano-card overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative img-zoom h-44 overflow-hidden rounded-t-2xl">
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                {/* Difficulty badge */}
                <div
                  className="absolute top-3 left-3 text-[10px] font-rajdhani font-bold px-3 py-1 rounded-full"
                  style={{ background: `${diffColors[proj.difficulty]}20`, border: `1px solid ${diffColors[proj.difficulty]}60`, color: diffColors[proj.difficulty] }}
                >
                  {proj.difficulty}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1 gap-4">
                <h3 className="font-rajdhani font-bold text-lg text-white-accent">{proj.title}</h3>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={12} className="text-gold" />{proj.time}</span>
                  <span className="flex items-center gap-1"><BarChart2 size={12} className="text-gold" />{proj.difficulty}</span>
                </div>

                {/* Skills */}
                <div>
                  <div className="text-[10px] text-gray-500 font-rajdhani uppercase tracking-wider mb-2">Skills Used</div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((s) => (
                      <span key={s} className="text-[10px] px-2 py-0.5 rounded-full border border-gold/20 text-gray-400 font-rajdhani">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Components */}
                <div>
                  <div className="text-[10px] text-gray-500 font-rajdhani uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Layers size={10} /> Included
                  </div>
                  <div className="space-y-1">
                    {proj.components.map((c) => (
                      <div key={c} className="text-[11px] text-gray-400 font-inter flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-gold" />
                        {c}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-orbitron font-bold text-lg text-gold">₹{proj.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-xs font-inter">complete kit</span>
                  </div>
                  <button className="w-full btn-gold py-2.5 flex items-center justify-center gap-2 text-sm">
                    <ShoppingBag size={15} />
                    Buy Complete Kit
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
