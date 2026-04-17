"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center px-6 text-center dots-bg relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-orange/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="w-24 h-24 rounded-3xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-brand-orange/5">
          <Leaf size={48} className="text-brand-orange" />
        </div>

        <h1 className="font-display font-extrabold text-7xl md:text-9xl text-white mb-4">
          4<span className="text-brand-orange">0</span>4
        </h1>
        
        <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-200 mb-6 uppercase tracking-wider">
          Oops! Page Ripe Off?
        </h2>
        
        <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
          The page you are looking for has either been moved or never existed. 
          Let&apos;s get you back to the freshest fruits in town.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-orange hover:bg-orange-500 text-white font-bold text-base shadow-xl shadow-brand-orange/30 hover:shadow-brand-orange/50 transition-all duration-200 hover:scale-105"
        >
          <Home size={20} />
          Back to Home
        </Link>
      </motion.div>

      {/* Footer link */}
      <div className="absolute bottom-8 left-0 right-0 text-slate-600 text-xs">
        ABI PAPPAYA · Coimbatore
      </div>
    </div>
  );
}
