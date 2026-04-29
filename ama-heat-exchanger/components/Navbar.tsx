"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  {
    label: "Products",
    href: "#products",
    submenu: [
      { label: "Oil Coolers", href: "#products" },
      { label: "Compressor Oil Coolers", href: "#products" },
      { label: "Shell & Tube Heat Exchangers", href: "#products" },
      { label: "Air Blast Coolers", href: "#products" },
      { label: "Custom Solutions", href: "#products" },
    ],
  },
  { label: "Industries", href: "#industries" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    setActiveSubmenu(null);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-[#0D1117] text-white/70 text-xs py-2">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <p className="font-medium tracking-wide">
            🏭 Precision Heat Transfer Solutions — Faridabad, Haryana, India
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+91-XXXXXXXXXX"
              className="flex items-center gap-1.5 hover:text-[#6B8FA3] transition-colors"
            >
              <Phone size={12} />
              <span>+91-XXXXXXXXXX</span>
            </a>
            <a
              href="mailto:info@amaheatexchanger.com"
              className="flex items-center gap-1.5 hover:text-[#6B8FA3] transition-colors"
            >
              <Mail size={12} />
              <span>info@amaheatexchanger.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)] border-b border-[#D0DCE3]"
            : "bg-[#F2F5F7]/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection("#home")}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="AMA Heat Exchangers Logo"
                  width={100}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
            </button>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() =>
                    link.submenu && setActiveSubmenu(link.label)
                  }
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <button
                    onClick={() =>
                      !link.submenu && scrollToSection(link.href)
                    }
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#0D1117]/70 hover:text-[#6B8FA3] transition-colors rounded-md hover:bg-[#6B8FA3]/5"
                  >
                    {link.label}
                    {link.submenu && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${
                          activeSubmenu === link.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Submenu */}
                  <AnimatePresence>
                    {link.submenu && activeSubmenu === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#D0DCE3] overflow-hidden"
                      >
                        {link.submenu.map((sub) => (
                          <button
                            key={sub.label}
                            onClick={() => scrollToSection(sub.href)}
                            className="w-full text-left px-4 py-3 text-sm text-[#0D1117]/70 hover:text-[#6B8FA3] hover:bg-[#6B8FA3]/5 transition-colors border-b border-[#F0EDE8] last:border-0"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-primary text-sm py-2.5 px-5"
              >
                <span>Get a Quote</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-[#6B8FA3]/10 text-[#0D1117] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white border-t border-[#D0DCE3]"
            >
              <div className="px-6 py-4 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.href)}
                    className="w-full text-left px-3 py-3 text-sm font-medium text-[#0D1117]/70 hover:text-[#6B8FA3] rounded-lg hover:bg-[#6B8FA3]/5 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="pt-3">
                  <button
                    onClick={() => scrollToSection("#contact")}
                    className="w-full btn-primary justify-center"
                  >
                    <span>Get a Quote</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
