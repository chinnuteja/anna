"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import ChatBubble, {
  TypingIndicator,
  VoiceNoteBubble,
  ApprovalCard,
} from "./ChatBubble";

const GoldenThread = dynamic(() => import("./GoldenThread"), {
  ssr: false,
});

type AnimStep =
  | "idle"
  | "maa-voice"
  | "pulse-lr"
  | "anna-to-beta"
  | "beta-typing"
  | "beta-approve"
  | "pulse-rl"
  | "anna-to-maa"
  | "maa-typing"
  | "maa-reply"
  | "emoji-bloom";

const STEP_ORDER: AnimStep[] = [
  "idle",
  "maa-voice",
  "pulse-lr",
  "anna-to-beta",
  "beta-typing",
  "beta-approve",
  "pulse-rl",
  "anna-to-maa",
  "maa-typing",
  "maa-reply",
  "emoji-bloom",
];

export default function Hero() {
  const [step, setStep] = useState<AnimStep>("idle");
  const [pulseDir, setPulseDir] = useState<
    "left-to-right" | "right-to-left" | null
  >(null);
  const [pulseActive, setPulseActive] = useState(false);
  const timeoutIds = useRef<ReturnType<typeof setTimeout>[]>([]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timeoutIds.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    schedule(() => setStep("maa-voice"), 600);
    schedule(() => {
      setStep("pulse-lr");
      setPulseDir("left-to-right");
      setPulseActive(true);
    }, 2200);
    schedule(() => {
      setPulseActive(false);
      setStep("anna-to-beta");
    }, 3200);
    schedule(() => setStep("beta-typing"), 4800);
    schedule(() => setStep("beta-approve"), 5800);
    schedule(() => {
      setStep("pulse-rl");
      setPulseDir("right-to-left");
      setPulseActive(true);
    }, 6300);
    schedule(() => {
      setPulseActive(false);
      setStep("anna-to-maa");
    }, 7300);
    schedule(() => setStep("maa-typing"), 8300);
    schedule(() => setStep("maa-reply"), 8800);
    schedule(() => setStep("emoji-bloom"), 9100);

    return () => {
      timeoutIds.current.forEach(clearTimeout);
    };
  }, [schedule]);

  const stepIndex = STEP_ORDER.indexOf(step);
  const isAtOrPast = (s: AnimStep) => stepIndex >= STEP_ORDER.indexOf(s);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* ====================================================
           TWO-WORLDS SPLIT — where two oceans meet.
           Cream khadi (Maa's warm world) flows into Midnight slate
           (Beta's cool world) through a wavy "coastline" seam.
           ==================================================== */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 1000"
        aria-hidden
      >
        <defs>
          {/* The cream "ocean" */}
          <linearGradient id="creamOcean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8F0DF" />
            <stop offset="100%" stopColor="#EFE2C8" />
          </linearGradient>
          {/* The dark "ocean" */}
          <linearGradient id="slateOcean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A1726" />
            <stop offset="100%" stopColor="#0A0E1A" />
          </linearGradient>
          {/* The seam glow — vertical fade so it's brightest in the middle */}
          <linearGradient id="seamGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E89B4A" stopOpacity="0" />
            <stop offset="20%" stopColor="#E89B4A" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#F5C97A" stopOpacity="0.7" />
            <stop offset="80%" stopColor="#E89B4A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#E89B4A" stopOpacity="0" />
          </linearGradient>
          {/* Warm vignette */}
          <radialGradient id="warmVignette" cx="25%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#E89B4A" stopOpacity="0.08" />
            <stop offset="40%" stopColor="#E89B4A" stopOpacity="0.025" />
            <stop offset="80%" stopColor="#E89B4A" stopOpacity="0" />
          </radialGradient>
          {/* Cool vignette */}
          <radialGradient id="coolVignette" cx="80%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#4ECDC4" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#4ECDC4" stopOpacity="0.018" />
            <stop offset="85%" stopColor="#4ECDC4" stopOpacity="0" />
          </radialGradient>
          {/* Glow filter for the seam edge */}
          <filter id="seamBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.5" />
          </filter>
        </defs>

        {/* Cream ocean fills entire canvas (base) */}
        <rect width="1000" height="1000" fill="url(#creamOcean)" />

        {/* Dark ocean — a SINGLE gentle S-curve.
            Stays close to x=505 (50.5%), drifts only ±15px.
            Visually calm — pleasant on first watch. */}
        <path
          d="
            M 1000,0
            L 1000,1000
            L 510,1000
            C 495,780 520,560 500,340
            C 485,180 510,60 505,0
            Z
          "
          fill="url(#slateOcean)"
        />

        {/* Soft saffron glow tracing the seam — single thin band, no chaos */}
        <path
          d="
            M 505,0
            C 510,60 485,180 500,340
            C 520,560 495,780 510,1000
          "
          stroke="url(#seamGlow)"
          strokeWidth="14"
          fill="none"
          filter="url(#seamBlur)"
          opacity="0.55"
        />

        {/* Atmospheric vignettes */}
        <rect width="1000" height="1000" fill="url(#warmVignette)" />
        <rect width="1000" height="1000" fill="url(#coolVignette)" />
      </svg>

      {/* Marigold pattern — only on warm/cream side, very subtle */}
      <div
        className="absolute inset-y-0 left-0 w-[48%] pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: "url(/marigold-pattern.svg)",
          backgroundSize: "240px 240px",
        }}
      />

      {/* ============ LEFT SIDE — HOME DETAILS ============ */}

      {/* Ceiling fan — top center of warm side */}
      <div className="absolute top-24 left-[10%] pointer-events-none hidden lg:block opacity-[0.09]">
        <div
          className="w-[260px] h-[260px]"
          style={{ animation: "fan-spin 22s linear infinite" }}
        >
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <g transform="translate(100 100)" fill="#6B4423">
              <ellipse cx="0" cy="-58" rx="8" ry="50" />
              <ellipse cx="0" cy="-58" rx="8" ry="50" transform="rotate(120)" />
              <ellipse cx="0" cy="-58" rx="8" ry="50" transform="rotate(240)" />
              <circle r="6" fill="#6B4423" />
            </g>
          </svg>
        </div>
      </div>

      {/* Tulsi plant — bottom-left, a sacred home detail */}
      <div className="absolute bottom-[14%] left-[3%] pointer-events-none hidden lg:block opacity-[0.12]">
        <svg width="80" height="120" viewBox="0 0 80 120" fill="none">
          {/* Pot */}
          <path
            d="M22 85 L28 115 L52 115 L58 85 Z"
            fill="#8B4513"
            fillOpacity="0.85"
          />
          <ellipse cx="40" cy="85" rx="18" ry="3" fill="#6B3410" />
          {/* Stems with leaves */}
          <path d="M40 85 Q 38 70 35 55 Q 33 40 38 25" stroke="#3F5526" strokeWidth="1.5" fill="none" />
          <path d="M40 85 Q 42 72 45 58 Q 47 42 42 28" stroke="#3F5526" strokeWidth="1.5" fill="none" />
          <path d="M40 85 Q 40 75 40 65 Q 40 50 40 35" stroke="#3F5526" strokeWidth="1.5" fill="none" />
          {/* Leaves */}
          {[
            [35, 55, -25], [45, 58, 25], [38, 40, -20], [42, 42, 20],
            [40, 28, 0], [33, 70, -15], [47, 72, 15], [40, 65, 0],
          ].map(([cx, cy, rot], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="4"
              ry="6"
              fill="#5A7A3A"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
        </svg>
      </div>

      {/* Diya — middle-left, flickering oil lamp */}
      <div className="absolute top-[55%] left-[6%] pointer-events-none hidden lg:block opacity-[0.45]">
        <svg width="48" height="60" viewBox="0 0 48 60" fill="none">
          {/* Flame with flicker animation */}
          <g style={{ animation: "diya-flicker 2.4s ease-in-out infinite", transformOrigin: "24px 28px" }}>
            <path
              d="M24 8 C 27 14, 32 18, 32 26 C 32 31, 28 34, 24 34 C 20 34, 16 31, 16 26 C 16 18, 21 14, 24 8 Z"
              fill="#E89B4A"
              fillOpacity="0.7"
            />
            <path
              d="M24 14 C 26 18, 28.5 21, 28.5 26 C 28.5 29, 26.5 31, 24 31 C 21.5 31, 19.5 29, 19.5 26 C 19.5 21, 22 18, 24 14 Z"
              fill="#F5C97A"
            />
          </g>
          {/* Earthen base */}
          <path d="M10 40 Q 24 50, 38 40 L 36 46 Q 24 52, 12 46 Z" fill="#6B4423" />
          <ellipse cx="24" cy="40" rx="14" ry="3" fill="#8B5A2B" />
        </svg>
      </div>

      {/* ============ RIGHT SIDE — TECH/TRANSIT DETAILS ============ */}

      {/* Constellation — scattered tiny stars */}
      <svg
        className="absolute inset-y-0 right-0 w-1/2 h-full pointer-events-none opacity-[0.45] hidden md:block"
        aria-hidden
      >
        {[
          [22, 10, 0.9], [44, 16, 0.7], [62, 24, 1.0], [38, 34, 0.5],
          [56, 44, 0.8], [70, 20, 0.6], [28, 54, 0.7], [50, 70, 0.9],
          [74, 77, 0.6], [40, 84, 0.5], [16, 40, 0.5], [62, 90, 0.4],
          [20, 14, 0.5], [10, 30, 0.4], [30, 8, 0.6], [50, 92, 0.5],
          [60, 52, 0.4], [78, 62, 0.6], [85, 12, 0.5], [88, 45, 0.6],
        ].map(([x, y, r], i) => (
          <circle
            key={i}
            cx={`${x}%`}
            cy={`${y}%`}
            r={r}
            fill="#E8ECEF"
            opacity={0.5 + r * 0.3}
          />
        ))}
      </svg>

      {/* WiFi signal — top-right corner, the "always connected" symbol */}
      <div className="absolute top-[16%] right-[8%] pointer-events-none hidden lg:block">
        <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
          <g stroke="#4ECDC4" fill="none" strokeWidth="2" strokeLinecap="round">
            <circle cx="40" cy="62" r="3.5" fill="#4ECDC4" fillOpacity="0.9" />
            <path d="M30 52 Q 40 44, 50 52" strokeOpacity="0.85">
              <animate attributeName="stroke-opacity" values="0.25;0.9;0.25" dur="2.6s" repeatCount="indefinite" />
            </path>
            <path d="M22 42 Q 40 26, 58 42" strokeOpacity="0.7">
              <animate attributeName="stroke-opacity" values="0.18;0.75;0.18" dur="2.6s" begin="0.4s" repeatCount="indefinite" />
            </path>
            <path d="M14 32 Q 40 8, 66 32" strokeOpacity="0.5">
              <animate attributeName="stroke-opacity" values="0.12;0.55;0.12" dur="2.6s" begin="0.8s" repeatCount="indefinite" />
            </path>
          </g>
        </svg>
      </div>

      {/* Floating code shards — bottom-right, Beta's digital world */}
      <div className="absolute bottom-[18%] right-[5%] pointer-events-none hidden lg:block opacity-[0.18]">
        <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
          <g fontFamily="monospace" fontSize="9" fill="#4ECDC4">
            <text x="10" y="14" opacity="0.7">{`{ status: "online" }`}</text>
            <text x="32" y="34" opacity="0.5">{`approved ✓`}</text>
            <text x="6" y="54" opacity="0.6">{`order.create()`}</text>
            <text x="40" y="74" opacity="0.4">{`maa → beta`}</text>
          </g>
        </svg>
      </div>

      {/* Floating data dots — trailing across right side */}
      <svg
        className="absolute inset-y-0 right-0 w-[50%] h-full pointer-events-none hidden lg:block"
        aria-hidden
      >
        {[
          [15, 22], [25, 48], [12, 72], [85, 25], [78, 58], [82, 85],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={`${x}%`}
              cy={`${y}%`}
              r="1.5"
              fill="#4ECDC4"
              opacity="0.5"
            >
              <animate
                attributeName="opacity"
                values="0.2;0.7;0.2"
                dur={`${3 + (i % 3)}s`}
                begin={`${i * 0.4}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* ====================================================
           GOLDEN THREAD — between the panes
           ==================================================== */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        <GoldenThread pulseDirection={pulseDir} pulseActive={pulseActive} />
      </div>

      {/* ====================================================
           NAV — pure typographic wordmark with diya flame
           ==================================================== */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-10 pt-7 md:pt-9">
        {/* Wordmark — diya flame + "Anna" in Fraunces, refined */}
        <a href="/" className="group flex items-baseline gap-2.5 select-none">
          {/* Diya flame — small, hand-drawn SVG */}
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" className="translate-y-[2px]">
            <defs>
              <linearGradient id="flameGradient" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFD79A" />
                <stop offset="40%" stopColor="#F5C97A" />
                <stop offset="70%" stopColor="#E89B4A" />
                <stop offset="100%" stopColor="#B85042" />
              </linearGradient>
            </defs>
            {/* Flame */}
            <path
              d="M7 2 C 8.5 5, 11 7, 11 11 C 11 13.5, 9 15, 7 15 C 5 15, 3 13.5, 3 11 C 3 7, 5.5 5, 7 2 Z"
              fill="url(#flameGradient)"
              style={{ filter: "drop-shadow(0 0 4px rgba(232,155,74,0.6))" }}
            />
            {/* Diya base */}
            <ellipse cx="7" cy="17" rx="4" ry="1" fill="#6B4423" fillOpacity="0.5" />
          </svg>
          {/* Wordmark — sits on cream side, so use deep sandalwood */}
          <span className="font-display text-sandalwood-deep text-[22px] font-medium tracking-[-0.02em] leading-none">
            Anna
          </span>
        </a>

        {/* Right meta — sits on slate side, so use light phosphor */}
        <div className="hidden md:flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-phosphor-white/40">
          <span>for Indian families</span>
          <span className="w-1 h-1 rounded-full bg-phosphor-white/25" />
          <span>est. 2025</span>
        </div>
      </header>

      {/* ====================================================
           CONTENT — single column, perfect balance
           ==================================================== */}
      <div className="relative z-10 flex flex-col items-center px-5 md:px-8 pt-10 md:pt-14 pb-12">

        {/* ===== EYEBROW — gradient text so it's readable across both halves ===== */}
        <motion.div
          className="mb-7 md:mb-9 flex items-center gap-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="w-10 md:w-14 h-px bg-gradient-to-r from-transparent to-anna-saffron/50" />
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full bg-anna-saffron animate-ping opacity-50" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-anna-saffron" />
            </span>
            <span
              style={{
                background:
                  "linear-gradient(90deg, #6B4423 0%, #6B4423 38%, #B85042 46%, #E89B4A 50%, #E89B4A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              a whatsapp concierge
            </span>
          </span>
          <span className="w-10 md:w-14 h-px bg-gradient-to-l from-transparent to-anna-saffron/50" />
        </motion.div>

        {/* ===== HEADLINE — tri-color gradient spans both worlds ===== */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.05]">
            <span
              className="block text-[44px] sm:text-[58px] md:text-[72px] lg:text-[84px] pb-1"
              style={{
                background:
                  "linear-gradient(90deg, #6B4423 0%, #6B4423 38%, #B85042 46%, #E89B4A 50%, #C4CDD5 56%, #E8ECEF 64%, #E8ECEF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Be home.
            </span>
            <span
              className="block italic text-[44px] sm:text-[58px] md:text-[72px] lg:text-[84px] pb-2"
              style={{
                background:
                  "linear-gradient(90deg, #6B4423 0%, #6B4423 38%, #B85042 46%, #E89B4A 50%, #C4CDD5 56%, #E8ECEF 64%, #E8ECEF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Even when you&rsquo;re not.
            </span>
          </h1>
        </motion.div>

        {/* ===== SUB-LINE — split-readable: brown on left side, light on right ===== */}
        <motion.p
          className="max-w-[560px] text-center font-ui text-[15px] md:text-[17px] leading-[1.55] mb-10 md:mb-14"
          style={{
            background:
              "linear-gradient(90deg, rgba(107,68,35,0.85) 0%, rgba(107,68,35,0.85) 38%, rgba(232,155,74,0.95) 50%, rgba(232,236,239,0.7) 62%, rgba(232,236,239,0.65) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            color: "transparent",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          Maa speaks. Anna asks you. You approve in a tap. From wherever in the
          world you are — her atta arrives, the gas cylinder shows up, Sunday
          biryani is on the table.
        </motion.p>

        {/* ===== THE TWO PANES — the actual product magic ===== */}
        <div className="w-full max-w-[1080px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-12 md:mb-16">

          {/* ============ MAA'S PANE ============ */}
          <motion.article
            className="relative md:mt-0"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Halo — pure radial gradient, NO blur filter (was causing artifacts) */}
            <div
              className="absolute -inset-12 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(232,155,74,0.08) 0%, rgba(232,155,74,0.04) 25%, rgba(232,155,74,0.02) 50%, transparent 75%)",
              }}
            />
            {/* Label above */}
            <div className="relative flex items-center gap-2 mb-3 font-mono text-[10px] tracking-[0.16em] uppercase text-anna-saffron/70">
              <span className="w-3 h-px bg-anna-saffron/50" />
              maa · Secunderabad
            </div>

            <div
              className="relative rounded-lg p-6"
              style={{
                background:
                  "linear-gradient(155deg, #F8F0DF 0%, #F2E5CC 100%)",
                boxShadow:
                  "0 30px 80px -10px rgba(0,0,0,0.5), 0 12px 30px -8px rgba(232,155,74,0.25), 0 0 0 1px rgba(107,68,35,0.08)",
              }}
            >
              {/* Status bar */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-sandalwood-deep/45 tracking-[0.1em] uppercase mb-4 pb-4 border-b border-sandalwood-deep/[0.08]">
                <span>9:14 AM</span>
                <span className="opacity-30">·</span>
                <span className="flex items-center gap-1">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13a10 10 0 0 1 14 0M2 9a14 14 0 0 1 20 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01" />
                  </svg>
                  WI-FI
                </span>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-whatsapp-whisper" />
                  Anna · online
                </span>
              </div>

              {/* Thread */}
              <div className="space-y-3 min-h-[260px]">
                <ChatBubble variant="maa" tilt={-0.9} align="left" greyed>
                  <span className="font-hindi">Anna, सोमवार को सब्ज़ी आ गई थी ना?</span>
                </ChatBubble>
                <ChatBubble variant="anna" tilt={0.7} align="left" greyed>
                  Haan aunty. Sab kuch deliver ho gaya tha.
                </ChatBubble>

                <AnimatePresence>
                  {isAtOrPast("maa-voice") && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                      <VoiceNoteBubble
                        duration="0:08"
                        hindiText={'"Anna, आटा खत्म हो गया बेटा। थोड़ा मँगवा दो।"'}
                        englishText="Anna, we're out of atta. Please order some."
                        meta="9:14 am ✓✓"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isAtOrPast("anna-to-maa") && (
                    <ChatBubble variant="anna" tilt={-1.1} align="left">
                      Aunty, beta ne approve kar diya. Kal subah 10 baje delivery.{" "}
                      <span className={`inline-block ${step === "emoji-bloom" ? "animate-[emoji-bloom_0.6s_ease-in-out]" : ""}`}>🙏</span>
                    </ChatBubble>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {step === "maa-typing" && (
                    <motion.div className="flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <TypingIndicator variant="maa" tilt={1.2} />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isAtOrPast("maa-reply") && (
                    <ChatBubble variant="maa" tilt={-1.3} align="right">
                      <span className="font-hindi">शुक्रिया Anna </span>
                      <span className={`inline-block ${step === "emoji-bloom" ? "animate-[emoji-bloom_0.6s_ease-in-out]" : ""}`}>🙏</span>
                    </ChatBubble>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.article>

          {/* ============ BETA'S PANE ============ */}
          <motion.article
            className="relative md:mt-16"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Halo — no blur filter */}
            <div
              className="absolute -inset-12 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(78,205,196,0.05) 0%, rgba(78,205,196,0.025) 25%, rgba(78,205,196,0.01) 50%, transparent 75%)",
              }}
            />
            {/* Label */}
            <div className="relative flex items-center justify-end gap-2 mb-3 font-mono text-[10px] tracking-[0.16em] uppercase text-code-cyan/70">
              beta · Bengaluru
              <span className="w-3 h-px bg-code-cyan/50" />
            </div>

            <div
              className="relative rounded-lg p-6"
              style={{
                background:
                  "linear-gradient(155deg, #131826 0%, #0A0E1A 100%)",
                boxShadow:
                  "0 30px 80px -10px rgba(0,0,0,0.8), 0 12px 30px -8px rgba(0,0,0,0.4), inset 0 0 80px rgba(78,205,196,0.04), 0 0 0 1px rgba(232,236,239,0.06)",
              }}
            >
              {/* Status bar */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-phosphor-white/35 tracking-[0.1em] uppercase mb-4 pb-4 border-b border-phosphor-white/[0.06]">
                <span>8:47 AM</span>
                <span className="opacity-30">·</span>
                <span className="flex items-center gap-1">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <circle cx="8" cy="20" r="1.5" />
                    <circle cx="16" cy="20" r="1.5" />
                  </svg>
                  ON THE METRO
                </span>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-whatsapp-whisper" />
                  Anna
                </span>
              </div>

              {/* Thread */}
              <div className="space-y-3 min-h-[260px]">
                <ChatBubble variant="anna" tilt={0.8} align="left" greyed>
                  Maa wants chai patti and milk. ₹240. Approve?
                </ChatBubble>
                <ChatBubble variant="son" tilt={-0.6} align="right" greyed>
                  approve
                </ChatBubble>

                <AnimatePresence>
                  {isAtOrPast("anna-to-beta") && <ApprovalCard delay={0} />}
                </AnimatePresence>

                <AnimatePresence>
                  {step === "beta-typing" && (
                    <motion.div className="flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <TypingIndicator variant="son" tilt={0.9} />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isAtOrPast("beta-approve") && (
                    <ChatBubble variant="son" tilt={-0.7} align="right">
                      Approve <span className="text-code-cyan font-semibold">✓</span>
                    </ChatBubble>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.article>
        </div>

        {/* ===== SCROLL CUE + META — saffron (works on both halves) ===== */}
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.7 }}
        >
          <a
            href="#how"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-anna-saffron/70 hover:text-anna-saffron transition-colors duration-300"
          >
            <span className="w-8 h-px bg-anna-saffron/30 group-hover:bg-anna-saffron/70 transition-colors" />
            see how the handshake works
            <span className="w-8 h-px bg-anna-saffron/30 group-hover:bg-anna-saffron/70 transition-colors" />
          </a>

          <div className="flex items-center gap-4 font-mono text-[9px] tracking-[0.18em] uppercase text-anna-saffron/50">
            <span>orchestrated by</span>
            <span className="text-anna-saffron/80 font-medium tracking-[0.16em]">Anna order layer</span>
            <span className="w-1 h-1 rounded-full bg-anna-saffron/40" />
            <span>secured with</span>
            <span className="text-anna-saffron/80 font-medium tracking-[0.16em]">human approval</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
