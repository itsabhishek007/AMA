"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Zap, Users, Award, TrendingUp, CheckCircle } from "lucide-react";
import Image from "next/image";

const values = [
  {
    icon: Shield,
    title: "Uncompromising Quality",
    desc: "Every product undergoes rigorous quality testing before delivery. We use only premium raw materials.",
  },
  {
    icon: Zap,
    title: "Engineering Excellence",
    desc: "Cutting-edge design and manufacturing processes optimized for maximum heat transfer efficiency.",
  },
  {
    icon: Users,
    title: "Customer First",
    desc: "Dedicated support team and custom engineering solutions tailored to your specific requirements.",
  },
  {
    icon: TrendingUp,
    title: "Innovation Driven",
    desc: "Continuously investing in R&D to stay ahead with the latest cooling technology advancements.",
  },
];

const highlights = [
  "Manufacturer & Supplier",
  "Sole Proprietorship Firm",
  "Established in 2010",
  "Ballabhgarh, Piyala Rd, Sikri, Haryana 121102",
  "GST Registered (Oct 2020)",
  "IEC (Import & Export) Registered",
  "11–25 Skilled Employees",
  "Annual Turnover ₹1.5 – 5 Crore",
  "Phone: +91-9717701871",
  "Email: sales@amacoolers.com",
];

const certifications = [
  { name: "GST Certified", sub: "Registered Oct 2020" },
  { name: "IEC Registered", sub: "Import / Export Code" },
  { name: "IndiaMART Verified", sub: "4.8★ Rated Supplier" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section id="about" className="py-28 bg-[#F2F5F7] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#6B8FA3]/4 to-transparent" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0F2240]/4 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-start mb-20"
        >
          <motion.div variants={itemVariants}>
            <div className="section-label mb-4">About AMA</div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] leading-tight tracking-tight">
              Over a Decade of{" "}
              <span className="gradient-text">Heat Transfer</span>{" "}
              Excellence
            </h2>
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-5">
            <p className="text-[#0D1117]/60 text-lg leading-relaxed">
              Founded in 2010, AMA Heat Exchangers is a trusted manufacturer and
              supplier of premium industrial cooling solutions. Based in
              Ballabhgarh, Piyala Rd, Industrial Area, Sikri, Haryana 121102,
              we are a GST & IEC registered sole proprietorship firm dedicated
              to serving industries across India.
            </p>
            <p className="text-[#0D1117]/60 leading-relaxed">
              Led by CEO <strong>Sahar Bano Gautam</strong>, our team of 11–25 skilled
              engineers and technicians manufactures high-performance heat
              exchangers using only the finest raw materials — ensuring
              low maintenance, long service life, and peak thermal efficiency
              for every application.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center gap-2 bg-white border border-[#D0DCE3] rounded-lg px-3 py-2 shadow-sm"
                >
                  <Award size={14} className="text-[#6B8FA3]" />
                  <div>
                    <div className="text-[#0D1117] text-xs font-bold">{cert.name}</div>
                    <div className="text-[#0D1117]/40 text-[10px]">{cert.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Values grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              className="group bg-white rounded-2xl p-6 border border-[#D0DCE3] card-hover shadow-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-[#6B8FA3]/10 flex items-center justify-center mb-4 group-hover:bg-[#6B8FA3] transition-colors">
                <value.icon
                  size={20}
                  className="text-[#6B8FA3] group-hover:text-white transition-colors"
                />
              </div>
              <h3 className="font-bold text-[#0D1117] mb-2 text-sm">{value.title}</h3>
              <p className="text-[#0D1117]/55 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Company highlights + visual */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Timeline / highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-black text-[#0D1117] mb-6">
              Company At a Glance
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle size={14} className="text-[#6B8FA3] flex-shrink-0" />
                  <span className="text-[#0D1117]/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual card - Now using real product photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-auto lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/about-company.jpg"
                alt="AMA Heat Exchangers Products"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="text-[#6B8FA3] text-xs font-bold tracking-widest uppercase mb-2">
                  Manufacturing Excellence
                </div>
                <h4 className="text-white font-bold text-lg">
                  State-of-the-art cooling solutions for diverse industrial applications.
                </h4>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
