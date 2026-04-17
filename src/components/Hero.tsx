"use client";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Phone, MapPin, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for mouse movement
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // Transforms for different layers
  const papaya1X = useTransform(smoothX, [-500, 500], [-30, 30]);
  const papaya1Y = useTransform(smoothY, [-500, 500], [-30, 30]);
  
  const papaya2X = useTransform(smoothX, [-500, 500], [50, -50]);
  const papaya2Y = useTransform(smoothY, [-500, 500], [50, -50]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
      {/* ── Video Background ── */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-tranquil-blue-water-surface-4467-large.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Deep Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/20 to-brand-dark" />
      </div>

      {/* ── Parallax Elements (Floating Papayas) ── */}
      <motion.div
        style={{ x: papaya1X, y: papaya1Y }}
        className="absolute top-[20%] right-[15%] w-64 h-64 pointer-events-none z-20 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/papaya_floating.png"
            alt="Floating Papaya"
            width={256}
            height={256}
            className="drop-shadow-[0_20px_50px_rgba(249,115,22,0.4)] opacity-90 blur-[1px]"
          />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: papaya2X, y: papaya2Y }}
        className="absolute bottom-[15%] left-[10%] w-48 h-48 pointer-events-none z-20 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Image
            src="/papaya_floating.png"
            alt="Floating Papaya 2"
            width={192}
            height={192}
            className="drop-shadow-[0_20px_50px_rgba(34,197,94,0.3)] opacity-80 blur-[2px] scale-x-[-1]"
          />
        </motion.div>
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 text-center">
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-premium text-brand-orange text-xs font-bold tracking-[0.2em] uppercase mb-8 border-brand-orange/20"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
          The Ultimate Fruit Experience
        </motion.div>

        {/* Heading */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-brand-green font-bold text-xl md:text-2xl mb-4 tracking-widest drop-shadow-md"
          >
            அபி பப்பாளி கடை
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-6"
          >
            <span className="text-white block sm:inline">ABI</span>{" "}
            <span className="gradient-text-premium block sm:inline">PAPPAYA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-slate-300 font-medium text-lg md:text-2xl tracking-wide"
          >
            Coimbatore&apos;s Freshest Papaya Spot
          </motion.p>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
        >
          <a
            href="tel:+919952833686"
            className="group relative flex items-center gap-3 px-10 py-5 rounded-2xl bg-brand-orange text-white font-bold text-lg glow-button"
          >
            <Phone size={22} className="group-hover:rotate-12 transition-transform" />
            Call for Orders
          </a>
          <a
            href="#products"
            className="flex items-center gap-3 px-10 py-5 rounded-2xl glass-premium border border-white/10 text-white font-bold text-lg hover:bg-white/5 hover:border-white/30 transition-all duration-300"
          >
             View Products
          </a>
        </motion.div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2 cursor-pointer z-40"
        onClick={() => document.querySelector('.reel-container')?.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.25em]">Explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </div>
  );
}
