"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const allImages = [
  "/products/shellandtube-new.jpg",
  "/products/0f4126e1-d2fc-4491-9abe-e55dbe8ea0ed.jpg",
  "/products/1c5db72c-efcf-4181-9c17-4c456e5d9607.jpg",
  "/products/232e9c86-8427-4a21-af88-9ea4f034be33.jpg",
  "/products/252ffa69-308e-48ef-a816-f64abf30c0c7.jpg",
  "/products/product-1.jpg",
  "/products/product-2.jpg",
  "/products/product-3.jpg",
  "/products/product-4.jpg",
  "/products/product-5.jpg",
  "/products/product-7.jpg",
  "/products/product-8.jpg",
  "/products/product-9.jpg",
  "/products/product-10.jpg",
  "/products/product-11.jpg",
  "/products/product-12.jpg",
  "/products/product-13.jpg",
  "/products/product-14.jpg",
  "/products/product-15.jpg",
  "/products/product-16.jpg",
  "/products/product-17.jpg",
  "/products/product-18.jpg",
  "/products/product-19.jpg",
  "/products/product-20.jpg",
  "/products/product-21.jpg",
  "/products/product-22.jpg",
  "/products/product-23.jpg",
  "/products/product-24.jpg",
  "/products/product-25.jpg",
  "/products/product-26.jpg",
  "/products/product-27.jpg",
  "/products/product-28.jpg",
  "/products/product-29.jpg",
  "/products/product-30.jpg",
  "/products/product-31.jpg",
  "/products/product-32.jpg",
  "/products/product-33.jpg",
  "/products/product-34.jpg",
  "/products/product-35.jpg",
  "/products/product-36.jpg",
  "/products/product-37.jpg",
  "/products/product-38.jpg",
  "/products/product-39.jpg",
  "/products/product-40.jpg",
  "/products/product-41.jpg",
  "/products/product-42.jpg",
  "/products/product-43.jpg",
  "/products/product-44.jpg",
  "/products/product-45.jpg",
  "/products/product-46.jpg",
];


export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [page, setPage] = useState(0);

  const imagesPerPage = 6;
  const totalPages = Math.ceil(allImages.length / imagesPerPage);

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 5000); // Change slides every 5 seconds
    return () => clearInterval(timer);
  }, [totalPages]);

  const currentImages = allImages.slice(page * imagesPerPage, (page + 1) * imagesPerPage);

  return (
    <section id="gallery" className="py-28 bg-[#F2F5F7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center mb-4">Product Gallery</div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0D1117] tracking-tight mb-5">
            Explore Our <span className="gradient-text">Manufacturing Excellence</span>
          </h2>
          <p className="text-[#0D1117]/55 text-lg max-w-2xl mx-auto leading-relaxed">
            Take a closer look at our high-quality industrial heat exchangers and oil coolers, 
            engineered with precision for optimal performance.
          </p>
        </motion.div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentImages.map((src, idx) => (
                <div
                  key={`${page}-${idx}`}
                  className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500 bg-white"
                >
                  <Image
                    src={src}
                    alt={`Product Gallery ${page * imagesPerPage + idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12 z-10 relative">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setPage(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                page === idx ? "bg-[#6B8FA3] w-8" : "bg-[#6B8FA3]/30 hover:bg-[#6B8FA3]/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
