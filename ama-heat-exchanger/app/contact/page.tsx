"use client";

import Contact from "@/components/Contact";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      <div className="pt-8">
        <Contact />
      </div>
    </motion.main>
  );
}
