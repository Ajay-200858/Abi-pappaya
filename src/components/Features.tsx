"use client";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Zap, Truck } from "lucide-react";

const features = [
  {
    icon: Leaf,
    color: "text-brand-green",
    bg: "bg-brand-green/10 border-brand-green/20",
    title: "100% Farm Fresh",
    tamil: "தோட்டத்திலிருந்து நேரடியாக",
    desc: "Sourced daily from local farms. No storage. Pure freshness.",
  },
  {
    icon: ShieldCheck,
    color: "text-brand-blue",
    bg: "bg-brand-blue/10 border-brand-blue/20",
    title: "Hygienic Clean",
    tamil: "சுத்தமான பராமரிப்பு",
    desc: "Strict quality checks and sanitized handling for every fruit.",
  },
  {
    icon: Zap,
    color: "text-brand-orange",
    bg: "bg-brand-orange/10 border-brand-orange/20",
    title: "Instant Pick",
    tamil: "உடனடி விற்பனை",
    desc: "Ready to eat plates and boxes available throughout the day.",
  },
  {
    icon: Truck,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
    title: "Bulk Orders",
    tamil: "மொத்த விற்பனை",
    desc: "Serving Coimbatore's top hotels and juice bars with bulk supply.",
  },
];

export default function Features() {
  return (
    <div className="w-full h-full flex items-center justify-center px-6 bg-brand-dark/50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl md:text-7xl text-white mb-6"
          >
            Why <span className="gradient-text-premium">Choose Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-500 text-lg uppercase tracking-[0.4em] font-bold"
          >
            The ABI Standard of Quality
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group glass-card rounded-[2rem] p-8 flex flex-col items-center text-center gap-6"
              >
                <div className={`w-20 h-20 rounded-3xl ${f.bg} border flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                  <Icon size={32} className={f.color} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-white mb-1 tracking-tight">{f.title}</h3>
                  <p className="text-brand-green text-xs font-bold mb-4 tracking-widest">{f.tamil}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
