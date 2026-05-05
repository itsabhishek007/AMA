"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Mail } from "lucide-react";

const team = [
  {
    role: "CEO & Key Person",
    name: "Sahar Bano Gautam",
    description:
      "Leading AMA Heat Exchangers with a vision for engineering excellence. Oversees all strategic decisions, product quality, and long-term growth of the company since its founding in 2010.",
    image: "/team/placeholder-1.jpg",
  },
  {
    role: "Sales & Marketing Manager",
    name: "A. Gautam",
    description:
      "Drives sales strategy and client relationships across India, ensuring AMA Heat Exchangers reaches the right industrial clients with the right cooling solutions.",
    image: "/team/placeholder-2.jpg",
  },
  {
    role: "Founder & Owner",
    name: "AMA Heat Exchangers",
    description:
      "A sole proprietorship firm established in 2010 in Ballabhgarh, Haryana. Manufacturer and supplier of premium industrial heat exchangers with GST & IEC registration.",
    image: "/team/placeholder-3.jpg",
  },
];

export default function Leadership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="leadership" className="py-28 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#6B8FA3]/40 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0F2240]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Our Leadership</div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-5">
            Meet The <span className="gradient-text">Visionaries</span>
          </h2>
          <p className="text-[#0D1117]/55 text-lg max-w-2xl mx-auto leading-relaxed">
            The driving force behind our commitment to engineering excellence,
            innovation, and uncompromising quality in every product we deliver.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col gap-16 md:gap-24"
        >
          {team.map((member, idx) => (
            <motion.div
              key={member.role}
              variants={cardVariants}
              className={`flex flex-col ${
                idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              } items-center gap-8 md:gap-16 group relative`}
            >
              {/* Image Container */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 rounded-full overflow-hidden bg-[#F2F5F7] border-4 border-white shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:border-[#6B8FA3]/20">
                {/* Fallback gradient if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8FA3]/20 to-[#0F2240]/20" />
                
                {/* 
                  When you have the actual photos, you can uncomment this Image component
                  Make sure to place the images in the public/team/ directory!
                */}
                {/* <Image
                  src={member.image}
                  alt={member.role}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                /> */}
                
                {/* Placeholder Avatar SVG */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 text-[#0D1117]">
                  <svg className="w-24 h-24 sm:w-32 sm:h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 via-[#0D1117]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="flex gap-3 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 delay-75">
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors border border-white/20">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors border border-white/20">
                      <Mail size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`flex flex-col items-center md:items-start text-center ${idx % 2 === 1 ? "md:text-right md:items-end" : "md:text-left"} flex-1`}>
                <div className="inline-block px-3 py-1 rounded-full bg-[#6B8FA3]/10 text-[#6B8FA3] text-xs font-bold tracking-widest uppercase mb-4 border border-[#6B8FA3]/20">
                  {member.role}
                </div>
                <h3 className="text-3xl font-black text-[#0D1117] mb-4 group-hover:text-[#6B8FA3] transition-colors">
                  {member.name}
                </h3>
                <p className="text-[#0D1117]/60 text-base md:text-lg leading-relaxed max-w-xl">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
