import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Karthik R.", role: "Engineering Student, IIT Madras", rating: 5, text: "NanoSpark's Arduino kit is insane value! Came with a full guide and I built my first robot in 2 hours. Zero prior experience needed." },
  { name: "Shruti Agarwal", role: "STEM Teacher, DPS Delhi", rating: 5, text: "Ordered 30 kits for our school lab. Delivery was fast, quality was outstanding, and the technical support team helped us set up everything." },
  { name: "Vijay Menon", role: "DIY Maker & YouTuber", rating: 5, text: "The IoT kit with ESP32 is unbeatable at this price point. Genuine components, excellent packaging, and the project guides are top class." },
  { name: "Aditi Sharma", role: "Robotics Club Lead, NIT Trichy", rating: 5, text: "We won the Smart India Hackathon using NanoSpark components. Fast shipping, real parts, and the WhatsApp support is a lifesaver!" },
  { name: "Rohan Kapoor", role: "Class 12 Student, Mumbai", rating: 5, text: "As a total beginner, NanoBot helped me pick the right kit. The tutorials were super clear and I finished my first IoT project in a weekend!" },
  { name: "Dr. Priya Krishnan", role: "Professor, VIT University", rating: 5, text: "Highly recommend NanoSpark for academic labs. The quality is consistent, the pricing is fair, and they ship even to Tier-3 cities seamlessly." },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 circuit-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label">What Makers Say</div>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white-accent mb-4">
            Loved by <span className="text-gradient-gold">Innovators</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            10,000+ happy customers from students to professors and professional makers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="nano-card p-6 flex flex-col gap-4"
            >
              <Quote size={24} className="text-gold/40" />
              <p className="text-gray-300 text-sm font-inter leading-relaxed flex-1">"{t.text}"</p>
              <div className="flex gap-1 mt-1">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} size={14} fill="#F5B800" stroke="#F5B800" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-gold/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-orbitron font-bold text-sm text-black-deep"
                  style={{ background: "linear-gradient(135deg, #F5B800, #FFD23F)" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-rajdhani font-bold text-white-accent text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500 font-inter">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
