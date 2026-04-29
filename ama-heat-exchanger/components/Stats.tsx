"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    value: 15,
    suffix: "+",
    label: "Years of Excellence",
    desc: "Trusted since 2010",
    color: "#6B8FA3",
  },
  {
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    desc: "Across diverse industries",
    color: "#0F2240",
  },
  {
    value: 1000,
    suffix: "+",
    label: "Products Delivered",
    desc: "Quality assured",
    color: "#6B8FA3",
  },
  {
    value: 99,
    suffix: "%",
    label: "Quality Rate",
    desc: "Defect-free delivery",
    color: "#0F2240",
  },
];

const marqueeItems = [
  "QUALITY ASSURED",
  "PRECISION ENGINEERED",
  "INDUSTRIAL GRADE",
  "CUSTOM SOLUTIONS",
  "SINCE 2010",
  "FARIDABAD, INDIA",
  "PREMIUM MATERIALS",
  "TRUSTED BY 500+ CLIENTS",
];

function useCounter(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, end, duration]);

  return count;
}

function StatCard({ stat, index, started }: { stat: typeof stats[0]; index: number; started: boolean }) {
  const count = useCounter(stat.value, 2 + index * 0.2, started);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={started ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative group"
    >
      <div className="text-center p-8 relative overflow-hidden">
        {/* Background circle */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl"
          style={{ background: stat.color }}
        />

        {/* Number */}
        <div className="relative">
          <div
            className="text-6xl sm:text-7xl font-black leading-none tracking-tight tabular-nums"
            style={{ color: stat.color }}
          >
            {count.toLocaleString()}
            <span className="text-4xl">{stat.suffix}</span>
          </div>
        </div>

        {/* Label */}
        <div className="mt-3 font-bold text-[#0D1117] text-lg">{stat.label}</div>
        <div className="text-[#0D1117]/45 text-sm mt-1">{stat.desc}</div>

        {/* Accent line */}
        <div
          className="w-8 h-0.5 mx-auto mt-4 rounded-full"
          style={{ background: stat.color }}
        />
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-0 relative overflow-hidden">
      {/* Marquee strip */}
      <div className="bg-[#6B8FA3] py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6">
              <span className="text-white text-xs font-bold tracking-[0.2em] uppercase">
                {item}
              </span>
              <span className="text-white/40 text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats section */}
      <div className="bg-[#F2F5F7] py-24" ref={ref}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-14"
          >
            <div className="section-label justify-center mb-4">By the Numbers</div>
            <h2 className="text-4xl font-black text-[#0D1117] tracking-tight">
              Proven Track Record
            </h2>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#D0DCE3] rounded-2xl overflow-hidden shadow-sm">
            {stats.map((stat, i) => (
              <div key={stat.label} className="bg-[#F2F5F7]">
                <StatCard stat={stat} index={i} started={isInView} />
              </div>
            ))}
          </div>

          {/* Rating highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-8 bg-white rounded-2xl p-6 border border-[#D0DCE3] shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">⭐</div>
              <div>
                <div className="text-3xl font-black text-[#0D1117]">4.8/5.0</div>
                <div className="text-[#0D1117]/50 text-sm">IndiaMART Client Rating</div>
              </div>
            </div>
            <div className="w-px h-12 bg-[#D0DCE3] hidden sm:block" />
            <div className="text-center sm:text-left">
              <div className="flex gap-1 justify-center sm:justify-start mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    className={s <= 4 ? "text-[#6B8FA3]" : "text-[#6B8FA3]/50"}
                    fill="currentColor"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="text-[#0D1117]/60 text-sm">
                Three 5-star reviews, one 4-star review
              </div>
            </div>
            <div className="w-px h-12 bg-[#D0DCE3] hidden sm:block" />
            <div className="text-center sm:text-left">
              <div className="text-[#0D1117] font-bold">Verified Business</div>
              <div className="text-[#0D1117]/50 text-xs mt-0.5">
                GST • IEC • IndiaMART Verified
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
