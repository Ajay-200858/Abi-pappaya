"use client";
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock } from "lucide-react";

export default function Location() {
  return (
    <div className="w-full h-full flex items-center justify-center px-6 relative bg-brand-dark">
      {/* Dynamic background element */}
      <div className="absolute inset-0 dots-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-10 items-stretch h-[80%] lg:h-[70vh]">
        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 glass-premium rounded-[3rem] overflow-hidden border-white/5 relative group"
        >
          <iframe
            title="ABI PAPPAYA Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.8979!2d77.006103!3d11.017024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAxLjMiTiA3N8KwMDAnMjIuMCJF!5e0!3m2!1sen!2sin!4v1713344000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
            allowFullScreen
            loading="lazy"
          />
          <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between pointer-events-none">
            <div className="px-6 py-4 glass-premium rounded-2xl border-white/20 text-white font-bold backdrop-blur-xl">
               Live Location
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=11.017024,77.006103"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto flex items-center gap-2 px-6 py-4 rounded-2xl bg-brand-orange text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-brand-orange/40 hover:scale-105 transition-all"
            >
              <Navigation size={18} />
              Open Map
            </a>
          </div>
        </motion.div>

        {/* Info Section */}
        <div className="lg:w-[400px] flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex-1 glass-premium rounded-[3rem] p-10 border-white/5 flex flex-col justify-center gap-10"
          >
            <div>
              <p className="text-brand-orange font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Visit Us</p>
              <h2 className="font-display font-extrabold text-4xl text-white mb-6">Peelamedu <br/><span className="gradient-text-premium">Coimbatore</span></h2>
              
              <div className="flex items-start gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                  <MapPin size={20} className="text-brand-green" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Near PSG Tech, Peelamedu,<br />
                  Coimbatore - 641004,<br />
                  Tamil Nadu, India
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center border border-brand-orange/20">
                  <Clock size={20} className="text-brand-orange" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Opening Hours</p>
                  <p className="text-slate-500 text-xs">Mon – Sat: 6:00 AM – 8:00 PM</p>
                  <p className="text-slate-500 text-xs">Sunday: 6:00 AM – 2:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
