"use client";
import { motion } from "framer-motion";
import { Phone, MessageCircle, ExternalLink, Mail } from "lucide-react";

const PHONE = "+919952833686";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello! I want to order Fresh Papaya / Fruit Box from ABI PAPPAYA."
);

export default function Contact() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 bg-brand-dark relative overflow-hidden">
      {/* Background visual - Large glowing circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-brand-orange font-bold uppercase tracking-[0.4em] text-xs mb-6">Contact Us</p>
          <h2 className="font-display font-black text-6xl md:text-8xl text-white mb-8">
            Ready to <span className="gradient-text-premium">Taste?</span>
          </h2>
          <p className="text-slate-400 text-xl font-medium max-w-2xl mx-auto mb-16 leading-relaxed">
            Coimbatore&apos;s freshest fruits are just a tap away. Call or WhatsApp for express delivery and wholesale enquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Call Card */}
          <motion.a
            href={`tel:${PHONE}`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="group glass-premium rounded-[2.5rem] p-10 flex flex-col items-center gap-6 border-brand-orange/10 hover:border-brand-orange/40 hover:-translate-y-2 transition-all duration-500"
          >
            <div className="w-20 h-20 rounded-3xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center group-hover:bg-brand-orange text-brand-orange group-hover:text-white transition-all duration-500">
              <Phone size={36} />
            </div>
            <div>
              <p className="text-white font-display font-black text-2xl mb-1">Call for Orders</p>
              <p className="text-brand-orange font-bold text-xl">{PHONE}</p>
            </div>
            <span className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 text-white/60 font-bold text-xs group-hover:bg-brand-orange group-hover:text-white transition-all">
               Tap to Call <ExternalLink size={12} />
            </span>
          </motion.a>

          {/* WhatsApp Card */}
          <motion.a
            href={`https://wa.me/${PHONE.replace("+", "")}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="group glass-premium rounded-[2.5rem] p-10 flex flex-col items-center gap-6 border-brand-green/10 hover:border-brand-green/40 hover:-translate-y-2 transition-all duration-500"
          >
            <div className="w-20 h-20 rounded-3xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center group-hover:bg-brand-green text-brand-green group-hover:text-white transition-all duration-500">
              <MessageCircle size={36} />
            </div>
            <div>
              <p className="text-white font-display font-black text-2xl mb-1">WhatsApp Chat</p>
              <p className="text-brand-green font-bold text-xl">{PHONE}</p>
            </div>
            <span className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 text-white/60 font-bold text-xs group-hover:bg-brand-green group-hover:text-white transition-all">
              Send Message <MessageCircle size={12} />
            </span>
          </motion.a>
        </div>

        {/* Business Email & Mention */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ delay: 0.6 }}
           className="flex flex-col items-center gap-4 py-8 border-t border-white/5"
        >
          <div className="flex items-center gap-3 text-slate-500">
             <Mail size={16} />
             <span className="font-medium text-sm">ajayselva582008@gmail.com</span>
          </div>
          <p className="text-slate-600 font-bold text-xs tracking-widest uppercase">
            Peelamedu, Coimbatore · Open Daily desde 6:00 AM
          </p>
        </motion.div>
      </div>
    </div>
  );
}
