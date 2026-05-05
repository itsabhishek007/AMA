"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight, Wrench, Thermometer, Wind, Zap, Settings, Cpu } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Shell & Tube Heat Exchanger",
    category: "Heat Exchangers",
    icon: Thermometer,
    color: "#6B8FA3",
    image: "/products/shellandtube-new.jpg",
    tagline: "Maximum heat transfer efficiency",
    description:
      "Industrial-grade shell and tube heat exchangers designed for high-pressure, high-temperature applications. Engineered with precision for steel mills, power plants, and chemical industries.",
    specs: ["SS 304/316 & CS construction", "Custom pressure ratings", "TEMA standard design", "Multiple pass configurations"],
    applications: ["Steel mills", "Power plants", "Chemical industry"],
    badge: "Most Popular",
  },
  {
    id: 2,
    name: "Hydraulic Oil Cooler",
    category: "Oil Coolers",
    icon: Wrench,
    color: "#0F2240",
    image: "/products/product-39.jpg",
    tagline: "Protect your hydraulic systems",
    description:
      "Air and water-cooled oil coolers for hydraulic power packs and industrial machinery. Prevents overheating and extends equipment life with superior cooling performance.",
    specs: ["Air-cooled & water-cooled", "AC/DC fan options", "Compact design", "High oil flow capacity"],
    applications: ["Power packs", "CNC machines", "Heavy machinery"],
    badge: "Best Seller",
  },
  {
    id: 3,
    name: "Compressor Oil Cooler",
    category: "Compressor Cooling",
    icon: Wind,
    color: "#1A3A6B",
    image: "/products/product-41.jpg",
    tagline: "Optimized compressor performance",
    description:
      "Specialized cooling solutions for screw compressors, reciprocating compressors, and gearboxes. Maintains optimal operating temperatures for peak performance.",
    specs: ["Screw compressor compatible", "Aluminium & copper fins", "Low pressure drop", "Easy maintenance"],
    applications: ["Screw compressors", "Gearboxes", "Air dryers"],
    badge: "Industrial Grade",
  },
  {
    id: 4,
    name: "Air Blast Oil Cooler",
    category: "Oil Coolers",
    icon: Wind,
    color: "#2A6B4A",
    image: "/products/product-27.jpg",
    tagline: "Air-cooled industrial solutions",
    description:
      "High-efficiency air blast coolers for applications where water cooling is impractical. Ideal for mobile equipment and remote industrial locations.",
    specs: ["Forced draft design", "Motorized fan assembly", "Weather-proof housing", "Low maintenance"],
    applications: ["Mobile equipment", "Remote locations", "Outdoor industrial"],
    badge: null,
  },
  {
    id: 5,
    name: "DC Fan Oil Cooler",
    category: "Specialty Coolers",
    icon: Zap,
    color: "#6B2A6B",
    image: "/products/product-45.jpg",
    tagline: "12V/24V mobile applications",
    description:
      "Compact oil coolers fitted with 12V or 24V DC fans designed for mobile trucks, agricultural machinery, and off-road equipment where AC power is unavailable.",
    specs: ["12V & 24V DC fans", "Compact & lightweight", "Vibration resistant", "Mobile-ready design"],
    applications: ["Trucks & vehicles", "Agricultural equipment", "Off-road machinery"],
    badge: "Mobile Ready",
  },
  {
    id: 6,
    name: "Custom Cooling Solutions",
    category: "Custom",
    icon: Settings,
    color: "#8B1A1A",
    image: "/products/product-46.jpg",
    tagline: "Engineered to your specifications",
    description:
      "Bespoke heat exchanger solutions designed and manufactured to your exact requirements. From unique geometries to special materials, we engineer what you need.",
    specs: ["Any size & shape", "Special alloy materials", "Unique pressure ratings", "Full engineering support"],
    applications: ["Any industrial use", "Research & development", "OEM supply"],
    badge: "Custom Order",
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeProduct, setActiveProduct] = useState<number | null>(null);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="products" className="py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#6B8FA3]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center mb-4">Our Products</div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-5">
            Complete Range of{" "}
            <span className="gradient-text">Cooling Solutions</span>
          </h2>
          <p className="text-[#0D1117]/55 text-lg max-w-2xl mx-auto leading-relaxed">
            From standard hydraulic oil coolers to complex custom heat exchangers —
            engineered with premium materials for industrial-grade performance.
          </p>
        </motion.div>

        {/* Products grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isActive={activeProduct === product.id}
              onToggle={() =>
                setActiveProduct(activeProduct === product.id ? null : product.id)
              }
              variants={cardVariants}
            />
          ))}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-16 bg-[#0D1117] rounded-2xl p-8 md:p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid-dark" />
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#6B8FA3]/10 to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-white mb-2">
                Need a Custom Solution?
              </h3>
              <p className="text-white/50 text-sm max-w-md">
                Our engineering team designs heat exchangers tailored to your
                exact specifications — any size, material, or application.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary whitespace-nowrap"
              >
                <span>Request Custom Quote</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  isActive,
  onToggle,
  variants,
}: {
  product: (typeof products)[0];
  isActive: boolean;
  onToggle: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variants: any;
}) {
  const Icon = product.icon;

  return (
    <motion.div
      variants={variants}
      className={`group relative bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
        isActive
          ? "border-[#6B8FA3] shadow-[0_0_0_1px_#6B8FA3,0_20px_60px_rgba(200,90,23,0.12)]"
          : "border-[#D0DCE3] shadow-sm hover:shadow-lg hover:border-[#6B8FA3]/40"
      }`}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 right-4 z-20">
          <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#6B8FA3] text-white border border-[#6B8FA3]/20 shadow-sm">
            {product.badge}
          </span>
        </div>
      )}

      {/* Product Image */}
      {product.image && (
        <div className="relative w-full h-56 overflow-hidden bg-[#F2F5F7]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      )}

      <div className="p-6">
        {/* Icon & category */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
            style={{ backgroundColor: `${product.color}15` }}
          >
            <Icon size={22} style={{ color: product.color }} />
          </div>
          <div>
            <div
              className="text-[10px] font-bold tracking-widest uppercase mb-0.5"
              style={{ color: product.color }}
            >
              {product.category}
            </div>
            <h3 className="font-black text-[#0D1117] text-base leading-tight">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-[#0D1117]/45 text-xs font-medium mb-3 italic">
          "{product.tagline}"
        </p>

        {/* Description */}
        <p className="text-[#0D1117]/60 text-sm leading-relaxed mb-4">
          {product.description}
        </p>

        {/* Expand/collapse specs */}
        <button
          onClick={onToggle}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#6B8FA3] hover:gap-2.5 transition-all"
        >
          {isActive ? "Hide Specs" : "View Specs"}
          <ChevronRight
            size={14}
            className={`transition-transform ${isActive ? "rotate-90" : ""}`}
          />
        </button>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-[#D0DCE3]">
                <div className="mb-3">
                  <div className="text-[10px] font-bold text-[#0D1117]/40 uppercase tracking-wider mb-2">
                    Technical Specs
                  </div>
                  <ul className="space-y-1">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-xs text-[#0D1117]/65">
                        <div className="w-1 h-1 rounded-full bg-[#6B8FA3]" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-[#0D1117]/40 uppercase tracking-wider mb-2">
                    Applications
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-[#F2F5F7] border border-[#D0DCE3] text-[#0D1117]/60 font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom accent line */}
      <div
        className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(90deg, ${product.color}, transparent)` }}
      />
    </motion.div>
  );
}
