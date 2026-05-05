"use client";

import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Stats from "@/components/Stats";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      <div className="pt-8">
        <About />
        <Leadership />
        <Stats />
      </div>
    </motion.main>
  );
}


