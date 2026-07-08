import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, ChevronRight, ArrowRight } from "lucide-react";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Particles
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.1,
      });
    }

    // Circuit nodes
    const nodes: { x: number; y: number }[] = [];
    const gridW = Math.ceil(canvas.width / 120);
    const gridH = Math.ceil(canvas.height / 100);
    for (let i = 0; i <= gridW; i++) {
      for (let j = 0; j <= gridH; j++) {
        if (Math.random() > 0.45) {
          nodes.push({
            x: i * 120 + Math.random() * 30 - 15,
            y: j * 100 + Math.random() * 30 - 15,
          });
        }
      }
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Circuit lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.25;
            const pulse = 0.5 + 0.5 * Math.sin(t * 0.02 + i * 0.5);
            ctx.strokeStyle = `rgba(245, 184, 0, ${alpha * pulse})`;
            ctx.beginPath();
            // Manhattan-style
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Circuit nodes
      nodes.forEach((n, i) => {
        const pulse = 0.4 + 0.6 * Math.sin(t * 0.015 + i * 0.8);
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 184, 0, ${pulse * 0.7})`;
        ctx.fill();
      });

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 210, 63, ${p.alpha * (0.5 + 0.5 * Math.sin(t * 0.03))})`;
        ctx.fill();
      });

      t++;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, #0A0A0A 0%, #111108 50%, #0A0A0A 100%)" }}>
      {/* BG image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "url('/hero-bg.png')", backgroundSize: "cover", backgroundPosition: "center" }}
      />
      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }} />
      {/* Radial gradient overlay */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,184,0,0.07) 0%, transparent 70%)", zIndex: 2 }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 mb-6"
          >
            <Zap size={14} className="text-gold" />
            <span className="text-xs font-rajdhani font-semibold text-gold tracking-widest uppercase">
              India's #1 STEM Innovation Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-orbitron font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] mb-6"
          >
            <span className="text-gradient-gold">Build</span>{" "}
            <span className="text-white-accent">the</span>
            <br />
            <span className="text-white-accent">Future with</span>
            <br />
            <span className="text-gradient-gold text-glow-gold">NanoSpark</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 font-inter"
          >
            Next-generation STEM kits, robotics projects, and innovation tools for{" "}
            <span className="text-gold font-semibold">future creators</span> and engineers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={() => scrollTo("#products")}
              className="btn-gold text-base flex items-center justify-center gap-2 px-8 py-4"
            >
              <Zap size={18} />
              Explore Kits
            </button>
            <button
              onClick={() => scrollTo("#projects")}
              className="btn-outline-gold text-base flex items-center justify-center gap-2 px-8 py-4"
            >
              Start Building
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="flex items-center gap-8 justify-center lg:justify-start mt-12"
          >
            {[["10K+", "Happy Makers"], ["500+", "STEM Products"], ["50+", "DIY Projects"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="font-orbitron font-bold text-2xl text-gradient-gold">{num}</div>
                <div className="text-xs text-gray-500 font-rajdhani tracking-wider mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Logo showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", damping: 16 }}
          className="flex-1 flex items-center justify-center"
        >
          <div className="relative">
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-full animate-spin-slow opacity-30"
              style={{
                background: "transparent",
                border: "1px dashed rgba(245,184,0,0.5)",
                margin: "-32px",
              }}
            />
            {/* Glow disc */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(ellipse, rgba(245,184,0,0.18) 0%, transparent 70%)",
                margin: "-48px",
                filter: "blur(20px)",
              }}
            />
            <motion.div
              className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden bg-white p-6 flex items-center justify-center animate-float border-2 border-gold"
              style={{ boxShadow: "0 0 30px rgba(245,184,0,0.5), inset 0 0 20px rgba(0,0,0,0.1)" }}
            >
              <img
                src="/nanospark-logo.jpg"
                alt="NanoSpark Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-gold opacity-60" />
        <ChevronRight size={16} className="text-gold rotate-90 opacity-60" />
      </motion.div>
    </section>
  );
}
