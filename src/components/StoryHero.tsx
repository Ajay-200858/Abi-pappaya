"use client";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Phone, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export default function StoryHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [launched, setLaunched] = useState(false);

  // Track scroll progress of this container relative to window viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Trigger launch animation after a short delay
  useEffect(() => {
    const t = setTimeout(() => setLaunched(true), 100);
    return () => clearTimeout(t);
  }, []);

  // --- STAGE 1 (Farm: 0 - 0.25) ---
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
  const stage1Scale = useTransform(scrollYProgress, [0, 0.25], [1, 1.15]);
  const stage1Blur = useTransform(scrollYProgress, [0.2, 0.25], [0, 8]);

  // --- STAGE 2 (Mid-air: 0.25 - 0.5) ---
  const stage2Opacity = useTransform(scrollYProgress, [0.22, 0.28, 0.45, 0.52], [0, 1, 1, 0]);
  const stage2Scale = useTransform(scrollYProgress, [0.25, 0.5], [0.8, 1.2]);
  const stage2Y = useTransform(scrollYProgress, [0.25, 0.5], [50, -100]);
  const stage2MotionBlur = useTransform(scrollYProgress, [0.4, 0.5], [0, 15]);

  // --- STAGE 3 (Splash: 0.5 - 0.75) ---
  const stage3Opacity = useTransform(scrollYProgress, [0.48, 0.55, 0.75, 0.8], [0, 1, 1, 0]);
  const stage3Scale = useTransform(scrollYProgress, [0.5, 0.75], [1.2, 1]);
  const stage3InnerScale = useTransform(scrollYProgress, [0.5, 0.75], [0.9, 1.1]);

  // --- STAGE 4 (Final Hero: 0.75 - 1.0) ---
  const stage4Opacity = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);
  const stage4Scale = useTransform(scrollYProgress, [0.75, 1], [0.95, 1]);
  
  // Custom Parallax for floating papayas in Final Stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const papayaX = useTransform(smoothX, [-500, 500], [-30, 30]);
  const papayaY = useTransform(smoothY, [-500, 500], [-30, 30]);

  // Hoisted: scroll progress bar height (must not be called inside JSX)
  const scrollBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // Hoisted: scroll prompt opacity
  const scrollPromptOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      if (isMuted) audioRef.current.play().catch(() => {});
      setIsMuted(!isMuted);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="story-hero-wrapper"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={launched ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
    <div ref={containerRef} className="relative h-[400vh] w-full bg-[#040712]">
      {/* ── AUDIO ENGINE ── */}
      <audio ref={audioRef} loop muted>
         <source src="https://www.soundjay.com/nature/water-ripple-1.mp3" type="audio/mpeg" />
      </audio>

      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ── STAGE 1: Farm Reveal ── */}
        <motion.div
           style={{ opacity: stage1Opacity, scale: stage1Scale, filter: `blur(${stage1Blur}px)` }}
           className="absolute inset-0 z-10"
        >
          <Image src="/story_farm.png" alt="Farm Fresh Papaya" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
             <motion.p className="text-brand-orange font-bold tracking-[0.4em] uppercase text-xs mb-4">The Journey Begins</motion.p>
             <h2 className="font-display font-black text-5xl md:text-7xl text-white">Hand Picked</h2>
          </div>
        </motion.div>

        {/* ── STAGE 2: Mid-Air Descent ── */}
        <motion.div
           style={{ opacity: stage2Opacity, scale: stage2Scale, y: stage2Y, filter: `blur(${stage2MotionBlur}px)` }}
           className="absolute inset-0 z-20 flex items-center justify-center"
        >
          <Image src="/story_midair.png" alt="Papaya Descent" width={600} height={600} className="object-contain" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center transform translate-y-[200px]">
             <h2 className="font-display font-black text-4xl md:text-6xl text-brand-green/80">Pure Perfection</h2>
          </div>
        </motion.div>

        {/* ── STAGE 3: The Splash ── */}
        <motion.div
           style={{ opacity: stage3Opacity, scale: stage3Scale }}
           className="absolute inset-0 z-30"
        >
          <motion.div style={{ scale: stage3InnerScale }} className="relative h-full w-full">
            <Image src="/story_splash.png" alt="The Splash" fill className="object-cover" />
            <div className="absolute inset-0 bg-brand-dark/30" />
            
            {/* Liquid Ripple Overlay */}
            <div className="absolute inset-0 ripple-container opacity-40 pointer-events-none" />
          </motion.div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
             <h2 className="font-display font-black text-5xl md:text-8xl text-white drop-shadow-2xl">Refreshed</h2>
          </div>
        </motion.div>

        {/* ── STAGE 4: Final Revelation ── */}
        <motion.div
           style={{ opacity: stage4Opacity, scale: stage4Scale }}
           className="absolute inset-0 z-40 bg-brand-dark"
        >
           {/* Background Video (Re-using from Hero) */}
           <div className="absolute inset-0 opacity-40">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                <source src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-tranquil-blue-water-surface-4467-large.mp4" type="video/mp4" />
              </video>
           </div>

           {/* Parallax Content */}
           <motion.div style={{ x: papayaX, y: papayaY }} className="absolute bottom-[10%] right-[10%] w-72 h-72 hidden lg:block">
              <Image src="/papaya_floating.png" alt="Floating" width={280} height={280} className="animate-float" />
           </motion.div>

           <div className="relative z-50 flex flex-col items-center justify-center text-center p-6 h-full">
              <motion.div className="px-6 py-2 rounded-full glass-premium text-brand-orange text-xs font-black tracking-[0.3em] uppercase mb-8 border-brand-orange/20">
                Coimbatore&apos;s Freshest Papaya Spot
              </motion.div>
              <h1 className="font-display font-black text-6xl md:text-9xl text-white mb-6 leading-none">
                ABI <span className="gradient-text-premium">PAPPAYA</span>
              </h1>
              <div className="flex flex-col sm:flex-row gap-6 mt-8">
                <a href="tel:+919952833686" className="px-10 py-5 rounded-2xl bg-brand-orange text-white font-black text-lg glow-button flex items-center gap-3">
                  <Phone size={20} /> Call Now
                </a>
                <button 
                  onClick={() => document.querySelector('.reel-container')?.scrollTo({ top: window.innerHeight * 4 + 1, behavior: 'smooth' })}
                  className="px-10 py-5 rounded-2xl glass-premium border border-white/20 text-white font-black text-lg"
                >
                  Explore Menu
                </button>
              </div>
           </div>
        </motion.div>

        {/* ── GLOBAL HUD ── */}
        
        {/* Audio Toggle */}
        <button
          onClick={toggleMute}
          className="fixed bottom-10 right-10 z-[100] w-12 h-12 rounded-full glass-premium border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all"
          title={isMuted ? "Unmute Ambient Sound" : "Mute Sound"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="animate-pulse" />}
        </button>

        {/* Scroll Progress Bar */}
        <div className="fixed top-1/2 right-10 -translate-y-1/2 z-[100] h-40 w-1 bg-white/5 rounded-full overflow-hidden">
           <motion.div 
             style={{ height: scrollBarHeight }}
             className="w-full bg-brand-orange shadow-[0_0_10px_#F97316]"
           />
        </div>

        {/* Scroll Prompt */}
        <motion.div 
          style={{ opacity: scrollPromptOpacity }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] text-slate-500 flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Scroll to start</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>

      </div>
    </div>
    </motion.div>
    </AnimatePresence>
  );
}
