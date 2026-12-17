import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import TavasLoader from "@/components/TavasLoader";
import NeuralWebBackground from "@/components/NeuralWebBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TAVAS Labs — Intelligence by Design",
  description:
    "Civilizational Intelligence: AI and digital companions for governments, industries, and academia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistSans.variable} dark`}>
      <body className="min-h-screen bg-[#030914] text-[#F5F7FA] antialiased selection:bg-[#FF781F]/30 selection:text-white">
        <TavasLoader />
        <NeuralWebBackground />
        <SmoothScroll>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
