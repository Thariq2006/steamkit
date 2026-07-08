import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Zap, ChevronRight } from "lucide-react";

type Msg = { role: "bot" | "user"; text: string };

const quickReplies = [
  "🤖 Recommend a beginner kit",
  "💡 What's best for IoT?",
  "🚗 I want a robotics project",
  "🔬 Help me choose components",
  "📦 What's trending now?",
];

const responses: Record<string, string> = {
  beginner: "🌟 Great choice! I'd recommend our **Starter Arduino Mega Kit** (₹1,299) – it includes 50+ components, step-by-step guides, and app support. Perfect for absolute beginners!",
  iot: "📡 For IoT, our **ESP32 IoT Mastery Kit** is amazing! It includes WiFi+Bluetooth modules, sensors, and 10 project tutorials. Price: ₹2,499.",
  robotics: "🦾 Check out our **Line Follower + Arm Robot Kit** – bestseller this month! Includes programmable servo arms and IR sensors. ₹3,199.",
  components: "🔧 Tell me what you're building and I'll list the exact components you need! (e.g., 'I want to build a weather station')",
  trending: "🔥 This week's top picks: 1) AI Vision Kit ₹4,999 | 2) Drone Starter Pack ₹5,499 | 3) Smart Home Kit ₹2,799",
};

function getResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("beginner") || lower.includes("starter") || lower.includes("recommend")) return responses.beginner;
  if (lower.includes("iot") || lower.includes("internet") || lower.includes("wifi")) return responses.iot;
  if (lower.includes("robot") || lower.includes("robotics") || lower.includes("project")) return responses.robotics;
  if (lower.includes("component") || lower.includes("part") || lower.includes("choose")) return responses.components;
  if (lower.includes("trend") || lower.includes("popular") || lower.includes("best")) return responses.trending;
  return "⚡ Great question! I'm NanoBot, your STEM guide. Ask me about kits, projects, or components – I'll help you find the perfect match for your innovation journey!";
}

export default function NanoBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "⚡ Hey! I'm **NanoBot**, your AI STEM assistant. How can I help you build something amazing today?" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: getResponse(text) }]);
    }, 700);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full btn-gold flex items-center justify-center shadow-lg"
        style={{ boxShadow: "0 0 20px rgba(245,184,0,0.6), 0 0 60px rgba(245,184,0,0.25)" }}
        aria-label="Open NanoBot chat"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90 }} animate={{ rotate: 0 }}><X size={22} /></motion.div>
            : <motion.div key="bot" initial={{ rotate: 90 }} animate={{ rotate: 0 }}><Bot size={22} /></motion.div>
          }
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="nanobot-panel glass-dark"
            style={{ boxShadow: "0 0 40px rgba(245,184,0,0.2)", border: "1px solid rgba(245,184,0,0.25)" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3" style={{ background: "linear-gradient(135deg, #F5B800, #FFD23F)" }}>
              <div className="w-8 h-8 rounded-full bg-black-deep flex items-center justify-center">
                <Bot size={18} className="text-gold" />
              </div>
              <div>
                <div className="font-orbitron font-bold text-sm text-black-deep">NanoBot AI</div>
                <div className="text-xs text-black-deep/70 font-rajdhani">Your STEM Assistant • Online</div>
              </div>
              <div className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </div>

            {/* Messages */}
            <div className="nanobot-messages" style={{ background: "rgba(10,10,10,0.9)" }}>
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-xl text-sm font-inter leading-relaxed ${
                      m.role === "user"
                        ? "text-black-deep font-semibold"
                        : "text-gray-200 border border-gold/15"
                    }`}
                    style={
                      m.role === "user"
                        ? { background: "linear-gradient(135deg, #F5B800, #FFD23F)" }
                        : { background: "rgba(26,26,26,0.8)" }
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto" style={{ background: "rgba(10,10,10,0.9)" }}>
              {quickReplies.slice(0, 3).map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="flex-shrink-0 text-xs px-3 py-1.5 rounded-lg font-rajdhani font-semibold text-gold border border-gold/30 hover:bg-gold/10 transition-colors whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-3" style={{ background: "rgba(10,10,10,0.95)", borderTop: "1px solid rgba(245,184,0,0.15)" }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Ask NanoBot anything..."
                className="flex-1 bg-charcoal text-gray-200 text-sm px-3 py-2 rounded-lg border border-gold/20 focus:outline-none focus:border-gold/50 font-inter placeholder-gray-500"
              />
              <button
                onClick={() => send(input)}
                className="w-9 h-9 rounded-lg btn-gold flex items-center justify-center flex-shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
