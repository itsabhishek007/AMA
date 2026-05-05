import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AMA Heat Exchangers | Industrial Heat Transfer Solutions",
  description:
    "Leading manufacturer of premium heat exchangers, oil coolers, compressor oil coolers, and custom industrial cooling systems since 2010. Serving steel mills, paper mills, energy plants & more.",
  keywords:
    "heat exchanger, oil cooler, compressor oil cooler, shell and tube heat exchanger, industrial cooling, air blast cooler, hydraulic oil cooler, Faridabad, India",
  openGraph: {
    title: "AMA Heat Exchangers | Industrial Heat Transfer Solutions",
    description:
      "Precision-engineered heat transfer solutions for industry. 15+ years of excellence in manufacturing.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F7F5F2] text-[#0D1117] antialiased flex flex-col">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
