"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Ballabhgarh, Piyala Rd, Industrial Area, Sikri, Haryana 121102",
    color: "#6B8FA3",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-9717701871",
    href: "tel:+919717701871",
    color: "#0F2240",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sales@amacoolers.com",
    href: "mailto:sales@amacoolers.com",
    color: "#6B8FA3",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
    color: "#0F2240",
  },
];

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send message");
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", company: "", product: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-[#F2F5F7] border border-[#D0DCE3] text-[#0D1117] text-sm placeholder-[#0D1117]/30 focus:outline-none focus:border-[#6B8FA3] focus:ring-2 focus:ring-[#6B8FA3]/15 transition-all";

  return (
    <section id="contact" className="py-28 bg-[#F2F5F7] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6B8FA3]/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#6B8FA3]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center mb-4">Contact Us</div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-4">
            Get Your{" "}
            <span className="gradient-text">Free Quote</span>{" "}
            Today
          </h2>
          <p className="text-[#0D1117]/55 text-lg max-w-xl mx-auto">
            Tell us about your cooling requirements and our engineering team
            will design the perfect solution for your industry.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Info cards */}
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="bg-white rounded-2xl p-5 border border-[#D0DCE3] flex items-start gap-4 shadow-sm"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${info.color}15` }}
                >
                  <info.icon size={18} style={{ color: info.color }} />
                </div>
                <div>
                  <div className="text-[#0D1117]/40 text-xs font-medium uppercase tracking-wider mb-0.5">
                    {info.label}
                  </div>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-[#0D1117] font-semibold text-sm hover:text-[#6B8FA3] transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <div className="text-[#0D1117] font-semibold text-sm">{info.value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Why choose us snippet */}
            <div className="bg-[#0D1117] rounded-2xl p-6 mt-4">
              <div className="text-[#6B8FA3] text-xs font-bold tracking-widest uppercase mb-3">
                Why Choose AMA?
              </div>
              {[
                "Premium raw materials only",
                "Strict quality control",
                "Custom engineering support",
                "On-time delivery guarantee",
                "After-sales technical support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 py-1.5">
                  <CheckCircle size={12} className="text-[#6B8FA3]" />
                  <span className="text-white/60 text-xs">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#D0DCE3] shadow-sm">
              <h3 className="font-black text-[#0D1117] text-xl mb-6">
                Request a Quote
              </h3>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h4 className="text-xl font-black text-[#0D1117] mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-[#0D1117]/60 text-sm mb-6">
                    Thank you for your inquiry. Our team will get back to you
                    within 24 hours with a detailed quote.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-primary"
                  >
                    <span>Send Another Inquiry</span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row 1 */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Product select */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                      Product Interest
                    </label>
                    <select
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select a product category</option>
                      <option value="shell-tube">Shell & Tube Heat Exchanger</option>
                      <option value="hydraulic-oil-cooler">Hydraulic Oil Cooler</option>
                      <option value="compressor-oil-cooler">Compressor Oil Cooler</option>
                      <option value="air-blast-cooler">Air Blast Oil Cooler</option>
                      <option value="dc-fan-cooler">DC Fan Oil Cooler (12V/24V)</option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-[#0D1117]/60 mb-1.5 uppercase tracking-wider">
                      Requirements / Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your cooling requirements, capacity needed, industry, operating conditions..."
                      required
                      rows={4}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Error */}
                  {status === "error" && (
                    <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 rounded-xl px-4 py-3">
                      <AlertCircle size={16} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <svg
                          className="animate-spin"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeOpacity="0.3"
                          />
                          <path
                            d="M12 2a10 10 0 0 1 10 10"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-[#0D1117]/35 text-xs text-center">
                    We respond within 24 hours on business days
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
