"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Play, RotateCw } from "lucide-react";

type FlowKind = "voice" | "approval" | "direct";

type FlowBeat = {
  kind: FlowKind;
  time: string;
  title: string;
  side: "maa" | "beta";
  primary: string;
  secondary: string;
  annaReply: string;
  delivery: string;
};

const beats: FlowBeat[] = [
  {
    kind: "voice",
    time: "MON · 7:12 AM",
    title: "Maa notices the kitchen first",
    side: "maa",
    primary: "Anna, आटा खत्म हो गया बेटा।",
    secondary: "Anna, we're out of atta.",
    annaReply: "Maa's weekly groceries — atta, dal, oil, palak. ₹1,840. Approve?",
    delivery: "DELIVERED · SHARMA RESIDENCE · 10:14 AM",
  },
  {
    kind: "approval",
    time: "MON · 7:22 AM",
    title: "Beta approves before the day begins",
    side: "beta",
    primary: "Approve — Maa's weekly groceries",
    secondary: "₹1,840 · one tap",
    annaReply: "Approved. Order placed through Anna.",
    delivery: "DELIVERED · 14 ITEMS · 10:14 AM",
  },
  {
    kind: "voice",
    time: "TUE · 8:42 AM",
    title: "Small asks do not become stress",
    side: "maa",
    primary: "अन्ना, गैस ख़त्म होने वाला है।",
    secondary: "Anna, gas is almost over.",
    annaReply: "Maa: gas low. Book cylinder for tomorrow 3 PM?",
    delivery: "BOOKED · CYLINDER · TUESDAY 3 PM",
  },
  {
    kind: "approval",
    time: "TUE · 1:14 PM",
    title: "A meeting does not stop the house",
    side: "beta",
    primary: "Yes",
    secondary: "Beta in a meeting · approval sent",
    annaReply: "Done aunty. Kal 3 baje aayega.",
    delivery: "CONFIRMED TO MAA · 1:15 PM",
  },
  {
    kind: "direct",
    time: "FRI · 6:20 PM",
    title: "Beta can also set the rhythm",
    side: "beta",
    primary: "Anna, Sunday biryani for home — Paradise family pack, 1 PM, every week.",
    secondary: "Recurring care · no reminder needed",
    annaReply: "Set. Recurring every Sunday 1 PM.",
    delivery: "SCHEDULED · PARADISE FAMILY PACK",
  },
  {
    kind: "direct",
    time: "SUN · 1:00 PM",
    title: "The care arrives as routine",
    side: "maa",
    primary: "✅ DELIVERED · Sunday 1:00 PM",
    secondary: "Paradise Family Pack Biryani · scheduled by Beta",
    annaReply: "Enjoy lunch :)",
    delivery: "DELIVERED · SHARMA RESIDENCE",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function TwoWayStreet() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-midnight-slate py-24 md:py-32">
      <BackgroundAtmosphere />

      <div className="relative z-10 max-w-[1180px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
          className="max-w-[760px] mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 md:w-14 h-px bg-gradient-to-r from-transparent to-anna-saffron/50" />
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-anna-saffron/75">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-anna-saffron animate-ping opacity-50" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-anna-saffron" />
              </span>
              the two-way street
            </span>
          </div>

          <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-phosphor-white text-[42px] sm:text-[58px] lg:text-[76px]">
            They run the kitchen.
            <br />
            <span className="italic text-anna-saffron">You keep it stocked.</span>
          </h2>
          <p className="font-ui text-[16px] md:text-[18px] leading-relaxed text-phosphor-white/58 mt-6 max-w-[620px]">
            She won&rsquo;t always tell you. But she&rsquo;ll tell Anna. Each ask becomes a small,
            graceful handoff — not another app, not another phone call.
          </p>
        </motion.div>

        <div className="relative">
          <BridgeThread />

          <div className="space-y-12 md:space-y-16">
            {beats.map((beat, index) => (
              <motion.article
                key={`${beat.kind}-${beat.time}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-90px" }}
                variants={reveal}
                className={`relative grid md:grid-cols-[1fr_96px_1fr] gap-6 md:gap-8 items-center ${
                  beat.side === "maa" ? "" : "md:[&>*:first-child]:col-start-3"
                }`}
              >
                <FlowCard
                  beat={beat}
                  index={index}
                  expanded={expanded === index}
                  onToggle={() => setExpanded(expanded === index ? null : index)}
                />

                <div className="hidden md:flex col-start-2 row-start-1 justify-center">
                  <DiyaMarker lit index={index} />
                </div>

                <div
                  className={`hidden md:block row-start-1 ${
                    beat.side === "maa" ? "col-start-3" : "col-start-1"
                  }`}
                >
                  <BridgeCaption beat={beat} />
                </div>

                <div className="md:hidden flex items-center gap-3 text-anna-saffron/70 font-mono text-[10px] tracking-[0.16em] uppercase">
                  <DiyaMarker lit index={index} small />
                  Anna bridges this ask
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 md:mt-32 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-4 py-3 border border-anna-saffron/20 bg-anna-saffron/[0.04] rounded-md">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-anna-saffron/70">
              By the end of the week
            </span>
            <span className="hidden sm:block h-4 w-px bg-anna-saffron/20" />
            <span className="font-display italic text-[18px] text-phosphor-white/80">
              small approvals become a home that keeps moving.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BackgroundAtmosphere() {
  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(245,235,220,0.05) 0%, transparent 38%, rgba(232,155,74,0.05) 50%, transparent 66%, rgba(78,205,196,0.04) 100%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[url('/marigold-pattern.svg')] bg-[length:220px_220px]" />
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" aria-hidden>
        {[
          [9, 18, 0.6],
          [22, 74, 0.5],
          [39, 31, 0.7],
          [61, 15, 0.5],
          [78, 52, 0.6],
          [91, 82, 0.5],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill="#E8ECEF" opacity="0.4" />
        ))}
      </svg>
    </>
  );
}

function BridgeThread() {
  return (
    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[96px] pointer-events-none">
      <div
        className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(232,155,74,0.22) 8%, rgba(232,155,74,0.4) 50%, rgba(232,155,74,0.22) 92%, transparent 100%)",
        }}
      />
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute left-1/2 block w-1.5 h-1.5 rounded-full bg-anna-saffron/60"
          style={{
            top: `${4 + i * 5.4}%`,
            transform: "translateX(-50%)",
            animation: `vertical-orb-drift ${8 + (i % 4) * 1.2}s ease-in-out infinite`,
            animationDelay: `${i * -0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

function FlowCard({
  beat,
  index,
  expanded,
  onToggle,
}: {
  beat: FlowBeat;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isMaa = beat.side === "maa";
  const isVoice = beat.kind === "voice";
  const isDirect = beat.kind === "direct";

  return (
    <motion.button
      type="button"
      layout
      onClick={onToggle}
      className={`text-left w-full rounded-lg border p-5 md:p-6 transition-colors ${
        isMaa
          ? "bg-khadi-cream text-sandalwood-deep border-[rgba(107,68,35,0.14)]"
          : "bg-steel-mist text-phosphor-white border-[rgba(78,205,196,0.16)]"
      }`}
      style={{
        boxShadow: isMaa
          ? "0 8px 24px rgba(212,134,44,0.15), 0 2px 8px rgba(107,68,35,0.1)"
          : "inset 0 0 40px rgba(78,205,196,0.08)",
        transform: `rotate(${isMaa ? -0.45 : 0.45}deg)`,
      }}
      whileHover={{ y: -3 }}
      transition={{ layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p
            className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
              isMaa ? "text-sandalwood-deep/45" : "text-code-cyan/55"
            }`}
          >
            {beat.time}
          </p>
          <h3
            className={`font-display text-[22px] leading-[1.12] mt-2 ${
              isMaa ? "text-sandalwood-deep" : "text-phosphor-white"
            }`}
          >
            {beat.title}
          </h3>
        </div>
        <span
          className={`shrink-0 w-10 h-10 rounded-md flex items-center justify-center ${
            isMaa ? "bg-terracotta text-khadi-cream" : "bg-midnight-slate text-anna-saffron"
          }`}
        >
          {isVoice ? <Play size={16} fill="currentColor" /> : isDirect ? <RotateCw size={17} /> : <CheckCircle2 size={17} />}
        </span>
      </div>

      {isVoice ? <VoiceLine beat={beat} isMaa={isMaa} /> : <TextLine beat={beat} isMaa={isMaa} />}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={`mt-5 pt-5 border-t space-y-3 ${
                isMaa ? "border-sandalwood-deep/15" : "border-phosphor-white/10"
              }`}
            >
              <div className="inline-block rounded-md px-3 py-2 bg-anna-saffron text-midnight-slate font-ui text-[14px] font-medium">
                {beat.annaReply}
              </div>
              <div
                className={`flex items-center gap-2 rounded-sm border-l-[3px] px-3 py-2 ${
                  isMaa ? "bg-white/55 text-sandalwood-deep" : "bg-phosphor-white/[0.04] text-phosphor-white"
                }`}
                style={{ borderColor: "#25D366" }}
              >
                <CheckCircle2 size={14} className="text-[#25D366]" />
                <span className="font-mono text-[10px] tracking-[0.1em] uppercase opacity-75">
                  {beat.delivery}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p
        className={`mt-4 font-mono text-[9px] tracking-[0.16em] uppercase ${
          isMaa ? "text-sandalwood-deep/35" : "text-phosphor-white/30"
        }`}
      >
        tap to see Anna&rsquo;s follow-through · {String(index + 1).padStart(2, "0")}
      </p>
    </motion.button>
  );
}

function VoiceLine({ beat, isMaa }: { beat: FlowBeat; isMaa: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`font-mono text-[11px] tracking-[0.08em] ${
            isMaa ? "text-sandalwood-deep/55" : "text-phosphor-white/45"
          }`}
        >
          0:08
        </span>
        <div className="flex items-center gap-[2px] h-7 flex-1">
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              className={`block w-[2px] rounded-full ${isMaa ? "bg-sandalwood-deep/65" : "bg-code-cyan/65"}`}
              style={{
                height: `${22 + Math.sin(i * 0.75) * 18 + Math.cos(i * 0.38) * 6}%`,
                minHeight: "18%",
                animation: `wave-pulse ${1.35 + (i % 5) * 0.18}s ease-in-out infinite`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>
      </div>
      <p className={`font-display italic text-[19px] leading-[1.35] ${isMaa ? "text-sandalwood-deep" : "text-phosphor-white"}`}>
        <span className="font-hindi">{beat.primary}</span>
      </p>
      <p className={`font-ui text-[14px] mt-1 ${isMaa ? "text-sandalwood-deep/65" : "text-phosphor-white/55"}`}>
        {beat.secondary}
      </p>
    </div>
  );
}

function TextLine({ beat, isMaa }: { beat: FlowBeat; isMaa: boolean }) {
  return (
    <div>
      <p className={`font-display text-[18px] leading-[1.4] ${isMaa ? "text-sandalwood-deep" : "text-phosphor-white"}`}>
        {beat.primary}
      </p>
      <p className={`font-ui text-[14px] mt-2 ${isMaa ? "text-sandalwood-deep/65" : "text-phosphor-white/55"}`}>
        {beat.secondary}
      </p>
    </div>
  );
}

function BridgeCaption({ beat }: { beat: FlowBeat }) {
  return (
    <div className="max-w-[340px] opacity-75">
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-anna-saffron/60 mb-2">
        Anna translates the intent
      </p>
      <p className="font-ui text-[14px] leading-relaxed text-phosphor-white/48">
        {beat.kind === "direct"
          ? "Care can start from Beta too — recurring rituals become automatic."
          : "Maa speaks naturally. Anna turns the ask into a clean approval or confirmation."}
      </p>
    </div>
  );
}

function DiyaMarker({ lit, index, small = false }: { lit: boolean; index: number; small?: boolean }) {
  const size = small ? 24 : 34;
  return (
    <div className="relative flex items-center justify-center">
      {lit &&
        [0, 1, 2].map((spark) => (
          <span
            key={spark}
            className="absolute block rounded-full bg-anna-saffron"
            style={{
              width: small ? 2 : 3,
              height: small ? 2 : 3,
              top: `${small ? 4 : 2}px`,
              left: `${50 + (spark - 1) * 18}%`,
              opacity: 0.65,
              animation: `diya-spark-rise ${2.2 + spark * 0.35}s ease-in-out infinite`,
              animationDelay: `${index * 0.18 + spark * 0.22}s`,
            }}
          />
        ))}
      <span
        className="absolute rounded-full bg-anna-saffron/10"
        style={{
          width: size + 22,
          height: size + 22,
          opacity: lit ? 1 : 0,
          animation: lit ? "emoji-bloom 2.8s ease-in-out infinite" : "none",
        }}
      />
      <svg width={size} height={size + 8} viewBox="0 0 34 42" fill="none" aria-hidden>
        <g
          style={{
            opacity: lit ? 1 : 0.25,
            transition: "opacity 0.5s ease",
            transformOrigin: "17px 18px",
            animation: lit ? `diya-flicker ${2.2 + index * 0.08}s ease-in-out infinite` : "none",
          }}
        >
          <path
            d="M17 3 C 20 8, 23 11, 23 17 C 23 21, 20.4 23.5, 17 23.5 C 13.6 23.5, 11 21, 11 17 C 11 11, 14 8, 17 3 Z"
            fill="#E89B4A"
            fillOpacity="0.9"
          />
          <path
            d="M17 8 C 19 12, 20 14, 20 17.5 C 20 20, 18.8 21.5, 17 21.5 C 15.2 21.5, 14 20, 14 17.5 C 14 14, 15 12, 17 8 Z"
            fill="#F5C97A"
          />
        </g>
        <path d="M7 30 Q 17 38, 27 30 L 25 36 Q 17 41, 9 36 Z" fill="#B85042" fillOpacity={lit ? 0.9 : 0.45} />
        <ellipse cx="17" cy="30" rx="10" ry="2" fill="#6B4423" fillOpacity={lit ? 0.6 : 0.35} />
      </svg>
    </div>
  );
}
