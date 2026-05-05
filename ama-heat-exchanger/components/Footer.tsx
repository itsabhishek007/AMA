"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, Globe, ExternalLink, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const productLinks = [
  "Shell & Tube Heat Exchanger",
  "Hydraulic Oil Cooler",
  "Compressor Oil Cooler",
  "Air Blast Cooler",
  "DC Fan Oil Cooler",
  "Custom Solutions",
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/contact" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#0D1117] text-white relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#6B8FA3]/50 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#6B8FA3]/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-5">
            {/* Logo */}
            <button onClick={scrollToTop} className="group">
              <div className="flex items-center gap-3">
                <div className="inline-flex">
                  <Image
                    src="/logo.png"
                    alt="AMA Heat Exchangers Logo"
                    width={120}
                    height={48}
                    className="object-contain brightness-0 invert"
                  />
                </div>
                <span className="font-bold text-xl text-white tracking-tight whitespace-nowrap">Heat Exchangers</span>
              </div>
            </button>

            <p className="text-white/45 text-sm leading-relaxed">
              Precision-engineered heat transfer solutions for industrial
              excellence. Manufacturing premium cooling systems since 2010 from
              Ballabhgarh, Piyala Rd, Industrial Area, Sikri, Haryana 121102.
            </p>

            <div className="space-y-2">
              <a href="tel:+919717701871" className="flex items-center gap-2 text-white/50 hover:text-[#6B8FA3] text-sm transition-colors group">
                <Phone className="w-4 h-4 text-[#6B8FA3]" />
                <span>+91-9717701871</span>
              </a>
              <a href="mailto:sales@amacoolers.com" className="flex items-center gap-2 text-white/50 hover:text-[#6B8FA3] text-sm transition-colors group">
                <Mail className="w-4 h-4 text-[#6B8FA3]" />
                <span>sales@amacoolers.com</span>
              </a>
              <div className="flex items-start gap-2 text-white/50 text-sm">
                <MapPin size={13} className="mt-0.5 flex-shrink-0" />
                <span>Ballabhgarh, Piyala Rd, Industrial Area, Sikri, Haryana 121102</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-2">
              {[
                { icon: Globe, label: "Website" },
                { icon: Share2, label: "Share" },
                { icon: ExternalLink, label: "IndiaMART" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#6B8FA3]/20 hover:border-[#6B8FA3]/40 transition-all"
                  aria-label={label}
                >
                  <Icon size={13} className="text-white/50" />
                </button>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Products</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="/products"
                    className="block text-white/45 hover:text-[#6B8FA3] text-sm transition-colors text-left"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block text-white/45 hover:text-[#6B8FA3] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h4 className="text-white font-bold text-sm mb-3 tracking-wide">Industries</h4>
              <ul className="space-y-1.5">
                {["Steel Mills", "Paper Mills", "Energy Plants", "Compressors", "CNC Machines"].map((ind) => (
                  <li key={ind}>
                    <Link
                      href="/industries"
                      className="block text-white/45 hover:text-[#6B8FA3] text-sm transition-colors"
                    >
                      {ind}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA / Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">Get a Quote</h4>
            <p className="text-white/45 text-sm mb-4 leading-relaxed">
              Ready to optimize your cooling systems? Our engineers are standing by.
            </p>
            <Link
              href="/contact"
              className="btn-primary w-full justify-center mb-6 inline-flex"
            >
              <span>Request Quote</span>
              <ArrowUpRight size={14} />
            </Link>

            {/* Business details */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 space-y-2">
              <div className="text-[#6B8FA3] text-[10px] font-bold tracking-widest uppercase mb-2">
                Business Details
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Est.</span>
                <span className="text-white/70 font-medium">2010</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Turnover</span>
                <span className="text-white/70 font-medium">₹1.5 – 5 Crores</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Employees</span>
                <span className="text-white/70 font-medium">11–25</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Rating</span>
                <span className="text-white/70 font-medium">4.8 ★ IndiaMART</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} AMA Heat Exchangers. All rights reserved.
            Ballabhgarh, Piyala Rd, Industrial Area, Sikri, Haryana 121102.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/30">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
            <button className="hover:text-white/60 transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
