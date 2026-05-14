"use client";

import { motion } from "framer-motion";

type BubbleVariant = "maa" | "son" | "anna";

interface ChatBubbleProps {
  variant: BubbleVariant;
  children: React.ReactNode;
  tilt?: number;
  meta?: string;
  align?: "left" | "right";
  greyed?: boolean;
  delay?: number;
  className?: string;
}

const variantStyles: Record<BubbleVariant, string> = {
  maa: "bg-khadi-cream text-sandalwood-deep font-display border border-[rgba(107,68,35,0.12)] shadow-parent",
  son: "bg-steel-mist text-phosphor-white font-ui border border-[rgba(232,236,239,0.08)] shadow-son",
  anna: "bg-anna-saffron text-midnight-slate font-ui font-medium shadow-anna border-none",
};

const bubbleAppear = {
  hidden: { opacity: 0, y: 6, rotate: 0 },
  visible: (tilt: number) => ({
    opacity: 1,
    y: 0,
    rotate: tilt,
    transition: {
      duration: 0.28,
      ease: [0.22, 1, 0.36, 1] as const,
      rotate: { delay: 0.2, duration: 0.2, ease: [0.22, 1, 0.36, 1] as const },
    },
  }),
};

export default function ChatBubble({
  variant,
  children,
  tilt = 1,
  meta,
  align = "left",
  greyed = false,
  delay = 0,
  className = "",
}: ChatBubbleProps) {
  return (
    <motion.div
      className={`flex flex-col ${align === "right" ? "items-end" : "items-start"} ${greyed ? "opacity-40" : ""} ${className}`}
      initial="hidden"
      animate="visible"
      custom={tilt}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: greyed ? 0.4 : 1,
          transition: { delay, staggerChildren: 0.05 },
        },
      }}
    >
      <motion.div
        className={`inline-block max-w-[320px] px-4 py-[14px] rounded-md leading-[1.35] text-[17px] ${variantStyles[variant]}`}
        variants={bubbleAppear}
        custom={tilt}
        transition={{ delay }}
      >
        {children}
      </motion.div>
      {meta && (
        <span className="font-mono text-[11px] opacity-60 mt-1 tracking-[0.08em] uppercase">
          {meta}
        </span>
      )}
    </motion.div>
  );
}

export function TypingIndicator({
  variant,
  tilt = 0.9,
}: {
  variant: BubbleVariant;
  tilt?: number;
}) {
  return (
    <motion.div
      className={`inline-flex gap-[3px] px-4 py-3 rounded-md ${variantStyles[variant]}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`typing-dot ${variant === "maa" ? "bg-sandalwood-deep" : variant === "son" ? "bg-phosphor-white" : "bg-midnight-slate"}`}
        />
      ))}
    </motion.div>
  );
}

export function VoiceNoteBubble({
  duration,
  hindiText,
  englishText,
  meta,
}: {
  duration: string;
  hindiText: string;
  englishText: string;
  meta?: string;
}) {
  return (
    <motion.div
      className="flex flex-col items-end"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="inline-flex items-center gap-3 bg-khadi-cream text-sandalwood-deep border border-[rgba(107,68,35,0.12)] shadow-parent rounded-md px-4 py-3"
        style={{ transform: "rotate(-0.9deg)" }}
      >
        {/* Play button */}
        <button className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center flex-shrink-0">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#F5EBDC">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

        {/* Waveform */}
        <div className="flex items-center gap-[2px] h-6">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="w-[2px] bg-sandalwood-deep/60 rounded-full"
              style={{
                height: `${Math.random() * 16 + 6}px`,
                animation: `wave 1.2s ease-in-out ${i * 0.06}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Duration */}
        <span className="font-mono text-[11px] opacity-60 tracking-wider ml-1">
          {duration}
        </span>
      </div>

      {meta && (
        <span className="font-mono text-[11px] opacity-60 mt-1 tracking-[0.08em]">
          {meta}
        </span>
      )}

      {/* Caption */}
      <div className="mt-2 max-w-[300px] text-right">
        <p className="font-hindi text-[15px] text-sandalwood-deep/80 italic leading-snug">
          {hindiText}
        </p>
        <p className="font-ui text-[13px] text-sandalwood-deep/50 mt-0.5">
          {englishText}
        </p>
      </div>
    </motion.div>
  );
}

export function ApprovalCard({
  delay = 0,
}: {
  delay?: number;
}) {
  return (
    <motion.div
      className="flex flex-col items-start"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="bg-anna-saffron text-midnight-slate shadow-anna rounded-md px-4 py-4 max-w-[300px]"
        style={{ transform: "rotate(-1.1deg)" }}
      >
        <div className="font-ui font-semibold text-[15px] mb-2">
          Maa&apos;s weekly list
        </div>
        <ul className="space-y-1 text-[14px] font-ui">
          {[
            ["atta", "10 kg"],
            ["toor dal", "2 kg"],
            ["oil", "1 L"],
            ["palak", "2 bunches"],
          ].map(([item, qty]) => (
            <li key={item} className="flex justify-between">
              <span>{item}</span>
              <span className="font-mono text-[11px] opacity-70">{qty}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between items-center mt-3 pt-2 border-t border-midnight-slate/10">
          <span className="font-mono text-[11px] opacity-60 uppercase tracking-wider">
            Grocery partner · express
          </span>
          <span className="font-ui font-semibold text-[16px]">₹1,840</span>
        </div>
        <div className="flex gap-2 mt-3">
          <span className="bg-midnight-slate text-khadi-cream px-3 py-1.5 rounded-sm text-[13px] font-ui font-medium">
            approve ₹1,840
          </span>
          <span className="border border-midnight-slate/20 px-3 py-1.5 rounded-sm text-[13px] font-ui">
            hold
          </span>
        </div>
      </div>
      <span className="font-mono text-[11px] opacity-60 mt-1 tracking-[0.08em]">
        9:15 am
      </span>
    </motion.div>
  );
}
