"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Maintenance Manager",
    company: "Steel Processing Unit, Faridabad",
    rating: 5,
    text: "AMA Heat Exchangers supplied us with high-quality hydraulic oil coolers for our steel rolling mill. The product quality is excellent and they delivered on time. Very satisfied with their service and technical support.",
    avatar: "RK",
  },
  {
    name: "Sunil Sharma",
    role: "Plant Engineer",
    company: "Paper Mill, Haryana",
    rating: 5,
    text: "We have been using AMA's shell and tube heat exchangers for our paper mill for 3 years. The products perform flawlessly even in harsh conditions. Their team is very responsive to any queries.",
    avatar: "SS",
  },
  {
    name: "Pradeep Verma",
    role: "Procurement Head",
    company: "Compressor Manufacturer, Delhi",
    rating: 5,
    text: "Outstanding quality and competitive pricing! The compressor oil coolers we ordered from AMA exceeded our specifications. Will definitely order again. Highly recommended for any industrial cooling needs.",
    avatar: "PV",
  },
  {
    name: "Anil Gupta",
    role: "Technical Director",
    company: "Energy Solutions Pvt. Ltd.",
    rating: 4,
    text: "Good quality products at reasonable prices. The air blast oil coolers are working perfectly in our power plant. Delivery was prompt and the team provided good installation guidance.",
    avatar: "AG",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#6B8FA3]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center mb-4">Client Reviews</div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-4">
            What Our{" "}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-[#0D1117]/50 text-sm">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(s => (
                <svg key={s} width="14" height="14" viewBox="0 0 24 24" className="text-[#6B8FA3]" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span>4.8 / 5.0 rating on IndiaMART</span>
          </div>
        </motion.div>

        {/* Large testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative max-w-3xl mx-auto mb-10"
        >
          <div className="relative bg-[#F2F5F7] rounded-2xl p-8 md:p-12 border border-[#D0DCE3]">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 text-[#6B8FA3]/15">
              <Quote size={64} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg
                      key={s}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      className={
                        s <= testimonials[current].rating
                          ? "text-[#6B8FA3]"
                          : "text-[#D0DCE3]"
                      }
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-[#0D1117]/75 text-lg leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6B8FA3] to-[#87A8BB] flex items-center justify-center text-white font-black text-sm">
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[#0D1117]">
                      {testimonials[current].name}
                    </div>
                    <div className="text-[#0D1117]/50 text-xs">
                      {testimonials[current].role} — {testimonials[current].company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-[#D0DCE3] hover:border-[#6B8FA3] hover:text-[#6B8FA3] flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === current
                      ? "w-6 bg-[#6B8FA3]"
                      : "w-1.5 bg-[#D0DCE3] hover:bg-[#6B8FA3]/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-[#D0DCE3] hover:border-[#6B8FA3] hover:text-[#6B8FA3] flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Small cards grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setCurrent(i)}
              className={`text-left p-4 rounded-xl border transition-all ${
                i === current
                  ? "border-[#6B8FA3] bg-[#6B8FA3]/5"
                  : "border-[#D0DCE3] bg-white hover:border-[#6B8FA3]/40"
              }`}
            >
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    className={s <= t.rating ? "text-[#6B8FA3]" : "text-[#D0DCE3]"}
                    fill="currentColor"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#0D1117]/60 text-xs line-clamp-2 mb-2">{t.text}</p>
              <div className="text-[#0D1117] font-bold text-xs">{t.name}</div>
              <div className="text-[#0D1117]/40 text-[10px]">{t.company}</div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
