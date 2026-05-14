"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Code2, Lock, MessageCircle, Server, Sparkles, X } from "lucide-react";
import * as THREE from "three";

type NodeKey = "whatsapp" | "brain" | "approval" | "commerce" | "confirm";

type PipelineNode = {
  key: NodeKey;
  title: string;
  eyebrow: string;
  body: string;
  accent: string;
  inspect: string;
};

const nodes: PipelineNode[] = [
  {
    key: "whatsapp",
    title: "WhatsApp Inbound",
    eyebrow: "VOICE NOTE · HI-IN",
    body: "Maa speaks naturally. Anna receives the message as a WhatsApp Cloud API webhook.",
    accent: "#25D366",
    inspect: `{
  "from": "+91-XXXXXXXX",
  "type": "voice_note",
  "media_url": "https://...mp3",
  "timestamp": "2025-XX-XX 09:14:22",
  "message_body": null,
  "language_detected": "hi-IN"
}`,
  },
  {
    key: "brain",
    title: "Anna Reasoning Layer",
    eyebrow: "LLM · INTENT PARSER",
    body: "The ask becomes structured intent — items, quantities, estimate, and who must approve.",
    accent: "#E89B4A",
    inspect: `{
  intent: "approval_request",
  from: "parent_account.maa",
  items: [
    { name: "atta", quantity: "5kg", est_price: "₹350" },
    { name: "dal", quantity: "2kg", est_price: "₹240" },
    { name: "oil", quantity: "1L", est_price: "₹180" }
  ],
  cart_total_estimate: "₹770",
  awaiting_approval_from: "beta_account",
  detected_intent_tag: "weekly_household_replenish"
}`,
  },
  {
    key: "approval",
    title: "Approval Handshake",
    eyebrow: "THE DIFFERENTIATOR",
    body: "Anna pauses here. Beta gets the prompt. No approval, no action. The family stays in control.",
    accent: "#E89B4A",
    inspect: `Template sent to Beta:
"Maa's weekly list — {items}. Total: ₹{total}. Approve?"

Awaited response schema:
{
  decision: "approve" | "reject" | "modify",
  modifications?: {...}
}`,
  },
  {
    key: "commerce",
    title: "Commerce Layer",
    eyebrow: "ORDER ORCHESTRATION",
    body: "After approval, Anna searches available providers, estimates the cart, places the order, then tracks it.",
    accent: "#4ECDC4",
    inspect: `search_providers(query, address)
get_cart_estimate(items, address)
place_order(cart_id, payment_method_id)
track_delivery(order_id)

type PlaceOrderRequest = {
  cart_id: string;
  payment_method_id: string;
  delivery_address: {...};
  special_instructions?: string;
};`,
  },
  {
    key: "confirm",
    title: "Dual Confirmation",
    eyebrow: "MAA + BETA",
    body: "Maa gets warmth. Beta gets the receipt. Both know the house is handled.",
    accent: "#4ECDC4",
    inspect: `Warm confirmation:
"Order confirmed, Aunty. Kal subah 10 baje delivery."

Cool receipt:
"Order placed. ETA 10 AM tomorrow. Track: SWG-XXXX"`,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function EngineRoom() {
  const [activeNode, setActiveNode] = useState<PipelineNode | null>(null);

  return (
    <section id="engine-room" className="relative w-full overflow-hidden bg-midnight-slate py-24 md:py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, rgba(232,155,74,0.12) 0%, rgba(232,155,74,0.04) 28%, transparent 56%), linear-gradient(180deg, #0A0E1A 0%, #06080F 100%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[url('/marigold-pattern.svg')] bg-[length:240px_240px]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={reveal}
        className="relative z-10 max-w-[1180px] mx-auto px-6 md:px-10"
      >
        <div className="text-center max-w-[860px] mx-auto mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-10 md:w-14 h-px bg-gradient-to-r from-transparent to-anna-saffron/50" />
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-anna-saffron/75">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-anna-saffron animate-ping opacity-50" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-anna-saffron" />
              </span>
              engine room · aarti pipeline
            </span>
            <span className="w-10 md:w-14 h-px bg-gradient-to-l from-transparent to-anna-saffron/50" />
          </div>

          <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-phosphor-white text-[40px] sm:text-[56px] lg:text-[72px]">
            Maa asks. You approve. Anna executes.
            <br />
            <span className="italic text-anna-saffron">The pipeline in between.</span>
          </h2>
          <p className="font-ui text-[15px] md:text-[17px] leading-relaxed text-phosphor-white/55 mt-6 max-w-[660px] mx-auto">
            Anna turns everyday family requests into safe, approved commerce actions — shown as one graceful order journey, not a generic tech diagram.
          </p>
        </div>

        <div className="relative hidden lg:block h-[600px] mb-12">
          <KolamBackdrop />
          <GhostJourney />
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[300px] h-[220px]">
            <ReasoningOrb />
          </div>
          <div className="absolute inset-x-0 top-[260px] grid grid-cols-5 gap-5">
            {nodes.map((node, index) => (
              <PipelineNodeCard key={node.key} node={node} index={index} onInspect={() => setActiveNode(node)} />
            ))}
          </div>
        </div>

        <div className="lg:hidden space-y-6">
          {nodes.map((node, index) => (
            <PipelineNodeCard key={node.key} node={node} index={index} onInspect={() => setActiveNode(node)} compact />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-phosphor-white/45 border border-phosphor-white/10 rounded-md px-4 py-3 bg-phosphor-white/[0.03]">
            AI reasoning layer · order orchestration · WhatsApp channel
          </div>
        </div>
      </motion.div>

      <InspectDrawer node={activeNode} onClose={() => setActiveNode(null)} />
    </section>
  );
}

function PipelineNodeCard({
  node,
  index,
  onInspect,
  compact = false,
}: {
  node: PipelineNode;
  index: number;
  onInspect: () => void;
  compact?: boolean;
}) {
  const Icon = iconForNode(node.key);

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { delay: compact ? index * 0.08 : index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
        },
      }}
      className="relative rounded-lg border border-phosphor-white/[0.08] bg-phosphor-white/[0.035] p-5 min-h-[240px]"
      style={{ boxShadow: `inset 0 0 40px ${hexToRgba(node.accent, 0.07)}` }}
    >
      <div className="flex items-center justify-between mb-5">
        <div className="w-12 h-12 rounded-md flex items-center justify-center" style={{ background: hexToRgba(node.accent, 0.12), color: node.accent }}>
          {node.key === "brain" ? <OrbMini /> : <Icon size={22} />}
        </div>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-phosphor-white/35">
          0{index + 1}
        </span>
      </div>

      <p className="font-mono text-[9px] tracking-[0.18em] uppercase mb-2" style={{ color: node.accent }}>
        {node.eyebrow}
      </p>
      <h3 className="font-display text-[22px] leading-[1.12] text-phosphor-white mb-3">
        {node.title}
      </h3>
      <p className="font-ui text-[14px] leading-relaxed text-phosphor-white/55 mb-5">
        {node.body}
      </p>

      {node.key === "approval" && <ApprovalPulse />}
      {node.key === "commerce" && <CommerceFunctions />}
      {node.key === "confirm" && <ConfirmationSplit />}

      <button
        type="button"
        onClick={onInspect}
        className="mt-5 font-mono text-[10px] tracking-[0.16em] uppercase text-anna-saffron/80 hover:text-anna-saffron transition-colors"
      >
        Inspect →
      </button>
    </motion.article>
  );
}

function ReasoningOrb() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <ambientLight intensity={0.55} />
      <pointLight position={[2, 2, 3]} intensity={1.4} color="#E89B4A" />
      <OrbMesh />
    </Canvas>
  );
}

