"use client";
import { useState, useEffect } from "react";
import { Leaf, Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#products" },
  { label: "Quality", href: "#whyus" },
  { label: "Find Us", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Since we are using a custom scroll container, we listen to that instead
    const container = document.querySelector('.reel-container');
    const onScroll = () => {
      if (container) setScrolled(container.scrollTop > 50);
    };
    container?.addEventListener("scroll", onScroll);
    return () => container?.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          scrolled
            ? "py-3 bg-brand-dark/40 backdrop-blur-2xl border-b border-white/5"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('#home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-green flex items-center justify-center shadow-xl shadow-brand-orange/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <Leaf size={20} className="text-white" />
            </div>
            <div className="text-left">
              <span className="block font-display font-black text-xl tracking-tight leading-none text-white">
                <span className="text-brand-orange">ABI</span> PAPPAYA
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-500">Premium Fruits</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {links.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 hover:text-white transition-colors relative group py-2"
                  >
                    {l.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
                  </button>
                </li>
              ))}
            </ul>
            
            <a
              href="tel:+919952833686"
              className="px-6 py-3 rounded-xl glass-premium border border-white/10 text-brand-orange font-black text-[11px] uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all shadow-lg shadow-black/20"
            >
               Order Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 rounded-xl glass-premium flex items-center justify-center text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-brand-dark flex flex-col items-center justify-center gap-8 p-6"
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-orange/10 blur-[100px]" />
            {links.map((l, i) => (
              <motion.button
                key={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => scrollTo(l.href)}
                className="text-4xl font-display font-black text-white hover:text-brand-orange transition-colors"
              >
                {l.label}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              href="tel:+919952833686"
              className="mt-6 flex items-center gap-3 px-10 py-5 rounded-2xl bg-brand-orange text-white font-black text-lg shadow-2xl shadow-brand-orange/40"
            >
              <Phone size={24} /> Call Shop
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
