"use client";

import Industries from "@/components/Industries";
import { motion } from "framer-motion";

export default function IndustriesPage() {
  return (
    <motion.main
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F2F5F7]"
    >
      <div className="pt-8">
        <Industries />
      </div>
    </motion.main>
  );
}
