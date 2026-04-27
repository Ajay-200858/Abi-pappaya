"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────────
   Spring config — buttery smooth, zero jitter
───────────────────────────────────────────────────────────── */
const SPRING_CFG = { stiffness: 65, damping: 26, restDelta: 0.001 };

function useParallax(progress: MotionValue<number>, distance: number): MotionValue<number> {
  const raw = useTransform(progress, [0, 1], [0, distance]);
  return useSpring(raw, SPRING_CFG);
}

/* ─────────────────────────────────────────────────────────────
   Inline SVG papaya tree — no image dependency
───────────────────────────────────────────────────────────── */
function PapayaTree({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 240 520"
      fill="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <rect x="100" y="310" width="38" height="210" rx="10" fill="#14532d" />
      <ellipse cx="119" cy="275" rx="105" ry="95"  fill="#166534" />
      <ellipse cx="119" cy="210" rx="88"  ry="80"  fill="#15803d" />
      <ellipse cx="119" cy="148" rx="70"  ry="68"  fill="#16a34a" />
      <ellipse cx="119" cy="90"  rx="54"  ry="58"  fill="#22c55e" />
      <ellipse cx="119" cy="38"  rx="38"  ry="42"  fill="#4ade80" />
      {/* fruit */}
      <ellipse cx="158" cy="215" rx="15" ry="20" fill="#F97316" opacity="0.92" />
      <ellipse cx="84"  cy="228" rx="13" ry="18" fill="#fb923c" opacity="0.85" />
      <ellipse cx="122" cy="248" rx="11" ry="16" fill="#22C55E" opacity="0.90" />
      <ellipse cx="150" cy="260" rx="10" ry="14" fill="#F97316" opacity="0.70" />
      <ellipse cx="88"  cy="262" rx="9"  ry="13" fill="#fbbf24" opacity="0.75" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Pre-computed static data (avoids re-creating on each render)
───────────────────────────────────────────────────────────── */
const SPARKLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  size: 2 + (i % 3),
  top:  10 + (i * 43) % 74,
  left:  5 + (i * 67) % 90,
  dur:   3 + (i % 4),
  delay: (i * 0.38) % 5,
}));

const BOKEH = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  w:   14 + (i * 7) % 38,
  h:   14 + (i * 7) % 38,
  top:  (i * 37) % 92,
  left: (i * 53) % 95,
  color:
    i % 3 === 0 ? "rgba(34,197,94,0.18)"
    : i % 3 === 1 ? "rgba(249,115,22,0.13)"
    : "rgba(250,204,21,0.11)",
  rot: i * 23,
}));

const BADGES = [
  { icon: "🍈", label: "100% Fresh" },
  { icon: "🌾", label: "Farm Direct" },
  { icon: "💧", label: "Juicy & Sweet" },
] as const;