function OrbMesh() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.x = clock.elapsedTime * 0.18 + pointer.y * 0.12;
    ref.current.rotation.y = clock.elapsedTime * 0.28 + pointer.x * 0.18;
    const scale = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.025;
    ref.current.scale.setScalar(scale);
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.45, 4]} />
        <meshStandardMaterial color="#E89B4A" emissive="#E89B4A" emissiveIntensity={0.28} wireframe transparent opacity={0.82} />
      </mesh>
      <mesh scale={1.08}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial color="#4ECDC4" wireframe transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function OrbMini() {
  return <Sparkles size={22} />;
}

function KolamBackdrop() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1180 560" fill="none" aria-hidden>
      {[0, 1, 2, 3].map((segment) => {
        const startX = 190 + segment * 230;
        return (
          <g key={segment} opacity="0.75">
            {Array.from({ length: 28 }).map((_, i) => {
              const col = i % 7;
              const row = Math.floor(i / 7);
              const x = startX + col * 18;
              const y = 355 + Math.sin((col + row) * 1.2) * 16 + row * 10;
              return <circle key={i} cx={x} cy={y} r="1.6" fill="#E89B4A" opacity={0.25 + ((i + segment) % 3) * 0.12} />;
            })}
            <path
              d={`M ${startX - 8} 355 C ${startX + 40} 309, ${startX + 92} 401, ${startX + 142} 355`}
              stroke="#E89B4A"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </g>
        );
      })}
    </svg>
  );
}

