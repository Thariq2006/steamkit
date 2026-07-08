import { motion } from "framer-motion";
import { Cpu, Radio, Settings, Monitor, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const componentsData = [
  {
    id: "microcontrollers",
    title: "Microcontrollers",
    icon: <Cpu className="w-8 h-8 text-cyan-glow" />,
    description: [
      "Microcontrollers act as the true brain of any modern robotics or automation project.",
      "They are compact integrated circuits designed to govern a specific operation within an embedded system.",
      "By executing programmable instructions, they process inputs from various sensors and trigger precise outputs to motors or displays.",
      "At NanoSpark, we provide a wide range of these powerful computing boards, including Arduino and ESP32 variants.",
      "Whether you are building a simple LED blinker or an advanced AI-driven drone, a microcontroller is essential.",
      "They bridge the gap between software logic and real-world physical actions seamlessly.",
      "Our collection is curated to support both absolute beginners and seasoned engineers alike.",
      "Dive into the world of coding and hardware integration with our premium microcontrollers."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg"
  },
  {
    id: "sensors",
    title: "Sensors & Perception",
    icon: <Radio className="w-8 h-8 text-gold" />,
    description: [
      "Sensors are the vital sensory organs that allow your electronic creations to perceive their environment.",
      "They translate physical phenomena like light, temperature, distance, and motion into electrical signals.",
      "From ultrasonic rangefinders to complex gyroscope modules, sensors unlock infinite possibilities for automation.",
      "They enable smart robots to navigate obstacle courses without human intervention.",
      "Environmental sensors let you build automated weather stations and smart agriculture systems.",
      "We offer an extensive, high-quality selection of sensors designed for accuracy and durability in all conditions.",
      "Adding a simple sensor can transform a static project into a highly interactive, responsive machine.",
      "Equip your next build with our advanced sensors and bring your imaginative ideas to life."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/HC_SR04_Ultrasonic_Module.jpg"
  },
  {
    id: "motors",
    title: "Motors & Drivers",
    icon: <Settings className="w-8 h-8 text-orange-500" />,
    description: [
      "Motors and drivers provide the essential physical movement and mechanical force for any kinetic project.",
      "While microcontrollers handle the thinking, motors do the heavy lifting, spinning, and driving.",
      "DC motors offer continuous rotation, while stepper motors provide extreme precision for 3D printers and CNC machines.",
      "Servo motors bring precise angular positioning, perfect for robotic arms and steering mechanisms.",
      "Microcontrollers cannot power these motors directly due to high current demands, making drivers strictly necessary.",
      "Drivers act as the heavy-duty intermediaries, safely amplifying control signals into raw power.",
      "NanoSpark supplies robust gear motors, high-torque servos, and reliable driver modules for flawless execution.",
      "Turn your static code into dynamic motion with our premium mechanical solutions."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/2/21/L298n.jpg"
  },
  {
    id: "displays",
    title: "Display Modules",
    icon: <Monitor className="w-8 h-8 text-purple-500" />,
    description: [
      "Display modules are the primary interface for your projects to communicate information back to the human user.",
      "Instead of relying solely on your computer monitor, integrated displays allow your builds to become standalone devices.",
      "They can showcase real-time sensor data, system statuses, or interactive menus directly on the hardware.",
      "We offer everything from simple 16x2 character LCDs to vibrant, full-color TFT touch screens.",
      "OLED displays provide incredible contrast and crisp graphics while consuming minimal power, ideal for wearables.",
      "7-segment displays remain the perfect, vintage-style solution for digital clocks and simple numerical readouts.",
      "Adding a screen instantly elevates the professional feel and usability of your DIY electronic gadget.",
      "Explore our visual output solutions to give your next invention a clear and beautiful voice."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/2/22/0.96_inch_OLED_Display_Module.jpg"
  },
  {
    id: "power",
    title: "Power & Communication",
    icon: <Zap className="w-8 h-8 text-green-500" />,
    description: [
      "Power and communication modules form the invisible backbone and energetic lifeblood of modern IoT ecosystems.",
      "Without a reliable power source, even the most brilliantly coded robot will remain completely motionless.",
      "Our buck converters, battery chargers, and regulators ensure delicate components receive clean, stable voltage.",
      "Simultaneously, communication modules allow your isolated projects to connect, talk, and share data.",
      "Bluetooth transceivers enable seamless smartphone control, while WiFi modules connect devices to the internet.",
      "GSM and LoRa modules push boundaries further, allowing remote telemetry over massive distances.",
      "We provide the essential infrastructure to untether your projects from the desk and send them into the field.",
      "Build smart, connected, and reliably powered systems with our top-tier connectivity solutions."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/HC-05_Bluetooth_Module.jpg"
  }
];

export default function AboutComponentsSection() {
  return (
    <section id="about" className="py-24 bg-black-deep relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-cyan-glow/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-purple-glow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-6 tracking-wide">
            THE ANATOMY OF <span className="text-gradient-gold">INNOVATION</span>
          </h2>
          <p className="text-gray-400 font-rajdhani text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Understand the building blocks of modern robotics and IoT. Learn about the essential components that power your wildest creations.
          </p>
        </motion.div>

        <div className="space-y-24">
          {componentsData.map((component, index) => (
            <motion.div
              key={component.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <Card className="bg-black/50 border-white/5 overflow-hidden backdrop-blur-sm group">
                  <CardContent className="p-0 relative h-[300px] md:h-[400px]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black-deep via-black-deep/40 to-transparent z-10" />
                    <img 
                      src={component.image} 
                      alt={component.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                    />
                    <div className="absolute bottom-6 left-6 z-20 flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md">
                        {component.icon}
                      </div>
                      <h3 className="font-orbitron font-bold text-2xl text-white tracking-wider drop-shadow-lg">
                        {component.title}
                      </h3>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="w-full lg:w-1/2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-rajdhani font-semibold uppercase tracking-widest mb-2">
                  Component Guide
                </div>
                <div className="space-y-3 font-rajdhani text-gray-300 text-lg leading-relaxed">
                  {component.description.map((line, i) => (
                    <p key={i} className="flex items-start gap-3">
                      <span className="text-gold/50 text-xl leading-none mt-1">▹</span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
