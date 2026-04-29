"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, CheckCircle2, Play } from "lucide-react";

const floatingBadges = [
  { label: "ISO Certified", icon: "🏆", delay: 0 },
  { label: "Since 2010", icon: "📅", delay: 0.2 },
  { label: "500+ Clients", icon: "🤝", delay: 0.4 },
];

const heroStats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Happy Clients" },
  { value: "1000+", label: "Products Delivered" },
  { value: "99%", label: "Quality Rate" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-[#0D1117] flex flex-col"
    >
      {/* Dynamic radial gradient following mouse */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(107, 143, 163, 0.08) 0%, transparent 60%)`,
        }}
      />

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-dark" />

      {/* Animated gradient blobs */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-[#6B8FA3]/10 rounded-full blur-[100px] animate-float" />
      <div
        className="absolute bottom-20 left-1/4 w-80 h-80 bg-[#0F2240]/40 rounded-full blur-[100px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Industrial pipe decorations */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#6B8FA3]/30 to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#6B8FA3]/20 to-transparent" />

      {/* Heat wave at bottom */}
      <div className="heat-wave" />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 flex-1 flex flex-col justify-center">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            {/* Left content */}
            <motion.div style={{ y, opacity }} className="space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B8FA3]/15 border border-[#6B8FA3]/30 text-[#87A8BB] text-xs font-semibold tracking-wider uppercase"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#6B8FA3] animate-pulse" />
                Industrial Heat Transfer Specialists
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight">
                  <span className="block">Engineering</span>
                  <span className="block gradient-text">Superior Heat</span>
                  <span className="block">
                    Transfer
                    <span className="text-white/20">.</span>
                  </span>
                </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="text-white/60 text-lg leading-relaxed max-w-lg"
              >
                Precision-engineered heat exchangers, oil coolers & compressor
                cooling systems for industrial excellence. Trusted by 500+ clients
                across steel, paper, and energy sectors since 2010.
              </motion.p>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                {[
                  "Quality Tested Products",
                  "Premium Raw Materials",
                  "Custom Solutions",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-white/60 text-sm"
                  >
                    <CheckCircle2 size={14} className="text-[#6B8FA3] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="btn-primary"
                >
                  <span>Get a Quote</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => scrollToSection("#products")}
                  className="btn-outline-white"
                >
                  <Play size={14} className="fill-current" />
                  <span>View Products</span>
                </button>
              </motion.div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="grid grid-cols-4 gap-6 pt-6 border-t border-white/10"
              >
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-white">{stat.value}</div>
                    <div className="text-white/40 text-xs mt-0.5 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative hidden lg:block"
            >
              {/* Main product visualization */}
              <div className="relative">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-2xl border border-[#6B8FA3]/20 animate-spin-slow" />

                {/* Main card */}
                <div className="relative rounded-2xl bg-[#161B22] border border-[#2D3748] overflow-hidden p-8">
                  {/* Top bar */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                    <div className="ml-4 text-xs text-white/30 font-mono">
                      heat-exchanger-spec.json
                    </div>
                  </div>

                  {/* SVG Heat Exchanger Diagram */}
                  <div className="relative flex items-center justify-center py-4">
                    <HeatExchangerSVG />
                  </div>

                  {/* Specs */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { key: "Type", value: "Shell & Tube" },
                      { key: "Capacity", value: "Custom Built" },
                      { key: "Material", value: "SS / CS / Copper" },
                      { key: "Application", value: "Industrial" },
                    ].map((spec) => (
                      <div
                        key={spec.key}
                        className="bg-[#0D1117] rounded-lg p-3 border border-[#2D3748]"
                      >
                        <div className="text-white/30 text-[10px] uppercase tracking-wider font-medium">
                          {spec.key}
                        </div>
                        <div className="text-white/80 text-sm font-semibold mt-0.5">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badges */}
                {floatingBadges.map((badge, i) => (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + badge.delay, duration: 0.5 }}
                    className={`absolute bg-white rounded-xl px-3 py-2 shadow-xl flex items-center gap-2 ${
                      i === 0
                        ? "-top-4 -left-4"
                        : i === 1
                        ? "-bottom-4 -left-4"
                        : "-bottom-4 -right-4"
                    }`}
                    style={{ animation: `float ${3 + i}s ease-in-out infinite ${i * 0.5}s` }}
                  >
                    <span className="text-lg">{badge.icon}</span>
                    <span className="text-[#0D1117] text-xs font-bold whitespace-nowrap">
                      {badge.label}
                    </span>
                  </motion.div>
                ))}

                {/* Rating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                  className="absolute -top-4 -right-4 bg-[#6B8FA3] rounded-xl px-3 py-2 shadow-xl"
                >
                  <div className="text-white font-black text-xl leading-none">4.8★</div>
                  <div className="text-white/70 text-[10px] font-medium">Client Rating</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center pb-8"
        >
          <button
            onClick={() => scrollToSection("#about")}
            className="flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
          >
            <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function HeatExchangerSVG() {
  return (
    <svg
      width="280"
      height="160"
      viewBox="0 0 280 160"
      fill="none"
      className="w-full max-w-xs"
    >
      {/* Shell (outer tube) */}
      <rect
        x="20"
        y="55"
        width="240"
        height="50"
        rx="8"
        stroke="#6B8FA3"
        strokeWidth="2"
        fill="#1a1a2e"
        className="animate-[heat-pulse_2s_ease-in-out_infinite]"
      />

      {/* End caps */}
      <rect x="8" y="48" width="20" height="64" rx="4" fill="#6B8FA3" opacity="0.8" />
      <rect x="252" y="48" width="20" height="64" rx="4" fill="#6B8FA3" opacity="0.8" />

      {/* Internal tubes (heat tubes) */}
      {[70, 82, 94, 106, 118].map((y, i) => (
        <g key={i}>
          <line
            x1="28"
            y1={y}
            x2="252"
            y2={y}
            stroke="#8B9EB7"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Flow arrows */}
          <motion.circle
            cx={60 + i * 30}
            cy={y}
            r="2"
            fill="#6B8FA3"
            initial={{ x: 0, opacity: 1 }}
            animate={{ x: [0, 100, 0], opacity: [1, 0.3, 1] }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </g>
      ))}

      {/* Inlet/outlet pipes */}
      {/* Hot fluid in (top left) */}
      <line x1="60" y1="20" x2="60" y2="55" stroke="#FF6B35" strokeWidth="3" strokeDasharray="4 2" />
      <text x="45" y="15" fill="#FF6B35" fontSize="9" fontWeight="600">HOT IN</text>
      <polygon points="57,50 60,58 63,50" fill="#FF6B35" />

      {/* Cold fluid out (top right) */}
      <line x1="200" y1="20" x2="200" y2="55" stroke="#60A5FA" strokeWidth="3" strokeDasharray="4 2" />
      <text x="183" y="15" fill="#60A5FA" fontSize="9" fontWeight="600">COLD OUT</text>
      <polygon points="197,20 200,12 203,20" fill="#60A5FA" />

      {/* Hot fluid out (bottom left) */}
      <line x1="80" y1="105" x2="80" y2="140" stroke="#FF6B35" strokeWidth="3" strokeDasharray="4 2" opacity="0.7" />
      <text x="55" y="152" fill="#FF6B35" fontSize="9" fontWeight="600" opacity="0.7">HOT OUT</text>
      <polygon points="77,138 80,146 83,138" fill="#FF6B35" opacity="0.7" />

      {/* Cold fluid in (bottom right) */}
      <line x1="180" y1="105" x2="180" y2="140" stroke="#60A5FA" strokeWidth="3" strokeDasharray="4 2" opacity="0.7" />
      <text x="160" y="152" fill="#60A5FA" fontSize="9" fontWeight="600" opacity="0.7">COLD IN</text>
      <polygon points="177,108 180,100 183,108" fill="#60A5FA" opacity="0.7" />

      {/* AMA label */}
      <text
        x="140"
        y="84"
        textAnchor="middle"
        fill="#6B8FA3"
        fontSize="11"
        fontWeight="800"
        letterSpacing="2"
        opacity="0.9"
      >
        AMA
      </text>
    </svg>
  );
}