function GhostJourney() {
  return (
    <motion.div
      className="absolute top-[351px] left-[7%] w-3 h-3 rounded-full bg-anna-saffron pointer-events-none"
      style={{ boxShadow: "0 0 18px rgba(232,155,74,0.85)" }}
      animate={{
        x: [0, 225, 450, 450, 675, 900],
        opacity: [0, 1, 1, 1, 1, 0],
        scale: [0.6, 1, 1, 1.35, 1, 0.5],
      }}
      transition={{ duration: 8, repeat: Infinity, repeatDelay: 2, ease: "easeInOut", times: [0, 0.2, 0.42, 0.55, 0.78, 1] }}
    />
  );
}

function ApprovalPulse() {
  return (
    <div className="mt-4 h-16 relative border border-anna-saffron/15 rounded-md overflow-hidden bg-anna-saffron/[0.025]">
      <div className="absolute left-1/2 top-2 -translate-x-1/2 w-7 h-7 rotate-45 bg-anna-saffron/80" />
      <div className="absolute left-1/2 bottom-2 -translate-x-1/2 w-8 h-5 rounded-sm bg-steel-mist border border-code-cyan/25" />
      <motion.span
        className="absolute left-1/2 top-8 block w-2 h-2 rounded-full bg-anna-saffron"
        animate={{ y: [0, 18, 18, 0], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function CommerceFunctions() {
  return (
    <div className="mt-4 space-y-1 font-mono text-[9px] text-phosphor-white/40">
      {[
        "search_providers(query, address)",
        "get_cart_estimate(items, address)",
        "place_order(cart_id, payment_method_id)",
        "track_delivery(order_id)",
      ].map((fn) => (
        <div key={fn} className="border border-phosphor-white/8 rounded-sm px-2 py-1 bg-midnight-slate/60">
          {fn}
        </div>
      ))}
    </div>
  );
}

function ConfirmationSplit() {
  return (
    <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] font-mono tracking-[0.08em] uppercase">
      <div className="rounded-sm border border-anna-saffron/20 bg-anna-saffron/[0.05] px-2 py-2 text-anna-saffron/75">
        Maa confirmed
      </div>
      <div className="rounded-sm border border-code-cyan/20 bg-code-cyan/[0.05] px-2 py-2 text-code-cyan/75">
        Beta receipt
      </div>
    </div>
  );
}

function InspectDrawer({ node, onClose }: { node: PipelineNode | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {node && (
        <>
          <motion.button
            type="button"
            aria-label="Close inspect drawer backdrop"
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[520px] bg-[#06080F] border-l border-code-cyan/20 p-6 md:p-8 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2" style={{ color: node.accent }}>
                  inspect
                </p>
                <h3 className="font-display text-[32px] leading-[1.05] text-phosphor-white">
                  {node.title}
                </h3>
              </div>
              <button type="button" onClick={onClose} className="w-9 h-9 rounded-md border border-phosphor-white/10 flex items-center justify-center text-phosphor-white/60 hover:text-phosphor-white">
                <X size={16} />
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-md border border-phosphor-white/10 bg-midnight-slate p-4 font-mono text-[12px] leading-relaxed text-phosphor-white/72">
              {node.inspect}
            </pre>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function iconForNode(key: NodeKey) {
  if (key === "whatsapp") return MessageCircle;
  if (key === "approval") return Lock;
  if (key === "commerce") return Server;
  if (key === "confirm") return CheckCircle2;
  return Code2;
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
