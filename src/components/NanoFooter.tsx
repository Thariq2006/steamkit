import { useState } from "react";
import { Twitter, Instagram, Youtube, Linkedin, Github, MessageCircle, Zap, Send } from "lucide-react";

const footerLinks = {
  Products: ["Arduino Kits", "Robotics Kits", "IoT Kits", "AI & ML Kits", "Drone Kits", "DIY Electronics"],
  Learning: ["Tutorials", "Circuit Diagrams", "Robotics Blog", "STEM Guides", "Project Walkthroughs"],
  Company: ["About Us", "Careers", "Press", "Partners", "Affiliate Program"],
  Support: ["Contact Us", "FAQ", "Shipping Policy", "Return Policy", "Privacy Policy"],
};

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

export default function NanoFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) { setSubscribed(true); }
  };

  return (
    <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(245,184,0,0.12)" }}>
      {/* Newsletter strip */}
      <div
        className="py-12"
        style={{ background: "linear-gradient(135deg, rgba(245,184,0,0.07) 0%, rgba(255,210,63,0.03) 100%)", borderBottom: "1px solid rgba(245,184,0,0.1)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-orbitron font-bold text-xl text-white-accent mb-1">
              Join the <span className="text-gradient-gold">NanoSpark</span> Newsletter
            </div>
            <div className="text-gray-400 text-sm font-inter">Weekly STEM news, project ideas & exclusive offers.</div>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2 text-green-400 font-rajdhani font-bold">
              <Zap size={18} /> You're in! Check your inbox.
            </div>
          ) : (
            <div className="flex gap-3 w-full sm:w-auto">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 sm:w-64 bg-charcoal text-gray-200 px-4 py-3 rounded-xl border border-gold/20 focus:outline-none focus:border-gold/50 font-inter text-sm placeholder-gray-500"
              />
              <button onClick={handleSubscribe} className="btn-gold px-5 py-3 flex items-center gap-2">
                <Send size={15} /> Subscribe
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 bg-white rounded-lg p-0.5 flex items-center justify-center border border-gold/30">
                <img src="/nanospark-logo.jpg" alt="NanoSpark" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="font-orbitron font-bold text-base text-gradient-gold">NANO<span className="text-white-accent">SPARK</span></div>
                <div className="text-[9px] tracking-[2px] text-gray-500 font-rajdhani uppercase">Technology · Innovations · Solutions</div>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-inter leading-relaxed mb-6">
              India's premier STEM ecommerce platform for engineers, students, and innovators. Build the future today.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-gold hover:bg-gold/10 border border-white/5 hover:border-gold/30 transition-all"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="font-rajdhani font-bold text-white-accent text-sm uppercase tracking-wider mb-4">{category}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-sm font-inter hover:text-gold transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(245,184,0,0.08)" }}
        >
          <div className="text-gray-600 text-sm font-inter text-center">
            © 2025 NanoSpark. All rights reserved. Made with ⚡ in India.
          </div>
          <div className="flex gap-6">
            {["Terms", "Privacy", "Refunds", "Sitemap"].map((item) => (
              <a key={item} href="#" className="text-gray-600 text-xs font-inter hover:text-gold transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp floating */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{ background: "#25D366", boxShadow: "0 0 20px rgba(37,211,102,0.5)" }}
        aria-label="WhatsApp Support"
      >
        <MessageCircle size={22} fill="white" stroke="white" />
      </a>
    </footer>
  );
}
