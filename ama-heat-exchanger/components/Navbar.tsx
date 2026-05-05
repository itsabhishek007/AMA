"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    submenu: [
      { label: "Oil Coolers", href: "/products#oil-coolers" },
      { label: "Compressor Oil Coolers", href: "/products#compressors" },
      { label: "Shell & Tube", href: "/products#shell-tube" },
      { label: "Air Blast Coolers", href: "/products#air-blast" },
      { label: "Custom Solutions", href: "/products#custom" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setActiveSubmenu(null);
  };

  return (
    <>


      {/* Main navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)] border-b border-[#D0DCE3]"
          : "bg-[#F2F5F7]/80 backdrop-blur-sm"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              onClick={handleLinkClick}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt=" Heat Exchangers Logo"
                  width={100}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
              <span className="font-bold text-lg text-[#0D1117] tracking-tight whitespace-nowrap">Heat Exchangers</span>
            </Link>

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
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      if (link.submenu) e.preventDefault();
                      else handleLinkClick();
                    }}
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-[#6B8FA3]/5 ${
                      pathname === link.href ? "text-[#6B8FA3] bg-[#6B8FA3]/5" : "text-[#0D1117]/70 hover:text-[#6B8FA3]"
                    }`}
                  >
                    {link.label}
                    {link.submenu && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${activeSubmenu === link.label ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </Link>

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
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={handleLinkClick}
                            className="block w-full text-left px-4 py-3 text-sm text-[#0D1117]/70 hover:text-[#6B8FA3] hover:bg-[#6B8FA3]/5 transition-colors border-b border-[#F0EDE8] last:border-0"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2"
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
              </Link>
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
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`block w-full text-left px-3 py-3 text-sm font-medium rounded-lg transition-colors ${
                      pathname === link.href ? "text-[#6B8FA3] bg-[#6B8FA3]/5" : "text-[#0D1117]/70 hover:text-[#6B8FA3] hover:bg-[#6B8FA3]/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-3">
                  <Link
                    href="/contact"
                    onClick={handleLinkClick}
                    className="w-full btn-primary justify-center flex items-center"
                  >
                    <span>Get a Quote</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
