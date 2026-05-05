"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const industries = [
  {
    name: "Steel Mills",
    emoji: "🏭",
    desc: "Hydraulic system cooling, roll cooling, and continuous casting heat management.",
    color: "#4A5568",
    bg: "#F7F7F7",
  },
  {
    name: "Paper Mills",
    emoji: "📄",
    desc: "Cooling for hydraulic presses, dryer sections, and lubrication system oil coolers.",
    color: "#2D6A4F",
    bg: "#F0FAF5",
  },
  {
    name: "Energy Plants",
    emoji: "⚡",
    desc: "Turbine oil cooling, generator cooling systems, and transformer oil heat exchangers.",
    color: "#6B8FA3",
    bg: "#FFF8F3",
  },
  {
    name: "Screw Compressors",
    emoji: "🔩",
    desc: "Dedicated oil coolers for screw and reciprocating compressors of all capacities.",
    color: "#2B6CB0",
    bg: "#EBF4FF",
  },
  {
    name: "CNC Machines",
    emoji: "🖥️",
    desc: "Precision spindle oil cooling and hydraulic oil temperature control for CNC systems.",
    color: "#6B46C1",
    bg: "#F5F0FF",
  },
  {
    name: "Mobile Equipment",
    emoji: "🚛",
    desc: "12V/24V DC fan coolers for trucks, loaders, agricultural and construction machinery.",
    color: "#C53030",
    bg: "#FFF5F5",
  },
  {
    name: "Gearboxes",
    emoji: "⚙️",
    desc: "High-performance gearbox oil cooling to prevent overheating in industrial drives.",
    color: "#744210",
    bg: "#FFFBF0",
  },
  {
    name: "Chemical Plants",
    emoji: "🧪",
    desc: "Corrosion-resistant heat exchangers for chemical process cooling and heat recovery.",
    color: "#276749",
    bg: "#F0FFF4",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Requirement Analysis",
    desc: "We study your thermal load, operating conditions, and space constraints.",
    icon: "📋",
  },
  {
    step: "02",
    title: "Engineering Design",
    desc: "Our engineers create optimized heat exchanger designs using thermal calculations.",
    icon: "📐",
  },
  {
    step: "03",
    title: "Material Selection",
    desc: "Premium materials — SS 304/316, copper, aluminium — chosen for your application.",
    icon: "🔬",
  },
  {
    step: "04",
    title: "Precision Manufacturing",
    desc: "CNC machining and expert craftsmanship ensure tight tolerances and quality build.",
    icon: "🏭",
  },
  {
    step: "05",
    title: "Quality Testing",
    desc: "Pressure testing, leak testing, and performance validation before dispatch.",
    icon: "✅",
  },
  {
    step: "06",
    title: "Delivery & Support",
    desc: "On-time delivery with installation guidance and after-sales support.",
    icon: "🚀",
  },
];

export default function Industries() {
  const ref = useRef(null);
  const processRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const processInView = useInView(processRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* Industries Section */}
      <section id="industries" className="py-28 bg-[#F2F5F7] relative overflow-hidden text-[#0D1117]">
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#6B8FA3]/5 rounded-full blur-[80px]" />
        
        {/* Animated Background Graphics */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] text-[#6B8FA3] opacity-[0.04] animate-[spin_40s_linear_infinite] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="50" cy="50" r="45" />
            <circle cx="50" cy="50" r="8" fill="currentColor" />
            <path d="M50 42 L65 10 A40 40 0 0 0 35 10 Z" fill="currentColor" />
            <path d="M58 50 L90 65 A40 40 0 0 0 90 35 Z" fill="currentColor" />
            <path d="M50 58 L35 90 A40 40 0 0 0 65 90 Z" fill="currentColor" />
            <path d="M42 50 L10 35 A40 40 0 0 0 10 65 Z" fill="currentColor" />
          </svg>
        </div>
        
        <div className="absolute top-1/4 -right-48 w-[800px] h-[800px] text-[#0D1117] opacity-[0.03] animate-[spin_60s_linear_infinite_reverse] pointer-events-none">
           <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="50" cy="50" r="48" strokeDasharray="2 4" />
            <circle cx="50" cy="50" r="40" />
            <circle cx="50" cy="50" r="38" />
            <circle cx="50" cy="50" r="15" />
            {[...Array(12)].map((_, i) => (
              <path key={i} d="M50 35 L60 5 Z" transform={`rotate(${i * 30} 50 50)`} fill="currentColor" opacity="0.5" />
            ))}
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="section-label justify-center mb-4">Industries Served</div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-4">
              Cooling Solutions for{" "}
              <span className="gradient-text">Every Industry</span>
            </h2>
            <p className="text-[#0D1117]/55 text-lg max-w-xl mx-auto">
              From heavy steel mills to precision CNC machines, our heat exchangers
              keep your operations running at peak efficiency.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((industry, i) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-2xl p-6 border border-[#D0DCE3] card-hover shadow-sm hover:border-transparent"
                style={{
                  "--hover-color": industry.color,
                } as React.CSSProperties}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 transition-all group-hover:scale-110"
                  style={{ background: industry.bg }}
                >
                  {industry.emoji}
                </div>
                <h3
                  className="font-bold text-[#0D1117] mb-2 text-sm group-hover:transition-colors"
                  style={{}}
                >
                  {industry.name}
                </h3>
                <p className="text-[#0D1117]/50 text-xs leading-relaxed">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-28 bg-[#0D1117] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6B8FA3]/30 to-transparent" />
        <div className="absolute top-20 right-10 w-80 h-80 bg-[#6B8FA3]/5 rounded-full blur-[100px]" />

        {/* Animated Background Graphics for Dark Section */}
        <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] text-white opacity-[0.02] animate-[spin_50s_linear_infinite] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="50" cy="50" r="45" strokeDasharray="1 3" />
            {[...Array(6)].map((_, i) => (
              <g key={i} transform={`rotate(${i * 60} 50 50)`}>
                <path d="M50 50 L50 10 A40 40 0 0 1 80 20 Z" fill="currentColor" opacity="0.2" />
                <line x1="50" y1="50" x2="50" y2="5" strokeWidth="1" />
              </g>
            ))}
            <circle cx="50" cy="50" r="10" fill="currentColor" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative" ref={processRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B8FA3]/15 border border-[#6B8FA3]/30 text-[#87A8BB] text-xs font-bold tracking-wider uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B8FA3]" />
              Our Process
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
              From Concept to{" "}
              <span className="gradient-text">Commissioning</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              A streamlined 6-step process ensuring every heat exchanger meets
              your exact specifications and quality standards.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                <div className="bg-[#161B22] rounded-2xl p-6 border border-[#2D3748] hover:border-[#6B8FA3]/40 transition-colors">
                  {/* Step number */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{step.icon}</div>
                    <div className="text-5xl font-black text-white/5 group-hover:text-[#6B8FA3]/10 transition-colors">
                      {step.step}
                    </div>
                  </div>

                  <h3 className="font-bold text-white text-base mb-2">{step.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{step.desc}</p>

                  {/* Accent */}
                  <div className="mt-4 h-0.5 w-8 bg-[#6B8FA3]/50 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