/* ─────────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────────── */
export default function ParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* Layer speeds — negative = rises as page scrolls down */
  const skyY     = useParallax(scrollYProgress, -80);
  const bokehY   = useParallax(scrollYProgress, -155);
  const mistY    = useParallax(scrollYProgress, -115);
  const treesY   = useParallax(scrollYProgress, -235);
  const papaya1Y = useParallax(scrollYProgress, -295);  // hero
  const papaya2Y = useParallax(scrollYProgress, -375);  // top-right
  const papaya3Y = useParallax(scrollYProgress, -145);  // top-left
  const leafLY   = useParallax(scrollYProgress, -435);
  const leafRY   = useParallax(scrollYProgress, -395);
  const textY    = useParallax(scrollYProgress, -88);

  /* Extra transforms */
  const p1Rot    = useTransform(scrollYProgress, [0, 1], [0,  14]);
  const p2Rot    = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const heroScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.82, 1.06, 1.02]);

  const sectionOpacity = useTransform(scrollYProgress,
    [0, 0.10, 0.82, 1], [0, 1, 1, 0]);
  const textOpacity    = useTransform(scrollYProgress,
    [0.08, 0.28, 0.74, 0.90], [0, 1, 1, 0]);
  const badge0Op = useTransform(scrollYProgress, [0.12, 0.30], [0, 1]);
  const badge1Op = useTransform(scrollYProgress, [0.22, 0.40], [0, 1]);
  const badge2Op = useTransform(scrollYProgress, [0.32, 0.50], [0, 1]);
  const badgeOps = [badge0Op, badge1Op, badge2Op];
  const leafOp   = useTransform(scrollYProgress, [0.72, 0.95], [1, 0]);

  /* Badge pill shared style */
  const pillStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.14)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
  };

  return (
    /* Tall div drives the scroll distance */
    <div ref={sectionRef} className="relative h-[260vh] w-full">

      {/* Sticky viewport — all layers live here */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div style={{ opacity: sectionOpacity }} className="absolute inset-0">

          {/* ══ LAYER 0 — Atmosphere / gradient sky ══ */}
          <motion.div style={{ y: skyY }} className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#071a07] via-[#0d3318] to-[#050d05]" />
            {/* Warm halo at top */}
            <div
              aria-hidden="true"
              className="absolute top-[-14%] left-1/2 -translate-x-1/2 w-[80vw] h-[55vh] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(249,115,22,0.14) 0%, rgba(34,197,94,0.05) 55%, transparent 80%)",
                filter: "blur(60px)",
              }}
            />
          </motion.div>

          {/* ══ LAYER 1 — Out-of-focus bokeh leaves ══ */}
          <motion.div style={{ y: bokehY }} className="absolute inset-0 z-[1] pointer-events-none">
            {BOKEH.map(({ id, w, h, top, left, color, rot }) => (
              <div
                key={id}
                aria-hidden="true"
                className="absolute rounded-full"
                style={{
                  width: w, height: h,
                  top: `${top}%`, left: `${left}%`,
                  background: color,
                  filter: "blur(9px)",
                  transform: `rotate(${rot}deg)`,
                }}
              />
            ))}
          </motion.div>

          {/* ══ LAYER 2 — Ground mist ══ */}
          <motion.div
            style={{ y: mistY }}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[-6%] z-[2] h-[48%] pointer-events-none"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,13,5,0.97) 0%, rgba(5,13,5,0.45) 55%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* ══ LAYER 3 — Mid-ground papaya trees ══ */}
          <motion.div
            style={{ y: treesY }}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[-4%] z-[3] pointer-events-none flex items-end justify-between"
          >
            <PapayaTree className="w-[190px] md:w-[280px] opacity-55" />
            <PapayaTree className="w-[160px] md:w-[250px] opacity-50" flip />
          </motion.div>

          {/* ══ LAYER 4 — Secondary floating papayas ══ */}
          {/* Top-left */}
          <motion.div
            style={{ y: papaya3Y, rotate: p2Rot }}
            aria-hidden="true"
            className="absolute top-[5%] left-[6%] z-[4] w-[90px] md:w-[130px] pointer-events-none"
          >
            <Image
              src="/papaya_floating.png"
              alt=""
              width={130} height={130}
              className="w-full h-auto object-contain animate-sway-slow"
              style={{ filter: "drop-shadow(0 10px 22px rgba(249,115,22,0.38))" }}
            />
          </motion.div>

          {/* Top-right */}
          <motion.div
            style={{ y: papaya2Y, rotate: p1Rot }}
            aria-hidden="true"
            className="absolute top-[2%] right-[5%] z-[4] w-[110px] md:w-[165px] pointer-events-none"
          >
            <Image
              src="/papaya_floating.png"
              alt=""
              width={165} height={165}
              className="w-full h-auto object-contain animate-sway-reverse"
              style={{
                filter:
                  "drop-shadow(0 14px 30px rgba(249,115,22,0.33)) hue-rotate(10deg)",
              }}
            />
          </motion.div>

          {/* ══ LAYER 5 — HERO PAPAYA ══ */}
          <motion.div
            style={{ y: papaya1Y, scale: heroScale }}
            aria-hidden="true"
            className="absolute inset-x-0 top-[5%] z-[5] flex justify-center pointer-events-none"
          >
            {/* Glow halo */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44vw] h-[44vw] max-w-[520px] max-h-[520px] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(249,115,22,0.38) 0%, rgba(34,197,94,0.10) 55%, transparent 75%)",
                filter: "blur(48px)",
              }}
            />
            {/* Pulse rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[580px] max-h-[580px] rounded-full border border-orange-400/20 animate-ring-pulse pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[660px] max-h-[660px] rounded-full border border-green-400/10 animate-ring-pulse-slow pointer-events-none" />

            <Image
              src="/papaya_floating.png"
              alt="Fresh Papaya"
              width={500} height={500}
              className="relative z-10 w-[54vw] max-w-[440px] h-auto object-contain animate-float-hero"
              style={{ filter: "drop-shadow(0 36px 72px rgba(249,115,22,0.55))" }}
              priority
            />
          </motion.div>

          {/* ══ LAYER 6 — Foreground leaves ══ */}
          {/* Left */}
          <motion.div
            style={{ y: leafLY, opacity: leafOp }}
            aria-hidden="true"
            className="absolute bottom-[-10%] left-[-5%] z-[10] w-[220px] md:w-[360px] pointer-events-none"
          >
            <svg viewBox="0 0 300 420" fill="none" className="w-full">
              <path d="M10 420 Q75 200 210 60 Q165 270 10 420Z"  fill="#15803d" />
              <path d="M10 420 Q75 200 210 60" stroke="#16a34a" strokeWidth="2.5" />
              <path d="M0 360 Q55 140 175 20 Q130 240 0 360Z"   fill="#22c55e" opacity="0.72" />
              <path d="M70 420 Q95 300 165 235 Q140 345 70 420Z" fill="#4ade80" opacity="0.60" />
              <ellipse cx="192" cy="78"  rx="5" ry="7" fill="#bae6fd" opacity="0.75" />
              <ellipse cx="160" cy="118" rx="4" ry="6" fill="#bae6fd" opacity="0.55" />
            </svg>
          </motion.div>

          {/* Right (mirror-flipped with CSS) */}
          <motion.div
            style={{ y: leafRY, opacity: leafOp }}
            aria-hidden="true"
            className="absolute bottom-[-10%] right-[-5%] z-[10] w-[180px] md:w-[310px] pointer-events-none"
          >
            <svg viewBox="0 0 300 420" fill="none" className="w-full" style={{ transform: "scaleX(-1)" }}>
              <path d="M10 420 Q75 200 210 60 Q165 270 10 420Z"  fill="#166534" />
              <path d="M0 360 Q55 140 175 20 Q130 240 0 360Z"   fill="#22c55e" opacity="0.68" />
              <path d="M70 420 Q95 300 165 235 Q140 345 70 420Z" fill="#4ade80" opacity="0.55" />
              <ellipse cx="192" cy="78" rx="5" ry="7" fill="#bae6fd" opacity="0.70" />
            </svg>
          </motion.div>

          {/* ══ LAYER 7 — Dew / sparkle particles ══ */}
          <div className="absolute inset-0 z-[8] pointer-events-none overflow-hidden" aria-hidden="true">
            {SPARKLES.map(({ id, size, top, left, dur, delay }) => (
              <motion.div
                key={id}
                className="absolute rounded-full bg-white"
                style={{
                  width: size, height: size,
                  top: `${top}%`, left: `${left}%`,
                  boxShadow: "0 0 5px 2px rgba(255,255,255,0.45)",
                }}
                animate={{ opacity: [0, 0.85, 0], y: [0, -18, -36], scale: [0.4, 1, 0.2] }}
                transition={{ duration: dur, delay, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
          </div>

          {/* ══ LAYER 8 — Text & copy ══ */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="absolute bottom-[11%] inset-x-0 z-[12] flex flex-col items-center text-center px-6 gap-4 pointer-events-none"
          >
            {/* Location tag */}
            <motion.div
              style={{ opacity: badge0Op }}
              className="px-5 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-sm text-green-400 text-[10px] font-black uppercase tracking-[0.35em]"
            >
              🌿 Farm to Table · Coimbatore
            </motion.div>

            {/* Heading */}
            <h2 className="font-display font-black text-[2.6rem] sm:text-5xl md:text-[4.5rem] text-white leading-tight drop-shadow-2xl m-0">
              Nature&apos;s{" "}
              <span
                style={{
                  background: "linear-gradient(125deg, #F97316 10%, #FBBF24 52%, #22C55E 92%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sweetest
              </span>
              <br />Gift
            </h2>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-1">
              {BADGES.map(({ icon, label }, idx) => (
                <motion.span
                  key={label}
                  style={{ opacity: badgeOps[idx], ...pillStyle }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white text-sm font-bold"
                >
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ── Bottom vignette ── */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[28%] z-[11] pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(4,7,18,0.93) 0%, rgba(4,7,18,0.35) 65%, transparent 100%)",
            }}
          />
          {/* ── Top vignette ── */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[16%] z-[6] pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(4,7,18,0.78) 0%, transparent 100%)",
            }}
          />

        </motion.div>
      </div>
    </div>
  );
}
